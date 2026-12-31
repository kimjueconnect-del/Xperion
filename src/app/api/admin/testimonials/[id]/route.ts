import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// Admin: approve/unapprove or delete a testimonial.
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const { id } = await params
  const t = await db.testimonial.findUnique({ where: { id } })
  if (!t) return errorResponse('Testimonial not found.', 404)
  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)
  const data: Record<string, unknown> = {}
  if (body.approved !== undefined) data.approved = !!body.approved
  const updated = await db.testimonial.update({ where: { id }, data })
  return jsonResponse({ ok: true, testimonial: updated })
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const { id } = await params
  await db.testimonial.delete({ where: { id } })
  return jsonResponse({ ok: true })
}
