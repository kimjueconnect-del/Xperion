'use client'
import { useNavStore, useTranslation } from '@/lib/store'
import { ROOM_SETS, roomSetTotal } from '@/lib/roomSetsData'
import { inr } from '@/lib/format'
import { ArrowRight, Sparkles } from 'lucide-react'

/**
 * RoomSetsPromo — a horizontal scrollable preview of room sets shown on the
 * home page. Encourages visitors to explore complete room packages.
 */
export function RoomSetsPromo() {
  const navigate = useNavStore((s) => s.navigate)
  const { t } = useTranslation()
  const featured = ROOM_SETS.slice(0, 6)

  return (
    <section className="mb-6">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
          <Sparkles className="h-5 w-5 text-primary" /> {t('nav.roomSets')}
        </h2>
        <button onClick={() => navigate({ name: 'room-sets' })} className="inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
          {t('home.viewAll')} <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>
      <p className="mb-3 text-sm text-muted-foreground">{t('roomSets.promoDesc')}</p>
      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
        {featured.map((set) => {
          const total = roomSetTotal(set)
          return (
            <button
              key={set.id}
              onClick={() => navigate({ name: 'room-set', slug: set.slug })}
              className="group relative w-56 shrink-0 overflow-hidden rounded-xl border border-border bg-card text-left transition-shadow hover:shadow-md"
            >
              <div className="relative aspect-video overflow-hidden bg-muted">
                <img src={set.image} alt={set.name} className="h-full w-full object-cover transition-transform group-hover:scale-105" loading="lazy" />
                <div className="absolute bottom-2 right-2 rounded-md bg-card/90 px-2 py-1 backdrop-blur">
                  <span className="text-sm font-bold text-foreground">{inr(total)}</span>
                </div>
              </div>
              <div className="p-2.5">
                <p className="line-clamp-1 text-xs font-semibold text-foreground">{set.name}</p>
                <p className="text-[10px] text-muted-foreground">{set.roomTypeLabel} · {set.styleLabel} · {set.items.length} items</p>
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}
