import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// GET a single RFQ (owner or admin).
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const account = await getAccountFromRequest(req)
  if (!account) return errorResponse('Login required.', 401)
  const { id } = await params
  const rfq = await db.rFQ.findUnique({ where: { id } })
  if (!rfq) return errorResponse('RFQ not found.', 404)
  if (rfq.buyerId !== account.id && account.role !== 'admin') return errorResponse('Not allowed.', 403)
  return jsonResponse({ rfq })
}

// PUT — update RFQ status (admin only).
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const { id } = await params
  const rfq = await db.rFQ.findUnique({ where: { id } })
  if (!rfq) return errorResponse('RFQ not found.', 404)
  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)
  const status = String(body.status || '').slice(0, 20)
  if (!['open', 'matched', 'closed'].includes(status)) return errorResponse('Invalid status.', 400)
  const updated = await db.rFQ.update({ where: { id }, data: { status } })
  return jsonResponse({ ok: true, rfq: updated })
}

// DELETE — delete an RFQ (owner or admin).
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const account = await getAccountFromRequest(req)
  if (!account) return errorResponse('Login required.', 401)
  const { id } = await params
  const rfq = await db.rFQ.findUnique({ where: { id } })
  if (!rfq) return errorResponse('RFQ not found.', 404)
  if (rfq.buyerId !== account.id && account.role !== 'admin') return errorResponse('Not allowed.', 403)
  await db.rFQ.delete({ where: { id } })
  return jsonResponse({ ok: true })
}
