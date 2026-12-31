// Room Sets — curated complete room packages that buyers can purchase as a whole.
// Each set includes every item visible in the image (bed, mattress, lamps, rug, etc.)
// with individual pricing and a designer recommendation note.
// Inspired by interior design "turnkey package" pricing.

export interface RoomSetItem {
  name: string
  category: string
  price: number
  qty: number
  role: string // e.g. "Statement piece", "Functional", "Accent"
  description: string
}

export interface RoomSet {
  id: string
  slug: string
  name: string
  roomType: 'bedroom' | 'kitchen' | 'bathroom' | 'restaurant' | 'hotel-lobby' | 'cafe'
  roomTypeLabel: string
  style: 'luxury' | 'modern' | 'minimal' | 'classic' | 'commercial'
  styleLabel: string
  priceTier: 'budget' | 'premium' | 'luxury'
  priceTierLabel?: string // present on translated bundles
  image: string
  description: string
  designerNote: string
  suitableFor: string[]
  roomSize: string
  items: RoomSetItem[]
}

// Helper to compute total price
export function roomSetTotal(set: RoomSet): number {
  return set.items.reduce((sum, i) => sum + i.price * i.qty, 0)
}

export const ROOM_SETS: RoomSet[] = [
  {
    id: 'rs1',
    slug: 'luxury-master-bedroom',
    name: 'Luxury Master Bedroom Set',
    roomType: 'bedroom',
    roomTypeLabel: 'Bedroom',
    style: 'luxury',
    styleLabel: 'Luxury',
    priceTier: 'luxury',
    image: '/room-sets/bedroom-luxe.png',
    description: 'A complete luxury master bedroom featuring a king-size storage bed, premium mattress, bedside tables with lamps, a designer rug, wall painting, and coordinated bedsheets. Every item in the image is included.',
    designerNote: 'This set is designed for hotel suites and premium residential master bedrooms. The warm lighting palette and natural wood tones create a welcoming yet upscale atmosphere. The storage bed maximizes utility without compromising on aesthetics — ideal for spaces where every square foot matters.',
    suitableFor: ['hotel', 'home', 'resort'],
    roomSize: '180-250 sq ft',
    items: [
      { name: 'King Size Storage Bed (Engineered Wood)', category: 'Furniture', price: 24500, qty: 1, role: 'Statement piece', description: 'Hydraulic box storage, premium laminate finish, anti-scratch surface.' },
      { name: 'Premium Memory Foam Mattress (King)', category: 'Bedding', price: 18500, qty: 1, role: 'Comfort', description: 'Orthopedic memory foam, 8-inch thickness, breathable cover.' },
      { name: 'Bedside Table with Drawer (Pair)', category: 'Furniture', price: 6800, qty: 2, role: 'Functional', description: 'Matched finish, smooth-gliding drawers, compact footprint.' },
      { name: 'Table Lamp with Warm LED (Pair)', category: 'Lighting', price: 2400, qty: 2, role: 'Ambient', description: 'Fabric shade, warm-white LED, touch-sensitive switch.' },
      { name: 'Designer Area Rug (6x4 ft)', category: 'Decor', price: 5200, qty: 1, role: 'Accent', description: 'Hand-tufted, stain-resistant, non-slip backing.' },
      { name: 'Framed Wall Painting (Large)', category: 'Decor', price: 4500, qty: 1, role: 'Statement piece', description: 'Canvas print, wooden frame, ready to hang.' },
      { name: 'Premium Cotton Bedsheet Set (King)', category: 'Bedding', price: 2800, qty: 2, role: 'Essential', description: '300 TC cotton, 2 pillow covers, 1 bedsheet, 1 duvet cover.' },
      { name: 'Blackout Curtains (Pair, 7ft)', category: 'Decor', price: 3600, qty: 1, role: 'Functional', description: '99% light block, thermal insulated, machine washable.' },
    ],
  },
  {
    id: 'rs2',
    slug: 'minimal-scandinavian-bedroom',
    name: 'Minimal Scandinavian Bedroom Set',
    roomType: 'bedroom',
    roomTypeLabel: 'Bedroom',
    style: 'minimal',
    styleLabel: 'Minimal',
    priceTier: 'budget',
    image: '/room-sets/bedroom-minimal.png',
    description: 'A clean, minimal bedroom with a single bed, study desk, bookshelf, wall art, and a rug. Perfect for guest rooms, hostels, or compact apartments.',
    designerNote: 'Scandinavian minimalism maximizes perceived space through clean lines and natural light. This set is ideal for guest rooms, PG accommodations, and compact city apartments where space is at a premium but style should not be compromised.',
    suitableFor: ['home', 'hostel', 'guesthouse'],
    roomSize: '80-120 sq ft',
    items: [
      { name: 'Single Bed with Storage (Wood)', category: 'Furniture', price: 14500, qty: 1, role: 'Statement piece', description: 'Sheesham wood, hydraulic storage, natural matte finish.' },
      { name: 'Memory Foam Mattress (Single)', category: 'Bedding', price: 8500, qty: 1, role: 'Comfort', description: '6-inch memory foam, breathable cover, orthopedic support.' },
      { name: 'Study Desk with Shelf', category: 'Furniture', price: 5200, qty: 1, role: 'Functional', description: 'Mango wood, lower shelf, natural grain finish.' },
      { name: 'Wall Bookshelf (Floating)', category: 'Furniture', price: 3400, qty: 1, role: 'Functional', description: 'Wall-mounted, 3 tiers, invisible brackets.' },
      { name: 'Minimal Wall Art Set (3 pieces)', category: 'Decor', price: 2200, qty: 1, role: 'Accent', description: 'Framed minimalist prints, ready to hang.' },
      { name: 'Cotton Area Rug (4x3 ft)', category: 'Decor', price: 1800, qty: 1, role: 'Accent', description: 'Washable cotton, neutral tones, non-slip backing.' },
      { name: 'Cotton Bedsheet Set (Single)', category: 'Bedding', price: 1500, qty: 1, role: 'Essential', description: '200 TC cotton, 1 pillow cover, neutral color.' },
      { name: 'LED Reading Lamp', category: 'Lighting', price: 1600, qty: 1, role: 'Functional', description: 'Adjustable arm, cool daylight LED, USB charging port.' },
    ],
  },
  {
    id: 'rs3',
    slug: 'classic-royal-bedroom',
    name: 'Classic Royal Bedroom Set',
    roomType: 'bedroom',
    roomTypeLabel: 'Bedroom',
    style: 'classic',
    styleLabel: 'Classic',
    priceTier: 'luxury',
    image: '/room-sets/bedroom-classic.png',
    description: 'A regal bedroom with a carved wooden bed, rich traditional fabrics, antique lamps, and ornate decor. Designed for heritage hotels and luxury homes.',
    designerNote: 'This set draws from India\u2019s rich heritage of craftsmanship. The carved bed is the centerpiece, complemented by brass-accented lamps and rich fabric tones. Ideal for heritage properties, palace hotels, and luxury villas seeking an authentic royal aesthetic.',
    suitableFor: ['hotel', 'resort', 'heritage property'],
    roomSize: '200-300 sq ft',
    items: [
      { name: 'Carved Royal Wooden Bed (King)', category: 'Furniture', price: 48000, qty: 1, role: 'Statement piece', description: 'Hand-carved sheesham wood, traditional motifs, premium finish.' },
      { name: 'Luxury Spring Mattress (King)', category: 'Bedding', price: 22000, qty: 1, role: 'Comfort', description: 'Pocketed spring, pillow-top, premium quilted cover.' },
      { name: 'Antique Brass Bedside Lamps (Pair)', category: 'Lighting', price: 4800, qty: 2, role: 'Ambient', description: 'Antique brass finish, fabric shade, warm LED.' },
      { name: 'Traditional Area Rug (8x5 ft)', category: 'Decor', price: 8500, qty: 1, role: 'Statement piece', description: 'Persian-style pattern, hand-tufted, stain-resistant.' },
      { name: 'Oil-Style Wall Painting (Large)', category: 'Decor', price: 7500, qty: 1, role: 'Statement piece', description: 'Canvas print, ornate gold frame, traditional scene.' },
      { name: 'Silk Bedsheet Set (King, Premium)', category: 'Bedding', price: 6800, qty: 2, role: 'Essential', description: 'Silk blend, 4 pillow covers, embroidered borders.' },
      { name: 'Heavy Velvet Curtains (Pair, 8ft)', category: 'Decor', price: 7200, qty: 1, role: 'Functional', description: 'Velvet, thermal insulated, lined, royal tones.' },
      { name: 'Decorative Throw Cushions (Set of 4)', category: 'Decor', price: 3200, qty: 1, role: 'Accent', description: 'Embroidered, silk-blend covers, mixed sizes.' },
    ],
  },
  {
    id: 'rs4',
    slug: 'modern-modular-kitchen',
    name: 'Modern Modular Kitchen Set',
    roomType: 'kitchen',
    roomTypeLabel: 'Kitchen',
    style: 'modern',
    styleLabel: 'Modern',
    priceTier: 'premium',
    image: '/room-sets/kitchen-modern.png',
    description: 'A complete modular kitchen with granite countertop, stainless steel cookware set, chimney, cabinet organizers, and all essentials visible in the image.',
    designerNote: 'This modular kitchen package is engineered for efficiency. The granite countertop is heat and scratch resistant, the chimney handles heavy Indian cooking, and the cabinet organizers maximize storage. Ideal for residential kitchens and small cafe kitchens.',
    suitableFor: ['home', 'cafe', 'small restaurant'],
    roomSize: '60-100 sq ft',
    items: [
      { name: 'Granite Countertop Slab (Premium, per sqft)', category: 'Building', price: 2600, qty: 20, role: 'Statement piece', description: 'Polished black galaxy, 18mm, premium grade.' },
      { name: 'Kitchen Chimney (Wall-Mount, 90cm)', category: 'Appliance', price: 14500, qty: 1, role: 'Functional', description: '1200 m³/hr suction, auto-clean, baffle filter.' },
      { name: 'Stainless Steel Cookware Set (7 pc)', category: 'Kitchenware', price: 2900, qty: 2, role: 'Essential', description: 'SS304 food-grade, glass lids, encapsulated base.' },
      { name: 'Cabinet Organizer Set (Pull-out)', category: 'Hardware', price: 8500, qty: 1, role: 'Functional', description: '3 pull-out baskets, bottle rack, corner carousel.' },
      { name: 'Modular Cabinet Set (L-Shape)', category: 'Furniture', price: 28000, qty: 1, role: 'Statement piece', description: 'MDF cabinets, soft-close hinges, acrylic finish.' },
      { name: 'LED Under-Cabinet Lights (Strip, 3m)', category: 'Lighting', price: 3800, qty: 1, role: 'Functional', description: 'Warm white, self-adhesive, motion sensor optional.' },
      { name: 'Kitchen Tile Set (Wall, per box)', category: 'Building', price: 1800, qty: 8, role: 'Accent', description: 'Ceramic, glossy, easy-clean, 1x1 ft per tile.' },
      { name: 'Stainless Steel Utensil Rack', category: 'Kitchenware', price: 1600, qty: 1, role: 'Functional', description: 'Wall-mounted, rust-proof, 6 hooks.' },
    ],
  },
  {
    id: 'rs5',
    slug: 'commercial-restaurant-kitchen',
    name: 'Commercial Restaurant Kitchen Set',
    roomType: 'kitchen',
    roomTypeLabel: 'Kitchen',
    style: 'commercial',
    styleLabel: 'Commercial',
    priceTier: 'luxury',
    image: '/room-sets/kitchen-commercial.png',
    description: 'A full commercial kitchen fitout with steel counters, commercial cookware, shelving, exhaust hood, and professional-grade equipment. Ready to cook.',
    designerNote: 'This is a turnkey commercial kitchen package designed for restaurants, cloud kitchens, and canteens. The SS304 counters and shelving meet FSSAI standards, the exhaust hood handles heavy cooking loads, and the layout optimizes the kitchen work triangle. Scale the quantities based on your daily cover count.',
    suitableFor: ['restaurant', 'cloud kitchen', 'canteen'],
    roomSize: '150-300 sq ft',
    items: [
      { name: 'Stainless Steel Prep Counter (8ft)', category: 'Kitchenware', price: 18000, qty: 2, role: 'Statement piece', description: 'SS304, 18-gauge, undershelf, food-grade.' },
      { name: 'Commercial Exhaust Hood (6ft)', category: 'Appliance', price: 28000, qty: 1, role: 'Functional', description: 'SS body, heavy-duty blower, baffle filters.' },
      { name: 'Commercial Cookware Set (Bulk)', category: 'Kitchenware', price: 15500, qty: 1, role: 'Essential', description: 'Large kadhai, stock pots, frying pans, SS304.' },
      { name: 'Wall Shelving Unit (SS, 6ft)', category: 'Hardware', price: 8200, qty: 2, role: 'Functional', description: 'SS304, 4 tiers, 200kg load per shelf.' },
      { name: 'Stainless Steel Utensils (Bulk, 100pc)', category: 'Kitchenware', price: 12000, qty: 1, role: 'Essential', description: 'Plates, bowls, glasses, spoons, SS304 food-grade.' },
      { name: 'Anti-Fatigue Kitchen Mat (per sqm)', category: 'Hardware', price: 1400, qty: 6, role: 'Functional', description: 'Rubber, grease-resistant, slip-proof.' },
      { name: 'Commercial LED Panel (40W, per unit)', category: 'Lighting', price: 1800, qty: 6, role: 'Functional', description: 'Cool daylight, 6500K, IP44 rated for kitchen.' },
      { name: 'Kitchen Trolley (SS, 3-Tier)', category: 'Kitchenware', price: 6500, qty: 2, role: 'Functional', description: 'SS304, swivel castors, 100kg load.' },
    ],
  },
  {
    id: 'rs6',
    slug: 'elegant-guest-bathroom',
    name: 'Elegant Guest Bathroom Set',
    roomType: 'bathroom',
    roomTypeLabel: 'Bathroom',
    style: 'modern',
    styleLabel: 'Modern',
    priceTier: 'budget',
    image: '/room-sets/bathroom-elegant.png',
    description: 'A complete bathroom set with marble vanity, round mirror, brass fixtures, towel rack, and plants. Every item in the image is included.',
    designerNote: 'This bathroom package balances aesthetics with practicality. The marble-look vanity is a statement piece, brass fixtures add warmth, and the plants bring life to the space. Ideal for hotel guest bathrooms and modern residential bathrooms.',
    suitableFor: ['hotel', 'home', 'guesthouse'],
    roomSize: '35-60 sq ft',
    items: [
      { name: 'Marble-Vanity Counter with Sink', category: 'Bathroom', price: 12500, qty: 1, role: 'Statement piece', description: 'Marble-look top, ceramic basin, SS brackets.' },
      { name: 'Decorative Round Wall Mirror (60cm)', category: 'Decor', price: 2400, qty: 1, role: 'Statement piece', description: 'Metal frame, antique brass finish, 5mm float glass.' },
      { name: 'Brass Faucet Set (Mixer + Sink)', category: 'Bathroom', price: 4800, qty: 1, role: 'Functional', description: 'Antique brass, wall-mounted, 5-year warranty.' },
      { name: 'Towel Rack Set (Brass, 4-piece)', category: 'Bathroom', price: 2200, qty: 1, role: 'Functional', description: 'Towel bar, rings, robe hook, antique finish.' },
      { name: 'Bath Towel Set (Premium, 6 pieces)', category: 'Bath', price: 2800, qty: 2, role: 'Essential', description: '400 GSM cotton, 2 bath + 2 hand + 2 face towels.' },
      { name: 'Bathroom Tile Set (Floor + Wall, per box)', category: 'Building', price: 2600, qty: 6, role: 'Accent', description: 'Anti-skid floor, glossy wall, ceramic.' },
      { name: 'Indoor Plants (Set of 2, Potted)', category: 'Decor', price: 1600, qty: 1, role: 'Accent', description: 'Low-light varieties, ceramic pots included.' },
      { name: 'LED Vanity Light (Above Mirror)', category: 'Lighting', price: 1900, qty: 1, role: 'Ambient', description: 'Warm white, IP44, brushed steel finish.' },
    ],
  },
  {
    id: 'rs7',
    slug: 'luxury-master-bathroom',
    name: 'Luxury Master Bathroom Set',
    roomType: 'bathroom',
    roomTypeLabel: 'Bathroom',
    style: 'luxury',
    styleLabel: 'Luxury',
    priceTier: 'luxury',
    image: '/room-sets/bathroom-luxury.png',
    description: 'A spa-like master bathroom with freestanding bathtub, double vanity, marble tiles, brass fixtures, and mood lighting. The ultimate luxury package.',
    designerNote: 'This is a spa-grade bathroom package designed for luxury hotel suites and premium residential master bathrooms. The freestanding bathtub is the focal point, the double vanity adds convenience, and the marble tiles create a seamless premium surface. The mood lighting completes the sanctuary feel.',
    suitableFor: ['hotel', 'luxury home', 'resort'],
    roomSize: '80-120 sq ft',
    items: [
      { name: 'Freestanding Acrylic Bathtub', category: 'Bathroom', price: 32000, qty: 1, role: 'Statement piece', description: 'Acrylic, 170cm, premium gloss finish, waste included.' },
      { name: 'Double Vanity with Marble Top', category: 'Bathroom', price: 28000, qty: 1, role: 'Statement piece', description: '2 sinks, marble top, soft-close drawers, SS hardware.' },
      { name: 'Round Designer Mirror (80cm, Pair)', category: 'Decor', price: 3600, qty: 2, role: 'Accent', description: 'LED-backlit, anti-fog, touch dimmer.' },
      { name: 'Premium Brass Faucet Set (Complete)', category: 'Bathroom', price: 12000, qty: 1, role: 'Functional', description: 'Mixer, diverter, hand shower, antique brass.' },
      { name: 'Marble Floor + Wall Tiles (per box)', category: 'Building', price: 3200, qty: 20, role: 'Statement piece', description: 'Italian marble-look, large format, premium polish.' },
      { name: 'Luxury Towel Set (700 GSM, 8 pieces)', category: 'Bath', price: 5500, qty: 2, role: 'Essential', description: 'Egyptian cotton, 4 bath + 2 hand + 2 face.' },
      { name: 'Rain Shower Head + Hand Shower', category: 'Bathroom', price: 6500, qty: 1, role: 'Statement piece', description: '300mm rain shower, brass body, thermostatic mixer.' },
      { name: 'Mood LED Strips (Waterproof, 10m)', category: 'Lighting', price: 4200, qty: 1, role: 'Ambient', description: 'IP68, RGB + warm white, remote control.' },
      { name: 'Premium Bathmat + Accessories Set', category: 'Bath', price: 3200, qty: 1, role: 'Accent', description: 'Cotton bathmat, soap dispenser, holder, tray.' },
    ],
  },
  {
    id: 'rs8',
    slug: 'restaurant-dining-area',
    name: 'Restaurant Dining Area Set (10 covers)',
    roomType: 'restaurant',
    roomTypeLabel: 'Restaurant',
    style: 'modern',
    styleLabel: 'Modern',
    priceTier: 'premium',
    image: '/room-sets/restaurant-dining.png',
    description: 'A complete restaurant dining area with 10-seat setup: wooden tables, upholstered chairs, chandelier, wall decor, plants, and ambient lighting. Ready to open.',
    designerNote: 'This dining area package is designed for a 20-cover restaurant (2 table clusters of 10). The wooden tables are durable and easy to clean, the upholstered chairs add comfort for longer sittings, and the chandelier creates a focal point. Scale up for larger restaurants.',
    suitableFor: ['restaurant', 'cafe', 'banquet'],
    roomSize: '200-300 sq ft',
    items: [
      { name: 'Wooden Dining Table (6 Seater, Sheesham)', category: 'Furniture', price: 18500, qty: 2, role: 'Statement piece', description: 'Sheesham wood, natural finish, seats 6, sturdy build.' },
      { name: 'Upholstered Dining Chair (Pair)', category: 'Furniture', price: 4200, qty: 10, role: 'Functional', description: 'Padded seat, wooden frame, stain-resistant fabric.' },
      { name: 'Crystal Chandelier (8-Light)', category: 'Lighting', price: 18500, qty: 1, role: 'Statement piece', description: 'K9 crystal, chrome frame, warm LED, 60cm diameter.' },
      { name: 'Wall Decor Set (Framed, 3 pieces)', category: 'Decor', price: 4500, qty: 2, role: 'Accent', description: 'Canvas prints, wooden frames, food/art theme.' },
      { name: 'Indoor Plants (Large, Potted, Pair)', category: 'Decor', price: 3800, qty: 2, role: 'Accent', description: '5ft height, ceramic pots, low-maintenance varieties.' },
      { name: 'Table Linen Set (Per Table)', category: 'Kitchenware', price: 1800, qty: 2, role: 'Essential', description: 'Tablecloth + 6 napkins, stain-resistant, machine wash.' },
      { name: 'Crockery + Cutlery Set (20 cover)', category: 'Kitchenware', price: 9500, qty: 1, role: 'Essential', description: 'Plates, bowls, glasses, cutlery, SS304 + bone china.' },
      { name: 'Ambient Wall Sconces (Pair)', category: 'Lighting', price: 3200, qty: 4, role: 'Ambient', description: 'Warm LED, brushed steel, dimmable.' },
    ],
  },
  {
    id: 'rs9',
    slug: 'hotel-lobby-lounge',
    name: 'Hotel Lobby Lounge Set',
    roomType: 'hotel-lobby',
    roomTypeLabel: 'Hotel Lobby',
    style: 'luxury',
    styleLabel: 'Luxury',
    priceTier: 'luxury',
    image: '/room-sets/hotel-lobby.png',
    description: 'A complete hotel lobby with sofa set, coffee table, chandelier, plants, wall mirror, and reception desk. Everything you see is included.',
    designerNote: 'The hotel lobby is the first impression — this package delivers a cohesive luxury experience. The sofa set is commercial-grade for high traffic, the chandelier sets the mood, and the wall mirror adds depth and light. The reception desk is functional without dominating the space.',
    suitableFor: ['hotel', 'resort', 'corporate office'],
    roomSize: '300-500 sq ft',
    items: [
      { name: 'Commercial Sofa Set (3+1+1)', category: 'Furniture', price: 68000, qty: 1, role: 'Statement piece', description: 'High-density foam, stain-resistant fabric, commercial grade.' },
      { name: 'Designer Coffee Table (Glass Top)', category: 'Furniture', price: 12500, qty: 2, role: 'Functional', description: '8mm tempered glass, SS frame, 110x60cm.' },
      { name: 'Grand Crystal Chandelier (12-Light)', category: 'Lighting', price: 38000, qty: 1, role: 'Statement piece', description: 'K9 crystal, chrome frame, dimmable LED, 80cm.' },
      { name: 'Large Wall Mirror (Ornate, 90cm)', category: 'Decor', price: 6800, qty: 2, role: 'Accent', description: 'Ornate frame, antique finish, 5mm float glass.' },
      { name: 'Reception Desk (Curved, Modular)', category: 'Furniture', price: 32000, qty: 1, role: 'Functional', description: 'MDF + veneer, LED accent, cable management.' },
      { name: 'Large Indoor Plants (6ft, Pair)', category: 'Decor', price: 5500, qty: 2, role: 'Accent', description: 'Faux or live options, premium ceramic pots.' },
      { name: 'Lobby Area Rug (12x8 ft)', category: 'Decor', price: 18000, qty: 1, role: 'Statement piece', description: 'Hand-tufted, commercial grade, stain-resistant.' },
      { name: 'Decorative Wall Sconces (Pair)', category: 'Lighting', price: 4200, qty: 4, role: 'Ambient', description: 'Crystal accent, warm LED, dimmable.' },
    ],
  },
  {
    id: 'rs10',
    slug: 'cafe-seating-area',
    name: 'Cafe Seating Area Set (12 covers)',
    roomType: 'cafe',
    roomTypeLabel: 'Cafe',
    style: 'minimal',
    styleLabel: 'Minimal',
    priceTier: 'budget',
    image: '/room-sets/cafe-seating.png',
    description: 'A cozy cafe seating area with wooden chairs, tables, pendant lights, plants, and a bookshelf. Everything in the image for a complete cafe corner.',
    designerNote: 'This cafe package is designed for startups and small businesses. The wooden chairs and tables are durable yet stylish, the pendant lights create intimacy, and the bookshelf adds a cozy, lived-in feel. The plant accents bring warmth without maintenance overhead.',
    suitableFor: ['cafe', 'bakery', 'co-working'],
    roomSize: '150-250 sq ft',
    items: [
      { name: 'Wooden Cafe Table (4 Seater)', category: 'Furniture', price: 8200, qty: 3, role: 'Statement piece', description: 'Mango wood top, metal legs, seats 4, 120x60cm.' },
      { name: 'Wooden Cafe Chair', category: 'Furniture', price: 1800, qty: 12, role: 'Functional', description: 'Sheesham wood, natural finish, stackable, durable.' },
      { name: 'Pendant Light Set (Industrial, 3pc)', category: 'Lighting', price: 4500, qty: 1, role: 'Ambient', description: 'Metal shade, warm LED, adjustable cord, 3 lights.' },
      { name: 'Wall Bookshelf (6ft, Floating)', category: 'Furniture', price: 6800, qty: 1, role: 'Functional', description: 'Wood + metal, 5 tiers, wall-mounted.' },
      { name: 'Indoor Plants (Small, Set of 4)', category: 'Decor', price: 2800, qty: 1, role: 'Accent', description: 'Low-light, ceramic pots, assorted sizes.' },
      { name: 'Cafe Crockery Set (12 cover)', category: 'Kitchenware', price: 6500, qty: 1, role: 'Essential', description: 'Mugs, plates, saucers, SS cutlery, ceramic.' },
      { name: 'Menu Board (Chalkboard Style)', category: 'Decor', price: 2200, qty: 1, role: 'Functional', description: 'Wooden frame, magnetic surface, wall-mounted.' },
      { name: 'Cafe Area Rug (8x5 ft)', category: 'Decor', price: 3800, qty: 1, role: 'Accent', description: 'Cotton, washable, neutral pattern, non-slip.' },
    ],
  },
]

export const ROOM_TYPES = ['bedroom', 'kitchen', 'bathroom', 'restaurant', 'hotel-lobby', 'cafe'] as const
export const STYLES = ['luxury', 'modern', 'minimal', 'classic', 'commercial'] as const
export const PRICE_TIERS = ['budget', 'premium', 'luxury'] as const

export const ROOM_TYPE_LABELS: Record<string, string> = {
  bedroom: 'Bedroom', kitchen: 'Kitchen', bathroom: 'Bathroom',
  restaurant: 'Restaurant', 'hotel-lobby': 'Hotel Lobby', cafe: 'Cafe',
}

export const STYLE_LABELS: Record<string, string> = {
  luxury: 'Luxury', modern: 'Modern', minimal: 'Minimal',
  classic: 'Classic', commercial: 'Commercial',
}

export const PRICE_TIER_LABELS: Record<string, string> = {
  budget: 'Budget', premium: 'Premium', luxury: 'Luxury',
}
