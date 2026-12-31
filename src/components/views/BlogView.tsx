'use client'
import { useState } from 'react'
import { BLOG_ARTICLES } from '@/lib/blogData'
import { useNavStore, useTranslation, useContentT } from '@/lib/store'
import { Badge } from '@/components/ui/badge'
import { ChevronLeft, Clock, ArrowRight, Search, Tag } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { dateShort } from '@/lib/format'

const CATEGORIES = [...new Set(BLOG_ARTICLES.map((a) => a.category))]

export function BlogView({ slug }: { slug?: string }) {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const { t } = useTranslation()
  // Full-content translation — when the language is not English we render the
  // translated bundle; otherwise the original articles.
  const { bundle } = useContentT()
  const articles = (bundle.blogs.length ? bundle.blogs : BLOG_ARTICLES) as typeof BLOG_ARTICLES
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('')

  // If a slug is provided, show the individual article.
  if (slug) {
    const article = articles.find((a) => a.slug === slug)
    if (!article) {
      return (
        <div className="mx-auto max-w-3xl px-3 py-16 text-center">
          <p className="text-muted-foreground">{t('blog.notFound')}</p>
          <button onClick={() => navigate({ name: 'blog' })} className="mt-2 text-sm text-primary hover:underline">{t('blog.backToBlog')}</button>
        </div>
      )
    }
    return (
      <div className="mx-auto max-w-3xl px-3 py-4 md:px-6 md:py-6">
        <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
          <ChevronLeft className="h-4 w-4" /> {t('common.back')}
        </button>
        <Badge variant="secondary" className="mb-2">{article.category}</Badge>
        <h1 className="text-2xl font-bold leading-tight text-foreground md:text-3xl">{article.title}</h1>
        <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
          <span>{article.author}</span>
          <span>·</span>
          <span>{dateShort(article.date)}</span>
          <span>·</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {article.readTime}</span>
        </div>

        <p className="mt-4 text-base font-medium leading-relaxed text-foreground">{article.excerpt}</p>

        <article className="mt-5 space-y-4">
          {article.content.map((block, i) => (
            <div key={i}>
              {block.heading && <h2 className="mb-1.5 text-lg font-bold text-foreground">{block.heading}</h2>}
              {block.paragraph && <p className="text-sm leading-relaxed text-muted-foreground">{block.paragraph}</p>}
              {block.list && (
                <ul className="mt-1 space-y-1">
                  {block.list.map((item, j) => (
                    <li key={j} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </article>

        {/* SEO keywords */}
        <div className="mt-6 flex flex-wrap gap-1.5 border-t border-border pt-4">
          <span className="flex items-center gap-1 text-xs font-semibold text-muted-foreground"><Tag className="h-3.5 w-3.5" /> {t('blog.tags')}</span>
          {article.keywords.map((k) => (
            <span key={k} className="rounded-md bg-secondary px-2 py-0.5 text-[11px] text-secondary-foreground">{k}</span>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-6 rounded-xl border border-border bg-primary/5 p-4">
          <p className="text-sm font-semibold text-foreground">{t('blog.readyToSource')}</p>
          <p className="mt-1 text-xs text-muted-foreground">{t('blog.readyDesc')}</p>
          <button onClick={() => navigate({ name: 'home' })} className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
            {t('blog.browseProducts')} <ArrowRight className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Related articles */}
        <div className="mt-6">
          <h3 className="mb-2 text-sm font-semibold text-foreground">{t('blog.moreArticles')}</h3>
          <div className="space-y-1.5">
            {articles.filter((a) => a.slug !== slug).slice(0, 3).map((a) => (
              <button key={a.slug} onClick={() => navigate({ name: 'blog', slug: a.slug })} className="block w-full rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40">
                <p className="text-sm font-medium text-foreground">{a.title}</p>
                <p className="text-xs text-muted-foreground">{a.category} · {a.readTime}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Blog listing
  const filtered = articles.filter((a) => {
    const matchesQuery = !query || a.title.toLowerCase().includes(query.toLowerCase()) || a.excerpt.toLowerCase().includes(query.toLowerCase()) || a.keywords.some((k) => k.toLowerCase().includes(query.toLowerCase()))
    const matchesCat = !category || a.category === category
    return matchesQuery && matchesCat
  })

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>
      <h1 className="text-2xl font-bold text-foreground md:text-3xl">{t('blog.title')}</h1>
      <p className="mt-2 text-sm text-muted-foreground">
        {t('blog.desc')}
      </p>

      {/* Search + categories */}
      <div className="mt-4 flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-48">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder={t('blog.searchPlaceholder')} className="pl-10" />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[...new Set(articles.map((a) => a.category))].map((c) => (
            <button key={c} onClick={() => setCategory(c === category ? '' : c)} className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors ${category === c ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}>
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Article grid */}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {filtered.map((a) => (
          <article key={a.slug} className="group flex cursor-pointer flex-col rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:shadow-md" onClick={() => navigate({ name: 'blog', slug: a.slug })}>
            <Badge variant="secondary" className="w-fit text-[10px]">{a.category}</Badge>
            <h2 className="mt-2 text-base font-bold leading-snug text-foreground group-hover:text-primary">{a.title}</h2>
            <p className="mt-1.5 flex-1 text-sm text-muted-foreground line-clamp-3">{a.excerpt}</p>
            <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
              <span>{dateShort(a.date)}</span>
              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {a.readTime}</span>
            </div>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center text-sm text-muted-foreground">{t('blog.noArticles')}</div>
      )}
    </div>
  )
}
