import { NextRequest } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { db } from '@/lib/db'
import {
  signToken,
  setSessionCookie,
  isValidRole,
  rateLimit,
  getClientIp,
  jsonResponse,
  errorResponse,
} from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// ============================================================
// Supabase (Google OAuth) → app session sync
// ============================================================
// Called by /auth/callback after the Google OAuth handshake. Verifies the
// Supabase access token server-side (service-role client), upserts the
// matching Account row, then issues the app's own httpOnly session cookie
// so every existing API route (cart, orders, vendor dashboards, admin…)
// keeps working unchanged.
// ============================================================

const SUPABASE_URL = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY || ''

export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = rateLimit(`supabase-sync:${ip}`, 10, 60_000)
  if (!rl.ok) return errorResponse('Too many attempts. Please wait a minute.', 429)

  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
    return errorResponse('Supabase is not configured on this server.', 503)
  }

  const body = await safeJson(req)
  const accessToken = typeof body?.accessToken === 'string' ? body.accessToken : ''
  if (!accessToken) return errorResponse('Missing Supabase access token.', 400)

  const admin = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  })
  const { data, error } = await admin.auth.getUser(accessToken)
  if (error || !data?.user) {
    return errorResponse('Could not verify the Google sign-in. Please try again.', 401)
  }

  const su = data.user
  const email = (su.email || '').trim().toLowerCase()
  if (!email) return errorResponse('The Google account did not share an email address.', 400)

  const meta = (su.user_metadata || {}) as Record<string, unknown>
  const name =
    typeof meta.full_name === 'string' && meta.full_name.trim()
      ? meta.full_name.trim().slice(0, 80)
      : typeof meta.name === 'string' && meta.name.trim()
        ? meta.name.trim().slice(0, 80)
        : email.split('@')[0]
  const phone = typeof meta.phone === 'string' && meta.phone ? meta.phone.slice(0, 18) : undefined
  // Only non-privileged roles can come from OAuth metadata; admin accounts
  // are provisioned internally, never through Google sign-up.
  const metaRole = typeof meta.role === 'string' ? meta.role : ''
  const role = isValidRole(metaRole) && metaRole !== 'admin' ? metaRole : 'buyer'

  // OAuth accounts can never log in with a password — sentinel hash.
  const oauthHash = `oauth-google-${su.id}`

  let account = await db.account.findUnique({ where: { email } })

  if (!account) {
    account = await db.account.create({
      data: { email, passwordHash: oauthHash, role, name, phone, status: 'active' },
    })
    await db.auditLog.create({ data: { accountId: account.id, action: 'signup', ip, detail: 'google-oauth' } })
  } else {
    if (account.status !== 'active') {
      return errorResponse('This account has been suspended. Contact support.', 403)
    }
    // Existing accounts keep their role and credentials; backfill the
    // profile name only when it was empty.
    if (!account.name && name) {
      account = await db.account.update({ where: { id: account.id }, data: { name } })
    }
  }

  const token = await signToken({
    sub: account.id,
    role: account.role,
    email: account.email,
    name: account.name,
  })
  const res = jsonResponse({
    ok: true,
    account: { id: account.id, email: account.email, role: account.role, name: account.name, phone: account.phone },
  })
  setSessionCookie(res, token)
  await db.auditLog.create({ data: { accountId: account.id, action: 'login', ip, detail: 'google-oauth' } })
  return res
}
