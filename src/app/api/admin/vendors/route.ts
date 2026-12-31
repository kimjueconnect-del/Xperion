import { NextRequest } from 'next/server'
import { db } from '@/lib/db'
import {
  hashPassword, getAccountFromRequest,
  isEmail, isName, isPhone, isStrongPassword,
  jsonResponse, errorResponse, sanitizeText,
} from '@/lib/auth'
import { safeJson } from '@/lib/guards'

// GET all vendors (admin view) — includes account contact info.
export async function GET(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return errorResponse('Admin access required.', 403)
  const vendors = await db.vendorProfile.findMany({
    include: { account: { select: { email: true, name: true, phone: true, status: true } } },
    orderBy: { createdAt: 'desc' },
  })
  return jsonResponse({ items: vendors })
}

// POST /api/admin/vendors — full onboarding of a vendor in one shot.
// Creates the login account + vendor profile + all products with their own
// inventory in a single request, so the admin's "Add vendor" form maps 1:1
// to one API call. Products default to status 'draft' (NOT listed on the
// public site) — the admin explicitly chooses what to list later.
export async function POST(req: NextRequest) {
  const account = await getAdmin(req)
  if (!account) return errorResponse('Admin access required.', 403)

  const body = await safeJson(req, 200_000)
  if (!body) return errorResponse('Invalid request.', 400)

  // ---- vendor identity ----
  const email = String(body.email || '').trim().toLowerCase()
  const password = String(body.password || '')
  const contactName = String(body.contactName || '').trim()
  const businessName = String(body.businessName || '').trim()
  const phone = String(body.phone || '').trim()
  const altPhone = body.altPhone ? String(body.altPhone).trim() : ''
  const market = sanitizeText(String(body.market || 'Delhi'), 60)
  const gstin = body.gstin ? String(body.gstin).trim().slice(0, 20) : ''
  const address = sanitizeText(String(body.address || ''), 300)

  if (!isEmail(email)) return errorResponse('A valid email is required.', 400)
  if (!isName(businessName)) return errorResponse('Valid business name required.', 400)
  if (!isPhone(phone)) return errorResponse('A valid phone number is required.', 400)
  if (altPhone && !isPhone(altPhone)) return errorResponse('Alternate phone is invalid.', 400)
  if (contactName && !isName(contactName)) return errorResponse('Contact name is invalid.', 400)
  const pw = isStrongPassword(password)
  if (!pw.ok) return errorResponse(pw.reason || 'Password is too weak.', 400)

  const existing = await db.account.findUnique({ where: { email } })
  if (existing) return errorResponse('An account with this email already exists.', 409)

  // ---- products array (may be empty — vendor can be added without products) ----
  const rawProducts = Array.isArray(body.products) ? body.products.slice(0, 50) : []
  const products: { name: string; description: string; categoryName: string; unit: string; moq: number; pricePerUnit: number; stock: number; images: string[]; listOnSite: boolean }[] = []
  for (const raw of rawProducts) {
    const p = raw as Record<string, unknown>
    const name = sanitizeText(String(p.name || ''), 120)
    if (!isName(name)) continue // skip invalid rows rather than reject whole vendor
    const price = Number(p.pricePerUnit)
    const stock = Math.max(0, Math.floor(Number(p.stock) || 0))
    products.push({
      name,
      description: sanitizeText(String(p.description || ''), 2000),
      categoryName: sanitizeText(String(p.categoryName || 'General'), 60),
      unit: sanitizeText(String(p.unit || 'piece'), 40),
      moq: Math.max(1, Math.floor(Number(p.moq) || 1)),
      pricePerUnit: Number.isFinite(price) && price > 0 ? price : 0,
      stock,
      images: Array.isArray(p.images) ? (p.images as unknown[]).filter((u) => typeof u === 'string').slice(0, 8).map((u) => sanitizeText(String(u), 500)) : [],
      listOnSite: !!p.listOnSite,
    })
  }

  // ---- create account + vendor profile ----
  const passwordHash = await hashPassword(password)
  const acc = await db.account.create({
    data: {
      email, passwordHash, role: 'vendor',
      name: contactName || businessName,
      phone: phone || null,
      status: 'active',
    },
  })
  const vendor = await db.vendorProfile.create({
    data: {
      accountId: acc.id,
      businessName,
      gstin: gstin || null,
      market,
      exclusive: !!body.exclusive,
      verified: false,
      rating: 0,
      address: address || null,
    },
  })

  // ---- create products ----
  const createdProducts: { id: string; name: string; status: string; stock: number }[] = []
  for (const p of products) {
    let category = await db.category.findFirst({ where: { name: p.categoryName } })
    if (!category) category = await db.category.create({ data: { name: p.categoryName, slug: p.categoryName.toLowerCase().replace(/[^a-z0-9]+/g, '-') } })
    const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-' + Math.random().toString(36).slice(2, 6)
    const created = await db.product.create({
      data: {
        vendorId: vendor.id,
        name: p.name,
        slug,
        description: p.description,
        categoryId: category.id,
        categoryName: category.name,
        images: JSON.stringify(p.images),
        unit: p.unit,
        moq: p.moq,
        pricePerUnit: p.pricePerUnit,
        stock: p.stock,
        specs: JSON.stringify([]),
        certifications: JSON.stringify([]),
        rating: 0,
        featured: false,
        status: p.listOnSite ? 'active' : 'draft',
      },
    })
    createdProducts.push({ id: created.id, name: created.name, status: created.status, stock: created.stock })
  }

  // Optional: log the vendor to the audit trail.
  await db.auditLog.create({
    data: {
      accountId: account.id,
      action: 'admin.createVendor',
      detail: JSON.stringify({ vendorId: vendor.id, email, products: createdProducts.length }),
    },
  }).catch(() => {})

  return jsonResponse({
    ok: true,
    vendor: { id: vendor.id, businessName: vendor.businessName, market: vendor.market, address: vendor.address },
    account: { email: acc.email },
    credentials: { email, password }, // echoed once for the admin to hand to the vendor
    products: createdProducts,
  })
}

async function getAdmin(req: NextRequest) {
  const account = await getAccountFromRequest(req)
  if (!account || account.role !== 'admin') return null
  return account
}
