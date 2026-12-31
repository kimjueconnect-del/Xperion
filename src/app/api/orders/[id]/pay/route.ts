import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse, rateLimit, getClientIp, sanitizeText } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// POST — buyer pays for their order (simulated gateway).
// Creates a Payment record (order_payment, buyer → platform) and marks the
// order paymentStatus = paid. Also creates a tracking event.
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const ip = getClientIp(req)
  const rl = rateLimit(`pay:${ip}`, 5, 60_000)
  if (!rl.ok) return errorResponse('Too many attempts. Please wait.', 429)

  const account = await getAccountFromRequest(req)
  if (!account) return errorResponse('Login required to pay.', 401)
  const { id } = await params
  const order = await db.order.findUnique({ where: { id } })
  if (!order) return errorResponse('Order not found.', 404)
  if (order.buyerId !== account.id && account.role !== 'admin') return errorResponse('Not allowed.', 403)
  if (order.paymentStatus === 'paid') return errorResponse('Order is already paid.', 400)

  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)
  const method = ['online', 'upi', 'card', 'cod'].includes(String(body.method)) ? String(body.method) : 'online'

  // Simulated payment — always succeeds. Generate a reference number.
  const reference = 'GT' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 6).toUpperCase()

  const payment = await db.payment.create({
    data: {
      orderId: order.id,
      type: 'order_payment',
      amount: order.total,
      fromAccountId: account.id,
      toAccountId: null, // platform
      status: 'completed',
      method,
      reference,
    },
  })

  await db.order.update({ where: { id }, data: { paymentStatus: 'paid', paymentMethod: method } })
  await db.trackingEvent.create({
    data: { orderId: order.id, status: 'paid', message: `Payment of ₹${Math.round(order.total)} received via ${method.toUpperCase()}. Reference: ${reference}` },
  })

  return jsonResponse({ ok: true, payment, reference })
}
