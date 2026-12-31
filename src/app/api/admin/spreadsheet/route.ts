import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import { getAccountFromRequest, jsonResponse, errorResponse } from '@/lib/auth'

// GET /api/admin/spreadsheet?format=csv|json
// Full database dump in one spreadsheet: every vendor (with contact + phone +
// location) joined with every product (with its own stock/price/status).
// format=csv returns a single CSV file download; format=json returns rows
// for the in-app spreadsheet grid.
export async function GET(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)

  const { searchParams } = new URL(req.url)
  const format = searchParams.get('format') || 'json'

  const vendors = await db.vendorProfile.findMany({
    include: { account: { select: { email: true, name: true, phone: true, status: true } } },
    orderBy: { createdAt: 'desc' },
  })
  const products = await db.product.findMany({
    orderBy: { createdAt: 'desc' },
  })

  // Join products to their vendor once.
  const vendorById = new Map(vendors.map((v) => [v.id, v]))
  const rows: SpreadsheetRow[] = []
  for (const p of products) {
    const v = vendorById.get(p.vendorId)
    rows.push({
      product_id: p.id,
      product_name: p.name,
      category: p.categoryName,
      unit: p.unit,
      moq: p.moq,
      price_per_unit: p.pricePerUnit,
      stock: p.stock,
      listed_on_website: p.status === 'active',
      product_status: p.status,
      vendor_business: v?.businessName || '—',
      contact_name: v?.account.name || '',
      contact_phone: v?.account.phone || '',
      vendor_email: v?.account.email || '',
      vendor_market: v?.market || '',
      vendor_location: v?.address || '',
      vendor_verified: v?.verified || false,
      vendor_exclusive: v?.exclusive || false,
      vendor_account_status: v?.account.status || '',
      created_at: p.createdAt.toISOString().slice(0, 10),
    })
  }
  // Vendors with zero products still get a row so nothing is invisible.
  const withProducts = new Set(products.map((p) => p.vendorId))
  for (const v of vendors) {
    if (!withProducts.has(v.id)) {
      rows.push({
        product_id: '',
        product_name: '(no products yet)',
        category: '',
        unit: '',
        moq: '',
        price_per_unit: '',
        stock: '',
        listed_on_website: false,
        product_status: '',
        vendor_business: v.businessName,
        contact_name: v.account.name,
        contact_phone: v.account.phone || '',
        vendor_email: v.account.email,
        vendor_market: v.market,
        vendor_location: v.address || '',
        vendor_verified: v.verified,
        vendor_exclusive: v.exclusive,
        vendor_account_status: v.account.status,
        created_at: v.createdAt.toISOString().slice(0, 10),
      })
    }
  }

  if (format === 'csv') {
    const headers = HEADERS.map((h) => h.key)
    const esc = (val: string | number | boolean) => {
      const s = String(val ?? '')
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s
    }
    const csv = [headers.join(','), ...rows.map((r) => headers.map((h) => esc(r[h as keyof SpreadsheetRow])).join(','))].join('\n')
    return new Response(csv, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="hail-mary-database-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    })
  }

  return jsonResponse({ rows, vendors: vendors.length, products: products.length })
}

const HEADERS = [
  { key: 'vendor_business' }, { key: 'contact_name' }, { key: 'contact_phone' },
  { key: 'vendor_email' }, { key: 'vendor_market' }, { key: 'vendor_location' },
  { key: 'vendor_verified' }, { key: 'vendor_exclusive' }, { key: 'vendor_account_status' },
  { key: 'product_name' }, { key: 'category' }, { key: 'unit' }, { key: 'moq' },
  { key: 'price_per_unit' }, { key: 'stock' }, { key: 'listed_on_website' },
  { key: 'product_status' }, { key: 'created_at' },
] as const

interface SpreadsheetRow {
  product_id: string
  product_name: string
  category: string
  unit: string
  moq: number | string
  price_per_unit: number | string
  stock: number | string
  listed_on_website: boolean
  product_status: string
  vendor_business: string
  contact_name: string
  contact_phone: string
  vendor_email: string
  vendor_market: string
  vendor_location: string
  vendor_verified: boolean
  vendor_exclusive: boolean
  vendor_account_status: string
  created_at: string
}
