'use client'
import { useNavStore, useTranslation } from '@/lib/store'
import { ArrowRight } from 'lucide-react'
import { CountUp } from '@/components/reactbits'

/**
 * StatsBanner — platform metrics shown on the home page.
 * (unslop details pass: stat cards are numbers — a label, a big figure and a
 * comparison line. No filler icons; figures use tabular-nums so they don't
 * jitter while CountUp animates them.)
 */
export function StatsBanner() {
  const navigate = useNavStore((s) => s.navigate)
  const { t } = useTranslation()
  const stats = [
    { value: 10000, suffix: '+', label: t('stats.customersServed') },
    { value: 16000, suffix: '+', label: t('stats.ordersDelivered') },
    { value: 500, suffix: '+', label: t('stats.verifiedVendors') },
    { value: 28, suffix: '', label: t('stats.transportPartners') },
  ]
  return (
    <section className="mb-6 overflow-hidden rounded-2xl border border-border bg-card">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="flex flex-col gap-1 p-5 text-center md:py-6">
            <p className="text-2xl font-semibold tracking-tight text-foreground nums md:text-3xl">
              <CountUp
                from={0}
                to={s.value}
                duration={2}
                separator=","
                suffix={s.suffix}
              />
            </p>
            <p className="text-xs text-muted-foreground md:text-sm">{s.label}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center justify-between gap-2 border-t border-border px-5 py-3">
        <p className="text-sm text-muted-foreground">Trusted by hotels, restaurants, architects and designers across India.</p>
        <button
          onClick={() => navigate({ name: 'testimonials' })}
          className="inline-flex shrink-0 items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-primary transition-colors hover:bg-primary/10"
        >
          {t('stats.readReviews')} <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  )
}
