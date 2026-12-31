// Typed API client for the storefront. All calls use relative paths so the
// gateway can route them correctly.
import type { ProductPublic, DealPublic, Category, Market } from './types'

async function api<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    headers: { 'Content-Type': 'application/json', ...(options?.headers || {}) },
    ...options,
    credentials: 'same-origin',
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const msg = (data && (data.error || data.message)) || `Request failed (${res.status})`
    const err = new Error(msg) as Error & { status: number }
    err.status = res.status
    throw err
  }
  return data as T
}

export const apiClient = {
  // ---- public catalog ----
  products: (params: Record<string, string | number | undefined> = {}) => {
    const q = new URLSearchParams()
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== '') q.set(k, String(v))
    return api<{ items: ProductPublic[]; total: number; page: number; pages: number; limit: number }>(`/api/products?${q.toString()}`)
  },
  product: (id: string) => api<ProductPublic & { reviews: { id: string; rating: number; comment: string; createdAt: string; buyerName: string }[]; questions: QuestionRow[] }>(`/api/products/${id}`),
  deals: (featured?: boolean) => api<{ items: DealPublic[] }>(`/api/deals${featured ? '?featured=1' : ''}`),
  categories: () => api<{ items: Category[] }>('/api/categories'),
  markets: () => api<{ items: Market[] }>('/api/markets'),

  // ---- auth ----
  signup: (body: Record<string, unknown>) => api<{ ok: boolean; account: { id: string; email: string; role: string; name: string } }>('/api/auth/signup', { method: 'POST', body: JSON.stringify(body) }),
  login: (body: { email: string; password: string }) => api<{ ok: boolean; account: { id: string; email: string; role: string; name: string; phone?: string } }>('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  logout: () => api<{ ok: boolean }>('/api/auth/logout', { method: 'POST' }),
  me: () => api<{ account: { id: string; email: string; role: string; name: string; phone?: string } | null; profile: unknown }>('/api/auth/me'),
  // Google OAuth via Supabase — the /auth/callback page exchanges the
  // Supabase session for the app's own session cookie here.
  supabaseSync: (body: { accessToken: string }) => api<{ ok: boolean; account: { id: string; email: string; role: string; name: string; phone?: string } }>('/api/auth/supabase-sync', { method: 'POST', body: JSON.stringify(body) }),

  // ---- reviews ----
  addReview: (productId: string, rating: number, comment: string) => api<{ ok: boolean; review: unknown }>(`/api/products/${productId}/reviews`, { method: 'POST', body: JSON.stringify({ rating, comment }) }),

  // ---- Q&A (Amazon-style product questions) ----
  askQuestion: (productId: string, question: string, name?: string) => api<{ ok: boolean; question: QuestionRow }>(`/api/products/${productId}/questions`, { method: 'POST', body: JSON.stringify({ question, name }) }),
  answerQuestion: (productId: string, qid: string, answer: string) => api<{ ok: boolean; question: QuestionRow }>(`/api/products/${productId}/questions/${qid}`, { method: 'PUT', body: JSON.stringify({ answer }) }),

  // ---- Get Best Price inquiry (IndiaMART-style) ----
  sendInquiry: (productId: string, body: { quantity: number; targetPrice?: number; deliveryLocation: string; notes?: string; name?: string; phone?: string; email?: string; leadTime?: string }) => api<{ ok: boolean; rfq: RFQRow }>(`/api/products/${productId}/inquiry`, { method: 'POST', body: JSON.stringify(body) }),

  // ---- RFQ (Request for Quotation — Alibaba-style) ----
  myRFQs: () => api<{ items: RFQRow[] }>('/api/rfq'),
  submitRFQ: (body: { productName: string; category: string; quantity: number; unit: string; targetPrice: number; deliveryLocation: string; description: string; leadTime: string }) => api<{ ok: boolean; rfq: RFQRow }>('/api/rfq', { method: 'POST', body: JSON.stringify(body) }),
  deleteRFQ: (id: string) => api<{ ok: boolean }>(`/api/rfq/${id}`, { method: 'DELETE' }),

  // ---- orders ----
  placeOrder: (body: { items: { productId: string; qty: number }[]; deliveryAddress: Record<string, string> }) => api<{ ok: boolean; order: { id: string; total: number; status: string; transportAssigned: boolean } }>('/api/orders', { method: 'POST', body: JSON.stringify(body) }),
  myOrders: () => api<{ items: OrderRow[] }>('/api/orders'),
  orderDetail: (id: string) => api<{ order: OrderDetailRow }>(`/api/orders/${id}`),
  payOrder: (id: string, method: string) => api<{ ok: boolean; payment: PaymentRow; reference: string }>(`/api/orders/${id}/pay`, { method: 'POST', body: JSON.stringify({ method }) }),

  // ---- testimonials (Reviews page) ----
  testimonials: () => api<{ items: TestimonialRow[] }>('/api/testimonials'),
  submitTestimonial: (body: { name: string; role: string; company?: string; location: string; content: string; rating: number }) => api<{ ok: boolean; id: string }>('/api/testimonials', { method: 'POST', body: JSON.stringify(body) }),

  // ---- vendor ----
  vendorProducts: () => api<{ items: VendorProductRow[] }>('/api/vendor/products'),
  vendorCreateProduct: (body: Record<string, unknown>) => api<{ ok: boolean; product: VendorProductRow }>('/api/vendor/products', { method: 'POST', body: JSON.stringify(body) }),
  vendorUpdateProduct: (id: string, body: Record<string, unknown>) => api<{ ok: boolean; product: VendorProductRow }>(`/api/vendor/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  vendorDeleteProduct: (id: string) => api<{ ok: boolean }>(`/api/vendor/products/${id}`, { method: 'DELETE' }),
  vendorOrders: () => api<{ items: VendorOrderRow[] }>('/api/vendor/orders'),

  // ---- transport ----
  transportOrders: () => api<{ items: TransportOrderRow[] }>('/api/transport/orders'),

  // ---- sales ----
  salesOrders: () => api<{ items: SalesOrderRow[] }>('/api/sales/orders'),
  salesCreateOrder: (body: { items: { productId: string; qty: number }[]; deliveryAddress: Record<string, string> }) => api<{ ok: boolean; order: { id: string; total: number; commission: number; status: string } }>('/api/sales/orders', { method: 'POST', body: JSON.stringify(body) }),

  // ---- admin ----
  adminStats: () => api<AdminStats>('/api/admin/stats'),
  adminProducts: () => api<{ items: AdminProductRow[] }>('/api/admin/products'),
  adminCreateProduct: (body: Record<string, unknown>) => api<{ ok: boolean; product: AdminProductRow }>('/api/admin/products', { method: 'POST', body: JSON.stringify(body) }),
  adminUpdateProduct: (id: string, body: Record<string, unknown>) => api<{ ok: boolean }>(`/api/admin/products/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  adminDeleteProduct: (id: string) => api<{ ok: boolean }>(`/api/admin/products/${id}`, { method: 'DELETE' }),
  adminVendors: () => api<{ items: AdminVendorRow[] }>('/api/admin/vendors'),
  adminCreateVendor: (body: Record<string, unknown>) => api<{ ok: boolean; vendor: { id: string; businessName: string }; credentials: { email: string; password: string }; products: { id: string; name: string; status: string; stock: number }[] }>('/api/admin/vendors', { method: 'POST', body: JSON.stringify(body) }),
  adminSpreadsheet: () => api<{ rows: SpreadsheetRow[]; vendors: number; products: number }>('/api/admin/spreadsheet'),
  adminUpdateVendor: (id: string, body: Record<string, unknown>) => api<{ ok: boolean }>(`/api/admin/vendors/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  adminDeleteVendor: (id: string) => api<{ ok: boolean }>(`/api/admin/vendors/${id}`, { method: 'DELETE' }),
  adminTransport: () => api<{ items: AdminTransportRow[] }>('/api/admin/transport'),
  adminUpdateTransport: (id: string, body: Record<string, unknown>) => api<{ ok: boolean }>(`/api/admin/transport/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  adminDeleteTransport: (id: string) => api<{ ok: boolean }>(`/api/admin/transport/${id}`, { method: 'DELETE' }),
  adminSales: () => api<{ items: AdminSalesRow[] }>('/api/admin/sales'),
  adminUpdateSales: (id: string, body: Record<string, unknown>) => api<{ ok: boolean }>(`/api/admin/sales/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  adminDeleteSales: (id: string) => api<{ ok: boolean }>(`/api/admin/sales/${id}`, { method: 'DELETE' }),
  adminDeals: () => api<{ items: AdminDealRow[] }>('/api/admin/deals'),
  adminCreateDeal: (body: Record<string, unknown>) => api<{ ok: boolean }>('/api/admin/deals', { method: 'POST', body: JSON.stringify(body) }),
  adminUpdateDeal: (id: string, body: Record<string, unknown>) => api<{ ok: boolean }>(`/api/admin/deals/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  adminDeleteDeal: (id: string) => api<{ ok: boolean }>(`/api/admin/deals/${id}`, { method: 'DELETE' }),
  adminOrders: () => api<{ items: AdminOrderRow[] }>('/api/admin/orders'),
  adminUpdateOrder: (id: string, status: string) => api<{ ok: boolean }>(`/api/admin/orders/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }),
  adminRFQs: () => api<{ items: AdminRFQRow[] }>('/api/admin/rfq'),
  adminUpdateRFQ: (id: string, status: string) => api<{ ok: boolean; rfq: RFQRow }>(`/api/rfq/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }),
  adminTestimonials: () => api<{ items: TestimonialRow[] }>('/api/admin/testimonials'),
  adminUpdateTestimonial: (id: string, approved: boolean) => api<{ ok: boolean }>(`/api/admin/testimonials/${id}`, { method: 'PUT', body: JSON.stringify({ approved }) }),
  adminDeleteTestimonial: (id: string) => api<{ ok: boolean }>(`/api/admin/testimonials/${id}`, { method: 'DELETE' }),
  adminPayments: () => api<{ items: AdminPaymentRow[] }>('/api/admin/payments'),
  adminCreatePayout: (body: { orderId: string; type: 'vendor_payout' | 'transport_payout' | 'commission'; amount: number; toAccountId: string; method?: string; reference?: string }) => api<{ ok: boolean; payment: PaymentRow }>('/api/admin/payments', { method: 'POST', body: JSON.stringify(body) }),
  adminAssignOrder: (id: string, body: { vendorId?: string; transportId?: string }) => api<{ ok: boolean }>(`/api/orders/${id}/assign`, { method: 'PUT', body: JSON.stringify(body) }),
}

export type {
  ProductPublic, DealPublic, Category, Market,
}

export interface OrderRow {
  id: string
  items: { productId: string; name: string; unit: string; qty: number; pricePerUnit: number; lineTotal: number; image: string }[]
  subtotal: number
  transportFee: number
  total: number
  status: string
  deliveryAddress: Record<string, string>
  createdAt: string
}
export interface VendorProductRow {
  id: string; name: string; slug: string; description: string; categoryName: string; images: string;
  unit: string; moq: number; pricePerUnit: number; bulkTiers: string; stock: number; specs: string;
  rating: number; featured: boolean; status: string; createdAt: string
}
export interface VendorOrderRow {
  id: string; status: string; total: number;
  items: { productId: string; name: string; qty: number; pricePerUnit: number; lineTotal: number; unit: string }[];
  deliveryAddress: Record<string, string>; createdAt: string
}
export interface TransportOrderRow {
  id: string; status: string; total: number; transportFee: number;
  items: { name: string; qty: number }[]; deliveryAddress: Record<string, string>; createdAt: string
}
export interface SalesOrderRow {
  id: string; status: string; total: number; salesCommission: number;
  items: { name: string; qty: number }[]; deliveryAddress: Record<string, string>; createdAt: string
}
export interface AdminStats {
  products: number; vendors: number; transport: number; sales: number; orders: number; deals: number; buyers: number; revenue: number; ordersByStatus: Record<string, number>
}
export interface AdminProductRow {
  id: string; name: string; pricePerUnit: number; stock: number; status: string; featured: boolean; categoryName: string;
  vendor: { businessName: string; exclusive: boolean }; createdAt: string
}
export interface AdminVendorRow {
  id: string; businessName: string; market: string; exclusive: boolean; verified: boolean; rating: number;
  account: { email: string; name: string; phone: string | null; status: string }; createdAt: string
}

// ---- Admin spreadsheet (full database join) ----
export interface SpreadsheetRow {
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
export interface AdminTransportRow {
  id: string; companyName: string; exclusive: boolean; verified: boolean; rating: number; baseRate: number;
  vehicleTypes: string; coverageAreas: string;
  account: { email: string; name: string; phone: string | null; status: string }; createdAt: string
}
export interface AdminSalesRow {
  id: string; region: string; commissionPct: number; totalEarned: number; status: string;
  account: { email: string; name: string; phone: string | null; status: string }; createdAt: string
}
export interface AdminDealRow {
  id: string; title: string; discountPct: number; active: boolean; featured: boolean; productId: string;
  product: { name: string; id: string } | null; createdAt: string
}
export interface AdminOrderRow {
  id: string; status: string; subtotal: number; transportFee: number; total: number; salesCommission: number;
  items: { name: string; qty: number; lineTotal: number }[];
  buyer: { name: string; email: string; phone: string | null };
  transport: string | null; salesPerson: string | null;
  deliveryAddress: Record<string, string>; createdAt: string
}

// ---- RFQ (Request for Quotation) ----
export interface RFQRow {
  id: string; buyerId: string; productName: string; category: string; quantity: number; unit: string;
  targetPrice: number; deliveryLocation: string; description: string; status: string; leadTime: string;
  createdAt: string; updatedAt: string
}
export interface AdminRFQRow extends RFQRow {
  buyer: { name: string; email: string; phone: string | null }
}

// ---- Q&A ----
export interface QuestionRow {
  id: string; askerName: string; question: string; answer: string | null;
  answeredBy: string | null; createdAt: string; answeredAt: string | null
}

// ---- Testimonials ----
export interface TestimonialRow {
  id: string; name: string; role: string; company: string | null; rating: number;
  content: string; location: string; approved: boolean; createdAt: string
}

// ---- Payments ----
export interface PaymentRow {
  id: string; orderId: string; type: string; amount: number; status: string;
  method: string | null; reference: string | null; createdAt: string
}
export interface AdminPaymentRow extends PaymentRow {
  fromAccount: { name: string; email: string } | null
  toAccount: { name: string; email: string } | null
  order: { id: string; buyer: { name: string } }
}

// ---- Order detail (with tracking + payments) ----
export interface OrderDetailRow {
  id: string
  items: { productId: string; name: string; unit: string; qty: number; pricePerUnit: number; lineTotal: number; image: string }[]
  subtotal: number
  transportFee: number
  total: number
  status: string
  paymentStatus: string
  paymentMethod: string | null
  deliveryAddress: Record<string, string>
  pickupAddress: Record<string, string>
  vendor: { businessName: string; market: string } | null
  transport: { companyName: string } | null
  tracking: { id: string; status: string; message: string; location: string | null; createdAt: string }[]
  payments: PaymentRow[]
  createdAt: string
}
