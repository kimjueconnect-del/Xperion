import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse } from '@/lib/auth'

// Admin: list ALL testimonials (approved + pending).
export async function GET(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const items = await db.testimonial.findMany({ orderBy: { createdAt: 'desc' } })
  return jsonResponse({ items })
}
