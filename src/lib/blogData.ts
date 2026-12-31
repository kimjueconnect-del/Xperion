// Blog articles — SEO-rich content targeting high-search-rate keywords for
// bulk buying, Delhi wholesale markets, and B2B sourcing. Each article is
// structured for readability and search engine indexing.

export interface BlogArticle {
  slug: string
  title: string
  excerpt: string
  category: string
  author: string
  date: string
  readTime: string
  keywords: string[]
  content: { heading?: string; paragraph?: string; list?: string[] }[]
}

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'buy-bulk-furniture-for-restaurants-hotels-delhi',
    title: 'How to Buy Bulk Furniture for Restaurants and Hotels from Delhi Wholesale Markets',
    excerpt: 'A complete guide to sourcing restaurant tables, hotel beds, banquet chairs and office furniture in bulk from Delhi\'s Kirti Nagar and Sadar Bazaar markets — at prices that make your project viable.',
    category: 'Bulk Buying Guide',
    author: 'Hail Mary Team',
    date: '2025-01-15',
    readTime: '6 min read',
    keywords: ['buy bulk furniture for restaurant', 'buy bulk furniture for hotels', 'wholesale furniture Delhi', 'Kirti Nagar furniture wholesale', 'restaurant furniture bulk', 'hotel furniture wholesale Delhi'],
    content: [
      { heading: 'Why buy bulk furniture from Delhi?', paragraph: 'Delhi is the wholesale furniture capital of India. Markets like Kirti Nagar and Sadar Bazaar consolidate hundreds of manufacturers and godowns into a single hub, meaning you can source dining chairs, hotel beds, banquet tables, office workstations and decor in one trip — at trade prices 30-50% below retail. For hotels opening 30+ rooms or restaurants fitting out a full dining hall, the savings are significant enough to make or break a project budget.' },
      { heading: 'Top markets for bulk furniture', paragraph: 'Different Delhi markets specialise in different furniture categories:' },
      { list: ['Kirti Nagar — the largest furniture wholesale market in Asia. Wooden furniture, sofas, beds, office chairs, plywood, timber and complete fitouts.', 'Sadar Bazaar — decor, plastic goods, gift items and lighter furniture for lobbies and reception areas.', 'Chawri Bazaar — brass hardware, door handles and fittings that complement furniture installations.', 'Paharganj — budget hotel furniture and mattresses for hospitality projects.'] },
      { heading: 'How Hail Mary simplifies bulk furniture buying', paragraph: 'You no longer need to visit Delhi to access these markets. Hail Mary lists verified vendors from Kirti Nagar and Sadar Bazaar with transparent bulk pricing tiers, real product images, and integrated transport. Browse furniture, see the MOQ and per-unit price, place your order, and we handle vendor coordination and pan-India delivery — without you ever leaving your city.' },
      { heading: 'Bulk pricing explained', paragraph: 'Furniture wholesalers offer tiered pricing: the more you buy, the less you pay per unit. A dining chair might cost ₹6,800 for a set of 4 (MOQ 2), ₹6,200 at 5+ sets, and ₹5,600 at 10+ sets. Always check the bulk tier table on each product to maximise savings. For hotel projects ordering 20+ sets, the savings compound significantly.' },
      { heading: 'Tips for restaurant and hotel buyers', paragraph: 'When buying bulk furniture for restaurants and hotels, consider:' },
      { list: ['Order 10-15% extra chairs/tables to cover breakage and future expansion.', 'Confirm the warranty period — most Delhi furniture wholesalers offer 12-24 months.', 'Use the RFQ feature for custom requirements (specific wood, finish, or dimensions).', 'Consolidate your furniture, hardware and decor orders into one shipment to save on transport.', 'Check certifications like FSC for wood products and ISI for any electrical components.'] },
    ],
  },
  {
    slug: 'sadar-bazaar-wholesale-guide',
    title: 'Sadar Bazaar Wholesale Guide: What to Buy and Where',
    excerpt: 'Everything you need to know about Delhi\'s largest wholesale market — Sadar Bazaar. Learn what products to source, the best lanes for each category, and how to get the lowest trade prices.',
    category: 'Market Guide',
    author: 'Hail Mary Team',
    date: '2025-01-20',
    readTime: '7 min read',
    keywords: ['Sadar Bazaar wholesale', 'Sadar Bazaar market guide', 'wholesale market Delhi', 'buy bulk from Sadar Bazaar', 'Sadar Bazaar products', 'Delhi wholesale guide'],
    content: [
      { heading: 'About Sadar Bazaar', paragraph: 'Sadar Bazaar is the largest wholesale market in Delhi, located in the heart of the city. Spread across dozens of lanes packed with hundreds of godowns, shops and wholesale outlets, it supplies retailers, hotels, restaurants and bulk buyers across North India. The market operates six days a week (closed Sundays) and is busiest between 11 AM and 6 PM.' },
      { heading: 'What Sadar Bazaar is famous for', paragraph: 'Sadar Bazaar specialises in a wide range of products that make it a one-stop wholesale destination:' },
      { list: ['Imitation jewellery — the largest collection in Delhi, at wholesale rates', 'Toys and games — bulk supply for retailers and event organisers', 'Home decor items — showpieces, wall decor, vases and decorative pieces', 'Plastic goods — containers, storage boxes, kitchenware and household items', 'Gift items — corporate gifting, promotional items and festival supplies', 'Artificial flowers and plants — bulk supply for event decorators and hotels', 'Festival and seasonal decor — Diwali, Holi, Christmas and wedding supplies'] },
      { heading: 'Best products to buy in bulk from Sadar Bazaar', paragraph: 'For hotels and restaurants, Sadar Bazaar is ideal for sourcing lobby decor, restaurant table centrepieces, plastic storage containers, and festival decorations. For event planners and wedding organisers, the market offers imitation jewellery, decorative items, and gift supplies at prices 40-60% below retail. For retailers, it is the primary wholesale source for toys, jewellery and household goods.' },
      { heading: 'How to get the best prices', paragraph: 'Sadar Bazaar operates on volume — the more you buy, the better your rate. Always quote a quantity first, not a product, to get the wholesaler\'s attention. Cash payments often get an additional 2-5% discount. For very large orders, use Hail Mary\'s RFQ feature to post your requirement and receive competitive quotes from multiple Sadar Bazaar vendors without visiting the market.' },
    ],
  },
  {
    slug: 'chawri-bazaar-hardware-brass-wholesale',
    title: 'Chawri Bazaar: The Ultimate Guide to Wholesale Brass, Hardware and Electricals',
    excerpt: 'Chawri Bazaar in Old Delhi is the centuries-old hub for brass items, door hardware, sanitary ware and electrical fittings. Learn what to source and how architects benefit from bulk buying here.',
    category: 'Market Guide',
    author: 'Hail Mary Team',
    date: '2025-01-22',
    readTime: '6 min read',
    keywords: ['Chawri Bazaar wholesale', 'brass door handles wholesale Delhi', 'hardware wholesale Chawri Bazaar', 'sanitary ware wholesale Old Delhi', 'electrical fittings wholesale Delhi', 'copper utensils Chawri Bazaar'],
    content: [
      { heading: 'The heritage of Chawri Bazaar', paragraph: 'Chawri Bazaar is one of Delhi\'s oldest wholesale markets, dating back to the Mughal era. Located near Jama Masjid in Old Delhi, it has been the centre of the city\'s brass, copper and hardware trade for over 150 years. Generations-old family businesses here supply metal goods, hardware and electrical fittings to builders, architects and retailers across India.' },
      { heading: 'What Chawri Bazaar specialises in', paragraph: 'The market is organised by product category across its narrow lanes:' },
      { list: ['Brass and copper items — door handles, idols, utensils, decorative pieces and fittings', 'Hardware — locks, hinges, door handles, latches and architectural hardware', 'Sanitary ware — taps, showers, bathroom fittings and plumbing supplies', 'Electrical fittings — switch boards, switches, conduits and electrical accessories', 'Wholesale paper — one of Delhi\'s largest paper wholesale markets', 'Religious items — brass idols, pooja items and temple supplies'] },
      { heading: 'Why architects and designers love Chawri Bazaar', paragraph: 'Architects and interior designers source premium brass door handles, copper accents, and architectural hardware at Chawri Bazaar for 30-40% less than boutique suppliers. The market\'s specialisation in antique-finish brass makes it ideal for heritage hotel projects, luxury villas, and high-end restaurant interiors. A set of brass door handles that costs ₹2,000 in a retail showroom can be sourced at ₹850-980 wholesale here.' },
      { heading: 'Bulk buying tips for Chawri Bazaar', paragraph: 'For bulk hardware orders (100+ door handle sets, 500+ switch boards), use Hail Mary to get verified vendor quotes without navigating the crowded lanes. The market\'s wholesalers are experienced in large orders and can provide GST invoices, quality certifications, and custom finishes. Always confirm the brass purity (solid brass vs brass-plated) before placing bulk orders.' },
    ],
  },
  {
    slug: 'seelampur-led-lights-wholesale-delhi',
    title: 'Seelampur LED Lights Wholesale: Bulk Lighting Solutions for Offices, Hotels and Showrooms',
    excerpt: 'Seelampur is Delhi\'s LED lighting wholesale capital. Learn how to source LED panels, strip lights and bulbs in bulk for commercial projects at the lowest trade prices.',
    category: 'Market Guide',
    author: 'Hail Mary Team',
    date: '2025-01-25',
    readTime: '5 min read',
    keywords: ['Seelampur LED wholesale', 'LED panel lights wholesale Delhi', 'LED strip lights bulk', 'bulk LED bulbs Delhi', 'lighting wholesale Seelampur', 'commercial lighting wholesale Delhi'],
    content: [
      { heading: 'Seelampur: Delhi\'s LED lighting hub', paragraph: 'Seelampur in North-East Delhi has emerged as the wholesale capital of LED lighting in the region. The market supplies LED bulbs, ceiling panels, strip lights, street lights and electronic components to electricians, builders, architects and commercial projects across North India. If your project needs more than 50 light fixtures, Seelampur offers trade prices that no retail electrical shop can match.' },
      { heading: 'What to buy in bulk from Seelampur', paragraph: 'The market specialises in commercial and residential lighting:' },
      { list: ['LED ceiling panels (2x2, 1x4) — for offices, showrooms and commercial spaces', 'LED strip lights (RGB and single-colour) — for accent lighting and retail displays', 'LED bulbs — bulk supply for hotels, hostels and residential projects', 'Decorative lighting — chandeliers, wall lights and designer fixtures', 'Street and flood lights — for outdoor and industrial applications', 'Electronic components — drivers, circuits and LED modules'] },
      { heading: 'Pricing advantages for bulk buyers', paragraph: 'A 24W LED ceiling panel that retails at ₹450-500 is available wholesale at ₹260-350 in Seelampur, depending on quantity. For a 500-unit office fitout, that is a saving of ₹75,000-1,20,000. Hail Mary lists Seelampur vendors with transparent bulk pricing tiers (3+ units, 10+ units, 30+ units) so you can see exactly what you save at each quantity.' },
      { heading: 'Quality considerations', paragraph: 'Always check the warranty (Seelampur wholesalers offer 1-3 years on LED panels), the lumens output (not just wattage), and the colour temperature (cool daylight 6500K for offices, warm white 3000K for hospitality). Hail Mary\'s verified vendors provide specifications and certifications (ISI, CE, BEE star rating) on every product listing.' },
    ],
  },
  {
    slug: 'bulk-buying-guide-hotels-restaurants',
    title: 'The Hotel & Restaurant Bulk Buying Guide: Save 40% on Furnishing and Equipment',
    excerpt: 'A practical guide for hotel owners and restaurant managers on buying furniture, kitchenware, lighting and linens in bulk — with real price comparisons and sourcing strategies.',
    category: 'Bulk Buying Guide',
    author: 'Hail Mary Team',
    date: '2025-01-28',
    readTime: '8 min read',
    keywords: ['bulk buying guide hotels', 'restaurant supplies wholesale', 'buy bulk furniture for hotel', 'buy bulk furniture for restaurant', 'hotel equipment wholesale Delhi', 'restaurant kitchenware bulk'],
    content: [
      { heading: 'The economics of bulk buying for hospitality', paragraph: 'Opening a 30-room hotel or a 60-seat restaurant requires a staggering amount of stuff: beds, mattresses, chairs, tables, cutlery, linens, lighting, decor, kitchen equipment and more. Buying these individually from retail showrooms can inflate your budget by 40-60%. Bulk buying from Delhi wholesale markets — through a platform like Hail Mary — collapses that cost and puts the savings back into your business.' },
      { heading: 'What hotels should buy in bulk', paragraph: 'A typical hotel project needs:' },
      { list: ['Beds and mattresses (Kirti Nagar) — 30-50 units', 'Dining furniture (Kirti Nagar) — chairs and tables for the restaurant', 'Bed linen and towels (Gandhi Nagar) — 3x the room count', 'Curtain fabrics (Lajpat Nagar / Welcome) — blackout curtains for all rooms', 'Lighting (Seelampur) — LED panels, bedside lamps, corridor lighting', 'Toiletries and amenities (Sadar Bazaar) — bulk soap, shampoo, dispensers', 'Brass hardware (Chawri Bazaar) — door handles, bathroom fittings', 'Kitchen equipment (Shahdara) — utensils, cookware, storage containers'] },
      { heading: 'What restaurants should buy in bulk', paragraph: 'A new restaurant needs:' },
      { list: ['Dining tables and chairs (Kirti Nagar) — 40-80 seats', 'Stainless steel utensils (Shahdara) — plates, bowls, service items', 'Cookware (Shahdara) — kadhai, saucepans, commercial vessels', 'Table linen (Gandhi Nagar) — tablecloths, napkins, runners', 'Crockery and cutlery (Shahdara) — plates, glasses, spoons', 'Lighting (Seelampur) — ambient and task lighting', 'Kitchen appliances (Nehru Place) — commercial refrigerators, mixers'] },
      { heading: 'Real savings comparison', paragraph: 'For a 30-room hotel: retail cost of beds, mattresses, linens, lighting and hardware averages ₹18-22 lakh. Sourcing the same items in bulk from Delhi wholesale markets through Hail Mary brings the cost to ₹11-14 lakh — a saving of ₹7-8 lakh. For a restaurant fitting out 60 seats, the saving on furniture, kitchenware and lighting alone is typically ₹3-5 lakh.' },
      { heading: 'How Hail Mary helps', paragraph: 'Hail Mary connects you directly to verified vendors across all these Delhi markets. You see real product images, bulk pricing tiers and specifications upfront. Place orders, pay securely, and we coordinate transport to your location anywhere in India. No need to visit Delhi, no need to negotiate with multiple suppliers, no logistics headaches. The RFQ feature lets you post custom requirements and receive competitive quotes.' },
    ],
  },
  {
    slug: 'high-ticket-closing-sales-agents-b2b',
    title: 'High-Ticket Closing for B2B Sales Agents: A Complete Playbook',
    excerpt: 'Learn the art of closing high-value B2B deals — from finding bulk-buying leads to negotiation, objection handling and finalising contracts worth lakhs.',
    category: 'Sales Academy',
    author: 'Hail Mary Team',
    date: '2025-02-01',
    readTime: '9 min read',
    keywords: ['high ticket closing', 'B2B sales techniques', 'bulk sales closing', 'B2B negotiation', 'sales agent training', 'high value deal closing'],
    content: [
      { heading: 'What is high-ticket closing?', paragraph: 'In B2B wholesale, a "high-ticket" deal is any order worth ₹50,000 or more — often running into lakhs. Closing these deals requires a different approach than retail selling. The buyer is a business owner or procurement manager who cares about ROI, quality assurance and reliability — not just price. As a Hail Mary sales agent, your job is to connect these buyers to our vendor network and earn commission on every closed deal.' },
      { heading: 'The Hail Mary sales agent process', paragraph: 'Follow this 6-step process for every lead:' },
      { list: ['1. Find the lead — identify businesses that need bulk goods (new hotels, restaurants opening, office fitouts, event planners, architects with projects).', '2. Qualify the need — confirm what they need, the quantity, the budget and the timeline.', '3. Match to vendors — use Hail Mary\'s product catalogue and RFQ system to find the right products at the right price.', '4. Present the proposal — share product details, bulk pricing, images and delivery timeline.', '5. Handle objections — address concerns about quality, price, delivery and after-sales support.', '6. Close the deal — confirm the order, collect delivery details, and submit it through Hail Mary.'] },
      { heading: 'Finding high-value leads', paragraph: 'The best leads for bulk buying are businesses in expansion mode. Watch for: new hotel and restaurant openings (check hospitality news and Google Maps for "opening soon" listings), office relocations and expansions, school and hospital expansions, wedding planners and event companies, architects and interior designers with active projects. Reach out via LinkedIn, direct calls, or walk-ins with a Hail Mary introduction.' },
      { heading: 'Negotiation techniques that work', paragraph: 'High-ticket B2B buyers respond to value, not pressure:' },
      { list: ['Lead with savings — show the exact rupee difference between their current supplier and Hail Mary\'s bulk pricing.', 'Offer tiered quotes — present the price at MOQ, at 2x MOQ and at 3x MOQ so the buyer sees the saving curve.', 'Use social proof — share testimonials from similar businesses (hotel owners, restaurant managers) who bought through Hail Mary.', 'Address risk — emphasise verified vendors, quality certifications, secure payments and integrated transport.', 'Create urgency — mention active deals, limited stock or price increases without being pushy.'] },
      { heading: 'Objection handling cheat sheet', paragraph: 'Common objections and how to handle them:' },
      { list: ['"The price is too high" — Show the bulk tier savings. Compare to their current supplier\'s actual invoice.', '"I need to see the product first" — Share detailed product images and offer a sample order at MOQ.', '"I don\'t trust online ordering" — Explain Hail Mary\'s verified vendor system and secure payment process.', '"Delivery will be a problem" — Highlight integrated transport with tracking and pan-India coverage.', '"Let me think about it" — Set a specific follow-up date and send the proposal in writing.'] },
      { heading: 'Earning your commission', paragraph: 'Every deal you close through Hail Mary earns you a commission (typically 5% of the order value). A ₹2 lakh hotel furniture order earns you ₹10,000. Close 5 such deals a month and you earn ₹50,000 in commission alone. The sales agent dashboard tracks all your orders, commissions and total earnings in real time. High-ticket closing is a skill that compounds — the better you get, the larger the deals you can handle.' },
    ],
  },
  {
    slug: 'gaffar-market-electronics-wholesale-delhi',
    title: 'Gaffar Market Karol Bagh: Wholesale Electronics, Mobile Phones and Accessories',
    excerpt: 'Gaffar Market is Delhi\'s biggest wholesale hub for mobile phones, electronics and accessories. Learn what to source in bulk and how businesses benefit from trade prices.',
    category: 'Market Guide',
    author: 'Hail Mary Team',
    date: '2025-02-05',
    readTime: '5 min read',
    keywords: ['Gaffar Market wholesale', 'mobile phone wholesale Delhi', 'electronics wholesale Karol Bagh', 'phone accessories bulk Gaffar Market', 'Gaffar Market guide', 'bulk electronics Delhi'],
    content: [
      { heading: 'About Gaffar Market', paragraph: 'Gaffar Market, located in Karol Bagh, is Delhi\'s largest wholesale market for mobile phones, electronics and accessories. The market deals in both brand-new and refurbished devices, phone accessories, electronic gadgets and imported goods. It is the primary sourcing hub for mobile retailers, IT departments and bulk electronics buyers across North India.' },
      { heading: 'What Gaffar Market is famous for', paragraph: 'The market specialises in consumer electronics and mobile accessories:' },
      { list: ['Mobile phones — all major brands, wholesale rates for bulk orders', 'Phone cases and covers — thousands of designs at wholesale prices', 'Chargers, cables and adapters — bulk supply for retailers and offices', 'Power banks — popular for corporate gifting and retail', 'Bluetooth speakers and headphones — wholesale electronics', 'Screen protectors and tempered glass — bulk supply', 'Imported gadgets and accessories — unique products not available retail'] },
      { heading: 'Bulk buying at Gaffar Market', paragraph: 'For businesses, Gaffar Market is ideal for sourcing IT accessories in bulk. Hotels can equip rooms with chargers and Bluetooth speakers. Offices can buy power banks, cables and accessories for employees. Retailers can stock phone cases and accessories at margins of 50-100%. The market\'s wholesalers offer significant discounts for orders of 50+ units.' },
    ],
  },
  {
    slug: 'vendor-onboarding-guide-hail-mary',
    title: 'Vendor Onboarding Guide: How to Sell on Hail Mary and Grow Your Wholesale Business',
    excerpt: 'A step-by-step guide for Delhi wholesalers to list products, set bulk pricing, manage orders and expand your customer base across India through Hail Mary.',
    category: 'Vendor Guide',
    author: 'Hail Mary Team',
    date: '2025-02-08',
    readTime: '6 min read',
    keywords: ['vendor onboarding', 'wholesale business growth', 'sell wholesale online India', 'B2B vendor guide', 'list products wholesale', 'Hail Mary vendor'],
    content: [
      { heading: 'Why sell on Hail Mary?', paragraph: 'As a Delhi wholesaler, your customers are currently limited to those who can physically visit your shop or godown. Hail Mary expands your reach to buyers across India — hotels in Jaipur, restaurants in Mumbai, architects in Bengaluru — all of whom need bulk products but cannot travel to Delhi. By listing your products on Hail Mary, you get a national customer base without any marketing spend.' },
      { heading: 'How to list your products', paragraph: 'The vendor dashboard lets you create product listings in minutes:' },
      { list: ['Product name and description — clear, detailed and accurate', 'Category — choose from Furniture, Lighting & Electrical, Home Decor, Kitchen & Cookware, Building & Hardware', 'Product images — upload 3-4 high-quality photos showing different angles', 'Unit and MOQ — define your minimum order quantity (e.g. "set of 4", MOQ 2)', 'Price per unit — your wholesale rate', 'Bulk pricing tiers — offer discounts for larger orders (5+ units, 10+ units, etc.)', 'Specifications — material, dimensions, warranty and other specs', 'Stock quantity — keep updated so buyers know availability'] },
      { heading: 'Setting the right bulk pricing', paragraph: 'Bulk pricing tiers are the key to winning large orders. A typical structure: base price for MOQ, 8-10% off at 2x MOQ, 15-18% off at 5x MOQ, and 20-25% off at 10x MOQ. This encourages buyers to order more and rewards volume. Always ensure your bulk tiers still maintain your margin — Hail Mary\'s platform fee is transparent and competitive.' },
      { heading: 'Managing orders', paragraph: 'When a buyer places an order, you receive it in your vendor dashboard with the buyer\'s delivery address (vendor contact details are not shared with buyers). You prepare the order, and Hail Mary assigns a verified transport partner for pickup and delivery. You receive your payout (via bank transfer) once the order is delivered. The entire process is tracked, so you always know the status of your shipments.' },
      { heading: 'Exclusive vs regular vendors', paragraph: 'Hail Mary personally onboards select vendors as "Exclusive" — these get priority placement in search results, a verified badge, and promoted positioning. Exclusive vendors agree to maintain competitive pricing and quality standards. Regular vendors join freely and can be upgraded to Exclusive based on performance and order volume. Contact Hail Mary if you want to apply for Exclusive status.' },
    ],
  },
  {
    slug: 'transport-partner-guide-hail-mary',
    title: 'Transport Partner Guide: How Deliveries Work and How to Earn More',
    excerpt: 'A complete guide for transport companies and individuals partnering with Hail Mary — how assignments work, payout structure, and how to maximise your earnings.',
    category: 'Transport Guide',
    author: 'Hail Mary Team',
    date: '2025-02-10',
    readTime: '5 min read',
    keywords: ['transport partner guide', 'logistics partnership India', 'freight delivery Delhi', 'transport business growth', 'Hail Mary transport', 'bulk delivery partner'],
    content: [
      { heading: 'How Hail Mary transport works', paragraph: 'Hail Mary connects verified transport partners with bulk shipment orders. When a buyer places an order, Hail Mary\'s admin assigns a transport partner based on coverage area, vehicle type and rating. The transport partner receives the pickup address (vendor warehouse) and delivery address (buyer location) in their dashboard. You pick up the goods from the vendor and deliver to the buyer — Hail Mary handles the coordination and payment.' },
      { heading: 'What you need to join', paragraph: 'To become a Hail Mary transport partner, you need:' },
      { list: ['A registered transport business or be an individual transporter', 'One or more vehicles (tempo, mini truck, truck, trailer) — specify vehicle types', 'Coverage areas — the regions you can deliver to (Delhi NCR, pan-India, specific states)', 'A base rate — your per-km or per-trip rate for transport fee calculation', 'GST registration (preferred but not mandatory for individuals)'] },
      { heading: 'How assignments and payouts work', paragraph: 'When an order is assigned to you, it appears in your transport dashboard with the pickup and delivery addresses, items and the transport fee. You update the status as you progress: picked up → in transit → delivered. Once the order is delivered and the buyer confirms, Hail Mary releases your payout via bank transfer. Your earnings are tracked in the dashboard with full transparency.' },
      { heading: 'Maximising your earnings', paragraph: 'To earn more as a Hail Mary transport partner:' },
      { list: ['Cover more areas — pan-India coverage gets you more assignments than local-only.', 'Maintain a high rating — timely deliveries and careful handling boost your rating, leading to priority assignment.', 'Offer multiple vehicle types — trucks, tempos and containers handle different order sizes.', 'Respond quickly — accept assignments promptly to build reliability.', 'Exclusive partners get priority — apply for Exclusive status for first-pick on high-value shipments.'] },
    ],
  },
]
