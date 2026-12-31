import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse, rateLimit, getClientIp, sanitizeText, isName, isEmail, isPhone } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// POST — "Get Best Price" inquiry for a specific product (IndiaMART-style).
// Creates a special RFQ linked to this product. Works for logged-in buyers
// and guests (with name + phone).
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const ip = getClientIp(req)
  const rl = rateLimit(`inquiry:${ip}`, 5, 60_000)
  if (!rl.ok) return errorResponse('Too many requests. Please wait.', 429)

  const { id: productId } = await params
  const product = await db.product.findFirst({ where: { OR: [{ id: productId }, { slug: productId }] } })
  if (!product) return errorResponse('Product not found.', 404)

  const account = await getAccountFromRequest(req)
  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)

  const quantity = Math.floor(Number(body.quantity) || 0)
  if (quantity < product.moq) return errorResponse(`Minimum order quantity is ${product.moq} ${product.unit}.`, 400)
  const targetPrice = Math.max(0, Number(body.targetPrice) || 0)
  const deliveryLocation = sanitizeText(String(body.deliveryLocation || ''), 120)
  if (!deliveryLocation || deliveryLocation.length < 3) return errorResponse('Delivery location required.', 400)
  const notes = sanitizeText(String(body.notes || ''), 500)

  // For guests, require name + phone; create a lightweight buyer account.
  let buyerId = account?.id
  if (!buyerId) {
    const name = sanitizeText(String(body.name || ''), 80)
    const phone = sanitizeText(String(body.phone || ''), 18)
    const email = String(body.email || '').trim().toLowerCase()
    if (!isName(name)) return errorResponse('Valid name required.', 400)
    if (!isPhone(phone)) return errorResponse('Valid phone required.', 400)
    if (!isEmail(email)) return errorResponse('Valid email required.', 400)
    const existing = await db.account.findUnique({ where: { email } })
    buyerId = existing?.id
    if (!buyerId) {
      const newAcc = await db.account.create({
        data: { email, passwordHash: 'inquiry-' + Math.random().toString(36).slice(2), role: 'buyer', name, phone, status: 'active' },
      })
      buyerId = newAcc.id
    }
  }

  const rfq = await db.rFQ.create({
    data: {
      buyerId,
      productName: `${product.name} (Inquiry)`,
      category: product.categoryName,
      quantity,
      unit: product.unit,
      targetPrice,
      deliveryLocation,
      description: `Product: ${product.name}. ${notes}`,
      status: 'open',
      leadTime: sanitizeText(String(body.leadTime || 'Within 30 days'), 60),
    },
  })
  return jsonResponse({ ok: true, rfq })
}
