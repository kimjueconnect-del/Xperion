'use client'
import { useState, useMemo } from 'react'
import {
  ROOM_SETS, ROOM_TYPES, STYLES, PRICE_TIERS,
  ROOM_TYPE_LABELS, STYLE_LABELS, PRICE_TIER_LABELS,
  roomSetTotal, type RoomSet,
} from '@/lib/roomSetsData'
import { useNavStore, useCartStore, useTranslation, useContentT } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { inr } from '@/lib/format'
import { toast } from 'sonner'
import { useTheme } from 'next-themes'
import { ShinyText } from '@/components/reactbits'
import {
  ChevronLeft, Search, MapPin, Ruler, ArrowRight, Check, ShoppingCart,
  Sofa, Utensils, Bath, Store, Coffee, Hotel, Sparkles, Tag, Layers,
} from 'lucide-react'

const ROOM_TYPE_ICONS: Record<string, typeof Sofa> = {
  bedroom: Sofa, kitchen: Utensils, bathroom: Bath,
  restaurant: Store, 'hotel-lobby': Hotel, cafe: Coffee,
}

export function RoomSetsView({ slug }: { slug?: string }) {
  const { t } = useTranslation()
  const { bundle } = useContentT()
  const SETS = ((bundle.roomsets.length ? bundle.roomsets : ROOM_SETS) as typeof ROOM_SETS).map((s) => ({ ...s, priceTierLabel: s.priceTierLabel || PRICE_TIER_LABELS[s.priceTier] }))
  // If a slug is provided, show the detail view
  if (slug) {
    const set = SETS.find((s) => s.slug === slug)
    if (!set) {
      return (
        <div className="mx-auto max-w-3xl px-3 py-16 text-center">
          <p className="text-muted-foreground">Room set not found.</p>
          <Button variant="link" onClick={() => useNavStore.getState().navigate({ name: 'room-sets' })}>{t('common.back')}</Button>
        </div>
      )
    }
    return <RoomSetDetail set={set} />
  }
  return <RoomSetsGallery />
}

// ============================================================
// Gallery — filterable grid of room sets
// ============================================================
function RoomSetsGallery() {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const { t } = useTranslation()
  const { bundle } = useContentT()
  const SETS = ((bundle.roomsets.length ? bundle.roomsets : ROOM_SETS) as typeof ROOM_SETS).map((s) => ({ ...s, priceTierLabel: s.priceTierLabel || PRICE_TIER_LABELS[s.priceTier] }))
  const { resolvedTheme } = useTheme()
  const [roomType, setRoomType] = useState<string>('')
  const [style, setStyle] = useState<string>('')
  const [priceTier, setPriceTier] = useState<string>('')
  const [query, setQuery] = useState('')

  const filtered = useMemo(() => {
    return SETS.filter((s) => {
      const matchesRoom = !roomType || s.roomType === roomType
      const matchesStyle = !style || s.style === style
      const matchesPrice = !priceTier || s.priceTier === priceTier
      const matchesQuery = !query || s.name.toLowerCase().includes(query.toLowerCase()) || s.description.toLowerCase().includes(query.toLowerCase())
      return matchesRoom && matchesStyle && matchesPrice && matchesQuery
    })
  }, [roomType, style, priceTier, query])

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>
      <div className="mb-2 flex items-center gap-2">
        <Sparkles className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          <ShinyText
            text={t('roomSets.title')}
            color={resolvedTheme === 'dark' ? '#c8c8c8' : '#3a3a3a'}
            shineColor={resolvedTheme === 'dark' ? '#ffffff' : '#1f6b52'}
            speed={3}
            trigger="loop"
          />
        </h1>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">
        {t('roomSets.desc')}
      </p>

      {/* Filters */}
      <div className="mb-5 space-y-3 rounded-xl border border-border bg-card p-4">
        {/* Search */}
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search room sets…"
            className="h-9 w-full rounded-lg border border-border bg-background pl-10 pr-4 text-sm outline-none focus:border-primary"
          />
        </div>
        {/* Room type filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t('roomSets.roomType')}</span>
          <FilterChip active={!roomType} onClick={() => setRoomType('')}>All</FilterChip>
          {ROOM_TYPES.map((rt) => (
            <FilterChip key={rt} active={roomType === rt} onClick={() => setRoomType(roomType === rt ? '' : rt)}>
              {SETS.find((x) => x.roomType === rt)?.roomTypeLabel || ROOM_TYPE_LABELS[rt]}
            </FilterChip>
          ))}
        </div>
        {/* Style filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t('roomSets.style')}</span>
          <FilterChip active={!style} onClick={() => setStyle('')}>All</FilterChip>
          {STYLES.map((st) => (
            <FilterChip key={st} active={style === st} onClick={() => setStyle(style === st ? '' : st)}>
              {SETS.find((x) => x.style === st)?.styleLabel || STYLE_LABELS[st]}
            </FilterChip>
          ))}
        </div>
        {/* Price tier filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-semibold uppercase tracking-wide text-muted-foreground">{t('roomSets.budget')}</span>
          <FilterChip active={!priceTier} onClick={() => setPriceTier('')}>All</FilterChip>
          {PRICE_TIERS.map((pt) => (
            <FilterChip key={pt} active={priceTier === pt} onClick={() => setPriceTier(priceTier === pt ? '' : pt)}>
              {SETS.find((x) => x.priceTier === pt)?.priceTierLabel || PRICE_TIER_LABELS[pt]}
            </FilterChip>
          ))}
        </div>
      </div>

      {/* Results count */}
      <p className="mb-3 text-sm text-muted-foreground">{filtered.length} {t('roomSets.setsFound')}</p>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((set) => <RoomSetCard key={set.id} set={set} onClick={() => navigate({ name: 'room-set', slug: set.slug })} />)}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          No room sets match your filters. Try clearing some filters.
        </div>
      )}

      {/* SEO footer */}
      <section className="mt-8 rounded-xl border border-border bg-secondary/30 p-5">
        <h2 className="mb-2 text-base font-bold text-foreground">Buy complete room sets in bulk from Delhi</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Hail Mary offers turnkey room packages for hotels, restaurants, homes, cafes and offices. Each set includes every item visible in the image — bed, mattress, lighting, rug, decor, cookware, furniture and more — with transparent per-item pricing and bulk savings. Buy a complete bedroom set, modular kitchen set, bathroom set, restaurant dining set, hotel lobby set or cafe seating set, delivered pan-India with integrated transport. Ideal for hotel owners, restaurant managers, architects, interior designers and bulk buyers.
        </p>
      </section>
    </div>
  )
}

function FilterChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${active ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/70'}`}
    >
      {children}
    </button>
  )
}

function RoomSetCard({ set, onClick }: { set: RoomSet; onClick: () => void }) {
  const { t } = useTranslation()
  const total = roomSetTotal(set)
  const Icon = ROOM_TYPE_ICONS[set.roomType] || Sofa
  return (
    <div
      onClick={onClick}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-xl border border-border bg-card transition-all hover:border-primary/40 hover:shadow-lg"
    >
      <div className="relative aspect-video overflow-hidden bg-muted">
        <img src={set.image} alt={set.name} className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
        <div className="absolute left-2 top-2 flex gap-1.5">
          <Badge className="bg-card/90 text-foreground backdrop-blur"><Icon className="mr-1 h-3 w-3" /> {set.roomTypeLabel}</Badge>
          <Badge className="bg-card/90 text-foreground backdrop-blur">{set.styleLabel}</Badge>
        </div>
        <div className="absolute bottom-2 right-2 rounded-lg bg-card/90 px-3 py-1.5 backdrop-blur">
          <span className="text-base font-bold text-foreground">{inr(total)}</span>
          <span className="ml-1 text-[10px] text-muted-foreground">/set</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">
        <h3 className="text-base font-bold leading-snug text-foreground group-hover:text-primary">{set.name}</h3>
        <p className="flex-1 text-xs text-muted-foreground line-clamp-2">{set.description}</p>
        <div className="mt-1 flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1"><Layers className="h-3 w-3" /> {set.items.length} items</span>
          <span className="flex items-center gap-1"><Ruler className="h-3 w-3" /> {set.roomSize}</span>
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xs font-medium text-brand-amber">{set.priceTierLabel || PRICE_TIER_LABELS[set.priceTier]}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-primary">{t('roomSets.viewDetails')} <ArrowRight className="h-3.5 w-3.5" /></span>
        </div>
      </div>
    </div>
  )
}

// ============================================================
// Detail view — full breakdown with add-to-cart
// ============================================================
function RoomSetDetail({ set }: { set: RoomSet }) {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const add = useCartStore((s) => s.add)
  const { t } = useTranslation()
  const total = roomSetTotal(set)
  const Icon = ROOM_TYPE_ICONS[set.roomType] || Sofa

  function addAllToCart() {
    set.items.forEach((item) => {
      add({
        productId: `${set.slug}-${item.name.slice(0, 20).replace(/\s+/g, '-')}`,
        name: `${item.name} (${set.name})`,
        image: set.image,
        unit: 'piece',
        qty: item.qty,
        pricePerUnit: item.price,
        moq: 1,
      })
    })
    toast.success(`Added all ${set.items.length} items from "${set.name}" to cart`)
  }

  function buyNow() {
    addAllToCart()
    navigate({ name: 'checkout' })
  }

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>

      {/* Hero image */}
      <div className="relative mb-5 overflow-hidden rounded-2xl border border-border bg-card">
        <div className="aspect-video">
          <img src={set.image} alt={set.name} className="h-full w-full object-cover" />
        </div>
        <div className="absolute left-3 top-3 flex gap-1.5">
          <Badge className="bg-card/90 text-foreground backdrop-blur"><Icon className="mr-1 h-3 w-3" /> {set.roomTypeLabel}</Badge>
          <Badge className="bg-card/90 text-foreground backdrop-blur">{set.styleLabel}</Badge>
          <Badge className="bg-card/90 text-brand-amber backdrop-blur">{set.priceTierLabel || PRICE_TIER_LABELS[set.priceTier]}</Badge>
        </div>
        <div className="absolute bottom-3 left-3 rounded-xl bg-card/95 p-4 shadow-lg backdrop-blur">
          <p className="text-xs text-muted-foreground">{t('roomSets.completeSetPrice')}</p>
          <p className="text-2xl font-bold text-foreground">{inr(total)}</p>
          <p className="text-[10px] text-muted-foreground">{set.items.length} {t('roomSets.itemsIncluded')}</p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-3">
        {/* Left — details */}
        <div className="md:col-span-2">
          <h1 className="text-2xl font-bold text-foreground">{set.name}</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{set.description}</p>

          {/* Designer note */}
          <div className="mt-4 rounded-xl border border-primary/20 bg-primary/5 p-4">
            <h2 className="mb-1 flex items-center gap-1.5 text-sm font-semibold text-primary">
              <Sparkles className="h-4 w-4" /> {t('roomSets.designerRec')}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">{set.designerNote}</p>
          </div>

          {/* Specs */}
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-border bg-card p-3">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Ruler className="h-3.5 w-3.5" /> {t('roomSets.recommendedRoomSize')}</p>
              <p className="mt-1 text-sm font-medium text-foreground">{set.roomSize}</p>
            </div>
            <div className="rounded-lg border border-border bg-card p-3">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {t('roomSets.suitableFor')}</p>
              <p className="mt-1 text-sm font-medium text-foreground capitalize">{set.suitableFor.join(', ')}</p>
            </div>
          </div>

          {/* Item breakdown */}
          <h2 className="mb-3 mt-6 flex items-center gap-2 text-lg font-bold text-foreground">
            <Layers className="h-5 w-5 text-primary" /> {t('roomSets.whatsIncluded')} ({set.items.length} items)
          </h2>
          <div className="space-y-2">
            {set.items.map((item, i) => (
              <div key={i} className="flex items-start gap-3 rounded-lg border border-border bg-card p-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-xs font-bold text-primary">{i + 1}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="text-[11px] text-muted-foreground">{item.category} · {item.role}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-foreground">{inr(item.price * item.qty)}</p>
                      <p className="text-[10px] text-muted-foreground">{item.qty} × {inr(item.price)}</p>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-muted-foreground">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right — pricing + CTAs (sticky) */}
        <div>
          <div className="sticky top-32 space-y-3">
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-3 text-sm font-semibold text-foreground">{t('roomSets.priceBreakdown')}</h3>
              <div className="space-y-1.5 text-sm">
                {set.items.map((item, i) => (
                  <div key={i} className="flex justify-between gap-2">
                    <span className="truncate text-muted-foreground">{item.name}</span>
                    <span className="font-medium text-foreground">{inr(item.price * item.qty)}</span>
                  </div>
                ))}
                <div className="my-2 h-px bg-border" />
                <div className="flex justify-between text-base">
                  <span className="font-semibold text-foreground">{t('roomSets.total')}</span>
                  <span className="font-bold text-primary">{inr(total)}</span>
                </div>
              </div>
              <p className="mt-2 rounded-md bg-brand-amber/10 px-2 py-1 text-[11px] text-brand-amber-foreground">
                <Tag className="mr-1 inline h-3 w-3" /> {t('roomSets.buyAsSetSave')}
              </p>
            </div>

            <Button className="w-full" onClick={addAllToCart}>
              <ShoppingCart className="mr-1.5 h-4 w-4" /> {t('roomSets.addSetToCart')}
            </Button>
            <Button variant="secondary" className="w-full" onClick={buyNow}>
              {t('roomSets.buySetNow')} <ArrowRight className="ml-1.5 h-4 w-4" />
            </Button>

            <div className="rounded-xl border border-border bg-card p-3 text-xs text-muted-foreground">
              <p className="flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> {t('roomSets.allItemsVerified')}</p>
              <p className="mt-1 flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> {t('roomSets.integratedDelivery')}</p>
              <p className="mt-1 flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> {t('roomSets.bulkPricingApplied')}</p>
            </div>

            {/* Related sets */}
            <div className="rounded-xl border border-border bg-card p-3">
              <p className="mb-2 text-xs font-semibold text-foreground">{t('roomSets.otherSets')}</p>
              <div className="space-y-1.5">
                {SETS.filter((s) => s.slug !== set.slug).slice(0, 3).map((s) => (
                  <button key={s.id} onClick={() => navigate({ name: 'room-set', slug: s.slug })} className="block w-full rounded-lg border border-border p-2 text-left transition-colors hover:border-primary/40">
                    <p className="text-xs font-medium text-foreground">{s.name}</p>
                    <p className="text-[10px] text-muted-foreground">{s.roomTypeLabel} · {inr(roomSetTotal(s))}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
