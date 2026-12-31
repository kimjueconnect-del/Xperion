'use client'
import { useState, useEffect, useCallback } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import { useNavStore, useCartStore, useAuthStore, useWishlistStore, useRecentStore, useTranslation, useContentT } from '@/lib/store'
import { useLanguageStore } from '@/lib/store'
import { trProduct } from '@/lib/contentT'
import { useSeoOverrideStore } from '@/lib/seo'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from '@/components/ui/dialog'
import { StarRating } from '@/components/shared/StarRating'
import { ProductCard } from '@/components/shared/ProductCard'
import { inr, dateShort } from '@/lib/format'
import { toast } from 'sonner'
import {
  Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi,
} from '@/components/ui/carousel'
import { ShieldCheck, Truck, Package, Minus, Plus, ChevronLeft, Tag, Layers, CheckCircle2, Heart, Clock, MessageCircle, Send } from 'lucide-react'

// Format milliseconds remaining into "2d 14h 32m 5s" (or "Deal ended" when <= 0).
function formatCountdown(ms: number): string {
  if (ms <= 0) return 'Deal ended'
  const totalSec = Math.floor(ms / 1000)
  const d = Math.floor(totalSec / 86400)
  const h = Math.floor((totalSec % 86400) / 3600)
  const m = Math.floor((totalSec % 3600) / 60)
  const s = totalSec % 60
  const parts: string[] = []
  if (d > 0) parts.push(`${d}d`)
  parts.push(`${h}h`, `${m}m`, `${s}s`)
  return parts.join(' ')
}

export function ProductView({ productId }: { productId: string }) {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const add = useCartStore((s) => s.add)
  const account = useAuthStore((s) => s.account)
  const qc = useQueryClient()
  const wishlistToggle = useWishlistStore((s) => s.toggle)
  const inWishlist = useWishlistStore((s) => s.ids.includes(productId))
  const pushRecent = useRecentStore((s) => s.push)
  const [qty, setQty] = useState(0)
  const [reviewText, setReviewText] = useState('')
  const [reviewRating, setReviewRating] = useState(5)
  const [submitting, setSubmitting] = useState(false)
  const [api, setApi] = useState<CarouselApi | null>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  // Q&A form state.
  const [questionText, setQuestionText] = useState('')
  const [askingQuestion, setAskingQuestion] = useState(false)

  // "Get Best Price" inquiry modal state.
  const [inquiryOpen, setInquiryOpen] = useState(false)
  const [inquirySubmitting, setInquirySubmitting] = useState(false)
  const [inquiryQuantity, setInquiryQuantity] = useState(0)
  const [inquiryTargetPrice, setInquiryTargetPrice] = useState('')
  const [deliveryLocation, setDeliveryLocation] = useState('')
  const [inquiryLeadTime, setInquiryLeadTime] = useState('Flexible')
  const [inquiryNotes, setInquiryNotes] = useState('')
  const [inquiryName, setInquiryName] = useState('')
  const [inquiryPhone, setInquiryPhone] = useState('')
  const [inquiryEmail, setInquiryEmail] = useState('')

  // Ticking clock so the deal countdown re-renders every second.
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  // Track the active slide index so we can highlight the current thumbnail.
  useEffect(() => {
    if (!api) return
    setActiveIndex(api.selectedScrollSnap())
    api.on('select', () => setActiveIndex(api.selectedScrollSnap()))
  }, [api])

  const scrollToImage = useCallback((i: number) => { api?.scrollTo(i) }, [api])

  const q = useQuery({
    queryKey: ['product', productId],
    queryFn: () => apiClient.product(productId),
    enabled: !!productId,
  })

  // Track this product as recently viewed (must be before any early return).
  useEffect(() => { if (q.data) pushRecent(q.data.id) }, [q.data, pushRecent])

  // Dynamic SEO — the product page title/description reflects this product
  // (in the active language via the content-translation bundle).
  const seoLang = useLanguageStore?.getState?.().language
  useEffect(() => {
    if (!q.data) return
    const tr = trProduct(seoLang || 'en', q.data.slug)
    const name = tr?.name || q.data.name
    const desc = ((tr?.description || q.data.description) || '').replace(/<[^>]+>/g, '').slice(0, 160)
    useSeoOverrideStore.getState().set({
      title: `${name} — bulk wholesale`,
      description: desc || `${name} in bulk from verified Delhi wholesalers with MOQ pricing and pan-India delivery.`,
    })
    return () => useSeoOverrideStore.getState().clear()
  }, [q.data, seoLang])

  const relatedQ = useQuery({
    queryKey: ['products', { category: q.data?.categoryName, limit: 6 }],
    queryFn: () => apiClient.products({ category: q.data?.categoryName, limit: 6 }),
    enabled: !!q.data?.categoryName,
  })

  // Fetch all active deals so we can show a countdown banner if this product has one.
  const dealQ = useQuery({
    queryKey: ['deals', 'all'],
    queryFn: () => apiClient.deals(),
  })

  if (q.isLoading) {
    return (
      <div className="mx-auto max-w-7xl px-3 py-4 md:px-6">
        <div className="grid gap-6 md:grid-cols-2">
          <Skeleton className="aspect-square w-full rounded-xl" />
          <div className="space-y-3">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-1/3" />
            <Skeleton className="h-10 w-1/2" />
            <Skeleton className="h-24 w-full" />
          </div>
        </div>
      </div>
    )
  }
  if (q.isError || !q.data) {
    return (
      <div className="mx-auto max-w-7xl px-3 py-10 text-center md:px-6">
        <p className="text-muted-foreground">Product not found.</p>
        <Button variant="link" onClick={() => navigate({ name: 'home' })}>Back to home</Button>
      </div>
    )
  }

  // Full-content translation — localized name/description/specs overlay.
  const { localizeProduct } = useContentT()

  const p = localizeProduct(q.data)
  const reviews = p.reviews ?? []
  const totalReviews = reviews.length
  // Build per-star counts for the rating breakdown.
  const ratingCounts: Record<number, number> = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 }
  for (const r of reviews) {
    const s = Math.max(1, Math.min(5, Math.round(r.rating)))
    ratingCounts[s] = (ratingCounts[s] || 0) + 1
  }

  const effectiveQty = qty || p.moq
  // determine effective price based on qty & bulk tiers
  let price = p.pricePerUnit
  for (const t of [...p.bulkTiers].sort((a, b) => b.minQty - a.minQty)) {
    if (effectiveQty >= t.minQty) { price = t.pricePerUnit; break }
  }
  const lineTotal = price * effectiveQty

  // Deal countdown — show a banner only if this product has an active deal.
  const deal = dealQ.data?.items?.find((d) => d.product?.id === p.id && d.active)
  const dealExpiresMs = deal?.expiresAt ? new Date(deal.expiresAt).getTime() : null
  const dealActive = dealExpiresMs !== null && dealExpiresMs > now
  const dealEnded = dealExpiresMs !== null && dealExpiresMs <= now

  async function submitReview() {
    if (!account) { toast.error('Please log in to leave a review.'); navigate({ name: 'login' }); return }
    if (reviewText.trim().length < 3) { toast.error('Please write a short comment.'); return }
    setSubmitting(true)
    try {
      await apiClient.addReview(productId, reviewRating, reviewText.trim())
      toast.success('Review posted')
      setReviewText('')
      qc.invalidateQueries({ queryKey: ['product', productId] })
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to post review')
    } finally {
      setSubmitting(false)
    }
  }

  async function submitQuestion() {
    if (!account) { toast.error('Please log in to ask a question'); navigate({ name: 'login' }); return }
    if (questionText.trim().length < 3) { toast.error('Please enter a question.'); return }
    setAskingQuestion(true)
    try {
      await apiClient.askQuestion(p.id, questionText.trim(), account.name)
      toast.success('Question posted')
      setQuestionText('')
      qc.invalidateQueries({ queryKey: ['product', p.id] })
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to post question')
    } finally {
      setAskingQuestion(false)
    }
  }

  async function submitInquiry() {
    if (inquiryQuantity < p.moq) { toast.error(`Minimum order quantity is ${p.moq} ${p.unit}`); return }
    if (!deliveryLocation.trim()) { toast.error('Delivery location is required'); return }
    if (!account) {
      if (!inquiryName.trim() || !inquiryPhone.trim() || !inquiryEmail.trim()) {
        toast.error('Please fill in your name, phone and email'); return
      }
    }
    setInquirySubmitting(true)
    try {
      await apiClient.sendInquiry(p.id, {
        quantity: inquiryQuantity,
        targetPrice: inquiryTargetPrice ? Number(inquiryTargetPrice) : undefined,
        deliveryLocation: deliveryLocation.trim(),
        notes: inquiryNotes.trim() || undefined,
        name: account?.name || inquiryName.trim() || undefined,
        phone: account?.phone || inquiryPhone.trim() || undefined,
        email: account?.email || inquiryEmail.trim() || undefined,
        leadTime: inquiryLeadTime,
      })
      toast.success("Inquiry sent! We'll get you the best price.")
      setInquiryOpen(false)
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Failed to send inquiry')
    } finally {
      setInquirySubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> Back
      </button>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Image slider */}
        <div>
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <Carousel className="w-full" setApi={setApi}>
              <CarouselContent>
                {p.images.map((src, i) => (
                  <CarouselItem key={i}>
                    <div className="aspect-square bg-muted">
                      <img src={src} alt={`${p.name} view ${i + 1}`} className="h-full w-full object-cover" />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {p.images.length > 1 && (
                <>
                  <CarouselPrevious className="left-2" />
                  <CarouselNext className="right-2" />
                </>
              )}
            </Carousel>
          </div>
          {/* thumbnails — clickable, sync with the main slider */}
          {p.images.length > 1 && (
            <div className="mt-2 flex gap-2 overflow-x-auto no-scrollbar">
              {p.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => scrollToImage(i)}
                  aria-label={`View image ${i + 1}`}
                  aria-current={activeIndex === i}
                  className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-md border-2 transition-all ${activeIndex === i ? 'border-primary ring-1 ring-primary' : 'border-border hover:border-primary/40'}`}
                >
                  <img src={src} alt={`${p.name} thumbnail ${i + 1}`} className="h-full w-full object-cover" loading="lazy" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Layers className="h-3.5 w-3.5" />
              <button onClick={() => navigate({ name: 'home' })} className="hover:text-primary">{p.categoryName}</button>
            </div>
            <h1 className="mt-1 text-xl font-bold leading-tight text-foreground md:text-2xl">{p.name}</h1>
            <div className="mt-2 flex items-center gap-2">
              <StarRating rating={p.rating} size={16} showNumber />
              {p.reviews && <span className="text-xs text-muted-foreground">· {p.reviews.length} review{p.reviews.length !== 1 ? 's' : ''}</span>}
            </div>
          </div>

          {/* Deal countdown banner — above the price card */}
          {dealActive && dealExpiresMs !== null && (
            <div className="flex items-center gap-2 rounded-lg bg-brand-amber/10 px-3 py-2 text-sm font-medium text-brand-amber-foreground">
              <Clock className="h-4 w-4 shrink-0 text-brand-amber" />
              <span>Deal ends in: <strong>{formatCountdown(dealExpiresMs - now)}</strong></span>
            </div>
          )}
          {dealEnded && (
            <div className="flex items-center gap-2 rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
              <Tag className="h-4 w-4 shrink-0" />
              <span>Deal ended</span>
            </div>
          )}

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-foreground">{inr(price)}</span>
              <span className="text-sm text-muted-foreground">/ {p.unit}</span>
              {price < p.pricePerUnit && (
                <Badge variant="secondary" className="ml-auto gap-1">
                  <Tag className="h-3 w-3" /> Bulk price
                </Badge>
              )}
            </div>
            {effectiveQty > p.moq && price < p.pricePerUnit && (
              <p className="mt-1 text-xs text-primary">You save {inr((p.pricePerUnit - price) * effectiveQty)} on this order</p>
            )}

            {/* Bulk tiers */}
            {p.bulkTiers.length > 0 && (
              <div className="mt-4">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Bulk pricing tiers</p>
                <div className="overflow-hidden rounded-lg border border-border">
                  <table className="w-full text-sm">
                    <thead className="bg-secondary/60 text-xs text-muted-foreground">
                      <tr>
                        <th className="px-3 py-2 text-left font-medium">Min quantity</th>
                        <th className="px-3 py-2 text-right font-medium">Price / {p.unit}</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-border">
                        <td className="px-3 py-2">{p.moq}+ (base)</td>
                        <td className="px-3 py-2 text-right">{inr(p.pricePerUnit)}</td>
                      </tr>
                      {[...p.bulkTiers].sort((a, b) => a.minQty - b.minQty).map((t) => (
                        <tr key={t.minQty} className="border-t border-border">
                          <td className="px-3 py-2">{t.minQty}+ {t.minQty <= effectiveQty && <CheckCircle2 className="ml-1 inline h-3.5 w-3.5 text-primary" />}</td>
                          <td className="px-3 py-2 text-right font-medium">{inr(t.pricePerUnit)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mt-4 flex items-center gap-3">
              <span className="text-sm font-medium text-foreground">Quantity</span>
              <div className="flex items-center rounded-lg border border-border">
                <button onClick={() => setQty((v) => Math.max(0, (v || p.moq) - 1))} className="px-2.5 py-1.5 text-muted-foreground hover:text-foreground" aria-label="Decrease quantity">
                  <Minus className="h-4 w-4" />
                </button>
                <Input
                  type="number"
                  value={effectiveQty}
                  onChange={(e) => setQty(Math.max(p.moq, Math.floor(Number(e.target.value) || p.moq)))}
                  className="h-9 w-20 border-0 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                  min={p.moq}
                />
                <button onClick={() => setQty((v) => (v || p.moq) + 1)} className="px-2.5 py-1.5 text-muted-foreground hover:text-foreground" aria-label="Increase quantity">
                  <Plus className="h-4 w-4" />
                </button>
              </div>
              <span className="text-xs text-muted-foreground">MOQ: {p.moq} {p.unit}</span>
            </div>

            <div className="mt-2 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Line total</span>
              <span className="text-lg font-bold text-foreground">{inr(lineTotal)}</span>
            </div>
            <div className="mt-1 text-xs text-muted-foreground">
              {p.stock > 0 ? <span className="inline-flex items-center gap-1 text-primary"><Package className="h-3.5 w-3.5" /> {p.stock} in stock</span> : <span className="text-destructive">Out of stock</span>}
            </div>

            {/* CTAs */}
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <Button
                className="flex-1"
                onClick={() => {
                  add({ productId: p.id, name: p.name, image: p.images[0] || '', unit: p.unit, qty: effectiveQty, pricePerUnit: price, moq: p.moq })
                  toast.success(`Added ${effectiveQty} ${p.unit} to cart`)
                }}
                disabled={p.stock <= 0}
              >
                Add to cart
              </Button>
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => {
                  add({ productId: p.id, name: p.name, image: p.images[0] || '', unit: p.unit, qty: effectiveQty, pricePerUnit: price, moq: p.moq })
                  navigate({ name: 'checkout' })
                }}
                disabled={p.stock <= 0}
              >
                Buy now
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => { wishlistToggle(p.id); toast.success(inWishlist ? 'Removed from wishlist' : 'Saved to wishlist') }}
                aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                title={inWishlist ? 'Remove from wishlist' : 'Save to wishlist'}
              >
                <Heart className={`h-5 w-5 ${inWishlist ? 'fill-primary text-primary' : ''}`} />
              </Button>
            </div>

            {/* Get Best Price — opens inquiry dialog */}
            <Dialog
              open={inquiryOpen}
              onOpenChange={(open) => {
                setInquiryOpen(open)
                if (open) {
                  setInquiryQuantity(p.moq)
                  setInquiryTargetPrice('')
                  setDeliveryLocation('')
                  setInquiryLeadTime('Flexible')
                  setInquiryNotes('')
                  setInquiryName('')
                  setInquiryPhone('')
                  setInquiryEmail('')
                }
              }}
            >
              <DialogTrigger asChild>
                <Button variant="outline" className="mt-2 w-full justify-center gap-2">
                  <Send className="h-4 w-4" /> Get Best Price
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Get Best Price</DialogTitle>
                </DialogHeader>
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Send a price inquiry for <strong className="text-foreground">{p.name}</strong>. Vendors will respond with their best offer.
                  </p>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="space-y-1.5">
                      <Label htmlFor="inq-qty">Quantity ({p.unit})</Label>
                      <Input
                        id="inq-qty"
                        type="number"
                        min={p.moq}
                        value={inquiryQuantity}
                        onChange={(e) => setInquiryQuantity(Math.max(p.moq, Math.floor(Number(e.target.value) || p.moq)))}
                      />
                      <p className="text-xs text-muted-foreground">Min: {p.moq} {p.unit}</p>
                    </div>
                    <div className="space-y-1.5">
                      <Label htmlFor="inq-price">Target price / {p.unit} (optional)</Label>
                      <Input
                        id="inq-price"
                        type="number"
                        min={0}
                        value={inquiryTargetPrice}
                        onChange={(e) => setInquiryTargetPrice(e.target.value)}
                        placeholder="0 or leave blank for best price"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="inq-loc">Delivery location</Label>
                    <Input
                      id="inq-loc"
                      value={deliveryLocation}
                      onChange={(e) => setDeliveryLocation(e.target.value)}
                      placeholder="City, State"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="inq-lead">Lead time</Label>
                    <Select value={inquiryLeadTime} onValueChange={setInquiryLeadTime}>
                      <SelectTrigger id="inq-lead"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Within 7 days">Within 7 days</SelectItem>
                        <SelectItem value="Within 15 days">Within 15 days</SelectItem>
                        <SelectItem value="Within 30 days">Within 30 days</SelectItem>
                        <SelectItem value="Within 60 days">Within 60 days</SelectItem>
                        <SelectItem value="Flexible">Flexible</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-1.5">
                    <Label htmlFor="inq-notes">Notes (optional)</Label>
                    <Textarea
                      id="inq-notes"
                      value={inquiryNotes}
                      onChange={(e) => setInquiryNotes(e.target.value)}
                      className="min-h-16 resize-none"
                      maxLength={500}
                      placeholder="Specifications, brand preferences, packaging, etc."
                    />
                  </div>

                  {/* Guest-only contact fields */}
                  {!account && (
                    <div className="grid gap-3 border-t border-border pt-3 sm:grid-cols-3">
                      <div className="space-y-1.5">
                        <Label htmlFor="inq-name">Name</Label>
                        <Input id="inq-name" value={inquiryName} onChange={(e) => setInquiryName(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="inq-phone">Phone</Label>
                        <Input id="inq-phone" type="tel" value={inquiryPhone} onChange={(e) => setInquiryPhone(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="inq-email">Email</Label>
                        <Input id="inq-email" type="email" value={inquiryEmail} onChange={(e) => setInquiryEmail(e.target.value)} />
                      </div>
                    </div>
                  )}
                </div>

                <DialogFooter>
                  <Button variant="outline" onClick={() => setInquiryOpen(false)} disabled={inquirySubmitting}>Cancel</Button>
                  <Button onClick={submitInquiry} disabled={inquirySubmitting}>
                    {inquirySubmitting ? 'Sending…' : 'Send inquiry'}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          {/* Certifications & trust badges */}
          {p.certifications && p.certifications.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-2 text-sm font-semibold text-foreground">Certifications &amp; trust badges</h3>
              <div className="flex flex-wrap gap-2">
                {p.certifications.map((c) => (
                  <span key={c} className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" /> {c}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* assurances */}
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-border bg-card p-3 text-center">
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="h-5 w-5 text-primary" />
              <span className="text-[11px] text-muted-foreground">Verified vendor</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Truck className="h-5 w-5 text-primary" />
              <span className="text-[11px] text-muted-foreground">Pan-India delivery</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <Package className="h-5 w-5 text-primary" />
              <span className="text-[11px] text-muted-foreground">Bulk MOQ pricing</span>
            </div>
          </div>

          {/* description */}
          <div className="rounded-xl border border-border bg-card p-4">
            <h3 className="mb-2 text-sm font-semibold text-foreground">Description</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{p.description}</p>
          </div>

          {/* specs */}
          {p.specs.length > 0 && (
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-2 text-sm font-semibold text-foreground">Specifications</h3>
              <dl className="grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
                {p.specs.map((s) => (
                  <div key={s.label} className="flex justify-between gap-2 border-b border-border/60 py-1 text-sm">
                    <dt className="text-muted-foreground">{s.label}</dt>
                    <dd className="font-medium text-foreground">{s.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-8">
        <h2 className="mb-3 text-lg font-bold text-foreground">Customer reviews</h2>

        {/* Rating breakdown panel */}
        {totalReviews === 0 ? (
          <div className="mb-4 rounded-xl border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            No reviews yet
          </div>
        ) : (
          <div className="mb-4 rounded-xl border border-border bg-card p-4">
            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:items-center">
              <div className="flex flex-col items-center sm:px-4">
                <div className="text-4xl font-bold text-foreground">{p.rating.toFixed(1)}</div>
                <StarRating rating={p.rating} size={16} />
                <div className="mt-1 text-xs text-muted-foreground">{totalReviews} review{totalReviews !== 1 ? 's' : ''}</div>
              </div>
              <div className="space-y-1.5">
                {[5, 4, 3, 2, 1].map((star) => {
                  const count = ratingCounts[star] || 0
                  const pct = totalReviews > 0 ? (count / totalReviews) * 100 : 0
                  return (
                    <div key={star} className="flex items-center gap-2 text-xs">
                      <span className="w-6 text-muted-foreground">{star}★</span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-secondary">
                        <div className="h-full bg-brand-amber" style={{ width: `${pct}%` }} />
                      </div>
                      <span className="w-6 text-right text-muted-foreground">{count}</span>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}

        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-4 md:col-span-1">
            <h3 className="mb-2 text-sm font-semibold">Write a review</h3>
            <div className="mb-2 flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <button key={i} onClick={() => setReviewRating(i)} aria-label={`${i} stars`}>
                  <StarRating rating={i <= reviewRating ? 1 : 0} size={22} />
                </button>
              ))}
            </div>
            <Textarea value={reviewText} onChange={(e) => setReviewText(e.target.value)} placeholder="Share your experience…" className="mb-2 min-h-20 resize-none" maxLength={500} />
            <Button onClick={submitReview} disabled={submitting} className="w-full" size="sm">
              {submitting ? 'Posting…' : 'Post review'}
            </Button>
            {!account && <p className="mt-2 text-xs text-muted-foreground">Login required to review.</p>}
          </div>
          <div className="md:col-span-2">
            {p.reviews && p.reviews.length > 0 ? (
              <div className="space-y-3">
                {p.reviews.map((r) => (
                  <div key={r.id} className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-foreground">{r.buyerName}</span>
                      <span className="text-xs text-muted-foreground">{dateShort(r.createdAt)}</span>
                    </div>
                    <div className="mt-1"><StarRating rating={r.rating} size={13} /></div>
                    <p className="mt-2 text-sm text-muted-foreground">{r.comment}</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                No reviews yet. Be the first to review this product.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Q&A — Amazon-style customer questions & answers */}
      <section className="mt-8">
        <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-foreground">
          <MessageCircle className="h-5 w-5 text-primary" />
          Customer questions &amp; answers
        </h2>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-border bg-card p-4 md:col-span-1">
            <h3 className="mb-2 text-sm font-semibold">Ask a question</h3>
            <Textarea
              value={questionText}
              onChange={(e) => setQuestionText(e.target.value)}
              placeholder="Have a question about this product?"
              className="mb-2 min-h-20 resize-none"
              maxLength={500}
            />
            <Button onClick={submitQuestion} disabled={askingQuestion} className="w-full" size="sm">
              {askingQuestion ? 'Posting…' : 'Ask question'}
            </Button>
            {!account && <p className="mt-2 text-xs text-muted-foreground">Login required to ask.</p>}
          </div>
          <div className="md:col-span-2">
            {p.questions && p.questions.length > 0 ? (
              <div className="space-y-3">
                {p.questions.map((qa) => (
                  <div key={qa.id} className="rounded-xl border border-border bg-card p-4">
                    <div className="flex items-start gap-2">
                      <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-foreground">{qa.askerName}</span>
                          <span className="text-xs text-muted-foreground">{dateShort(qa.createdAt)}</span>
                        </div>
                        <p className="mt-1 text-sm text-foreground">{qa.question}</p>
                      </div>
                    </div>
                    {qa.answer ? (
                      <div className="mt-3 flex items-start gap-2 border-t border-border/60 pl-6 pt-3">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                        <div className="flex-1">
                          <p className="text-sm text-muted-foreground">{qa.answer}</p>
                          <p className="mt-1 text-xs text-muted-foreground">
                            — {qa.answeredBy}{qa.answeredAt ? ` · ${dateShort(qa.answeredAt)}` : ''}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <p className="mt-3 border-t border-border/60 pl-6 pt-3 text-xs italic text-muted-foreground">Awaiting answer</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                No questions yet. Be the first to ask.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Related */}
      {relatedQ.data && relatedQ.data.items.filter((x) => x.id !== p.id).length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-foreground">Related products</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {relatedQ.data.items.filter((x) => x.id !== p.id).slice(0, 4).map((rp) => (
              <ProductCard key={rp.id} product={rp} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
