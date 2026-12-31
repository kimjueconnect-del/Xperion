// ============================================================
// contentT — full-content translation layer.
// Serves translated product names/descriptions, blog articles,
// legal documents, markets, room sets, testimonials and academy
// modules for hi/mr/ta/te/bn, falling back to the source data
// for English or missing entries.
//
// Language bundles are loaded lazily (dynamic import) and cached,
// so the app compiles and runs even while only some language files
// exist — missing ones simply fall back to English.
// ============================================================
import { useLanguageStore } from '@/lib/store'
import { create } from 'zustand'
import type { Language } from '@/lib/i18n'

// English sources — always present.
import productsEn from '@/i18n-content/products.json'
import blogsEn from '@/i18n-content/blogs.json'
import legalEn from '@/i18n-content/legal.json'
import marketsEn from '@/i18n-content/markets.json'
import roomsetsEn from '@/i18n-content/roomsets.json'
import testimonialsEn from '@/i18n-content/testimonials.json'
import academyEn from '@/i18n-content/academy.json'

export type ContentBundle = {
  products: any[]
  blogs: any[]
  legal: Record<string, any>
  markets: any[]
  roomsets: any[]
  testimonials: any[]
  academy: any[]
}

const EN: ContentBundle = {
  products: productsEn as any[],
  blogs: blogsEn as any[],
  legal: legalEn as any,
  markets: marketsEn as any[],
  roomsets: roomsetsEn as any[],
  testimonials: testimonialsEn as any[],
  academy: academyEn as any[],
}

// ------------------------------------------------------------
// Lazy per-language loader — each file resolves independently,
// a failed resolve falls back to the English set for that part.
// ------------------------------------------------------------
const FILES = ['products', 'blogs', 'legal', 'markets', 'roomsets', 'testimonials', 'academy'] as const
type FileKey = (typeof FILES)[number]

const cache: Partial<Record<Language, ContentBundle>> = {}

// Version signal — bumped each time a bundle finishes loading so
// useContentT subscribers re-render with the fresh bundle.
interface ContentReadyState { version: number; bump: () => void }
const useContentReady = create<ContentReadyState>((set) => ({
  version: 0,
  bump: () => set((s) => ({ version: s.version + 1 })),
}))

async function loadBundle(lang: Language): Promise<ContentBundle> {
  if (lang === 'en') return EN
  const hit = cache[lang]
  if (hit) return hit

  const parts = await Promise.all(
    FILES.map(async (f) => {
      try {
        const mod = await import(`@/i18n-content/${lang}/${f}.json`)
        return mod.default as any
      } catch {
        return (EN as Record<string, any>)[f]
      }
    })
  )
  const bundle: ContentBundle = {
    products: parts[0], blogs: parts[1], legal: parts[2], markets: parts[3],
    roomsets: parts[4], testimonials: parts[5], academy: parts[6],
  }
  cache[lang] = bundle
  useContentReady.getState().bump()
  return bundle
}

/** Synchronous English-or-cached lookup; kicks off async load for the lang. */
function getBundleSync(lang: Language): ContentBundle {
  if (lang === 'en') return EN
  return cache[lang] || EN
}

// Preload the active language on first hook use (browser only) — must NOT
// run at module scope: contentT imports from store.ts, which re-exports
// from this file, so a module-level access would hit the circular-import
// "Cannot access before initialization" trap.
const ensured = new Set<string>()
function ensureLoaded(lang: Language) {
  if (lang === 'en' || typeof window === 'undefined') return
  if (ensured.has(lang)) return
  ensured.add(lang)
  loadBundle(lang).catch(() => {})
}

// ------------------------------------------------------------
// Per-record translation helpers — match by slug/index.
// ------------------------------------------------------------
function findIn(lang: Language, file: FileKey, pred: (x: any) => boolean): any | null {
  if (lang === 'en') return null
  const b = getBundleSync(lang)
  const arr = (b as any)[file] as any[]
  if (!Array.isArray(arr) || !arr.length) return null
  // A cached bundle that fell back to English equals EN — skip then.
  const hit = arr.find(pred)
  return hit && hit !== (EN as any)[file]?.find?.(pred) ? hit : null
}

/** Translated product by slug. */
export function trProduct(lang: Language, slug: string) {
  return findIn(lang, 'products', (p) => p.slug === slug)
}

/** Translated blog article by slug. */
export function trBlog(lang: Language, slug: string) {
  return findIn(lang, 'blogs', (a) => a.slug === slug)
}

/** Translated legal document by doc key ('TERMS'|'PRIVACY'|'IP'|'REFUND'). */
export function trLegal(lang: Language, docKey: string) {
  if (lang === 'en') return null
  const b = getBundleSync(lang)
  const hit = b.legal?.[docKey]
  return hit && hit !== (EN.legal as any)?.[docKey] ? hit : null
}

/** Translated room set by slug. */
export function trRoomSet(lang: Language, slug: string) {
  return findIn(lang, 'roomsets', (r) => r.slug === slug)
}

/** Load the full bundle (async) — for views that render lists. */
export async function loadContentBundle(lang: Language) {
  return loadBundle(lang)
}

/** React hook — per-content lookup helpers bound to the current language. */
export function useContentT() {
  const lang = useLanguageStore((s) => s.language)
  // Re-render when a bundle finishes loading (version bump).
  useContentReady((s) => s.version)
  // Kick the async load on render; once cached, later renders pick it up.
  ensureLoaded(lang)
  const bundle = getBundleSync(lang)
  return {
    lang,
    bundle,
    product: (slug: string) => trProduct(lang, slug),
    blog: (slug: string) => trBlog(lang, slug),
    legal: (docKey: string) => trLegal(lang, docKey),
    roomSet: (slug: string) => trRoomSet(lang, slug),
    /** Localize a product record (merge translation over source). */
    localizeProduct: <T extends { slug: string }>(p: T): T => {
      const tr = trProduct(lang, (p as any).slug)
      if (!tr) return p
      return { ...p, ...tr }
    },
  }
}
