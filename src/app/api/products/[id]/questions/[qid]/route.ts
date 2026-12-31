import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse, sanitizeText } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// PUT — answer a question (admin or vendor who owns the product).
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string; qid: string }> }) {
  const account = await getAccountFromRequest(req)
  if (!account) return errorResponse('Login required.', 401)
  const { qid } = await params
  const question = await db.question.findUnique({ where: { id: qid }, include: { product: { include: { vendor: true } } } })
  if (!question) return errorResponse('Question not found.', 404)

  // admin, or the vendor who owns this product
  let canAnswer = account.role === 'admin'
  if (account.role === 'vendor') {
    const vp = await db.vendorProfile.findUnique({ where: { accountId: account.id } })
    if (vp && question.product.vendorId === vp.id) canAnswer = true
  }
  if (!canAnswer) return errorResponse('Not allowed to answer this question.', 403)

  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)
  const answer = sanitizeText(String(body.answer || ''), 1000)
  if (answer.length < 3) return errorResponse('Answer must be at least 3 characters.', 400)

  const updated = await db.question.update({
    where: { id: qid },
    data: { answer, answeredBy: account.name, answeredAt: new Date() },
  })
  return jsonResponse({ ok: true, question: updated })
}
