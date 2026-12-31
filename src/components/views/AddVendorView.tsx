'use client'

import { useRef, useState } from 'react'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import {
  ChevronLeft, Store, Plus, Trash2, Package, MapPin, Loader2, Copy, Eye, EyeOff,
} from 'lucide-react'

import { apiClient } from '@/lib/api'
import { useNavStore } from '@/lib/store'
import { inr } from '@/lib/format'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'

// ============================================================
// Add Vendor — the admin-only onboarding form.
// One vendor = one account (email/password login) + profile with
// name/phones/location + N products, each with its own stock.
// Products default to "draft" (not listed on the public site) unless
// the admin ticks "list on website" per product.
// ============================================================

const CATEGORY_OPTIONS = [
  'Furniture', 'Lighting & Electrical', 'Home Decor', 'Kitchen & Cookware',
  'Building & Hardware', 'General',
]

interface ProductDraft {
  key: string
  name: string
  categoryName: string
  unit: string
  pricePerUnit: string
  stock: string
  moq: string
  description: string
  listOnSite: boolean
}

function newProductDraft(): ProductDraft {
  return {
    key: Math.random().toString(36).slice(2),
    name: '',
    categoryName: 'Furniture',
    unit: 'piece',
    pricePerUnit: '',
    stock: '',
    moq: '1',
    description: '',
    listOnSite: false,
  }
}

export function AddVendorView() {
  const navigate = useNavStore((s) => s.navigate)
  const qc = useQueryClient()

  // ---- vendor identity ----
  const [businessName, setBusinessName] = useState('')
  const [contactName, setContactName] = useState('')
  const [phone, setPhone] = useState('')
  const [altPhone, setAltPhone] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [market, setMarket] = useState('Delhi')
  const [gstin, setGstin] = useState('')
  const [exclusive, setExclusive] = useState(false)

  // ---- location: typed OR fetched via the button ----
  const [address, setAddress] = useState('')
  const [lat, setLat] = useState('')
  const [lng, setLng] = useState('')
  const [locating, setLocating] = useState(false)

  // ---- products with individual inventory ----
  const [products, setProducts] = useState<ProductDraft[]>([newProductDraft()])
  const [saving, setSaving] = useState(false)

  // Success panel after creation: credentials to hand to the vendor.
  const [created, setCreated] = useState<{ credentials: { email: string; password: string }; vendor: { businessName: string }; products: { name: string; status: string; stock: number }[] } | null>(null)

  const setProduct = (key: string, patch: Partial<ProductDraft>) =>
    setProducts((ps) => ps.map((p) => (p.key === key ? { ...p, ...patch } : p)))
  const addProductRow = () => setProducts((ps) => [...ps, newProductDraft()])
  const removeProductRow = (key: string) =>
    setProducts((ps) => (ps.length === 1 ? ps : ps.filter((p) => p.key !== key)))

  // ---- "Use my location" button ----
  const fetchLocation = () => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      toast.error('Location is not supported in this browser.')
      return
    }
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const la = pos.coords.latitude.toFixed(6)
        const ln = pos.coords.longitude.toFixed(6)
        setLat(la)
        setLng(ln)
        // If the admin hasn't typed an address, drop the coords in so the
        // field is never silently empty; reverse-geocoding requires an
        // external API key so we keep it offline-safe.
        if (!address.trim()) {
          setAddress(`Lat ${la}, Lng ${ln}`)
        }
        setLocating(false)
        toast.success('Location captured — you can also type the shop address on top of it.')
      },
      (err) => {
        setLocating(false)
        toast.error(err.message || 'Could not fetch location. Type it instead.')
      },
      { enableHighAccuracy: true, timeout: 10_000 },
    )
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validProducts = products.filter((p) => p.name.trim().length >= 2 && Number(p.pricePerUnit) > 0)
    if (!businessName.trim()) return toast.error('Business name is required.')
    if (!phone.trim()) return toast.error('Phone number is required.')
    if (!email.trim()) return toast.error('Vendor login email is required.')
    if (!password) return toast.error('Vendor login password is required.')
    if (password.length < 8) return toast.error('Password must be 8+ chars with upper, lower, number & symbol.')

    setSaving(true)
    try {
      const res = await apiClient.adminCreateVendor({
        businessName,
        contactName,
        phone,
        altPhone: altPhone || undefined,
        email,
        password,
        market,
        gstin: gstin || undefined,
        exclusive,
        address: [address, lat && lng ? `geo:${lat},${lng}` : ''].filter(Boolean).join(' · '),
        products: validProducts.map((p) => ({
          name: p.name,
          categoryName: p.categoryName,
          unit: p.unit,
          moq: Number(p.moq) || 1,
          pricePerUnit: Number(p.pricePerUnit),
          stock: Number(p.stock) || 0,
          description: p.description,
          listOnSite: p.listOnSite,
        })),
      })

      toast.success(`Vendor "${res.vendor.businessName}" created with ${res.products.length} product(s)`)
      setCreated(res)
      qc.invalidateQueries({ queryKey: ['admin'] })
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Could not create vendor')
    } finally {
      setSaving(false)
    }
  }

  const resetForm = () => {
    setBusinessName(''); setContactName(''); setPhone(''); setAltPhone('')
    setEmail(''); setPassword(''); setMarket('Delhi'); setGstin(''); setExclusive(false)
    setAddress(''); setLat(''); setLng('')
    setProducts([newProductDraft()])
    setCreated(null)
  }

  // ---- success screen: show the credentials once ----
  if (created) {
    return (
      <div className="mx-auto max-w-3xl px-3 py-4 md:px-6 md:py-6">
        <button onClick={() => navigate({ name: 'admin' })} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
          <ChevronLeft className="h-4 w-4" /> Back to admin dashboard
        </button>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <Store className="h-5 w-5 text-primary" />
              {created.vendor.businessName} added
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-lg border border-border p-3">
              <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">Vendor login credentials — share with the vendor</p>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <code className="rounded bg-muted px-2 py-1">{created.credentials.email}</code>
                <code className="rounded bg-muted px-2 py-1">{created.credentials.password}</code>
                <Button
                  size="sm" variant="outline"
                  onClick={() => {
                    navigator.clipboard?.writeText(`${created.credentials.email} / ${created.credentials.password}`)
                    toast.success('Credentials copied')
                  }}
                >
                  <Copy className="h-3.5 w-3.5" /> Copy
                </Button>
              </div>
            </div>

            {created.products.length > 0 && (
              <div>
                <p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">Products created</p>
                <ul className="space-y-1.5">
                  {created.products.map((p) => (
                    <li key={p.name} className="flex items-center justify-between gap-2 text-sm">
                      <span className="flex items-center gap-2">
                        <Package className="h-3.5 w-3.5 text-muted-foreground" />
                        {p.name}
                      </span>
                      <span className="flex items-center gap-2">
                        <Badge variant="secondary">stock {p.stock}</Badge>
                        <Badge className={p.status === 'active' ? 'bg-primary/10 text-primary' : 'bg-brand-amber text-brand-amber-foreground'}>
                          {p.status === 'active' ? 'listed on website' : 'draft (not listed)'}
                        </Badge>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <Button onClick={resetForm}>Add another vendor</Button>
              <Button variant="outline" onClick={() => navigate({ name: 'admin' })}>Back to admin dashboard</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-4xl px-3 py-4 md:px-6 md:py-6">
      <button onClick={() => navigate({ name: 'admin' })} className="mb-3 inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary">
        <ChevronLeft className="h-4 w-4" /> Back to admin dashboard
      </button>
      <div className="mb-4 flex items-center gap-2">
        <Store className="h-5 w-5 text-primary" />
        <h1 className="text-xl font-bold text-foreground md:text-2xl">Add a vendor</h1>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">
        Create the vendor&apos;s login, fill in contact details and location, then add as many products
        as you like — each with its own stock level. Products stay off the public website until you list them.
      </p>

      <form onSubmit={submit} className="space-y-6">
        {/* ---------- 1. Vendor details ---------- */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Vendor details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="av-business">Business name *</Label>
                <Input id="av-business" value={businessName} onChange={(e) => setBusinessName(e.target.value)} placeholder="e.g. Delhi Furniture House" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="av-contact">Contact person</Label>
                <Input id="av-contact" value={contactName} onChange={(e) => setContactName(e.target.value)} placeholder="e.g. Rajesh Kumar" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="av-phone">Phone number *</Label>
                <Input id="av-phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91 98xxx xxxxx" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="av-altphone">Alternate phone</Label>
                <Input id="av-altphone" type="tel" value={altPhone} onChange={(e) => setAltPhone(e.target.value)} placeholder="optional second number" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="av-market">Market</Label>
                <Input id="av-market" value={market} onChange={(e) => setMarket(e.target.value)} placeholder="Delhi" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="av-gstin">GSTIN (optional)</Label>
                <Input id="av-gstin" value={gstin} onChange={(e) => setGstin(e.target.value)} placeholder="07AAAAA1111B1Z5" />
              </div>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-border p-3">
              <Checkbox id="av-exclusive" checked={exclusive} onCheckedChange={(c) => setExclusive(!!c)} />
              <Label htmlFor="av-exclusive" className="cursor-pointer text-sm">Exclusive vendor (personally onboarded)</Label>
            </div>
          </CardContent>
        </Card>

        {/* ---------- 2. Location ---------- */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <MapPin className="h-4 w-4 text-primary" />
              Location
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="av-address">Shop address</Label>
              <Textarea
                id="av-address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                rows={2}
                placeholder="Shop 42, Bhagirath Palace, Delhi — or press the button to fetch the current location"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button type="button" variant="outline" onClick={fetchLocation} disabled={locating} className="gap-1.5">
                {locating ? <Loader2 className="h-4 w-4 animate-spin" /> : <MapPin className="h-4 w-4" />}
                {locating ? 'Fetching…' : 'Fetch location'}
              </Button>
              <span className="text-xs text-muted-foreground">
                {lat && lng ? `Captured: ${lat}, ${lng}` : 'Writes the current GPS position into the location field.'}
              </span>
            </div>
          </CardContent>
        </Card>

        {/* ---------- 3. Products & inventory ---------- */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Package className="h-4 w-4 text-primary" />
              Products &amp; inventory
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {products.map((p, idx) => (
              <div key={p.key} className="rounded-lg border border-border p-3">
                <div className="mb-2 flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Product {idx + 1}</p>
                  <Button
                    type="button" size="icon" variant="ghost" aria-label="Remove product"
                    onClick={() => removeProductRow(p.key)}
                    disabled={products.length === 1}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <Label>Product name</Label>
                    <Input value={p.name} onChange={(e) => setProduct(p.key, { name: e.target.value })} placeholder="e.g. Sheesham Wood Dining Chair" />
                  </div>
                  <div className="space-y-1">
                    <Label>Category</Label>
                    <Select value={p.categoryName} onValueChange={(v) => setProduct(p.key, { categoryName: v })}>
                      <SelectTrigger><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {CATEGORY_OPTIONS.map((c) => (
                          <SelectItem key={c} value={c}>{c}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-1">
                    <Label>Price per unit (₹) *</Label>
                    <Input type="number" min="1" step="0.01" value={p.pricePerUnit} onChange={(e) => setProduct(p.key, { pricePerUnit: e.target.value })} placeholder="6800" />
                  </div>
                  <div className="space-y-1">
                    <Label>Stock / inventory *</Label>
                    <Input type="number" min="0" value={p.stock} onChange={(e) => setProduct(p.key, { stock: e.target.value })} placeholder="320" />
                  </div>
                  <div className="space-y-1">
                    <Label>Unit</Label>
                    <Input value={p.unit} onChange={(e) => setProduct(p.key, { unit: e.target.value })} placeholder="piece / set / box" />
                  </div>
                  <div className="space-y-1">
                    <Label>MOQ</Label>
                    <Input type="number" min="1" value={p.moq} onChange={(e) => setProduct(p.key, { moq: e.target.value })} />
                  </div>
                  <div className="space-y-1 sm:col-span-2">
                    <Label>Description</Label>
                    <Textarea rows={2} value={p.description} onChange={(e) => setProduct(p.key, { description: e.target.value })} placeholder="Short description shown on the website" />
                  </div>
                </div>
                <div className="mt-2 flex items-center gap-2 rounded-md bg-muted/50 p-2">
                  <Checkbox
                    id={`list-${p.key}`}
                    checked={p.listOnSite}
                    onCheckedChange={(c) => setProduct(p.key, { listOnSite: !!c })}
                  />
                  <Label htmlFor={`list-${p.key}`} className="cursor-pointer text-sm">
                    List this product on the public website
                  </Label>
                </div>
              </div>
            ))}

            <Button type="button" variant="outline" onClick={addProductRow} className="w-full gap-1.5 border-dashed">
              <Plus className="h-4 w-4" /> Add another product
            </Button>
          </CardContent>
        </Card>

        {/* ---------- 4. Vendor login ---------- */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Vendor login</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="mb-3 text-xs text-muted-foreground">
              The vendor uses these to sign in to their own dashboard. The password is shown to you once.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-1">
                <Label htmlFor="av-email">Login email *</Label>
                <Input id="av-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vendor@example.com" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="av-password">Password *</Label>
                <div className="flex gap-2">
                  <Input
                    id="av-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="8+ chars, upper/lower/number/symbol"
                    required
                  />
                  <Button type="button" variant="ghost" size="icon" aria-label="Toggle password" onClick={() => setShowPassword((s) => !s)}>
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-muted-foreground">
            {products.filter((p) => p.name.trim()).length} product(s) · {products.filter((p) => p.listOnSite).length} will be listed on the website
          </p>
          <div className="flex gap-2">
            <Button type="button" variant="ghost" onClick={resetForm}>Clear form</Button>
            <Button type="submit" disabled={saving} className="gap-1.5">
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Store className="h-4 w-4" />}
              {saving ? 'Creating vendor…' : 'Create vendor'}
            </Button>
          </div>
        </div>
      </form>
    </div>
  )
}
