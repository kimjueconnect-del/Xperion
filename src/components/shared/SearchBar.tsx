'use client'
import { useState, useEffect, useRef, useTransition } from 'react'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import { useNavStore, useUIStore, useTranslation } from '@/lib/store'
import { Input } from '@/components/ui/input'
import { inr } from '@/lib/format'
import { Search, TrendingUp, CornerDownLeft, X } from 'lucide-react'

const POPULAR_SEARCHES = ['Dining chair', 'Chandelier', 'LED panel', 'Office chair', 'Ceiling fan', 'Granite tiles']

/**
 * SearchBar — Amazon-style search with live product autocomplete.
 * Shows a dropdown of matching products (thumbnail, name, price, category)
 * as the user types, plus popular searches when focused but empty.
 */
export function SearchBar({ variant }: { variant: 'desktop' | 'mobile' }) {
  const navigate = useNavStore((s) => s.navigate)
  const { query, setQuery, triggerScroll } = useUIStore()
  const [localQuery, setLocalQuery] = useState(query)
  const [open, setOpen] = useState(false)
  const [debounced, setDebounced] = useState('')
  const [activeIndex, setActiveIndex] = useState(-1)
  const wrapRef = useRef<HTMLDivElement>(null)
  const [, startTransition] = useTransition()
  const { t } = useTranslation()

  useEffect(() => { setLocalQuery(query) }, [query])

  // Debounce the typed query for the autocomplete fetch.
  useEffect(() => {
    const t = setTimeout(() => setDebounced(localQuery.trim()), 250)
    return () => clearTimeout(t)
  }, [localQuery])

  const suggestionsQ = useQuery({
    queryKey: ['search-suggest', debounced],
    queryFn: () => apiClient.products({ q: debounced, limit: 8 }),
    enabled: open && debounced.length >= 1,
    staleTime: 10_000,
  })

  const suggestions = suggestionsQ.data?.items || []

  function submitSearch(q?: string) {
    const final = (q ?? localQuery).trim()
    setQuery(final)
    setOpen(false)
    navigate({ name: 'home' })
    triggerScroll()
  }

  function gotoProduct(id: string) {
    setOpen(false)
    setLocalQuery('')
    navigate({ name: 'product', productId: id })
  }

  // Close on outside click.
  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  function onKeyDown(e: React.KeyboardEvent) {
    const total = suggestions.length
    if (e.key === 'ArrowDown' && total > 0) {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % (total + 1)) // +1 for the "search all" row
    } else if (e.key === 'ArrowUp' && total > 0) {
      e.preventDefault()
      setActiveIndex((i) => (i <= 0 ? total : i - 1))
    } else if (e.key === 'Enter') {
      if (activeIndex >= 0 && activeIndex < total) {
        e.preventDefault()
        gotoProduct(suggestions[activeIndex].id)
      } else {
        submitSearch()
      }
    } else if (e.key === 'Escape') {
      setOpen(false)
    }
  }

  const showDropdown = open
  const showPopular = showDropdown && !debounced
  const showResults = showDropdown && debounced.length >= 1

  return (
    <div ref={wrapRef} className="relative w-full">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 z-10 text-muted-foreground" />
      <Input
        value={localQuery}
        onChange={(e) => { setLocalQuery(e.target.value); setOpen(true); setActiveIndex(-1) }}
        onFocus={() => setOpen(true)}
        onKeyDown={onKeyDown}
        placeholder={variant === 'desktop' ? t('header.searchPlaceholder') : t('header.searchPlaceholderMobile')}
        className="h-10 rounded-full border-border bg-background pl-10 pr-9 focus-visible:ring-primary"
        aria-label="Search products"
        aria-expanded={showDropdown}
        aria-autocomplete="list"
        aria-controls="search-suggest-list"
      />
      {localQuery && (
        <button
          type="button"
          onClick={() => { setLocalQuery(''); setDebounced(''); setOpen(true); }}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
          aria-label="Clear search"
        >
          <X className="h-4 w-4" />
        </button>
      )}

      {/* Autocomplete dropdown */}
      {showDropdown && (
        <div
          id="search-suggest-list"
          role="listbox"
          className="absolute left-0 right-0 top-12 z-50 overflow-hidden rounded-xl border border-border bg-popover shadow-lg"
        >
          {/* Popular searches (when empty) */}
          {showPopular && (
            <div className="p-2">
              <p className="flex items-center gap-1.5 px-2 py-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                <TrendingUp className="h-3.5 w-3.5" /> {t('search.trending')}
              </p>
              {POPULAR_SEARCHES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => { setLocalQuery(s); setDebounced(s); setOpen(true) }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-secondary"
                >
                  <Search className="h-3.5 w-3.5 text-muted-foreground" />
                  {s}
                </button>
              ))}
            </div>
          )}

          {/* Product suggestions */}
          {showResults && (
            <>
              {suggestionsQ.isLoading ? (
                <div className="p-4 text-center text-sm text-muted-foreground">{t('search.searching')}</div>
              ) : suggestions.length > 0 ? (
                <div className="max-h-80 overflow-y-auto scroll-thin">
                  <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                    {t('search.products')}
                  </p>
                  {suggestions.map((p, i) => (
                    <button
                      key={p.id}
                      role="option"
                      aria-selected={i === activeIndex}
                      type="button"
                      onClick={() => gotoProduct(p.id)}
                      onMouseEnter={() => setActiveIndex(i)}
                      className={`flex w-full items-center gap-3 px-3 py-2 text-left transition-colors ${i === activeIndex ? 'bg-secondary' : 'hover:bg-secondary/60'}`}
                    >
                      <img
                        src={p.images[0] || '/logo.svg'}
                        alt=""
                        className="h-10 w-10 shrink-0 rounded-md border border-border object-cover"
                        loading="lazy"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-foreground">{p.name}</p>
                        <p className="text-[11px] text-muted-foreground">{p.categoryName} · MOQ {p.moq} {p.unit}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-foreground">{inr(p.pricePerUnit)}</span>
                    </button>
                  ))}
                  {/* Search-all row */}
                  <button
                    role="option"
                    aria-selected={activeIndex === suggestions.length}
                    type="button"
                    onClick={() => submitSearch()}
                    onMouseEnter={() => setActiveIndex(suggestions.length)}
                    className={`flex w-full items-center gap-2 border-t border-border px-3 py-2.5 text-left text-sm transition-colors ${activeIndex === suggestions.length ? 'bg-secondary' : 'hover:bg-secondary/60'}`}
                  >
                    <CornerDownLeft className="h-3.5 w-3.5 text-primary" />
                    <span className="text-muted-foreground">{t('search.seeAllResults')}</span>
                    <span className="font-semibold text-foreground">&ldquo;{debounced}&rdquo;</span>
                  </button>
                </div>
              ) : (
                <div className="p-4 text-center text-sm text-muted-foreground">
                  {t('search.noResultsFor')} &ldquo;{debounced}&rdquo;
                </div>
              )}
            </>
          )}
        </div>
      )}
    </div>
  )
}
