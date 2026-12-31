import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { jsonResponse, errorResponse, rateLimit, getClientIp, sanitizeText, isName } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// GET — public list of approved testimonials.
export async function GET() {
  const items = await db.testimonial.findMany({
    where: { approved: true },
    orderBy: { createdAt: 'desc' },
    take: 50,
  })
  return jsonResponse({ items })
}

// POST — submit a new testimonial (anyone; pending approval).
export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = rateLimit(`testimonial:${ip}`, 3, 60_000)
  if (!rl.ok) return errorResponse('Too many submissions. Please wait.', 429)

  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)
  const name = sanitizeText(String(body.name || ''), 80)
  const role = sanitizeText(String(body.role || 'Individual Buyer'), 60)
  const company = body.company ? sanitizeText(String(body.company), 80) : null
  const location = sanitizeText(String(body.location || ''), 80)
  const content = sanitizeText(String(body.content || ''), 1000)
  const rating = Math.round(Number(body.rating) || 0)
  if (!isName(name)) return errorResponse('Valid name required.', 400)
  if (!content || content.length < 10) return errorResponse('Please write at least 10 characters.', 400)
  if (rating < 1 || rating > 5) return errorResponse('Rating must be 1–5.', 400)

  const t = await db.testimonial.create({
    data: { name, role, company, location, content, rating, approved: false },
  })
  return jsonResponse({ ok: true, id: t.id })
}
