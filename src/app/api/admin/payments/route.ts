import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse, sanitizeText } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// GET — admin sees all payments across all orders.
export async function GET(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const payments = await db.payment.findMany({
    orderBy: { createdAt: 'desc' },
    take: 200,
    include: {
      order: { select: { id: true, buyer: { select: { name: true } } } },
      fromAccount: { select: { name: true, email: true } },
      toAccount: { select: { name: true, email: true } },
    },
  })
  return jsonResponse({ items: payments })
}

// POST — admin creates a vendor or transport payout from an order's payment.
// body: { orderId, type: 'vendor_payout'|'transport_payout', amount, toAccountId, method, reference }
export async function POST(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)

  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)
  const orderId = String(body.orderId || '')
  const type = String(body.type || '')
  if (!['vendor_payout', 'transport_payout', 'commission'].includes(type)) return errorResponse('Invalid payout type.', 400)
  const amount = Number(body.amount)
  if (!Number.isFinite(amount) || amount <= 0) return errorResponse('Valid amount required.', 400)
  const toAccountId = String(body.toAccountId || '')
  const toAcc = await db.account.findUnique({ where: { id: toAccountId } })
  if (!toAcc) return errorResponse('Recipient account not found.', 404)

  const order = await db.order.findUnique({ where: { id: orderId } })
  if (!order) return errorResponse('Order not found.', 404)

  const method = sanitizeText(String(body.method || 'bank_transfer'), 20)
  const reference = sanitizeText(String(body.reference || 'GT' + Date.now().toString(36).toUpperCase()), 40)

  const payment = await db.payment.create({
    data: {
      orderId: order.id,
      type,
      amount,
      fromAccountId: null, // platform
      toAccountId: toAcc.id,
      status: 'completed',
      method,
      reference,
    },
  })

  // tracking event for transparency
  const label = type === 'vendor_payout' ? 'vendor' : type === 'transport_payout' ? 'transport partner' : 'sales representative'
  await db.trackingEvent.create({
    data: { orderId: order.id, status: type, message: `Payout of ₹${Math.round(amount)} released to ${label} (${toAcc.name}). Reference: ${reference}` },
  })

  return jsonResponse({ ok: true, payment })
}
