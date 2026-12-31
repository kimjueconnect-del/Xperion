import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse } from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// PUT — admin assigns a vendor and/or transport to an order.
// body: { vendorId?, transportId? }
// When a vendor is assigned, the order's pickupAddress is set to the vendor's address.
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const { id } = await params
  const order = await db.order.findUnique({ where: { id } })
  if (!order) return errorResponse('Order not found.', 404)

  const body = await safeJson(req)
  if (!body) return errorResponse('Invalid request.', 400)

  const data: Record<string, unknown> = {}
  const events: { status: string; message: string }[] = []

  if (body.vendorId !== undefined) {
    const vendorId = String(body.vendorId || '')
    if (vendorId) {
      const vendor = await db.vendorProfile.findUnique({ where: { id: vendorId } })
      if (!vendor) return errorResponse('Vendor not found.', 404)
      data.vendorId = vendor.id
      data.pickupAddress = JSON.stringify({
        line1: vendor.address || vendor.businessName,
        city: 'Delhi',
        state: 'Delhi',
        pincode: '110006',
        name: vendor.businessName,
        phone: '',
      })
      events.push({ status: 'vendor_assigned', message: `Order assigned to vendor: ${vendor.businessName}` })
      // if transport already assigned and order was just 'placed', move to 'assigned'
      if (order.status === 'placed' && order.transportId) data.status = 'assigned'
    }
  }

  if (body.transportId !== undefined) {
    const transportId = String(body.transportId || '')
    if (transportId) {
      const tp = await db.transportProfile.findUnique({ where: { id: transportId } })
      if (!tp) return errorResponse('Transport not found.', 404)
      data.transportId = tp.id
      events.push({ status: 'transport_assigned', message: `Transport assigned: ${tp.companyName}` })
      if (order.status === 'placed' || (data.vendorId && order.status === 'placed')) data.status = 'assigned'
    }
  }

  const updated = await db.order.update({ where: { id }, data })
  for (const ev of events) {
    await db.trackingEvent.create({ data: { orderId: order.id, status: ev.status, message: ev.message } })
  }

  return jsonResponse({ ok: true, order: updated })
}
