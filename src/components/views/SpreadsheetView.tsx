'use client'

import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Download, Table2, Search } from 'lucide-react'

import { apiClient } from '@/lib/api'
import type { SpreadsheetRow } from '@/lib/api'
import { inr } from '@/lib/format'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Skeleton } from '@/components/ui/skeleton'

// ============================================================
// Database spreadsheet — one flat table of EVERYTHING:
// each product joined with its vendor (name, phones, location),
// stock, price and whether it is listed on the public site.
// Filterable + downloadable as CSV.
// ============================================================

const COLUMNS: { key: keyof SpreadsheetRow; label: string; numeric?: boolean }[] = [
  { key: 'vendor_business', label: 'Vendor' },
  { key: 'contact_name', label: 'Contact' },
  { key: 'contact_phone', label: 'Phone' },
  { key: 'vendor_email', label: 'Email' },
  { key: 'vendor_market', label: 'Market' },
  { key: 'vendor_location', label: 'Location' },
  { key: 'product_name', label: 'Product' },
  { key: 'category', label: 'Category' },
  { key: 'unit', label: 'Unit' },
  { key: 'moq', label: 'MOQ', numeric: true },
  { key: 'price_per_unit', label: 'Price ₹', numeric: true },
  { key: 'stock', label: 'Stock', numeric: true },
  { key: 'listed_on_website', label: 'On website' },
  { key: 'product_status', label: 'Status' },
  { key: 'created_at', label: 'Added' },
]

export function SpreadsheetView() {
  const q = useQuery({ queryKey: ['admin', 'spreadsheet'], queryFn: () => apiClient.adminSpreadsheet() })
  const [filter, setFilter] = useState('')

  const rows = useMemo(() => {
    const all = q.data?.rows || []
    if (!filter.trim()) return all
    const f = filter.toLowerCase()
    return all.filter((r) =>
      (r.vendor_business + ' ' + r.contact_name + ' ' + r.contact_phone + ' ' + r.product_name + ' ' + r.category + ' ' + r.vendor_location)
        .toLowerCase().includes(f)
    )
  }, [q.data, filter])

  const downloadCsv = () => {
    // Authenticated download via fetch (cookie is sent) → blob → save.
    fetch('/api/admin/spreadsheet?format=csv', { credentials: 'same-origin' })
      .then((res) => {
        if (!res.ok) throw new Error('Download failed')
        return res.blob()
      })
      .then((blob) => {
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `hail-mary-database-${new Date().toISOString().slice(0, 10)}.csv`
        a.click()
        URL.revokeObjectURL(url)
        toast.success('Spreadsheet downloaded')
      })
      .catch((e) => toast.error(e instanceof Error ? e.message : 'Download failed'))
  }

  if (q.isLoading) return <Skeleton className="h-96 rounded-xl" />
  if (!q.data) return <p className="text-sm text-muted-foreground">Failed to load spreadsheet.</p>

  const listedCount = (q.data.rows || []).filter((r) => r.listed_on_website).length

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <h2 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
            <Table2 className="h-4 w-4 text-primary" /> Whole database
          </h2>
          <Badge variant="secondary">{q.data.vendors} vendors</Badge>
          <Badge variant="secondary">{q.data.products} products</Badge>
          <Badge className="bg-primary/10 text-primary">{listedCount} listed on website</Badge>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              placeholder="Filter vendors, products, phones…"
              className="h-8 w-56 pl-8"
            />
          </div>
          <Button size="sm" variant="outline" onClick={downloadCsv} className="gap-1.5">
            <Download className="h-3.5 w-3.5" /> Download CSV
          </Button>
        </div>
      </div>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-xs font-medium text-muted-foreground">
            Every vendor and every product with its own stock, price and listing state — one sheet.
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[1100px] text-xs">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  {COLUMNS.map((c) => (
                    <th key={String(c.key)} className="whitespace-nowrap px-3 py-2 text-left font-semibold text-muted-foreground">
                      {c.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td colSpan={COLUMNS.length} className="px-3 py-8 text-center text-muted-foreground">
                      No rows match &ldquo;{filter}&rdquo;.
                    </td>
                  </tr>
                ) : rows.map((r, i) => (
                  <tr key={r.product_id || `vendor-${r.vendor_email}-${i}`} className="border-b border-border/50 hover:bg-muted/30">
                    <td className="px-3 py-2 font-medium text-foreground">{r.vendor_business}</td>
                    <td className="px-3 py-2 text-muted-foreground">{r.contact_name || '—'}</td>
                    <td className="whitespace-nowrap px-3 py-2 text-muted-foreground">{r.contact_phone || '—'}</td>
                    <td className="px-3 py-2 text-muted-foreground">{r.vendor_email || '—'}</td>
                    <td className="px-3 py-2 text-muted-foreground">{r.vendor_market || '—'}</td>
                    <td className="max-w-[200px] truncate px-3 py-2 text-muted-foreground" title={r.vendor_location}>{r.vendor_location || '—'}</td>
                    <td className="px-3 py-2 font-medium text-foreground">{r.product_name}</td>
                    <td className="px-3 py-2 text-muted-foreground">{r.category || '—'}</td>
                    <td className="px-3 py-2 text-muted-foreground">{r.unit || '—'}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-muted-foreground">{r.moq || '—'}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-foreground">{r.price_per_unit !== '' ? inr(Number(r.price_per_unit)) : '—'}</td>
                    <td className="px-3 py-2 text-right tabular-nums text-foreground">{r.stock !== '' ? r.stock : '—'}</td>
                    <td className="px-3 py-2">
                      {r.product_status === '' ? '—' : (
                        <Badge className={r.listed_on_website ? 'bg-primary/10 text-primary' : 'bg-brand-amber text-brand-amber-foreground'}>
                          {r.listed_on_website ? 'Yes' : 'No'}
                        </Badge>
                      )}
                    </td>
                    <td className="px-3 py-2 text-muted-foreground">{r.product_status || '—'}</td>
                    <td className="whitespace-nowrap px-3 py-2 text-muted-foreground">{r.created_at}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
