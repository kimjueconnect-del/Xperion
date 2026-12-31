import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse, rateLimit, getClientIp, sanitizeText, isName } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// GET — list the current buyer's RFQs, or all RFQs for admin.
export async function GET(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account) return errorResponse('Login required.', 401)

  const where = account.role === 'admin' ? {} : { buyerId: account.id }
  const rfqs = await db.rFQ.findMany({ where, orderBy: { createdAt: 'desc' }, take: 50 })
  return jsonResponse({ items: rfqs })
}

// POST — submit a new RFQ (buyer only).
export async function POST(req: NextRequest) {
  const ip = getClientIp(req)
  const rl = rateLimit(`rfq:${ip}`, 5, 60_000)
  if (!rl.ok) return errorResponse('Too many requests. Please wait.', 429)

  const account = await getAccountFromRequest(req)
  if (!account) return errorResponse('Login required to submit an RFQ.', 401)

  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)

  const productName = sanitizeText(String(body.productName || ''), 120)
  if (!isName(productName)) return errorResponse('Valid product name required.', 400)
  const quantity = Math.floor(Number(body.quantity) || 0)
  if (quantity < 1) return errorResponse('Quantity must be at least 1.', 400)
  const unit = sanitizeText(String(body.unit || 'piece'), 30)
  const category = sanitizeText(String(body.category || 'General'), 60)
  const deliveryLocation = sanitizeText(String(body.deliveryLocation || ''), 120)
  if (!deliveryLocation || deliveryLocation.length < 3) return errorResponse('Delivery location required.', 400)
  const targetPrice = Math.max(0, Number(body.targetPrice) || 0)
  const description = sanitizeText(String(body.description || ''), 1000)
  const leadTime = sanitizeText(String(body.leadTime || ''), 60)

  const rfq = await db.rFQ.create({
    data: { buyerId: account.id, productName, category, quantity, unit, targetPrice, deliveryLocation, description, leadTime, status: 'open' },
  })
  return jsonResponse({ ok: true, rfq })
}
