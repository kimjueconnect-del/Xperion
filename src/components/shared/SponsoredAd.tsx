'use client'
import { useNavStore, useTranslation } from '@/lib/store'
import { Megaphone, ArrowRight, ShieldCheck } from 'lucide-react'

/**
 * SponsoredAd — a promotional banner displayed on the home page.
 * This is the "example ad" — it promotes the platform's own RFQ service,
 * which is the most relevant ad for a B2B wholesale marketplace.
 * Marked clearly as "Sponsored" per advertising transparency norms.
 */
export function SponsoredAd() {
  const navigate = useNavStore((s) => s.navigate)
  const { t } = useTranslation()
  return (
    <section className="mb-6">
      <div className="overflow-hidden rounded-2xl border border-border bg-card">
        <div className="grid gap-0 md:grid-cols-5">
          {/* Left — ad content */}
          <div className="flex flex-col justify-center gap-3 p-5 md:col-span-3 md:p-6">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-md bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground">
                <Megaphone className="h-3 w-3" /> {t('ad.sponsored')}
              </span>
              <span className="text-[11px] text-muted-foreground">Hail Mary Services</span>
            </div>
            <h2 className="text-lg font-bold leading-tight text-foreground md:text-xl">
              {t('ad.title')}
            </h2>
            <p className="text-sm text-muted-foreground">
              {t('ad.desc')}
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => navigate({ name: 'rfq' })}
                className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-[1.02]"
              >
                {t('ad.postRequirement')} <ArrowRight className="h-4 w-4" />
              </button>
              <span className="inline-flex items-center gap-1.5 self-center text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" /> {t('ad.freeForBuyers')}
              </span>
            </div>
          </div>
          {/* Right — visual */}
          <div className="relative min-h-[140px] bg-primary/5 md:col-span-2">
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="grid w-full max-w-xs grid-cols-3 gap-2">
                {[
                  { label: '200', unit: 'chairs', cat: 'Furniture' },
                  { label: '500', unit: 'LED panels', cat: 'Electrical' },
                  { label: '1k', unit: 'utensil sets', cat: 'Kitchen' },
                ].map((s) => (
                  <div key={s.unit} className="rounded-lg border border-border bg-card p-2 text-center">
                    <p className="text-base font-bold text-primary">{s.label}</p>
                    <p className="text-[10px] text-muted-foreground">{s.unit}</p>
                    <p className="mt-0.5 text-[9px] text-muted-foreground/70">{s.cat}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
