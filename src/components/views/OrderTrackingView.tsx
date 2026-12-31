'use client'
import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@/lib/api'
import { useNavStore, useAuthStore } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { inr, dateShort, timeAgo } from '@/lib/format'
import { toast } from 'sonner'
import {
  ChevronLeft, Package, MapPin, Truck, Store, CreditCard, CheckCircle2, Clock,
  Navigation, Wallet, ArrowRight, Home, Building,
} from 'lucide-react'

const STATUS_COLOR: Record<string, string> = {
  placed: 'bg-secondary text-secondary-foreground',
  assigned: 'bg-primary/10 text-primary',
  in_transit: 'bg-brand-amber text-brand-amber-foreground',
  delivered: 'bg-primary text-primary-foreground',
  cancelled: 'bg-destructive/10 text-destructive',
}

const TRACK_ICONS: Record<string, typeof Package> = {
  placed: Package,
  paid: CreditCard,
  vendor_assigned: Store,
  transport_assigned: Truck,
  picked_up: Navigation,
  in_transit: Truck,
  delivered: CheckCircle2,
  vendor_payout: Wallet,
  transport_payout: Wallet,
}

export function OrderTrackingView({ orderId }: { orderId: string }) {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const { account, hydrated } = useAuthStore()

  const q = useQuery({
    queryKey: ['order', orderId],
    queryFn: () => apiClient.orderDetail(orderId),
    enabled: !!orderId,
  })

  if (!hydrated) return (
    <div className="mx-auto max-w-4xl px-3 py-10">
      <button onClick={() => navigate({ name: 'home' })} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> Back to home
      </button>
      <Skeleton className="h-40 w-full" />
    </div>
  )
  if (!account) {
    return (
      <div className="mx-auto max-w-2xl px-3 py-16 text-center">
        <button onClick={() => navigate({ name: 'home' })} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
          <ChevronLeft className="h-4 w-4" /> Back to home
        </button>
        <Package className="mx-auto h-10 w-10 text-muted-foreground" />
        <h2 className="mt-2 text-xl font-bold">Log in to track this order</h2>
        <Button className="mt-3" onClick={() => navigate({ name: 'login' })}>Log in</Button>
      </div>
    )
  }

  if (q.isLoading) return <div className="mx-auto max-w-4xl px-3 py-10 space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
  if (q.isError || !q.data) return <div className="mx-auto max-w-2xl px-3 py-16 text-center"><p className="text-muted-foreground">Order not found.</p><Button variant="link" onClick={() => navigate({ name: 'home' })}>Back to home</Button></div>

  const o = q.data.order

  async function pay(method: string) {
    try {
      const res = await apiClient.payOrder(orderId, method)
      toast.success(`Payment successful. Ref: ${res.reference}`)
      q.refetch()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Payment failed')
    }
  }

  return (
    <div className="mx-auto max-w-4xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> Back
      </button>

      {/* Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs text-muted-foreground">#{o.id.slice(-8).toUpperCase()}</p>
          <h1 className="text-xl font-bold text-foreground md:text-2xl">Order tracking</h1>
        </div>
        <div className="flex items-center gap-2">
          <Badge className={STATUS_COLOR[o.status] || 'bg-secondary'}>{o.status.replace('_', ' ')}</Badge>
          <Badge variant={o.paymentStatus === 'paid' ? 'default' : 'secondary'} className={o.paymentStatus === 'paid' ? 'bg-primary text-primary-foreground' : ''}>
            {o.paymentStatus === 'paid' ? 'Paid' : 'Payment pending'}
          </Badge>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {/* Left — tracking timeline */}
        <div className="md:col-span-2">
          {/* Current status banner */}
          <div className="mb-4 rounded-xl border border-border bg-card p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                <Truck className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground">
                  {o.status === 'delivered' ? 'Delivered' : o.status === 'in_transit' ? 'On the way' : o.status === 'assigned' ? 'Being prepared' : 'Order placed'}
                </p>
                <p className="text-xs text-muted-foreground">
                  {o.transport ? `Shipped via ${o.transport.companyName}` : 'Awaiting transport assignment'}
                  {o.vendor ? ` · From ${o.vendor.businessName}` : ''}
                </p>
              </div>
              <div className="ml-auto text-right">
                <p className="text-xs text-muted-foreground">Order total</p>
                <p className="text-lg font-bold text-foreground">{inr(o.total)}</p>
              </div>
            </div>
          </div>

          {/* Payment action */}
          {o.paymentStatus !== 'paid' && (
            <div className="mb-4 rounded-xl border border-brand-amber/40 bg-brand-amber/5 p-4">
              <p className="mb-2 text-sm font-semibold text-foreground">Complete payment to proceed</p>
              <div className="flex flex-wrap gap-2">
                <Button size="sm" onClick={() => pay('upi')} className="gap-1.5"><CreditCard className="h-3.5 w-3.5" /> Pay via UPI</Button>
                <Button size="sm" variant="outline" onClick={() => pay('card')} className="gap-1.5"><CreditCard className="h-3.5 w-3.5" /> Card</Button>
                <Button size="sm" variant="outline" onClick={() => pay('online')} className="gap-1.5"><CreditCard className="h-3.5 w-3.5" /> Net banking</Button>
                <Button size="sm" variant="secondary" onClick={() => pay('cod')} className="gap-1.5"><Wallet className="h-3.5 w-3.5" /> Cash on delivery</Button>
              </div>
            </div>
          )}

          {/* Tracking timeline */}
          <h2 className="mb-3 text-base font-semibold text-foreground">Tracking history</h2>
          {o.tracking.length > 0 ? (
            <ol className="relative space-y-3 border-l-2 border-border pl-6">
              {o.tracking.map((t) => {
                const Icon = TRACK_ICONS[t.status] || CheckCircle2
                return (
                  <li key={t.id} className="relative">
                    <span className="absolute -left-[31px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground ring-4 ring-background">
                      <Icon className="h-3.5 w-3.5" />
                    </span>
                    <div className="rounded-lg border border-border bg-card p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-foreground capitalize">{t.status.replace(/_/g, ' ')}</p>
                        <span className="text-[10px] text-muted-foreground">{timeAgo(t.createdAt)}</span>
                      </div>
                      <p className="mt-0.5 text-xs text-muted-foreground">{t.message}</p>
                      {t.location && <p className="mt-1 flex items-center gap-1 text-[11px] text-muted-foreground"><MapPin className="h-3 w-3" /> {t.location}</p>}
                    </div>
                  </li>
                )
              })}
            </ol>
          ) : (
            <p className="text-sm text-muted-foreground">No tracking events yet.</p>
          )}

          {/* Items */}
          <h2 className="mb-3 mt-5 text-base font-semibold text-foreground">Items in this order</h2>
          <div className="space-y-2">
            {o.items.map((it, i) => (
              <div key={i} className="flex items-center gap-3 rounded-lg border border-border bg-card p-2.5">
                {it.image && <img src={it.image} alt={it.name} className="h-12 w-12 rounded-md border border-border object-cover" />}
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">{it.name}</p>
                  <p className="text-xs text-muted-foreground">{it.qty} {it.unit} × {inr(it.pricePerUnit)}</p>
                </div>
                <span className="text-sm font-semibold">{inr(it.lineTotal)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right — addresses + payments */}
        <div className="md:col-span-1">
          <div className="sticky top-32 space-y-3">
            {/* Pickup address */}
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-foreground"><Building className="h-4 w-4 text-primary" /> Pickup (vendor)</h3>
              {o.pickupAddress && o.pickupAddress.name ? (
                <div className="text-xs text-muted-foreground">
                  <p className="font-medium text-foreground">{o.pickupAddress.name}</p>
                  <p>{o.pickupAddress.line1}</p>
                  <p>{o.pickupAddress.city}, {o.pickupAddress.state} {o.pickupAddress.pincode}</p>
                </div>
              ) : (
                <p className="text-xs text-muted-foreground">Vendor not yet assigned by admin.</p>
              )}
            </div>

            {/* Delivery address */}
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-foreground"><Home className="h-4 w-4 text-primary" /> Delivery (buyer)</h3>
              <div className="text-xs text-muted-foreground">
                <p className="font-medium text-foreground">{o.deliveryAddress.name}</p>
                <p>{o.deliveryAddress.line1}</p>
                <p>{o.deliveryAddress.city}, {o.deliveryAddress.state} {o.deliveryAddress.pincode}</p>
                <p className="mt-1">{o.deliveryAddress.phone}</p>
              </div>
            </div>

            {/* Payment summary */}
            <div className="rounded-xl border border-border bg-card p-4">
              <h3 className="mb-2 flex items-center gap-1.5 text-sm font-semibold text-foreground"><Wallet className="h-4 w-4 text-primary" /> Payments</h3>
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{inr(o.subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Transport</span><span>{inr(o.transportFee)}</span></div>
                <div className="flex justify-between border-t border-border pt-1.5 text-sm font-bold"><span>Total</span><span>{inr(o.total)}</span></div>
              </div>
              {o.payments.length > 0 && (
                <div className="mt-3 space-y-1.5 border-t border-border pt-2">
                  {o.payments.map((p) => (
                    <div key={p.id} className="flex items-center justify-between text-[11px]">
                      <span className="text-muted-foreground capitalize">{p.type.replace(/_/g, ' ')}</span>
                      <span className="font-medium text-foreground">{inr(p.amount)}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
