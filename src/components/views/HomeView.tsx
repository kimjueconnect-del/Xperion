'use client'
import { useQuery } from '@tanstack/react-query'
import { useTheme } from 'next-themes'
import { apiClient } from '@/lib/api'
import { useUIStore, useNavStore, useRecentStore, useTranslation } from '@/lib/store'
import { ProductCard } from '@/components/shared/ProductCard'
import { SponsoredAd } from '@/components/shared/SponsoredAd'
import { StatsBanner } from '@/components/shared/StatsBanner'
import { RoomSetsPromo } from '@/components/shared/RoomSetsPromo'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { useState, useEffect, useMemo } from 'react'
import { inr } from '@/lib/format'
import { Truck, ShieldCheck, Tag, MapPin, ArrowRight, PackageCheck, Layers, Building2 } from 'lucide-react'
import {
  SplitText, ShinyText, GradientText, CountUp, RotatingText, TrueFocus, DecryptedText,
  StarBorder, SpotlightCard, DotGrid,
} from '@/components/reactbits'

const CATEGORY_ICONS: Record<string, string> = {
  'Furniture': 'Sofa',
  'Lighting & Electrical': 'Lightbulb',
  'Home Decor': 'Frame',
  'Kitchen & Cookware': 'CookingPot',
  'Building & Hardware': 'Hammer',
}

// Brand palette used across the React Bits pieces.
const EMERALD = '#1f6b52'
const AMBER = '#d9a13b'

export function HomeView() {
  const { query, category, setCategory, sort, setSort, scrollSignal, triggerScroll } = useUIStore()
  const navigate = useNavStore((s) => s.navigate)
  const recentIds = useRecentStore((s) => s.ids)
  const { t } = useTranslation()
  const { resolvedTheme } = useTheme()
  const [page, setPage] = useState(1)

  // Scroll to the product grid whenever the scroll signal fires (category
  // clicks from the header, mobile menu, or shop-by-category section).
  useEffect(() => {
    if (scrollSignal > 0) {
      const tid = setTimeout(() => {
        document.getElementById('product-grid')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 80)
      return () => clearTimeout(tid)
    }
  }, [scrollSignal])

  const productsQ = useQuery({
    queryKey: ['products', { q: query, category, sort, page }],
    queryFn: () => apiClient.products({ q: query, category, sort, page, limit: 12 }),
  })
  const dealsQ = useQuery({ queryKey: ['deals', 'featured'], queryFn: () => apiClient.deals(true) })
  const marketsQ = useQuery({ queryKey: ['markets'], queryFn: () => apiClient.markets() })
  const activeMarket = marketsQ.data?.items?.find((m) => m.active)
  // Recently viewed — fetch the first page and filter to the user's recent IDs.
  const recentQ = useQuery({
    queryKey: ['products', { recent: true, limit: 40 }],
    queryFn: () => apiClient.products({ limit: 40 }),
    enabled: recentIds.length > 0,
  })
  const recentItems = recentQ.data?.items?.filter((p) => recentIds.includes(p.id)).sort((a, b) => recentIds.indexOf(a.id) - recentIds.indexOf(b.id)).slice(0, 6) || []

  const audiences = useMemo(() => (t('home.audiences') || '').split('|').filter(Boolean), [t])
  const gridHeading = query ? `Results for "${query}"` : category ? category : t('home.allProducts')

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 md:px-6 md:py-6">
      {/* ================= Hero — a real scene from the Delhi wholesale world =================
          (unslop pass 8: real product imagery replaces the animated background blob —
          the eased scrim keeps the headline on calm, readable space) */}
      <section className="relative mb-6 overflow-hidden rounded-2xl border border-border">
        <picture className="absolute inset-0">
          <source srcSet="/hero/bedroom-hero.webp" type="image/webp" />
          <img
            src="/hero/bedroom-hero.png"
            alt="Complete bedroom setup — wholesale furniture from Delhi markets"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </picture>
        <div className="hero-scrim-x absolute inset-0" aria-hidden="true" />
        <div className="hero-scrim-y absolute inset-0 md:hidden" aria-hidden="true" />
        <div className="relative z-10 flex min-h-[420px] max-w-2xl flex-col justify-center gap-3 p-6 py-10 text-primary-foreground md:min-h-[460px] md:p-10">
          <Badge variant="secondary" className="w-fit gap-1.5 border-white/20 bg-white/10 text-white backdrop-blur">
            <MapPin className="h-3 w-3 text-amber-300" /> {activeMarket?.name || t('home.heroBadge')}
          </Badge>
          <SplitText
            tag="h1"
            text={t('home.heroTitle')}
            splitType="words"
            trigger="load"
            delay={40}
            duration={0.9}
            textAlign="left"
            className="text-2xl font-bold leading-tight tracking-tight md:text-4xl"
            color="#ffffff"
          />
          <div className="flex flex-wrap items-center gap-x-2 text-sm font-medium md:text-base">
            <span className="text-white/85">{t('home.audienceLine')}</span>
            <RotatingText
              texts={audiences}
              highlight
              highlightColor={AMBER}
              rotationInterval={2200}
              effect="slide"
              splitBy="characters"
              mainClassName="font-bold"
            />
          </div>
          <p className="max-w-xl text-sm text-white/80 md:text-base">
            {t('home.heroDesc')}
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-1">
            <StarBorder
              as="button"
              onClick={triggerScroll}
              color={AMBER}
              backgroundColor={EMERALD}
              textColor="#ffffff"
              thickness={1.5}
              glow={0.5}
              duration={5}
              radius={12}
              className="!px-6 !py-3 text-sm font-semibold"
            >
              <ShinyText
                text={t('home.browseProducts')}
                color="rgba(255,255,255,0.85)"
                shineColor="#ffffff"
                speed={3}
              />
              <ArrowRight className="ml-1 h-4 w-4" />
            </StarBorder>
            <Button
              variant="outline"
              onClick={() => navigate({ name: 'deals' })}
              className="gap-1.5 border-white/30 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              <Tag className="h-4 w-4" /> {t('home.todaysDeals')}
            </Button>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-white/75">
            <ShieldCheck className="h-3.5 w-3.5 text-amber-300" />
            Verified vendors, quality-checked goods, pan-India delivery
          </div>
        </div>
      </section>

      {/* ================= Trust badges — SpotlightCard hover glow ================= */}
      <section className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          { icon: ShieldCheck, title: t('home.trust.verifiedVendors'), desc: t('home.trust.verifiedDesc') },
          { icon: Truck, title: t('home.trust.integratedTransport'), desc: t('home.trust.transportDesc') },
          { icon: PackageCheck, title: t('home.trust.bulkPricing'), desc: t('home.trust.bulkDesc') },
          { icon: MapPin, title: t('home.trust.panIndia'), desc: t('home.trust.panIndiaDesc') },
        ].map((b) => (
          <SpotlightCard
            key={b.title}
            theme={resolvedTheme === 'dark' ? 'dark' : 'light'}
            spotlightColor={resolvedTheme === 'dark' ? 'rgba(217, 161, 59, 0.22)' : 'rgba(31, 107, 82, 0.16)'}
            style={{
              padding: '0.75rem',
              borderRadius: '0.75rem',
              '--spotlight-card-surface': 'var(--card)',
            }}
            className="flex items-start gap-2.5 border border-border"
          >
            <div className="rounded-lg bg-primary/10 p-2">
              <b.icon className="h-4 w-4 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">{b.title}</p>
              <p className="text-xs text-muted-foreground">{b.desc}</p>
            </div>
          </SpotlightCard>
        ))}
      </section>

      {/* ================= Stats banner — CountUp ================= */}
      <StatsBanner />

      {/* Sponsored ad */}
      <SponsoredAd />

      {/* ================= Deals strip — TrueFocus heading ================= */}
      {dealsQ.data && dealsQ.data.items.length > 0 && (
        <section className="mb-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
              <Tag className="h-5 w-5 text-brand-amber" />
              <TrueFocus
                sentence={t('home.featuredDeals')}
                borderColor={AMBER}
                highlightColor={AMBER}
                animationDuration={0.5}
                pauseBetweenAnimations={2}
              />
            </h2>
            <Button variant="link" className="h-auto p-0 text-sm" onClick={() => navigate({ name: 'deals' })}>
              {t('home.viewAll')} <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {dealsQ.data.items.slice(0, 6).map((d) => (
              <button
                key={d.id}
                onClick={() => navigate({ name: 'product', productId: d.product.id })}
                className="group relative w-40 shrink-0 overflow-hidden rounded-xl border border-border bg-card text-left transition-shadow hover:shadow-md md:w-48"
              >
                <div className="relative aspect-square overflow-hidden bg-muted">
                  <img src={d.product.images[0] || '/logo.svg'} alt={d.product.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
                  <span className="absolute left-2 top-2 rounded-md bg-brand-amber px-1.5 py-0.5 text-xs font-bold">-{Math.round(d.discountPct)}%</span>
                </div>
                <div className="p-2.5">
                  <p className="line-clamp-1 text-xs font-medium text-foreground">{d.product.name}</p>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-sm font-bold text-foreground">{inr(d.product.pricePerUnit * (1 - d.discountPct / 100))}</span>
                    <span className="text-[10px] text-muted-foreground line-through">{inr(d.product.pricePerUnit)}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Room Sets promo */}
      <RoomSetsPromo />

      {/* ================= Categories quick links — DotGrid interactive background ================= */}
      <section className="relative mb-6 overflow-hidden rounded-2xl border border-border bg-card">
        <DotGrid
          className="absolute inset-0"
          dotSize={2.4}
          gap={22}
          baseColor={resolvedTheme === 'dark' ? 'rgba(217, 161, 59, 0.35)' : 'rgba(31, 107, 82, 0.30)'}
          activeColor={resolvedTheme === 'dark' ? '#d9a13b' : '#1f6b52'}
          proximity={130}
          shockRadius={260}
          glow={0.4}
          fade={0.35}
        />
        <div className="relative z-10 p-4 md:p-6">
          <div className="mb-3 flex items-center gap-2">
            <Layers className="h-5 w-5 text-primary" />
            <GradientText
              colors={[EMERALD, AMBER, EMERALD]}
              animationSpeed={6}
              className="text-lg font-bold"
            >
              {t('home.shopByCategory')}
            </GradientText>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
            {[
              { name: 'Furniture', label: 'Furniture' },
              { name: 'Lighting & Electrical', label: 'Lighting' },
              { name: 'Home Decor', label: 'Decor' },
              { name: 'Kitchen & Cookware', label: 'Kitchen' },
              { name: 'Building & Hardware', label: 'Hardware' },
            ].map((c) => (
              <button
                key={c.name}
                onClick={() => { setCategory(c.name); triggerScroll() }}
                className={`flex flex-col items-center gap-1.5 rounded-xl border p-3 text-center transition-colors ${category === c.name ? 'border-primary bg-primary/5' : 'border-border bg-card hover:border-primary/40'}`}
              >
                <div className="rounded-lg bg-secondary p-2">
                  <Building2 className="h-4 w-4 text-foreground" />
                </div>
                <span className="text-xs font-medium text-foreground">{c.label}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================= Product grid — DecryptedText heading ================= */}
      <section id="product-grid" className="scroll-mt-32">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-foreground">
              <DecryptedText
                text={gridHeading}
                animateOn="view"
                speed={60}
                maxIterations={8}
                sequential
                revealDirection="start"
              />
            </h2>
            {productsQ.data && <span className="text-sm text-muted-foreground">({productsQ.data.total})</span>}
          </div>
          <div className="flex items-center gap-2">
            <Select value={sort} onValueChange={setSort}>
              <SelectTrigger className="h-9 w-[150px]"><SelectValue placeholder="Sort" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="popular">Popularity</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {productsQ.isLoading ? (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-border bg-card p-3">
                <Skeleton className="aspect-square w-full rounded-lg" />
                <Skeleton className="mt-2 h-4 w-3/4" />
                <Skeleton className="mt-2 h-4 w-1/2" />
                <Skeleton className="mt-2 h-8 w-full" />
              </div>
            ))}
          </div>
        ) : productsQ.data && productsQ.data.items.length > 0 ? (
          <>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
              {productsQ.data.items.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
            {productsQ.data.pages > 1 && (
              <div className="mt-6 flex items-center justify-center gap-2">
                <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>{t('common.previous')}</Button>
                <span className="text-sm text-muted-foreground">{t('common.page')} {page} {t('common.of')} {productsQ.data.pages}</span>
                <Button variant="outline" size="sm" disabled={page >= productsQ.data.pages} onClick={() => setPage((p) => p + 1)}>{t('common.next')}</Button>
              </div>
            )}
          </>
        ) : (
          <div className="rounded-xl border border-dashed border-border p-10 text-center">
            <p className="text-sm text-muted-foreground">{t('common.noResults')}</p>
            <Button variant="link" onClick={() => { useUIStore.getState().setQuery(''); setCategory('') }}>{t('common.clearFilters')}</Button>
          </div>
        )}
      </section>

      {/* Recently viewed */}
      {recentItems.length > 0 && (
        <section className="mt-8">
          <h2 className="mb-3 text-lg font-bold text-foreground">{t('home.recentlyViewed')}</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
            {recentItems.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
