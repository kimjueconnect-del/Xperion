'use client'
import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuthStore, useNavStore, useLanguageStore } from '@/lib/store'
import { LANGUAGES, type Language } from '@/lib/i18n'
import { apiClient } from '@/lib/api'
import { AppHeader } from './AppHeader'
import { AppFooter } from './AppFooter'
import { CustomCursor } from '@/components/shared/CustomCursor'
import { SeoManager } from '@/components/shared/SeoManager'
import { ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { HomeView } from '@/components/views/HomeView'
import { ProductView } from '@/components/views/ProductView'
import { CartView } from '@/components/views/CartView'
import { WishlistView } from '@/components/views/WishlistView'
import { CheckoutView } from '@/components/views/CheckoutView'
import { DealsView } from '@/components/views/DealsView'
import { MarketsView } from '@/components/views/MarketsView'
import { AboutView } from '@/components/views/AboutView'
import { MarketsGuideView } from '@/components/views/MarketsGuideView'
import { RoomSetsView } from '@/components/views/RoomSetsView'
import { BlogView } from '@/components/views/BlogView'
import { AcademyView } from '@/components/views/AcademyView'
import { TestimonialsView } from '@/components/views/TestimonialsView'
import { OrdersView } from '@/components/views/OrdersView'
import { OrderTrackingView } from '@/components/views/OrderTrackingView'
import { RFQView } from '@/components/views/RFQView'
import { AuthView } from '@/components/views/AuthView'
import { VendorDashboard } from '@/components/views/VendorDashboard'
import { TransportDashboard } from '@/components/views/TransportDashboard'
import { SalesDashboard } from '@/components/views/SalesDashboard'
import { AdminPanel } from '@/components/views/AdminPanel'
import { AddVendorView } from '@/components/views/AddVendorView'
import { SpreadsheetView } from '@/components/views/SpreadsheetView'
import { LegalView } from '@/components/views/LegalView'

// Stable key for the AnimatePresence transition — most navigation switches
// this, so every view change gets a morph-style enter/exit.
function viewKey(view: { name: string; doc?: string; productId?: string; orderId?: string; slug?: string }): string {
  const extra = 'doc' in view ? view.doc : 'productId' in view ? view.productId : 'orderId' in view ? view.orderId : 'slug' in view ? view.slug : ''
  return `${view.name}-${extra}`
}

function ActiveView() {
  const view = useNavStore((s) => s.view)
  switch (view.name) {
    case 'home': return <HomeView />
    case 'product': return <ProductView productId={view.productId} />
    case 'cart': return <CartView />
    case 'wishlist': return <WishlistView />
    case 'checkout': return <CheckoutView />
    case 'deals': return <DealsView />
    case 'markets': return <MarketsView />
    case 'about': return <AboutView />
    case 'markets-guide': return <MarketsGuideView />
    case 'room-sets': return <RoomSetsView />
    case 'room-set': return <RoomSetsView slug={view.slug} />
    case 'blog': return <BlogView slug={view.slug} />
    case 'academy': return <AcademyView role={view.role} />
    case 'testimonials': return <TestimonialsView />
    case 'orders': return <OrdersView />
    case 'tracking': return <OrderTrackingView orderId={view.orderId} />
    case 'rfq': return <RFQView />
    case 'login': return <AuthView mode="login" />
    case 'signup': return <AuthView mode="signup" />
    case 'vendor': return <VendorDashboard />
    case 'transport': return <TransportDashboard />
    case 'sales': return <SalesDashboard />
    case 'admin': return <AdminPanel />
    case 'admin-add-vendor': return <AddVendorView />
    case 'admin-spreadsheet': return <AdminSpreadsheetGuard />
    case 'legal': return <LegalView doc={view.doc} />
    default: return <HomeView />
  }
}

export function AppShell({ children }: { children?: ReactNode }) {
  const setAuth = useAuthStore((s) => s.setAuth)
  const setHydrated = useAuthStore((s) => s.setHydrated)
  const view = useNavStore((s) => s.view)

  useEffect(() => {
    // Honour ?lang= URL parameter (used by SEO hreflang alternates) on load.
    try {
      const urlLang = new URLSearchParams(window.location.search).get('lang') as Language | null
      if (urlLang && LANGUAGES.some((l) => l.code === urlLang)) {
        if (useLanguageStore.getState().language !== urlLang) {
          useLanguageStore.getState().setLanguage(urlLang)
        }
      }
    } catch { /* noop */ }

    let active = true
    apiClient
      .me()
      .then((r) => { if (active) setAuth(r.account, r.profile) })
      .catch(() => { if (active) setAuth(null) })
      .finally(() => { if (active) setHydrated(true) })
    return () => { active = false }
  }, [setAuth, setHydrated])

  return (
    <div className="flex min-h-screen flex-col">
      <CustomCursor />
      <SeoManager />
      <AppHeader />
      <main className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={viewKey(view)}
            initial={{ opacity: 0, y: 24, scale: 0.985, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -16, scale: 0.99, filter: 'blur(4px)' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <ActiveView />
          </motion.div>
        </AnimatePresence>
      </main>
      <AppFooter />
    </div>
  )
}

// Admin-only wrapper for the spreadsheet page — same guard as AdminPanel:
// public users (or buyers/vendors) who somehow navigate here see the lock,
// not the data. The API route re-checks the session server-side anyway.
function AdminSpreadsheetGuard() {
  const hydrated = useAuthStore((s) => s.hydrated)
  const account = useAuthStore((s) => s.account)
  const navigate = useNavStore((s) => s.navigate)

  if (!hydrated) return <Skeleton className="m-6 h-96 rounded-xl" />

  if (!account || account.role !== 'admin') {
    return (
      <div className="mx-auto max-w-2xl px-3 py-16 text-center">
        <ShieldCheck className="mx-auto h-10 w-10 text-muted-foreground" />
        <h2 className="mt-2 text-xl font-bold text-foreground">Admin access required</h2>
        <p className="mt-1 text-sm text-muted-foreground">The database spreadsheet is only available to administrators.</p>
        <Button className="mt-3" onClick={() => navigate({ name: 'login' })}>Go to login</Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-3 py-4 md:px-6 md:py-6">
      <div className="mb-4">
        <h1 className="text-xl font-bold text-foreground md:text-2xl">Database spreadsheet</h1>
        <p className="text-sm text-muted-foreground">Every vendor and product in the platform, in one sheet.</p>
      </div>
      <SpreadsheetView />
    </div>
  )
}
