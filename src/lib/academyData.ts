// Academy training content — structured learning modules for sales agents,
// vendors and transport partners. Each role has its own set of lessons
// covering onboarding, processes, skills (like high-ticket closing) and
// platform usage.

export interface AcademyModule {
  id: string
  role: 'sales' | 'vendor' | 'transport'
  title: string
  duration: string
  lessons: { title: string; content: string; tips?: string[] }[]
}

export const ACADEMY_MODULES: AcademyModule[] = [
  // ===================== SALES AGENT ACADEMY =====================
  {
    id: 'sales-onboarding',
    role: 'sales',
    title: 'Sales Agent Onboarding',
    duration: '15 min',
    lessons: [
      {
        title: 'Welcome to Hail Mary',
        content: 'As a Hail Mary sales agent, you are the bridge between bulk buyers across India and our verified Delhi wholesale vendor network. Your role is to find businesses that need bulk products (hotels, restaurants, architects, event planners), connect them to the right vendors through our platform, and earn commission on every deal you close. This is a flexible, high-earning opportunity — you work on your own schedule and your income is directly tied to your effort and skill.',
        tips: ['You earn 5% commission on every order you close', 'A ₹2 lakh deal earns you ₹10,000', 'There is no cap on how many deals you can close', 'Your dashboard tracks all orders, commissions and earnings in real time'],
      },
      {
        title: 'Who your customers are',
        content: 'Hail Mary serves bulk buyers across India. Your target customers include: Hotel owners and managers (furniture, linens, lighting, kitchen equipment), Restaurant owners and managers (furniture, cookware, cutlery, decor), Architects and interior designers (furniture, hardware, lighting, fabrics), Exterior designers (tiles, hardware, outdoor fixtures), Event planners and wedding organisers (furniture, decor, supplies), Office managers and IT heads (furniture, electronics, lighting), School and hospital administrators (furniture, uniforms, supplies).',
        tips: ['Focus on businesses that are opening, renovating or expanding', 'Architects are repeat buyers — one relationship can yield many deals', 'Hotels and restaurants have the largest order values'],
      },
      {
        title: 'How the platform works',
        content: 'Hail Mary lists products from verified Delhi wholesalers with transparent bulk pricing. As a sales agent, you can browse the catalogue, use the RFQ (Request for Quotation) feature to post custom requirements, and create orders on behalf of your leads. When you create an order, it is linked to your account so you automatically receive the commission. The platform handles vendor coordination, transport assignment and payment — you focus on finding and closing deals.',
        tips: ['Use the RFQ feature when a buyer needs something not in the catalogue', 'Always create orders through your sales dashboard to ensure commission tracking', 'You can see product images, specs and bulk pricing to present to buyers'],
      },
    ],
  },
  {
    id: 'high-ticket-closing',
    role: 'sales',
    title: 'High-Ticket Closing Masterclass',
    duration: '25 min',
    lessons: [
      {
        title: 'What is high-ticket closing?',
        content: 'In B2B wholesale, a high-ticket deal is any order worth ₹50,000 or more — often running into lakhs. Closing these deals requires a fundamentally different approach than retail selling. The buyer is a business owner or procurement manager who cares about ROI, quality assurance and reliability — not just the lowest price. High-ticket closing is about building trust, demonstrating value and guiding the buyer through a confident decision.',
        tips: ['High-ticket buyers take longer to decide — be patient but persistent', 'Never discount your way to a close — sell the value instead', 'A single high-ticket deal can earn you more than 10 small ones'],
      },
      {
        title: 'The 6-step sales process',
        content: 'Follow this process for every lead: 1) FIND the lead — identify businesses that need bulk goods. 2) QUALIFY the need — confirm what they need, the quantity, budget and timeline. 3) MATCH to vendors — use Hail Mary\'s catalogue and RFQ to find the right products. 4) PRESENT the proposal — share product details, bulk pricing, images and delivery timeline. 5) HANDLE objections — address concerns about quality, price, delivery and trust. 6) CLOSE the deal — confirm the order, collect delivery details and submit through Hail Mary.',
        tips: ['Always qualify before presenting — don\'t waste time on unqualified leads', 'Present 2-3 options at different price points to give the buyer a choice', 'Set a specific follow-up date after every meeting'],
      },
      {
        title: 'Finding high-value leads',
        content: 'The best leads are businesses in expansion mode. Watch for: new hotel and restaurant openings (check hospitality news, Google Maps "opening soon" listings, Zomato/Swiggy new additions), office relocations and expansions (check commercial real estate news), school and hospital expansions, wedding planners and event companies (search WeddingWire, WedMeGood), architects and interior designers with active projects (LinkedIn, architectural magazines). Reach out via LinkedIn, direct calls, or walk-ins with a Hail Mary introduction.',
        tips: ['Carry a digital catalogue (screenshots or the Hail Mary URL) on your phone', 'Offer to send a formal proposal within 24 hours of first contact', 'Ask every satisfied customer for a referral'],
      },
      {
        title: 'Negotiation techniques that work',
        content: 'High-ticket B2B buyers respond to value, not pressure. Lead with savings — show the exact rupee difference between their current supplier and Hail Mary\'s bulk pricing. Offer tiered quotes — present the price at MOQ, at 2x MOQ and at 3x MOQ so the buyer sees the saving curve. Use social proof — share testimonials from similar businesses. Address risk — emphasise verified vendors, quality certifications, secure payments and integrated transport. Create urgency — mention active deals, limited stock or seasonal price changes without being pushy.',
        tips: ['Always bring a comparison: "Your current supplier charges X, Hail Mary offers the same product at Y"', 'If the buyer hesitates on price, increase the quantity to unlock a better bulk tier', 'Never badmouth a competitor — focus on your advantages'],
      },
      {
        title: 'Objection handling cheat sheet',
        content: 'Common objections and proven responses: "The price is too high" — Show the bulk tier savings and compare to their current invoice. "I need to see the product first" — Share detailed product images and offer a sample order at MOQ. "I don\'t trust online ordering" — Explain Hail Mary\'s verified vendor system, secure payment and integrated transport. "Delivery will be a problem" — Highlight pan-India transport with tracking. "Let me think about it" — Set a specific follow-up date and send the proposal in writing with a validity period.',
        tips: ['Welcome objections — they mean the buyer is engaged', 'Ask "Besides that, is there anything else holding you back?" to surface all objections', 'Address each objection fully before moving on'],
      },
      {
        title: 'Closing the deal',
        content: 'When the buyer is ready, move quickly: confirm the exact products and quantities, collect the delivery address and contact details, create the order through your sales dashboard (this links the commission to you), process the payment (the buyer can pay via UPI, card or net banking), and confirm the order is placed. Follow up after delivery to ensure satisfaction and ask for a testimonial — this becomes social proof for your next deal.',
        tips: ['Create the order immediately after verbal confirmation — don\'t let the deal cool', 'Send a written summary (email/WhatsApp) of what was agreed', 'A delivered order with a happy customer is your best marketing tool'],
      },
    ],
  },
  {
    id: 'sales-advanced',
    role: 'sales',
    title: 'Advanced Sales Strategies',
    duration: '20 min',
    lessons: [
      {
        title: 'Building a pipeline',
        content: 'Successful sales agents always have 3-5 active deals in their pipeline. Track each lead through stages: Lead Identified → Contacted → Qualified → Proposal Sent → Negotiation → Closed. Use a simple spreadsheet or CRM. The goal is to never have an empty pipeline — always be adding new leads even while closing existing ones. A healthy conversion rate is 1 in 5 qualified leads closing.',
        tips: ['Dedicate 2 hours daily to prospecting new leads', 'Follow up with old leads every 3 months — situations change', 'Track your conversion rate to identify where deals stall'],
      },
      {
        title: 'Leveraging the RFQ system',
        content: 'When a buyer needs something specific that isn\'t in the catalogue, use the RFQ (Request for Quotation) feature. Post the requirement with product name, quantity, delivery location and any specifications. Hail Mary routes it to matching vendors who respond with quotes. You then present the best quote to your buyer. This lets you serve almost any bulk requirement — not just what\'s listed.',
        tips: ['RFQs are especially powerful for custom furniture, bulk fabrics and project-specific hardware', 'Always include the exact quantity and delivery location for accurate quotes', 'Present 2-3 quotes to the buyer so they feel they have a choice'],
      },
      {
        title: 'Earning projections',
        content: 'Your earning potential scales with deal size and volume. Examples: Close 2 hotel furniture deals per month at ₹2 lakh each = ₹20,000 commission/month. Close 1 large project per month at ₹5 lakh = ₹25,000 commission/month. Close 3 restaurant fitout deals per month at ₹1.5 lakh each = ₹22,500 commission/month. Top agents closing ₹15-20 lakh in monthly orders earn ₹75,000-1,00,000 in commission alone.',
        tips: ['Focus on larger deals — a ₹5 lakh deal takes the same effort as a ₹50,000 one but pays 10x', 'Build relationships with architects — they bring repeat high-value projects', 'Quality over quantity — a well-handled deal leads to referrals'],
      },
    ],
  },
  // ===================== VENDOR ACADEMY =====================
  {
    id: 'vendor-onboarding',
    role: 'vendor',
    title: 'Vendor Onboarding Guide',
    duration: '15 min',
    lessons: [
      {
        title: 'Welcome to Hail Mary vendor network',
        content: 'As a Hail Mary vendor, you gain access to bulk buyers across India without any marketing cost. Your products are listed on our platform and visible to hotels, restaurants, architects, designers and bulk buyers nationwide. You receive orders in your dashboard, prepare the goods, and Hail Mary handles transport and payment. This expands your business beyond the physical footfall of your Delhi shop or godown.',
        tips: ['Your vendor contact details are never shared with buyers — all communication goes through Hail Mary', 'You receive your payout via bank transfer after delivery', 'Exclusive vendors get priority placement and a verified badge'],
      },
      {
        title: 'How to list products',
        content: 'The vendor dashboard lets you create product listings in minutes. For each product, provide: a clear name and detailed description, the right category (Furniture, Lighting & Electrical, Home Decor, Kitchen & Cookware, Building & Hardware), 3-4 high-quality product images showing different angles, the unit (piece, set, box, meter) and minimum order quantity (MOQ), your wholesale price per unit, bulk pricing tiers for larger orders, specifications (material, dimensions, warranty) and current stock quantity.',
        tips: ['High-quality images significantly increase order conversions', 'Detailed descriptions reduce buyer questions and speed up the sale', 'Keep your stock quantity updated to avoid cancelled orders'],
      },
      {
        title: 'Setting bulk pricing tiers',
        content: 'Bulk pricing tiers are the key to winning large orders. They reward buyers for ordering more and show the savings curve. A typical structure: base price for MOQ, 8-10% off at 2x MOQ, 15-18% off at 5x MOQ, 20-25% off at 10x MOQ. Always ensure your bulk tiers maintain your margin. The platform fee is transparent and is already factored into the final price the buyer sees.',
        tips: ['Look at what competitors charge and price competitively', 'Higher MOQ with better bulk discounts wins large project orders', 'Update pricing regularly based on raw material cost changes'],
      },
    ],
  },
  {
    id: 'vendor-orders',
    role: 'vendor',
    title: 'Managing Orders and Fulfillment',
    duration: '12 min',
    lessons: [
      {
        title: 'How orders work',
        content: 'When a buyer places an order containing your products, it appears in your vendor dashboard\'s Orders tab. You see the items, quantities, buyer delivery address (city and state) and the order total for your items. You do NOT see the buyer\'s contact details — all coordination goes through Hail Mary. You prepare the order, and Hail Mary assigns a transport partner who picks up from your location.',
        tips: ['Check your dashboard daily for new orders', 'Prepare orders within 24-48 hours of receipt for best ratings', 'Update stock quantities immediately after receiving orders'],
      },
      {
        title: 'Fulfillment process',
        content: 'The fulfillment process: 1) Receive order in your dashboard. 2) Prepare the goods — pack securely for transport. 3) Hail Mary assigns a transport partner. 4) The transport partner arrives at your pickup address to collect the goods. 5) The goods are delivered to the buyer. 6) You receive your payout via bank transfer after delivery is confirmed. The entire process is tracked with status updates, so you always know where your shipment is.',
        tips: ['Pack products securely — damage in transit hurts your rating', 'Ensure someone is available at the pickup address during business hours', 'Keep your pickup address accurate and up to date'],
      },
      {
        title: 'Quality standards',
        content: 'Maintaining quality is critical for repeat orders and good ratings. Always ship exactly what was ordered — same product, same specifications, same quality as shown in the images. If a product is out of stock, update the stock quantity immediately rather than shipping a substitute. Honour warranty commitments. Products with certifications (ISI, ISO, CE, FSC) should carry the actual certification — do not misrepresent.',
        tips: ['A 5-star rating brings more orders; a 3-star rating reduces them', 'Exclusive vendors are held to higher quality standards', 'Quality issues lead to returns, refunds and account suspension'],
      },
    ],
  },
  // ===================== TRANSPORT ACADEMY =====================
  {
    id: 'transport-onboarding',
    role: 'transport',
    title: 'Transport Partner Onboarding',
    duration: '12 min',
    lessons: [
      {
        title: 'Welcome to Hail Mary transport network',
        content: 'As a Hail Mary transport partner, you receive delivery assignments for bulk orders moving from Delhi wholesale vendors to buyers across India. Hail Mary handles the coordination, payment and tracking — you focus on safe, timely pickup and delivery. This gives you a steady stream of freight assignments without needing to find customers yourself.',
        tips: ['You receive the pickup address (vendor) and delivery address (buyer) for each assignment', 'Your payout is released via bank transfer after delivery confirmation', 'Higher-rated transport partners get priority on high-value shipments'],
      },
      {
        title: 'How assignments work',
        content: 'When Hail Mary\'s admin assigns an order to you, it appears in your transport dashboard with: the order ID and status, the items being shipped, the pickup address (vendor warehouse in Delhi) and the delivery address (buyer location anywhere in India), and the transport fee you will earn. You update the status as you progress: picked up → in transit → delivered. Each status update creates a tracking event that the buyer can see.',
        tips: ['Accept assignments promptly — fast response improves your rating', 'Check the delivery location before accepting — ensure it is in your coverage area', 'Update status in real time so buyers can track their delivery'],
      },
      {
        title: 'Pickup and delivery process',
        content: 'The process: 1) Receive the assignment in your dashboard. 2) Go to the vendor\'s pickup address in Delhi. 3) Inspect and load the goods securely. 4) Update status to "picked up". 5) Transport to the buyer\'s delivery address. 6) Update status to "in transit" during the journey. 7) Deliver to the buyer and update status to "delivered". 8) Receive your payout via bank transfer. The buyer can see every status update in their tracking page.',
        tips: ['Inspect goods at pickup — report any damage before loading', 'Secure loads properly to prevent transit damage', 'Call the buyer before delivery to confirm someone is available to receive'],
      },
    ],
  },
  {
    id: 'transport-earnings',
    role: 'transport',
    title: 'Maximising Your Earnings',
    duration: '10 min',
    lessons: [
      {
        title: 'How payouts work',
        content: 'Your transport fee is calculated based on the shipment size, distance and your base rate. It is shown in each assignment before you accept. After the order is delivered and confirmed, Hail Mary releases your payout via bank transfer. Your total earnings are tracked in the dashboard. There is no commission deducted from your fee — what you see is what you earn.',
        tips: ['Pan-India coverage gets you more (and higher-value) assignments than local-only', 'Exclusive transport partners get first pick on premium shipments', 'Maintain a high rating to be assigned more frequently'],
      },
      {
        title: 'Scaling your transport business',
        content: 'To earn more as a Hail Mary transport partner: expand your coverage areas (the more regions you cover, the more assignments you qualify for), offer multiple vehicle types (tempos for small orders, trucks for large furniture, containers for bulk hardware), maintain a high rating through timely and careful deliveries, respond to assignments quickly, and apply for Exclusive status to get priority on high-value shipments. Many partners start with one vehicle and expand their fleet as order volume grows.',
        tips: ['Track your earnings per route to identify the most profitable lanes', 'Build relationships with vendors for efficient pickups', 'Consider partnerships with other transporters for pan-India coverage'],
      },
    ],
  },
]
