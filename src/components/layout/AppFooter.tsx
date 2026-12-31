'use client'
import { useNavStore, useTranslation } from '@/lib/store'
import { Logo } from '@/components/shared/Logo'
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from 'lucide-react'

/**
 * AppFooter — deep forest-green footer (reference design).
 *
 * Structure per the reference image:
 *   1. Big CTA headline — "Get in touch" style display text with a contact line
 *   2. Four columns — brand + tagline, then three link groups
 *   3. Bottom bar — darker green (#053624 in the reference) with legal links
 *
 * The marquee strip is gone entirely (removed, not relocated).
 */
export function AppFooter() {
  const navigate = useNavStore((s) => s.navigate)
  const { t } = useTranslation()

  const cols: { title: string; links: { label: string; onClick: () => void }[] }[] = [
    {
      title: t('footer.sellWithUs'),
      links: [
        { label: t('footer.vendorLogin'), onClick: () => navigate({ name: 'login' }) },
        { label: t('footer.transportLogin'), onClick: () => navigate({ name: 'login' }) },
        { label: t('footer.salesLogin'), onClick: () => navigate({ name: 'login' }) },
      ],
    },
    {
      title: t('footer.company'),
      links: [
        { label: t('footer.aboutHailMary'), onClick: () => navigate({ name: 'about' }) },
        { label: t('footer.roomSets'), onClick: () => navigate({ name: 'room-sets' }) },
        { label: t('footer.marketsGuide'), onClick: () => navigate({ name: 'markets-guide' }) },
        { label: t('footer.blogNews'), onClick: () => navigate({ name: 'blog' }) },
        { label: t('footer.academy'), onClick: () => navigate({ name: 'academy' }) },
        { label: t('footer.reviewsTestimonials'), onClick: () => navigate({ name: 'testimonials' }) },
        { label: t('footer.todaysDeals'), onClick: () => navigate({ name: 'deals' }) },
      ],
    },
    {
      title: t('footer.legal'),
      links: [
        { label: t('footer.terms'), onClick: () => navigate({ name: 'legal', doc: 'terms' }) },
        { label: t('footer.privacy'), onClick: () => navigate({ name: 'legal', doc: 'privacy' }) },
        { label: t('footer.ipProtection'), onClick: () => navigate({ name: 'legal', doc: 'ip' }) },
        { label: t('footer.refundPolicy'), onClick: () => navigate({ name: 'legal', doc: 'refund' }) },
      ],
    },
  ]

  return (
    <footer className="footer-scene mt-auto">
      {/* ---- 1. Big CTA headline area (reference top band) ---- */}
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-14 md:pt-20">
        <h2 className="max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.02em] text-white md:text-6xl">
          {t('footer.ctaHeadline')}
        </h2>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center">
          <a
            href="mailto:grievance@hailmary.com"
            className="inline-flex items-center gap-2 text-sm font-medium text-white/90 transition-colors hover:text-white"
          >
            <Mail className="h-4 w-4 text-sage" /> grievance@hailmary.com
          </a>
          <span className="hidden h-4 w-px bg-white/20 sm:block" aria-hidden="true" />
          <span className="inline-flex items-center gap-2 text-sm text-white/70">
            <MapPin className="h-4 w-4 text-sage" /> {t('footer.ctaLocation')}
          </span>
        </div>
      </div>

      {/* ---- 2. Link columns ---- */}
      <div className="mx-auto max-w-7xl px-6 pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
          <div
            className="col-span-2 md:col-span-1"
            style={{ '--foreground': '#ffffff', '--primary': '#ffffff' } as React.CSSProperties}
          >
            <Logo />
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-white/60">{t('footer.tagline')}</p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-white/10 px-2.5 py-1 text-xs font-medium text-white/90">
              <ShieldCheck className="h-3.5 w-3.5" /> {t('footer.verifiedVendors')}
            </div>
          </div>

          {cols.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4 className="mb-4 text-xs font-medium uppercase tracking-wider text-white/40">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <button
                      onClick={l.onClick}
                      className="text-sm text-white/70 transition-colors duration-200 hover:text-white"
                    >
                      {l.label}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      {/* ---- 3. Bottom bar (darker green, reference #053624) ---- */}
      <div className="border-t border-white/[0.07] bg-[#0a2e1f]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-5 text-xs text-white/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Hail Mary Technologies Pvt. Ltd. {t('footer.rights')}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <button onClick={() => navigate({ name: 'legal', doc: 'terms' })} className="transition-colors hover:text-white/80">{t('footer.terms')}</button>
            <button onClick={() => navigate({ name: 'legal', doc: 'privacy' })} className="transition-colors hover:text-white/80">{t('footer.privacy')}</button>
            <button onClick={() => navigate({ name: 'legal', doc: 'refund' })} className="transition-colors hover:text-white/80">{t('footer.refundPolicy')}</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
