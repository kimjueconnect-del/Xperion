'use client'
import { useEffect, useRef, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { apiClient } from '@/lib/api'
import { useAuthStore, useNavStore } from '@/lib/store'
import { Logo } from '@/components/shared/Logo'
import { toast } from 'sonner'

/**
 * /auth/callback — Google OAuth (Supabase) landing page.
 *
 * Flow: Google redirects back here with ?code=…; we exchange it for a
 * Supabase session, then hand the verified identity to /api/auth/supabase-sync
 * which issues the app's own httpOnly session cookie. The Supabase session
 * is then dropped — the app cookie is the session of record.
 */
export default function AuthCallbackPage() {
  const navigate = useNavStore((s) => s.navigate)
  const setAuth = useAuthStore((s) => s.setAuth)
  const [status, setStatus] = useState('Completing your sign-in…')
  const ranRef = useRef(false)

  useEffect(() => {
    if (ranRef.current) return
    ranRef.current = true
    ;(async () => {
      try {
        if (!supabase) throw new Error('Supabase is not configured on this deployment.')

        const params = new URLSearchParams(window.location.search)
        const errParam = params.get('error_description') || params.get('error')
        if (errParam) throw new Error(String(errParam))

        const code = params.get('code')
        if (!code) throw new Error('No sign-in code found in the URL.')

        setStatus('Verifying with Google…')
        const { data, error } = await supabase.auth.exchangeCodeForSession(code)
        if (error || !data.session) throw new Error(error?.message || 'The sign-in could not be completed.')

        setStatus('Setting up your account…')
        const res = await apiClient.supabaseSync({ accessToken: data.session.access_token })
        setAuth(res.account)
        await supabase.auth.signOut()

        toast.success('Signed in with Google')
        const r = res.account.role
        if (r === 'admin') navigate({ name: 'admin' })
        else if (r === 'vendor') navigate({ name: 'vendor' })
        else if (r === 'transport') navigate({ name: 'transport' })
        else if (r === 'sales') navigate({ name: 'sales' })
        else navigate({ name: 'home' })
      } catch (err) {
        toast.error(err instanceof Error ? err.message : 'Google sign-in failed.')
        navigate({ name: 'login' })
      }
    })()
  }, [navigate, setAuth])

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-4 px-3">
      <Logo />
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
        {status}
      </div>
    </div>
  )
}
