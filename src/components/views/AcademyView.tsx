'use client'
import { useState } from 'react'
import { ACADEMY_MODULES, type AcademyModule } from '@/lib/academyData'
import { useNavStore, useTranslation, useContentT } from '@/lib/store'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import {
  ChevronLeft, GraduationCap, Handshake, Store, Truck, Clock, CheckCircle2,
  Lightbulb, TrendingUp, ArrowRight, Play,
} from 'lucide-react'

const ROLE_META: Record<string, { label: string; icon: typeof Handshake; desc: string }> = {
  sales: { label: 'Sales Agent', icon: Handshake, desc: 'Learn to find bulk-buying leads, close high-ticket deals and earn commission on every order.' },
  vendor: { label: 'Vendor', icon: Store, desc: 'Learn to list products, set bulk pricing, manage orders and grow your wholesale business across India.' },
  transport: { label: 'Transport Partner', icon: Truck, desc: 'Learn how delivery assignments work, how payouts are calculated and how to maximise your earnings.' },
}

export function AcademyView({ role: initialRole }: { role?: 'sales' | 'vendor' | 'transport' }) {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const { t } = useTranslation()
  const ROLE_LABEL: Record<'sales' | 'vendor' | 'transport', string> = {
    sales: t('academy.salesAgent'),
    vendor: t('academy.vendor'),
    transport: t('academy.transport'),
  }
  const [activeRole, setActiveRole] = useState<'sales' | 'vendor' | 'transport'>(initialRole || 'sales')
  const [expandedModule, setExpandedModule] = useState<string | null>(null)

  const { bundle } = useContentT()
  const MODULES = (bundle.academy.length ? bundle.academy : ACADEMY_MODULES) as typeof ACADEMY_MODULES
  const modules = MODULES.filter((m) => m.role === activeRole)

  return (
    <div className="mx-auto max-w-4xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>
      <div className="mb-2 flex items-center gap-2">
        <GraduationCap className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-foreground md:text-3xl">{t('academy.title')}</h1>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">
        {t('academy.desc')}
      </p>

      {/* Role selector */}
      <Tabs value={activeRole} onValueChange={(v) => { setActiveRole(v as 'sales' | 'vendor' | 'transport'); setExpandedModule(null) }}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="sales" className="gap-1.5"><Handshake className="h-3.5 w-3.5" /> {t('academy.salesAgent')}</TabsTrigger>
          <TabsTrigger value="vendor" className="gap-1.5"><Store className="h-3.5 w-3.5" /> {t('academy.vendor')}</TabsTrigger>
          <TabsTrigger value="transport" className="gap-1.5"><Truck className="h-3.5 w-3.5" /> {t('academy.transport')}</TabsTrigger>
        </TabsList>

        {(['sales', 'vendor', 'transport'] as const).map((r) => (
          <TabsContent key={r} value={r}>
            <div className="mt-2 rounded-xl border border-border bg-primary/5 p-4">
              <div className="flex items-center gap-2">
                {(() => { const Icon = ROLE_META[r].icon; return <Icon className="h-5 w-5 text-primary" /> })()}
                <p className="text-sm font-semibold text-foreground">{ROLE_LABEL[r]} {t('academy.training')}</p>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{ROLE_META[r].desc}</p>
            </div>

            {/* Modules */}
            <div className="mt-4 space-y-3">
              {MODULES.filter((m) => m.role === r).map((mod) => {
                const isExpanded = expandedModule === mod.id
                return (
                  <div key={mod.id} className="overflow-hidden rounded-xl border border-border bg-card">
                    <button
                      onClick={() => setExpandedModule(isExpanded ? null : mod.id)}
                      className="flex w-full items-center justify-between gap-2 p-4 text-left transition-colors hover:bg-secondary/40"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                          {isExpanded ? <CheckCircle2 className="h-4 w-4 text-primary" /> : <Play className="h-4 w-4 text-primary" />}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-foreground">{mod.title}</p>
                          <p className="text-xs text-muted-foreground">{mod.lessons.length} {t('academy.lessons')} · <Clock className="inline h-3 w-3" /> {mod.duration}</p>
                        </div>
                      </div>
                      <ArrowRight className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="border-t border-border p-4 space-y-4">
                        {mod.lessons.map((lesson, i) => (
                          <div key={i} className="space-y-2">
                            <div className="flex items-center gap-2">
                              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary text-[10px] font-bold text-primary-foreground">{i + 1}</span>
                              <h3 className="text-sm font-semibold text-foreground">{lesson.title}</h3>
                            </div>
                            <p className="text-sm leading-relaxed text-muted-foreground pl-7">{lesson.content}</p>
                            {lesson.tips && lesson.tips.length > 0 && (
                              <div className="ml-7 rounded-lg border border-brand-amber/30 bg-brand-amber/5 p-3">
                                <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-brand-amber-foreground">
                                  <Lightbulb className="h-3.5 w-3.5" /> {t('academy.keyTakeaways')}
                                </p>
                                <ul className="space-y-1">
                                  {lesson.tips.map((tip, j) => (
                                    <li key={j} className="flex gap-2 text-xs text-muted-foreground">
                                      <TrendingUp className="mt-0.5 h-3 w-3 shrink-0 text-primary" />
                                      {tip}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            )}
                          </div>
                        ))}

                        {/* CTA */}
                        <div className="flex flex-wrap gap-2 border-t border-border pt-3">
                          {r === 'sales' && (
                            <>
                              <button onClick={() => navigate({ name: 'login' })} className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                                {t('academy.startAsSales')} <ArrowRight className="h-3.5 w-3.5" />
                              </button>
                              <button onClick={() => navigate({ name: 'blog', slug: 'high-ticket-closing-sales-agents-b2b' })} className="text-xs font-medium text-primary hover:underline">
                                {t('academy.readArticle')}
                              </button>
                            </>
                          )}
                          {r === 'vendor' && (
                            <button onClick={() => navigate({ name: 'signup' })} className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                              {t('academy.becomeVendor')} <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                          {r === 'transport' && (
                            <button onClick={() => navigate({ name: 'signup' })} className="inline-flex items-center gap-1 rounded-lg bg-primary px-3 py-1.5 text-xs font-semibold text-primary-foreground">
                              {t('academy.joinTransport')} <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {/* SEO footer */}
      <section className="mt-8 rounded-xl border border-border bg-secondary/30 p-5">
        <h2 className="mb-2 text-base font-bold text-foreground">Learn B2B sales, wholesale vending and logistics with Hail Mary</h2>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Hail Mary Academy provides free training for sales agents, vendors and transport partners. Learn high-ticket B2B closing techniques, how to sell wholesale online in India, how bulk delivery logistics work, and how to earn commission or grow your business through the Hail Mary platform. Whether you want to close deals for hotels and restaurants, list products from Sadar Bazaar and Kirti Nagar, or move freight from Delhi to anywhere in India — our academy modules cover the full process.
        </p>
      </section>
    </div>
  )
}
