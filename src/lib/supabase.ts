import { createClient, type SupabaseClient } from '@supabase/supabase-js'

// ============================================================
// Hail Mary — Supabase browser client (production backend)
// ============================================================
// The storefront talks to Supabase for authentication (Google OAuth)
// while the app keeps its own httpOnly session cookie for API calls
// (/api/auth/supabase-sync exchanges the Supabase session for it).
//
// Configure via environment (Vercel project settings):
//   NEXT_PUBLIC_SUPABASE_URL
//   NEXT_PUBLIC_SUPABASE_ANON_KEY
//   SUPABASE_SERVICE_ROLE_KEY   (server-only, never exposed here)
// ============================================================

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
export const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY)

// Session persistence is disabled on purpose: the OAuth handshake in
// /auth/callback exchanges the Google identity for the app's own session
// cookie, so the Supabase session itself does not need to survive reloads.
export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
      auth: {
        persistSession: false,
        autoRefreshToken: false,
        detectSessionInUrl: false,
      },
    })
  : null
