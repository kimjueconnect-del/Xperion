'use client'
import { useState } from 'react'
import { useNavStore, useAuthStore, useTranslation } from '@/lib/store'
import { apiClient } from '@/lib/api'
import { supabase, isSupabaseConfigured } from '@/lib/supabase'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { toast } from 'sonner'
import { ChevronLeft, ShieldCheck, Store, Truck, Handshake, User, Eye, EyeOff } from 'lucide-react'

const ROLES = [
  { value: 'buyer', label: 'Buyer', icon: User },
  { value: 'vendor', label: 'Vendor', icon: Store },
  { value: 'transport', label: 'Transport', icon: Truck },
  { value: 'sales', label: 'Sales Rep', icon: Handshake },
]

function pwStrength(pw: string) {
  let score = 0
  if (pw.length >= 8) score++
  if (/[a-z]/.test(pw)) score++
  if (/[A-Z]/.test(pw)) score++
  if (/[0-9]/.test(pw)) score++
  if (/[^a-zA-Z0-9]/.test(pw)) score++
  return score
}

export function AuthView({ mode }: { mode: 'login' | 'signup' }) {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const setAuth = useAuthStore((s) => s.setAuth)
  const { t } = useTranslation()
  const [tab, setTab] = useState<'login' | 'signup'>(mode)
  const [role, setRole] = useState('buyer')
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)

  const [form, setForm] = useState<Record<string, string>>({
    email: '', password: '', name: '', phone: '',
    customerType: '',
    businessName: '', gstin: '', market: 'Delhi',
    companyName: '', vehicleTypes: '', coverageAreas: '', baseRate: '15',
    region: 'Delhi NCR', website: '', // website = honeypot
  })
  function update(k: string, v: string) { setForm((f) => ({ ...f, [k]: v })) }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      if (tab === 'login') {
        const res = await apiClient.login({ email: form.email.trim().toLowerCase(), password: form.password })
        setAuth(res.account)
        toast.success('Logged in')
        redirectAfterLogin(res.account.role)
      } else {
        const body: Record<string, unknown> = {
          email: form.email.trim().toLowerCase(), password: form.password, name: form.name.trim(),
          phone: form.phone.trim(), role, website: form.website, // honeypot
        }
        if (role === 'buyer' && form.customerType) body.customerType = form.customerType
        if (role === 'vendor') { body.businessName = form.businessName.trim(); body.gstin = form.gstin.trim(); body.market = form.market }
        if (role === 'transport') {
          body.companyName = form.companyName.trim()
          body.vehicleTypes = form.vehicleTypes.split(',').map((s) => s.trim()).filter(Boolean)
          body.coverageAreas = form.coverageAreas.split(',').map((s) => s.trim()).filter(Boolean)
          body.baseRate = Number(form.baseRate) || 0
        }
        if (role === 'sales') body.region = form.region
        const res = await apiClient.signup(body)
        setAuth(res.account)
        toast.success('Account created')
        redirectAfterLogin(res.account.role)
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  function redirectAfterLogin(r: string) {
    if (r === 'admin') navigate({ name: 'admin' })
    else if (r === 'vendor') navigate({ name: 'vendor' })
    else if (r === 'transport') navigate({ name: 'transport' })
    else if (r === 'sales') navigate({ name: 'sales' })
    else navigate({ name: 'home' })
  }

  const strength = pwStrength(form.password)
  const strengthLabel = [t('auth.passwordTooWeak'), t('auth.passwordWeak'), t('auth.passwordFair'), t('auth.passwordGood'), t('auth.passwordStrong'), t('auth.passwordVeryStrong')][strength]
  const strengthColor = ['bg-destructive', 'bg-destructive', 'bg-brand-amber', 'bg-primary', 'bg-primary', 'bg-primary'][strength]

  return (
    <div className="mx-auto max-w-md px-3 py-6 md:py-10">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>

      <div className="rounded-2xl border border-border bg-card p-5 shadow-sm md:p-6">
        <div className="mb-4 flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-primary" />
          <h1 className="text-lg font-bold text-foreground">{tab === 'login' ? t('auth.welcomeBack') : t('auth.createAccount')}</h1>
        </div>

        {/* Google OAuth via Supabase — shown only when the deployment has
            Supabase credentials configured (NEXT_PUBLIC_SUPABASE_*). */}
        {isSupabaseConfigured && (
          <div className="mb-4">
            <Button
              type="button"
              variant="outline"
              className="h-11 w-full gap-2 text-sm font-medium"
              onClick={async () => {
                try {
                  if (!supabase) throw new Error('Supabase is not configured.')
                  const { error } = await supabase.auth.signInWithOAuth({
                    provider: 'google',
                    options: { redirectTo: `${window.location.origin}/auth/callback` },
                  })
                  if (error) toast.error(error.message)
                } catch (err) {
                  toast.error(err instanceof Error ? err.message : 'Google sign-in failed.')
                }
              }}
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden>
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              {t('auth.continueWithGoogle')}
            </Button>
            <div className="my-3 flex items-center gap-3" aria-hidden>
              <span className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground">{t('auth.or')}</span>
              <span className="h-px flex-1 bg-border" />
            </div>
          </div>
        )}

        <Tabs value={tab} onValueChange={(v) => setTab(v as 'login' | 'signup')} className="mb-4">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">{t('nav.login')}</TabsTrigger>
            <TabsTrigger value="signup">{t('nav.signup')}</TabsTrigger>
          </TabsList>
        </Tabs>

        <form onSubmit={submit} className="space-y-3">
          {/* honeypot — hidden from real users */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => update('website', e.target.value)}
            className="absolute left-[-9999px] h-0 w-0 opacity-0"
            aria-hidden
          />

          {tab === 'signup' && (
            <div>
              <Label className="mb-1.5 block text-xs">{t('auth.iAmJoiningAs')}</Label>
              <div className="grid grid-cols-4 gap-1.5">
                {ROLES.map((r) => (
                  <button
                    type="button"
                    key={r.value}
                    onClick={() => setRole(r.value)}
                    className={`flex flex-col items-center gap-1 rounded-lg border p-2 text-[11px] font-medium transition-colors ${role === r.value ? 'border-primary bg-primary/5 text-primary' : 'border-border text-muted-foreground hover:border-primary/40'}`}
                  >
                    <r.icon className="h-4 w-4" />
                    {r.value === 'buyer' ? t('auth.buyer') : r.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="email">{t('auth.email')}</Label>
            <Input id="email" type="email" required value={form.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" autoComplete="email" />
          </div>

          {tab === 'signup' && (
            <div className="space-y-1.5">
              <Label htmlFor="name">{t('auth.fullName')}</Label>
              <Input id="name" required value={form.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" autoComplete="name" />
            </div>
          )}

          {tab === 'signup' && (
            <div className="space-y-1.5">
              <Label htmlFor="phone">{t('auth.phone')}</Label>
              <Input id="phone" value={form.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91 98XXXXXXXX" autoComplete="tel" />
            </div>
          )}

          {tab === 'signup' && role === 'buyer' && (
            <div className="space-y-1.5">
              <Label htmlFor="ctype">I am a</Label>
              <Select value={form.customerType || ''} onValueChange={(v) => update('customerType', v)}>
                <SelectTrigger id="ctype"><SelectValue placeholder="Select customer type" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="hotel">Hotel / Resort</SelectItem>
                  <SelectItem value="restaurant">Restaurant / Cafe</SelectItem>
                  <SelectItem value="architect">Architect</SelectItem>
                  <SelectItem value="interior_designer">Interior Designer</SelectItem>
                  <SelectItem value="exterior_designer">Exterior Designer</SelectItem>
                  <SelectItem value="individual">Individual (bulk buyer)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          )}

          {tab === 'signup' && role === 'vendor' && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="businessName">Business name</Label>
                <Input id="businessName" required value={form.businessName} onChange={(e) => update('businessName', e.target.value)} placeholder="e.g. Delhi Furniture House" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div className="space-y-1.5">
                  <Label htmlFor="gstin">GSTIN (optional)</Label>
                  <Input id="gstin" value={form.gstin} onChange={(e) => update('gstin', e.target.value)} placeholder="07AAAAA0000A1Z5" />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="market">Market</Label>
                  <Input id="market" value={form.market} onChange={(e) => update('market', e.target.value)} placeholder="Delhi" />
                </div>
              </div>
            </>
          )}

          {tab === 'signup' && role === 'transport' && (
            <>
              <div className="space-y-1.5">
                <Label htmlFor="companyName">Company name</Label>
                <Input id="companyName" required value={form.companyName} onChange={(e) => update('companyName', e.target.value)} placeholder="e.g. FastMove Cargo" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="vehicleTypes">Vehicle types (comma-separated)</Label>
                <Input id="vehicleTypes" value={form.vehicleTypes} onChange={(e) => update('vehicleTypes', e.target.value)} placeholder="Truck (3.5T), Tempo, Container" />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="coverageAreas">Coverage areas (comma-separated)</Label>
                <Input id="coverageAreas" value={form.coverageAreas} onChange={(e) => update('coverageAreas', e.target.value)} placeholder="Delhi NCR, Haryana, Punjab" />
              </div>
            </>
          )}

          {tab === 'signup' && role === 'sales' && (
            <div className="space-y-1.5">
              <Label htmlFor="region">Operating region</Label>
              <Input id="region" value={form.region} onChange={(e) => update('region', e.target.value)} placeholder="Delhi NCR" />
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="password">{t('auth.password')}</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPw ? 'text' : 'password'}
                required
                value={form.password}
                onChange={(e) => update('password', e.target.value)}
                placeholder="Min 8 chars, mix of letters, digits, symbols"
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
                className="pr-10"
              />
              <button type="button" onClick={() => setShowPw((v) => !v)} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground" aria-label={showPw ? t('auth.hidePassword') : t('auth.showPassword')}>
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {tab === 'signup' && form.password.length > 0 && (
              <div className="space-y-1">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div key={i} className={`h-1 flex-1 rounded-full ${i <= strength ? strengthColor : 'bg-secondary'}`} />
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground">{strengthLabel}</p>
              </div>
            )}
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? t('auth.pleaseWait') : tab === 'login' ? t('nav.login') : 'Create account'}
          </Button>

          <p className="text-center text-[11px] text-muted-foreground">
            <ShieldCheck className="mr-1 inline h-3 w-3" />
            {t('auth.protectedBy')}
          </p>
        </form>
      </div>
    </div>
  )
}
