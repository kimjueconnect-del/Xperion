import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse, rateLimit, getClientIp, sanitizeText } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// GET — list questions for a product (public).
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id: productId } = await params
  const product = await db.product.findFirst({ where: { OR: [{ id: productId }, { slug: productId }] } })
  if (!product) return errorResponse('Product not found.', 404)
  const questions = await db.question.findMany({
    where: { productId: product.id },
    orderBy: { createdAt: 'desc' },
    take: 30,
  })
  return jsonResponse({ items: questions })
}

// POST — ask a question (authenticated buyer, or anonymous with a name).
export async function POST(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const ip = getClientIp(req)
  const rl = rateLimit(`question:${ip}`, 5, 60_000)
  if (!rl.ok) return errorResponse('Too many questions. Please wait.', 429)

  const { id: productId } = await params
  const product = await db.product.findFirst({ where: { OR: [{ id: productId }, { slug: productId }] } })
  if (!product) return errorResponse('Product not found.', 404)

  const account = await getAccountFromRequest(req)
  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)
  const question = sanitizeText(String(body.question || ''), 500)
  if (question.length < 5) return errorResponse('Question must be at least 5 characters.', 400)
  const askerName = sanitizeText(String(body.name || (account?.name || 'Anonymous Buyer')), 60)

  const created = await db.question.create({
    data: { productId: product.id, buyerId: account?.id || null, askerName, question },
  })
  return jsonResponse({ ok: true, question: created })
}
