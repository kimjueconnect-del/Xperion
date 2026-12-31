'use client'
import { useNavStore, useUIStore, useAuthStore, useCartStore, useWishlistStore, useTranslation } from '@/lib/store'
import { apiClient } from '@/lib/api'
import { Logo } from '@/components/shared/Logo'
import { SearchBar } from '@/components/shared/SearchBar'
import { LanguageSwitcher } from '@/components/shared/LanguageSwitcher'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  ShoppingCart, MapPin, User, LogOut, Package, Store, Truck, Handshake, Shield, ChevronDown, Heart, FileText,
} from 'lucide-react'
import { toast } from 'sonner'
import { ThemeToggle } from '@/components/shared/ThemeToggle'
import { StaggeredMenu } from '@/components/reactbits'

const CATEGORIES = ['Furniture', 'Lighting & Electrical', 'Home Decor', 'Kitchen & Cookware', 'Building & Hardware']

const ROLE_DASHBOARD: Record<string, { name: string; view: 'vendor' | 'transport' | 'sales' | 'admin'; icon: typeof Store }> = {
  vendor: { name: 'Vendor Dashboard', view: 'vendor', icon: Store },
  transport: { name: 'Transport Dashboard', view: 'transport', icon: Truck },
  sales: { name: 'Sales Dashboard', view: 'sales', icon: Handshake },
  admin: { name: 'Admin Panel', view: 'admin', icon: Shield },
}

export function AppHeader() {
  const navigate = useNavStore((s) => s.navigate)
  const { category, setCategory, market, triggerScroll } = useUIStore()
  const { t } = useTranslation()
  const account = useAuthStore((s) => s.account)
  const cartCount = useCartStore((s) => s.items.reduce((n, i) => n + i.qty, 0))
  const wishlistCount = useWishlistStore((s) => s.ids.length)

  function pickCategory(c: string) {
    setCategory(category === c ? '' : c)
    navigate({ name: 'home' })
    triggerScroll()
  }

  const roleDash = account ? ROLE_DASHBOARD[account.role] : null

  // React Bits StaggeredMenu — full navigation panel with staggered entrance.
  const menuGroups = [
    {
      title: t('mobile.explore'),
      numbering: true,
      items: [
        { label: t('nav.home'), onClick: () => navigate({ name: 'home' }) },
        { label: t('nav.deals'), onClick: () => navigate({ name: 'deals' }) },
        { label: t('nav.roomSets'), onClick: () => navigate({ name: 'room-sets' }) },
        { label: t('nav.marketsGuide'), onClick: () => navigate({ name: 'markets-guide' }) },
        { label: t('nav.blog'), onClick: () => navigate({ name: 'blog' }) },
        { label: t('nav.academy'), onClick: () => navigate({ name: 'academy' }) },
        { label: t('nav.reviews'), onClick: () => navigate({ name: 'testimonials' }) },
        { label: t('nav.about'), onClick: () => navigate({ name: 'about' }) },
      ],
    },
    {
      title: t('mobile.categories'),
      numbering: true,
      items: CATEGORIES.map((c) => ({ label: c, onClick: () => pickCategory(c) })),
    },
    {
      title: t('header.browse'),
      numbering: false,
      items: [
        { label: t('nav.cart'), onClick: () => navigate({ name: 'cart' }) },
        { label: t('nav.wishlist'), onClick: () => navigate({ name: 'wishlist' }) },
        { label: account ? t('nav.logout') : t('nav.login'), onClick: async () => {
          if (account) {
            await apiClient.logout()
            useAuthStore.getState().setAuth(null)
            toast.success('Logged out')
            navigate({ name: 'home' })
          } else {
            navigate({ name: 'login' })
          }
        } },
      ],
    },
  ]

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      {/* Top row */}
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-2 px-3 md:gap-4 md:px-6">
        <Logo />

        {/* desktop search with autocomplete */}
        <div className="hidden flex-1 md:block">
          <div className="mx-auto w-full max-w-2xl">
            <SearchBar variant="desktop" />
          </div>
        </div>

        {/* location (desktop) */}
        <button
          onClick={() => navigate({ name: 'markets' })}
          className="hidden items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-secondary lg:flex"
        >
          <MapPin className="h-4 w-4 text-primary" />
          <span className="font-medium text-foreground">{market}</span>
        </button>

        {/* React Bits StaggeredMenu — the menu button (works on every screen size) */}
        <StaggeredMenu
          items={menuGroups}
          menuLabel={t('header.menuLabel')}
          closeLabel={t('header.closeLabel')}
          accentColor="var(--primary)"
          colors={['#0d3a2e', '#15584a']}
          footer={
            <p>
              Hail Mary Technologies Pvt. Ltd. — New Delhi ·{' '}
              <span className="text-primary">grievance@hailmary.com</span>
            </p>
          }
        />

        {/* language switcher */}
        <LanguageSwitcher />

        {/* theme toggle */}
        <ThemeToggle />

        {/* account */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="gap-1.5 px-2">
              <User className="h-5 w-5" />
              <span className="hidden text-sm font-medium sm:inline">
                {account ? account.name.split(' ')[0] : 'Account'}
              </span>
              <ChevronDown className="hidden h-3.5 w-3.5 opacity-60 sm:inline" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {account ? (
              <>
                <DropdownMenuLabel className="flex flex-col gap-0.5">
                  <span className="text-sm font-semibold">{account.name}</span>
                  <span className="text-xs font-normal capitalize text-muted-foreground">{account.role} · {account.email}</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {roleDash && (
                  <DropdownMenuItem onClick={() => navigate({ name: roleDash.view })}>
                    <roleDash.icon className="mr-2 h-4 w-4" /> {roleDash.name}
                  </DropdownMenuItem>
                )}
                {account.role === 'buyer' && (
                  <DropdownMenuItem onClick={() => navigate({ name: 'orders' })}>
                    <Package className="mr-2 h-4 w-4" /> {t('account.myOrders')}
                  </DropdownMenuItem>
                )}
                {account.role === 'buyer' && (
                  <DropdownMenuItem onClick={() => navigate({ name: 'rfq' })}>
                    <FileText className="mr-2 h-4 w-4" /> {t('account.myRFQs')}
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={async () => { await apiClient.logout(); useAuthStore.getState().setAuth(null); toast.success('Logged out'); navigate({ name: 'home' }) }}>
                  <LogOut className="mr-2 h-4 w-4" /> {t('nav.logout')}
                </DropdownMenuItem>
              </>
            ) : (
              <>
                <DropdownMenuLabel>{t('account.welcome')}</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => navigate({ name: 'login' })}>
                  <User className="mr-2 h-4 w-4" /> {t('nav.login')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ name: 'signup' })}>
                  {t('account.createAccount')}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuLabel className="text-xs text-muted-foreground">{t('account.partnerWithUs')}</DropdownMenuLabel>
                <DropdownMenuItem onClick={() => navigate({ name: 'signup', })}>
                  <Store className="mr-2 h-4 w-4" /> {t('account.vendorSignup')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ name: 'login' })}>
                  <Truck className="mr-2 h-4 w-4" /> {t('account.transportLogin')}
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => navigate({ name: 'login' })}>
                  <Handshake className="mr-2 h-4 w-4" /> {t('account.salesLogin')}
                </DropdownMenuItem>
              </>
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* wishlist */}
        <button
          onClick={() => navigate({ name: 'wishlist' })}
          className="relative inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 hover:bg-secondary"
          aria-label={`${t('nav.wishlist')}, ${wishlistCount} ${t('cart.items')}`}
        >
          <div className="relative">
            <Heart className="h-5 w-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-amber px-1 text-[10px] font-bold text-brand-amber-foreground">
                {wishlistCount > 99 ? '99+' : wishlistCount}
              </span>
            )}
          </div>
        </button>

        {/* cart */}
        <button
          onClick={() => navigate({ name: 'cart' })}
          className="relative inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 hover:bg-secondary"
          aria-label={`${t('nav.cart')}, ${cartCount} ${t('cart.items')}`}
        >
          <div className="relative">
            <ShoppingCart className="h-5 w-5" />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </div>
          <span className="hidden text-sm font-medium sm:inline">Cart</span>
        </button>
      </div>

      {/* mobile search row with autocomplete */}
      <div className="px-3 pb-2 md:hidden">
        <SearchBar variant="mobile" />
      </div>

      {/* desktop category bar */}
      <div className="hidden border-t border-border bg-secondary/40 md:block">
        <div className="mx-auto flex max-w-7xl items-center gap-1 px-6">
          <button
            onClick={() => { setCategory(''); navigate({ name: 'home' }); triggerScroll() }}
            className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${!category ? 'text-primary' : 'text-muted-foreground'}`}
          >
            {t('nav.all')}
          </button>
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => pickCategory(c)}
              className={`px-3 py-2 text-sm font-medium transition-colors hover:text-primary ${category === c ? 'text-primary' : 'text-muted-foreground'}`}
            >
              {c}
            </button>
          ))}
          <div className="ml-auto flex items-center gap-3">
            <button onClick={() => navigate({ name: 'deals' })} className="px-3 py-2 text-sm font-medium text-brand-amber hover:underline">{t('nav.deals')}</button>
            <button onClick={() => navigate({ name: 'room-sets' })} className="px-3 py-2 text-sm font-medium text-primary hover:underline">{t('nav.roomSets')}</button>
            <button onClick={() => navigate({ name: 'markets-guide' })} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary">{t('nav.marketsGuide')}</button>
            <button onClick={() => navigate({ name: 'blog' })} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary">{t('nav.blog')}</button>
            <button onClick={() => navigate({ name: 'academy' })} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary">{t('nav.academy')}</button>
            <button onClick={() => navigate({ name: 'testimonials' })} className="px-3 py-2 text-sm font-medium text-muted-foreground hover:text-primary">{t('nav.reviews')}</button>
          </div>
        </div>
      </div>
    </header>
  )
}
