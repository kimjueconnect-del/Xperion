'use client'
import { useState, useMemo } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, type TestimonialRow } from '@/lib/api'
import { useNavStore, useTranslation } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { StarRating } from '@/components/shared/StarRating'
import { StatsBanner } from '@/components/shared/StatsBanner'
import { STATIC_TESTIMONIALS, type StaticTestimonial } from '@/lib/testimonialsData'
import { useContentT } from '@/lib/store'
import { dateShort } from '@/lib/format'
import { toast } from 'sonner'
import { ChevronLeft, ChevronRight, Quote, Send, MapPin, MessageSquare, Star } from 'lucide-react'
import { DecryptedText } from '@/components/reactbits'

const ROLES = ['Hotel Owner', 'Restaurant Manager', 'Architect', 'Interior Designer', 'Exterior Designer', 'Individual Buyer', 'Other']
const PER_PAGE = 10
// Total displayed reviews number (marketing) — the page shows ~50 actual testimonials
// but the header count reflects all reviews collected across channels.
const TOTAL_REVIEWS_DISPLAY = '1,238+'

type MergedTestimonial = StaticTestimonial & { fromDb?: boolean }

export function TestimonialsView() {
  const { bundle } = useContentT()
  const STATIC = (bundle.testimonials.length ? bundle.testimonials : STATIC_TESTIMONIALS)
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const { t } = useTranslation()
  const qc = useQueryClient()
  const [submitting, setSubmitting] = useState(false)
  const [page, setPage] = useState(1)
  const [form, setForm] = useState({ name: '', role: 'Individual Buyer', company: '', location: '', content: '', rating: 5 })

  const q = useQuery({ queryKey: ['testimonials'], queryFn: () => apiClient.testimonials() })

  function update(k: string, v: string) { setForm((f) => ({ ...f, [k]: v })) }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.name.trim() || !form.content.trim() || !form.location.trim()) {
      toast.error('Please fill name, location and your review.')
      return
    }
    setSubmitting(true)
    try {
      await apiClient.submitTestimonial({
        name: form.name.trim(), role: form.role, company: form.company.trim() || undefined,
        location: form.location.trim(), content: form.content.trim(), rating: form.rating,
      })
      toast.success('Thank you! Your review is submitted and will appear after approval.')
      setForm({ name: '', role: 'Individual Buyer', company: '', location: '', content: '', rating: 5 })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit')
    } finally {
      setSubmitting(false)
    }
  }

  // Merge static testimonials with approved DB testimonials (DB ones first, then static)
  const dbItems = (q.data?.items || []) as (TestimonialRow & { reply?: string; replyDate?: string })[]
  const allItems: MergedTestimonial[] = useMemo(() => {
    const dbAsStatic: MergedTestimonial[] = dbItems.map((t) => ({
      id: t.id, name: t.name, role: t.role, company: t.company || undefined, rating: t.rating,
      content: t.content, location: t.location, date: t.createdAt.slice(0, 10),
      reply: (t as { reply?: string }).reply, replyDate: (t as { replyDate?: string }).replyDate, fromDb: true,
    }))
    return [...dbAsStatic, ...(STATIC as StaticTestimonial[])]
  }, [dbItems])

  const totalPages = Math.ceil(allItems.length / PER_PAGE)
  const pagedItems = allItems.slice((page - 1) * PER_PAGE, page * PER_PAGE)
  const avgRating = allItems.length ? (allItems.reduce((s, t) => s + t.rating, 0) / allItems.length) : 0

  // Rating distribution
  const dist = [5, 4, 3, 2, 1].map((star) => ({ star, count: allItems.filter((t) => t.rating === star).length }))
  const maxDist = Math.max(...dist.map((d) => d.count), 1)

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>

      <div className="mb-5">
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          <DecryptedText text={t('testimonials.title')} animateOn="view" speed={50} sequential />
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {t('testimonials.desc')}
        </p>
      </div>

      <StatsBanner />

      {/* Summary — shows 1238+ reviews */}
      <div className="mb-5 flex flex-wrap items-center gap-4 rounded-xl border border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <span className="text-3xl font-bold text-foreground">{avgRating.toFixed(1)}</span>
          <div>
            <StarRating rating={avgRating} size={16} />
            <p className="text-xs text-muted-foreground"><span className="font-semibold text-foreground">{TOTAL_REVIEWS_DISPLAY}</span> {t('testimonials.verifiedReviews')}</p>
          </div>
        </div>
        {/* Rating distribution bars */}
        <div className="flex flex-1 flex-col gap-1 min-w-48">
          {dist.map((d) => (
            <div key={d.star} className="flex items-center gap-2 text-xs">
              <span className="w-6 text-muted-foreground">{d.star}★</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-secondary">
                <div className="h-full rounded-full bg-brand-amber" style={{ width: `${(d.count / maxDist) * 100}%` }} />
              </div>
              <span className="w-8 text-right text-muted-foreground">{d.count}</span>
            </div>
          ))}
        </div>
        <div className="ml-auto flex flex-wrap gap-1.5">
          {ROLES.slice(0, 5).map((r) => (
            <span key={r} className="rounded-md bg-secondary px-2 py-1 text-[11px] font-medium text-secondary-foreground">{r}</span>
          ))}
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Testimonials list with pagination */}
        <div className="md:col-span-2">
          <h2 className="mb-3 text-lg font-bold text-foreground">{t('testimonials.whatCustomersSay')}</h2>
          {q.isLoading ? (
            <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-xl" />)}</div>
          ) : pagedItems.length > 0 ? (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                {pagedItems.map((t) => <TestimonialCard key={t.id} t={t} />)}
              </div>
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-5 flex items-center justify-center gap-2">
                  <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => { setPage((p) => Math.max(1, p - 1)); window.scrollTo({ top: 300, behavior: 'smooth' }) }}>
                    <ChevronLeft className="h-4 w-4" /> {t('common.previous')}
                  </Button>
                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setPage(i + 1); window.scrollTo({ top: 300, behavior: 'smooth' }) }}
                        className={`h-8 w-8 rounded-md text-sm font-medium transition-colors ${page === i + 1 ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/70'}`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>
                  <Button variant="outline" size="sm" disabled={page >= totalPages} onClick={() => { setPage((p) => Math.min(totalPages, p + 1)); window.scrollTo({ top: 300, behavior: 'smooth' }) }}>
                    {t('common.next')} <ChevronRight className="h-4 w-4" />
                  </Button>
                </div>
              )}
              <p className="mt-3 text-center text-xs text-muted-foreground">{t('testimonials.showing')} {pagedItems.length} {t('testimonials.of')} {allItems.length} reviews · {t('testimonials.page')} {page} {t('testimonials.of2')} {totalPages}</p>
            </>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
              {t('testimonials.noReviews')}
            </div>
          )}
        </div>

        {/* Submit form */}
        <div>
          <div className="sticky top-32 rounded-xl border border-border bg-card p-4">
            <h2 className="mb-1 flex items-center gap-2 text-base font-semibold text-foreground">
              <Quote className="h-4 w-4 text-primary" /> {t('testimonials.shareExperience')}
            </h2>
            <p className="mb-3 text-xs text-muted-foreground">{t('testimonials.afterApproval')}</p>
            <form onSubmit={submit} className="space-y-3">
              <div className="space-y-1.5">
                <Label htmlFor="t-name">{t('testimonials.yourName')}</Label>
                <Input id="t-name" value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Full name" required />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <Label htmlFor="t-role">{t('testimonials.iAmA')}</Label>
                  <Select value={form.role} onValueChange={(v) => update('role', v)}>
                    <SelectTrigger id="t-role"><SelectValue /></SelectTrigger>
                    <SelectContent>{ROLES.map((r) => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="t-loc">{t('testimonials.location')}</Label>
                  <Input id="t-loc" value={form.location} onChange={(e) => update('location', e.target.value)} placeholder="City, State" required />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="t-co">{t('testimonials.companyOptional')}</Label>
                <Input id="t-co" value={form.company} onChange={(e) => update('company', e.target.value)} placeholder="Company name" />
              </div>
              {/* Rating — fixed: uses inline SVG stars with flex-wrap and contained width */}
              <div className="space-y-1.5">
                <Label>{t('testimonials.rating')}</Label>
                <div className="flex flex-wrap gap-1 rounded-lg border border-border bg-secondary/30 p-2">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => update('rating', String(i))}
                      aria-label={`${i} stars`}
                      className="rounded p-0.5 transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-6 w-6 ${i <= form.rating ? 'text-brand-amber' : 'text-muted-foreground/30'}`}
                        fill={i <= form.rating ? 'currentColor' : 'none'}
                        strokeWidth={1.5}
                      />
                    </button>
                  ))}
                  <span className="ml-auto self-center text-xs font-medium text-muted-foreground">{form.rating} of 5</span>
                </div>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="t-content">{t('testimonials.yourReview')}</Label>
                <Textarea id="t-content" value={form.content} onChange={(e) => update('content', e.target.value)} placeholder="Tell us about your experience…" className="min-h-24 resize-none" maxLength={1000} required />
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                <Send className="mr-1.5 h-4 w-4" /> {submitting ? 'Submitting…' : t('testimonials.submitReview')}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

function TestimonialCard({ t: tc }: { t: MergedTestimonial }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-2 rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
            {tc.name.charAt(0)}
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">{tc.name}</p>
            <p className="text-[11px] text-muted-foreground">{tc.role}{tc.company ? ` · ${tc.company}` : ''}</p>
          </div>
        </div>
        <Quote className="h-4 w-4 shrink-0 text-muted-foreground/40" />
      </div>
      <StarRating rating={tc.rating} size={13} />
      <p className="text-sm leading-relaxed text-muted-foreground">{tc.content}</p>
      {/* Hail Mary reply */}
      {tc.reply && (
        <div className="mt-1 rounded-lg border border-primary/20 bg-primary/5 p-3">
          <p className="mb-1 flex items-center gap-1.5 text-xs font-semibold text-primary">
            <MessageSquare className="h-3.5 w-3.5" /> {t('testimonials.replyFrom')}
          </p>
          <p className="text-xs leading-relaxed text-muted-foreground">{tc.reply}</p>
          {tc.replyDate && <p className="mt-1.5 text-[10px] text-muted-foreground/70">{dateShort(tc.replyDate)}</p>}
        </div>
      )}
      <div className="mt-auto flex items-center gap-1 text-[11px] text-muted-foreground">
        <MapPin className="h-3 w-3" /> {tc.location}
        <span className="ml-auto">{dateShort(tc.date)}</span>
      </div>
    </div>
  )
}
