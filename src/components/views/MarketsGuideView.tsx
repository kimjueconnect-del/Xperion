'use client'
import { useState } from 'react'
import { DELHI_MARKETS } from '@/lib/marketsData'
import { useContentT } from '@/lib/store'
import { useNavStore, useTranslation } from '@/lib/store'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, MapPin, Search, Building2, Package, ArrowRight } from 'lucide-react'
import { GradientText } from '@/components/reactbits'

const CUSTOMER_LABELS: Record<string, string> = {
  hotel: 'Hotels', restaurant: 'Restaurants', architect: 'Architects',
  interior_designer: 'Interior Designers', exterior_designer: 'Exterior Designers', individual: 'Bulk Buyers',
}

export function MarketsGuideView() {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<string>('')

  const { bundle } = useContentT()
  const MARKETS = (bundle.markets.length ? bundle.markets : DELHI_MARKETS) as typeof DELHI_MARKETS
  const filtered = MARKETS.filter((m) => {
    const matchesQuery = !query || m.name.toLowerCase().includes(query.toLowerCase()) || m.famousFor.toLowerCase().includes(query.toLowerCase()) || m.products.some((p) => p.toLowerCase().includes(query.toLowerCase()))
    const matchesFilter = !filter || m.bestFor.includes(filter)
    return matchesQuery && matchesFilter
  })

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>
      <div className="mb-2 flex items-center gap-2">
        <MapPin className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">
          <GradientText colors={['#1f6b52', '#d9a13b', '#1f6b52']} animationSpeed={7}>
            {t('marketsGuide.title')}
          </GradientText>
        </h1>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">
        {t('marketsGuide.desc')}
      </p>

      {/* Search + filter */}
      <div className="mb-5 flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-48">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('marketsGuide.searchPlaceholder')} className="pl-10" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {['', 'hotel', 'restaurant', 'architect', 'interior_designer', 'individual'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${filter === f ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
            >
              {f ? CUSTOMER_LABELS[f] : t('marketsGuide.allMarkets')}
            </button>
          ))}
        </div>
      </div>

      {/* Market cards */}
      <div className="space-y-4">
        {filtered.map((m) => (
          <article key={m.name} className="rounded-xl border border-border bg-card p-5">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-foreground">{m.name}</h2>
                <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" /> {m.area}</p>
              </div>
              <div className="flex flex-wrap gap-1">
                {m.bestFor.map((b) => (
                  <Badge key={b} variant="secondary" className="text-[10px]">{CUSTOMER_LABELS[b]}</Badge>
                ))}
              </div>
            </div>
            <p className="mt-2 text-sm font-medium text-primary">{m.famousFor}</p>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{m.description}</p>

            <div className="mt-3">
              <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <Package className="h-3.5 w-3.5" /> {t('marketsGuide.productsAvailable')}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {m.products.map((p) => (
                  <span key={p} className="rounded-md border border-border bg-secondary/40 px-2 py-1 text-xs text-foreground">{p}</span>
                ))}
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3">
              <div className="flex flex-wrap gap-1">
                {m.seoKeywords.slice(0, 3).map((k) => (
                  <span key={k} className="text-[10px] text-muted-foreground/70">#{k.replace(/\s+/g, '')}</span>
                ))}
              </div>
              <button
                onClick={() => navigate({ name: 'home' })}
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                {t('marketsGuide.sourceFrom')} {m.name} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">
          {t('marketsGuide.noMarkets')}
        </div>
      )}

      {/* SEO footer block */}
      <section className="mt-8 rounded-xl border border-border bg-secondary/30 p-5">
        <h2 className="mb-2 text-base font-bold text-foreground">Buy bulk from Delhi&apos;s biggest wholesale markets</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Hail Mary sources from every major Delhi wholesale market — <strong>Sadar Bazaar</strong> for toys, jewellery and decor;
          <strong> Chawri Bazaar</strong> for brass hardware, sanitary ware and electricals; <strong>Gaffar Market</strong> for mobile phones and electronics;
          <strong> Seelampur</strong> for LED lights and lighting solutions; <strong>Kirti Nagar</strong> for furniture and plywood;
          <strong> Nehru Place</strong> for IT hardware and computers; <strong>Gandhi Nagar</strong> for garments and fabrics;
          <strong> Lajpat Nagar</strong> for home furnishings and bridal wear; <strong>Shahdara</strong> for steel utensils and household goods;
          and the <strong>Welcome / Chandni Chowk</strong> belt for fabrics, spices and wedding wear.
          Buy bulk furniture for restaurants, hotels, shops and factories — delivered pan-India with integrated transport.
        </p>
      </section>
    </div>
  )
}
