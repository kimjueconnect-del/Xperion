'use client'
import { useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, type RFQRow } from '@/lib/api'
import { useNavStore, useAuthStore, useTranslation } from '@/lib/store'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { Badge } from '@/components/ui/badge'
import { inr, dateShort } from '@/lib/format'
import { toast } from 'sonner'
import { ChevronLeft, FileText, Send, Trash2, MapPin, Package, Clock, CheckCircle2 } from 'lucide-react'

const CATEGORIES = ['Furniture', 'Lighting & Electrical', 'Home Decor', 'Kitchen & Cookware', 'Building & Hardware', 'General']
const UNITS = ['piece', 'set', 'box', 'carton', 'meter', 'kg', 'roll']
const LEAD_TIMES = ['Within 7 days', 'Within 15 days', 'Within 30 days', 'Within 60 days', 'Flexible']

const STATUS_COLOR: Record<string, string> = {
  open: 'bg-primary/10 text-primary',
  matched: 'bg-brand-amber text-brand-amber-foreground',
  closed: 'bg-secondary text-secondary-foreground',
}

export function RFQView() {
  const navigate = useNavStore((s) => s.navigate)
  const back = useNavStore((s) => s.back)
  const { account, hydrated } = useAuthStore()
  const qc = useQueryClient()
  const { t } = useTranslation()
  const [submitting, setSubmitting] = useState(false)
  const [form, setForm] = useState({
    productName: '', category: 'General', quantity: '', unit: 'piece',
    targetPrice: '', deliveryLocation: '', description: '', leadTime: 'Within 15 days',
  })

  const rfqsQ = useQuery({
    queryKey: ['myRFQs'],
    queryFn: () => apiClient.myRFQs(),
    enabled: !!account,
  })

  if (!hydrated) return (
    <div className="mx-auto max-w-4xl px-3 py-10">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>
      <Skeleton className="h-40 w-full" />
    </div>
  )
  if (!account) {
    return (
      <div className="mx-auto max-w-2xl px-3 py-16 text-center">
        <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
          <ChevronLeft className="h-4 w-4" /> {t('common.back')}
        </button>
        <FileText className="mx-auto h-10 w-10 text-muted-foreground" />
        <h2 className="mt-2 text-xl font-bold">{t('rfq.logInToPost')}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{t('rfq.logInDesc')}</p>
        <Button className="mt-3" onClick={() => navigate({ name: 'login' })}>{t('nav.login')}</Button>
      </div>
    )
  }

  function update(k: string, v: string) { setForm((f) => ({ ...f, [k]: v })) }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.productName.trim() || !form.deliveryLocation.trim() || !form.quantity) {
      toast.error('Please fill product name, quantity and delivery location.')
      return
    }
    setSubmitting(true)
    try {
      await apiClient.submitRFQ({
        productName: form.productName.trim(),
        category: form.category,
        quantity: Number(form.quantity),
        unit: form.unit,
        targetPrice: Number(form.targetPrice) || 0,
        deliveryLocation: form.deliveryLocation.trim(),
        description: form.description.trim(),
        leadTime: form.leadTime,
      })
      toast.success('RFQ submitted! Verified vendors will be notified.')
      setForm({ productName: '', category: 'General', quantity: '', unit: 'piece', targetPrice: '', deliveryLocation: '', description: '', leadTime: 'Within 15 days' })
      qc.invalidateQueries({ queryKey: ['myRFQs'] })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to submit RFQ')
    } finally {
      setSubmitting(false)
    }
  }

  async function removeRFQ(id: string) {
    try {
      await apiClient.deleteRFQ(id)
      toast.success('RFQ deleted')
      qc.invalidateQueries({ queryKey: ['myRFQs'] })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Failed to delete')
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={back} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> {t('common.back')}
      </button>
      <div className="mb-4 flex items-center gap-2">
        <FileText className="h-6 w-6 text-primary" />
        <h1 className="text-xl font-bold text-foreground md:text-2xl">{t('rfq.title')}</h1>
      </div>
      <p className="mb-5 text-sm text-muted-foreground">
        {t('rfq.desc')}
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        {/* Form */}
        <form onSubmit={submit} className="rounded-xl border border-border bg-card p-4">
          <h2 className="mb-3 text-base font-semibold text-foreground">{t('rfq.newRequirement')}</h2>
          <div className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="pn">{t('rfq.productName')}</Label>
              <Input id="pn" value={form.productName} onChange={(e) => update('productName', e.target.value)} placeholder="e.g. Banquet Chairs (Stackable)" required />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1.5">
                <Label htmlFor="cat">{t('rfq.category')}</Label>
                <Select value={form.category} onValueChange={(v) => update('category', v)}>
                  <SelectTrigger id="cat"><SelectValue /></SelectTrigger>
                  <SelectContent>{CATEGORIES.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="lt">{t('rfq.leadTime')}</Label>
                <Select value={form.leadTime} onValueChange={(v) => update('leadTime', v)}>
                  <SelectTrigger id="lt"><SelectValue /></SelectTrigger>
                  <SelectContent>{LEAD_TIMES.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}</SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1.5">
                <Label htmlFor="qty">{t('rfq.quantity')}</Label>
                <Input id="qty" type="number" min="1" value={form.quantity} onChange={(e) => update('quantity', e.target.value)} placeholder="200" required />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="unit">{t('rfq.unit')}</Label>
                <Select value={form.unit} onValueChange={(v) => update('unit', v)}>
                  <SelectTrigger id="unit"><SelectValue /></SelectTrigger>
                  <SelectContent>{UNITS.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}</SelectContent>
                </Select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="tp">{t('rfq.targetPrice')}</Label>
                <Input id="tp" type="number" min="0" value={form.targetPrice} onChange={(e) => update('targetPrice', e.target.value)} placeholder="1200" />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="loc">{t('rfq.deliveryLocation')}</Label>
              <Input id="loc" value={form.deliveryLocation} onChange={(e) => update('deliveryLocation', e.target.value)} placeholder="e.g. Jaipur, Rajasthan" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="desc">{t('rfq.description')}</Label>
              <Textarea id="desc" value={form.description} onChange={(e) => update('description', e.target.value)} placeholder="Describe the product, material, finish, any special requirements…" className="min-h-20 resize-none" maxLength={1000} />
            </div>
            <Button type="submit" className="w-full" disabled={submitting}>
              <Send className="mr-1.5 h-4 w-4" /> {submitting ? 'Submitting…' : t('rfq.submit')}
            </Button>
          </div>
        </form>

        {/* My RFQs */}
        <div>
          <h2 className="mb-3 text-base font-semibold text-foreground">{t('rfq.myRFQs')}</h2>
          {rfqsQ.isLoading ? (
            <div className="space-y-2">{Array.from({ length: 3 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}</div>
          ) : rfqsQ.data && rfqsQ.data.items.length > 0 ? (
            <div className="space-y-3">
              {rfqsQ.data.items.map((r) => <RFQCard key={r.id} rfq={r} onDelete={removeRFQ} />)}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-border p-8 text-center">
              <FileText className="mx-auto h-8 w-8 text-muted-foreground" />
              <p className="mt-2 text-sm text-muted-foreground">No RFQs yet. Submit your first requirement.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function RFQCard({ rfq, onDelete }: { rfq: RFQRow; onDelete: (id: string) => void }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-sm font-semibold text-foreground">{rfq.productName}</p>
          <p className="text-xs text-muted-foreground">{rfq.category} · {dateShort(rfq.createdAt)}</p>
        </div>
        <Badge className={STATUS_COLOR[rfq.status] || 'bg-secondary'}>{rfq.status}</Badge>
      </div>
      <div className="mt-2 grid grid-cols-2 gap-2 text-xs">
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Package className="h-3.5 w-3.5 text-primary" /> {rfq.quantity} {rfq.unit}
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <MapPin className="h-3.5 w-3.5 text-primary" /> {rfq.deliveryLocation}
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          {rfq.targetPrice > 0 ? <span>Target: {inr(rfq.targetPrice)}/{rfq.unit}</span> : <span>Target: Get best price</span>}
        </div>
        <div className="flex items-center gap-1.5 text-muted-foreground">
          <Clock className="h-3.5 w-3.5 text-primary" /> {rfq.leadTime}
        </div>
      </div>
      {rfq.description && <p className="mt-2 text-xs text-muted-foreground">{rfq.description}</p>}
      <div className="mt-3 flex items-center justify-between border-t border-border pt-2">
        <span className="inline-flex items-center gap-1 text-[11px] text-muted-foreground">
          {rfq.status === 'matched' ? <><CheckCircle2 className="h-3.5 w-3.5 text-primary" /> Vendors matched</> : 'Awaiting vendor responses'}
        </span>
        <button onClick={() => onDelete(rfq.id)} className="text-muted-foreground hover:text-destructive" aria-label="Delete RFQ">
          <Trash2 className="h-4 w-4" />
        </button>
      </div>
    </div>
  )
}
