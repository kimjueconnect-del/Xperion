import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse } from '@/lib/auth'

// GET — all RFQs for admin.
export async function GET(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const rfqs = await db.rFQ.findMany({
    orderBy: { createdAt: 'desc' },
    take: 100,
    include: { buyer: { select: { name: true, email: true, phone: true } } },
  })
  return jsonResponse({ items: rfqs })
}
