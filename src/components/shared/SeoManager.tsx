'use client'
import { useEffect } from 'react'
import { useNavStore, useLanguageStore } from '@/lib/store'
import { getSeo, getHomeKeywords, LOCALE, HREFLANG, useSeoOverrideStore } from '@/lib/seo'
import { LANGUAGES } from '@/lib/i18n'

const SITE_NAME = 'Hail Mary'
const SITE_URL = 'https://hailmary.example.com'

/**
 * SeoManager — client-side SEO engine.
 *
 * On every view or language change it rewrites the document head:
 * title, description, keywords, robots, author, copyright, geo tags,
 * Dublin Core tags, canonical + hreflang alternates for all six
 * languages, Open Graph (incl. og:locale + og:locale:alternate),
 * Twitter card tags, and a fresh JSON-LD structured data block.
 * It also keeps <html lang> and the ?lang= URL parameter in sync.
 */
export function SeoManager() {
  const view = useNavStore((s) => s.view)
  const lang = useLanguageStore((s) => s.language)
  const override = useSeoOverrideStore((s) => s.override)

  useEffect(() => {
    const { entry, noindex } = getSeo(view, lang)
    const title = override?.title || `${entry.title} | ${SITE_NAME}`
    const description = override?.description || entry.description
    const canonical = view.name === 'home' ? `${SITE_URL}/` : `${SITE_URL}/?view=${view.name}`
    const pageUrl = view.name === 'home'
      ? `${SITE_URL}/?lang=${lang}`
      : `${SITE_URL}/?view=${view.name}&lang=${lang}`

    // ---- html lang + document title ----
    document.documentElement.setAttribute('lang', lang)
    const applyTitle = () => {
      document.title = title
      const titleEl = document.head.querySelector('title')
      if (titleEl && titleEl.textContent !== title) titleEl.textContent = title
    }
    applyTitle()
    // Next.js hydration may restore the server-rendered <title> after us —
    // guard with an observer for a few seconds to win the race.
    const titleGuard = new MutationObserver(() => {
      if (document.title !== title) applyTitle()
    })
    titleGuard.observe(document.head, { subtree: true, childList: true, characterData: true })
    const guardTimer = window.setTimeout(() => titleGuard.disconnect(), 5000)

    // ---- URL ?lang= parameter ----
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('lang', lang)
      window.history.replaceState(null, '', url.toString())
    } catch { /* noop */ }

    const upsertMeta = (selector: string, attrs: Record<string, string>, content: string) => {
      let el = document.head.querySelector<HTMLMetaElement>(selector)
      if (!el) {
        el = document.createElement('meta')
        for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v)
        document.head.appendChild(el)
      }
      el.setAttribute('content', content)
    }

    // ---- basic meta ----
    upsertMeta('meta[name="description"]', { name: 'description' }, description)
    upsertMeta(
      'meta[name="keywords"]',
      { name: 'keywords' },
      [...getHomeKeywords(lang), ...(view.name !== 'home' ? [entry.title] : [])].join(', ')
    )
    upsertMeta('meta[name="robots"]', { name: 'robots' }, noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1')
    upsertMeta('meta[name="googlebot"]', { name: 'googlebot' }, noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('meta[name="bingbot"]', { name: 'bingbot' }, noindex ? 'noindex, nofollow' : 'index, follow')
    upsertMeta('meta[name="author"]', { name: 'author' }, 'Hail Mary Technologies Pvt. Ltd.')
    upsertMeta('meta[name="copyright"]', { name: 'copyright' }, `© ${new Date().getFullYear()} Hail Mary Technologies Pvt. Ltd.`)
    upsertMeta('meta[name="publisher"]', { name: 'publisher' }, 'Hail Mary Technologies Pvt. Ltd.')
    upsertMeta('meta[name="rating"]', { name: 'rating' }, 'general')
    upsertMeta('meta[name="distribution"]', { name: 'distribution' }, 'global')
    upsertMeta('meta[name="revisit-after"]', { name: 'revisit-after' }, '7 days')
    upsertMeta('meta[name="language"]', { name: 'language' }, lang)
    upsertMeta('meta[name="target"]', { name: 'target' }, 'wholesale buyers, India')
    upsertMeta('meta[name="category"]', { name: 'category' }, 'wholesale B2B marketplace')
    upsertMeta('meta[name="coverage"]', { name: 'coverage' }, 'India, worldwide delivery from Delhi')

    // ---- geo tags (Delhi HQ) ----
    upsertMeta('meta[name="geo.region"]', { name: 'geo.region' }, 'IN-DL')
    upsertMeta('meta[name="geo.placename"]', { name: 'geo.placename' }, 'New Delhi, Delhi, India')
    upsertMeta('meta[name="geo.position"]', { name: 'geo.position' }, '28.6139;77.2090')
    upsertMeta('meta[name="ICBM"]', { name: 'ICBM' }, '28.6139, 77.2090')

    // ---- Dublin Core ----
    upsertMeta('meta[name="DC.title"]', { name: 'DC.title' }, title)
    upsertMeta('meta[name="DC.description"]', { name: 'DC.description' }, description)
    upsertMeta('meta[name="DC.subject"]', { name: 'DC.subject' }, 'wholesale, bulk buying, Delhi markets, B2B')
    upsertMeta('meta[name="DC.language"]', { name: 'DC.language' }, LOCALE[lang] || lang)
    upsertMeta('meta[name="DC.coverage"]', { name: 'DC.coverage' }, 'India')
    upsertMeta('meta[name="DC.creator"]', { name: 'DC.creator' }, 'Hail Mary Technologies Pvt. Ltd.')
    upsertMeta('meta[name="DC.publisher"]', { name: 'DC.publisher' }, 'Hail Mary Technologies Pvt. Ltd.')
    upsertMeta('meta[name="DC.format"]', { name: 'DC.format' }, 'text/html')

    // ---- Open Graph ----
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, title)
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, description)
    upsertMeta('meta[property="og:site_name"]', { property: 'og:site_name' }, SITE_NAME)
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, 'website')
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, pageUrl)
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, `${SITE_URL}/hero/bedroom-hero.png`)
    upsertMeta('meta[property="og:image:alt"]', { property: 'og:image:alt' }, entry.title)
    upsertMeta('meta[property="og:locale"]', { property: 'og:locale' }, LOCALE[lang] || 'en_IN')
    LANGUAGES.forEach((l) => {
      if (l.code === lang) return
      upsertMeta(`meta[property="og:locale:alternate"][data-lang="${l.code}"]`, { property: 'og:locale:alternate', 'data-lang': l.code }, LOCALE[l.code] || l.code)
    })

    // ---- Twitter card ----
    upsertMeta('meta[name="twitter:card"]', { name: 'twitter:card' }, 'summary_large_image')
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, title)
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, description)
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, `${SITE_URL}/hero/bedroom-hero.png`)
    upsertMeta('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt' }, entry.title)

    // ---- canonical + hreflang alternates ----
    const upsertLink = (selector: string, rel: string, href: string, hreflang?: string) => {
      let el = document.head.querySelector<HTMLLinkElement>(selector)
      if (!el) {
        el = document.createElement('link')
        el.setAttribute('rel', rel)
        if (hreflang) el.setAttribute('hreflang', hreflang)
        document.head.appendChild(el)
      }
      el.setAttribute('href', href)
    }
    upsertLink('link[rel="canonical"]', 'canonical', canonical)
    LANGUAGES.forEach((l) => {
      const href = view.name === 'home' ? `${SITE_URL}/?lang=${l.code}` : `${SITE_URL}/?view=${view.name}&lang=${l.code}`
      upsertLink(`link[rel="alternate"][hreflang="${HREFLANG[l.code]}"]`, 'alternate', href, HREFLANG[l.code])
    })

    // ---- JSON-LD (Organization + WebPage + Breadcrumb) ----
    const jsonLd = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#org`,
          name: 'Hail Mary',
          url: SITE_URL,
          logo: `${SITE_URL}/logo.svg`,
          description: 'Organised wholesale marketplace connecting bulk buyers across India with verified Delhi wholesalers.',
          address: { '@type': 'PostalAddress', addressLocality: 'New Delhi', addressRegion: 'Delhi', addressCountry: 'IN' },
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#site`,
          name: SITE_NAME,
          url: SITE_URL,
          inLanguage: LOCALE[lang] || 'en_IN',
          potentialAction: {
            '@type': 'SearchAction',
            target: `${SITE_URL}/?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
        {
          '@type': 'WebPage',
          name: title,
          description,
          url: pageUrl,
          inLanguage: LOCALE[lang] || 'en_IN',
          isPartOf: { '@id': `${SITE_URL}/#site` },
          breadcrumb: {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              ...(view.name !== 'home'
                ? [{ '@type': 'ListItem', position: 2, name: entry.title, item: pageUrl }]
                : []),
            ],
          },
        },
      ],
    }
    let ldEl = document.getElementById('dynamic-jsonld') as HTMLScriptElement | null
    if (!ldEl) {
      ldEl = document.createElement('script')
      ldEl.id = 'dynamic-jsonld'
      ldEl.type = 'application/ld+json'
      document.head.appendChild(ldEl)
    }
    ldEl.textContent = JSON.stringify(jsonLd)

    return () => {
      titleGuard.disconnect()
      window.clearTimeout(guardTimer)
    }
  }, [view, lang, override])

  return null
}
