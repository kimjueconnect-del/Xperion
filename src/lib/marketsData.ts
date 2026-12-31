// Delhi wholesale markets guide — rich SEO content about each major market,
// what it specialises in, and the exact products buyers can source there.
// Used by the MarketsGuideView and referenced in SEO metadata.

export interface MarketGuide {
  name: string
  area: string
  famousFor: string
  speciality: string
  products: string[]
  description: string
  seoKeywords: string[]
  bestFor: string[] // hotel, restaurant, architect, etc.
}

export const DELHI_MARKETS: MarketGuide[] = [
  {
    name: 'Sadar Bazaar',
    area: 'Central Delhi',
    famousFor: 'Toys, imitation jewellery, home decor and plastic goods',
    speciality: 'The largest wholesale market in Delhi — a one-stop hub for gift items, decoratives, artificial jewellery, toys, plastic household goods and festival supplies. Buy in bulk at the lowest trade prices.',
    products: ['Imitation jewellery', 'Toys & games', 'Home decor items', 'Plastic containers', 'Gift items', 'Festival & seasonal decor', 'Artificial flowers', 'Household plastic goods'],
    description: 'Sadar Bazaar is the undisputed king of Delhi wholesale markets. Spread across narrow lanes packed with hundreds of godowns and shops, it supplies retailers and bulk buyers across North India. If you need decor for a hotel lobby, gift items for a corporate event, or plastic containers for a restaurant kitchen, Sadar Bazaar has it at trade prices that beat any retail source.',
    seoKeywords: ['Sadar Bazaar wholesale', 'buy bulk toys Delhi', 'wholesale imitation jewellery Sadar Bazaar', 'home decor wholesale Delhi', 'plastic goods wholesale Sadar Bazaar', 'gift items bulk Delhi'],
    bestFor: ['hotel', 'restaurant', 'individual'],
  },
  {
    name: 'Chawri Bazaar',
    area: 'Old Delhi (near Jama Masjid)',
    famousFor: 'Brass, copper, hardware, sanitary ware and electrical fittings',
    speciality: 'Delhi\'s oldest hardware and metal-goods wholesale market. Famous for brass and copper items, door handles, locks, sanitary ware, electrical switches, and wholesale paper products.',
    products: ['Brass door handles', 'Copper utensils', 'Sanitary ware', 'Electrical switches & boards', 'Door locks & hardware', 'Wholesale paper', 'Idols & religious items', 'Copper & brass fittings'],
    description: 'Chawri Bazaar has been the wholesale heart of Delhi\'s hardware and metal trade for over a century. Architects and interior designers source brass door handles, copper accents, and premium sanitary ware here at prices 30-40% below retail. Electricians and builders buy modular switch boards, conduits, and fittings in bulk. The market\'s narrow lanes hide generations-old family businesses that supply across India.',
    seoKeywords: ['Chawri Bazaar wholesale', 'brass door handles wholesale Delhi', 'copper utensils wholesale Chawri Bazaar', 'sanitary ware wholesale Old Delhi', 'electrical switches wholesale Delhi', 'hardware wholesale Chawri Bazaar'],
    bestFor: ['architect', 'interior_designer', 'exterior_designer'],
  },
  {
    name: 'Gaffar Market',
    area: 'Karol Bagh',
    famousFor: 'Mobile phones, electronics and imported gadgets',
    speciality: 'Delhi\'s biggest wholesale market for mobile phones, accessories, electronics, and imported gadgets. The go-to destination for retailers and bulk buyers of consumer electronics.',
    products: ['Mobile phones (all brands)', 'Phone cases & accessories', 'Chargers & cables', 'Bluetooth speakers', 'Power banks', 'LED bulbs & strips', 'Electronic gadgets', 'Screen protectors'],
    description: 'Gaffar Market in Karol Bagh is where Delhi\'s electronics trade happens. From the latest smartphones to bulk phone cases, chargers, and power banks, everything is available at wholesale rates. IT departments of hotels and offices source LED bulbs, extension strips, and electronic accessories here. The market also deals in imported gadgets and refurbished electronics at unbeatable prices.',
    seoKeywords: ['Gaffar Market wholesale', 'mobile phone wholesale Delhi', 'phone accessories bulk Gaffar Market', 'electronics wholesale Karol Bagh', 'LED bulbs wholesale Delhi', 'power bank wholesale Gaffar Market'],
    bestFor: ['hotel', 'restaurant', 'individual'],
  },
  {
    name: 'Seelampur',
    area: 'North-East Delhi',
    famousFor: 'LED lights, electronic components and lighting solutions',
    speciality: 'The wholesale capital of LED lighting in Delhi. Seelampur supplies LED bulbs, panels, strip lights, and electronic components to electricians, builders, and commercial projects across India.',
    products: ['LED ceiling panels', 'LED strip lights', 'LED bulbs', 'Street lights', 'Electronic components', 'Circuit boards', 'Lighting fixtures', 'Chandeliers & decorative lights'],
    description: 'Seelampur is Delhi\'s LED lighting powerhouse. If you need 500 LED ceiling panels for an office tower or 1000 LED strips for a retail fitout, Seelampur wholesalers offer the lowest trade prices in North India. The market also supplies electronic components, circuit boards, and decorative lighting. Architects and interior designers source chandeliers and premium fixtures here for hotel and restaurant projects.',
    seoKeywords: ['Seelampur LED wholesale', 'buy bulk LED lights Delhi', 'LED panel lights wholesale Seelampur', 'LED strip lights bulk Delhi', 'lighting wholesale Seelampur', 'electronic components wholesale Delhi'],
    bestFor: ['architect', 'interior_designer', 'hotel', 'restaurant'],
  },
  {
    name: 'Kirti Nagar',
    area: 'West Delhi',
    famousFor: 'Furniture, wood, plywood and hardware',
    speciality: 'Asia\'s largest furniture and wood wholesale market. Kirti Nagar is the destination for bulk furniture, plywood, timber, hardware, and complete home/office fitouts.',
    products: ['Wooden furniture', 'Plywood & timber', 'Office furniture', 'Hotel furniture', 'Sofa & beds', 'Kitchen cabinets', 'Door frames & wood hardware', 'Upholstery fabric'],
    description: 'Kirti Nagar is where Delhi\'s furniture trade lives. From a single dining table to furnishing an entire 50-room hotel, Kirti Nagar\'s furniture markets (including the adjoining Lajpat Nagar furniture clusters) offer every style, material, and price point. Hotels, restaurants, and interior designers buy bulk furniture, mattresses, sofa sets, and wood hardware here at wholesale rates that make large projects viable.',
    seoKeywords: ['Kirti Nagar furniture wholesale', 'buy bulk furniture Delhi', 'hotel furniture wholesale Kirti Nagar', 'office furniture bulk Delhi', 'plywood wholesale Kirti Nagar', 'restaurant furniture wholesale Delhi'],
    bestFor: ['hotel', 'restaurant', 'architect', 'interior_designer'],
  },
  {
    name: 'Nehru Place',
    area: 'South Delhi',
    famousFor: 'IT hardware, computers, laptops and peripherals',
    speciality: 'India\'s largest IT hardware wholesale market. Nehru Place is the hub for computers, laptops, servers, networking equipment, and IT peripherals at wholesale prices.',
    products: ['Laptops & desktops', 'Computer peripherals', 'Servers & networking', 'Printers & cartridges', 'CCTV & security systems', 'UPS & inverters', 'Software & licenses', 'Networking cables'],
    description: 'Nehru Place is the IT backbone of Delhi. Businesses, hotels, and offices source computers, networking equipment, CCTV systems, and UPS units in bulk here. Whether you need 20 workstations for a new office or a complete CCTV setup for a hotel, Nehru Place wholesalers offer the best trade prices and after-sales support in the region.',
    seoKeywords: ['Nehru Place wholesale', 'computer wholesale Delhi', 'laptop bulk Nehru Place', 'CCTV wholesale Delhi', 'networking equipment wholesale Nehru Place', 'IT hardware wholesale Delhi'],
    bestFor: ['hotel', 'restaurant', 'individual'],
  },
  {
    name: 'Gandhi Nagar',
    area: 'East Delhi',
    famousFor: 'Readymade garments and fabrics — Asia\'s largest garment market',
    speciality: 'The largest readymade garment wholesale market in Asia. Gandhi Nagar supplies clothing, fabrics, and textiles to retailers and bulk buyers across the country.',
    products: ['Readymade garments', 'Cotton & blended fabrics', 'School uniforms', 'T-shirts & shirts', 'Sarees & ethnic wear', 'Bed sheets & linen', 'Uniform fabrics', 'Stitching thread & accessories'],
    description: 'Gandhi Nagar handles more garment volume than any other market in Asia. Hotels and restaurants bulk-buy bed sheets, table linen, and staff uniforms here. Retailers source readymade garments, ethnic wear, and fabrics at prices that make reselling profitable. The market\'s specialisation in uniform fabrics makes it ideal for schools, hospitals, and hospitality groups.',
    seoKeywords: ['Gandhi Nagar garment wholesale', 'buy bulk fabrics Delhi', 'hotel linen wholesale Gandhi Nagar', 'uniform wholesale Delhi', 'readymade garments bulk Gandhi Nagar', 'bed sheets wholesale Delhi'],
    bestFor: ['hotel', 'restaurant', 'individual'],
  },
  {
    name: 'Lajpat Nagar (Central Market)',
    area: 'South Delhi',
    famousFor: 'Garments, home furnishings and bridal wear',
    speciality: 'A major wholesale-cum-retail market for garments, home furnishings, fabrics, and bridal wear. Popular for bulk buying of sarees, suits, and home decor fabrics.',
    products: ['Sarees & ethnic wear', 'Home furnishing fabrics', 'Bridal wear', 'Curtain fabrics', 'Suiting & shirting', 'Bed covers & cushions', 'Readymade kurtis', 'Decorative fabrics'],
    description: 'Lajpat Nagar Central Market blends wholesale and retail for garments and home furnishings. Interior designers and hotels source curtain fabrics, cushion covers, and decorative textiles in bulk. The market is especially strong in bridal wear and ethnic garments, making it a go-to for wedding planners and boutiques buying in quantity.',
    seoKeywords: ['Lajpat Nagar wholesale', 'curtain fabric wholesale Delhi', 'home furnishing bulk Lajpat Nagar', 'saree wholesale Delhi', 'bridal wear wholesale Lajpat Nagar', 'decorative fabric wholesale Delhi'],
    bestFor: ['interior_designer', 'hotel', 'restaurant'],
  },
  {
    name: 'Shahdara',
    area: 'East Delhi',
    famousFor: 'Wholesale household goods, plastics and steel utensils',
    speciality: 'A growing wholesale hub for household goods, stainless steel utensils, plastic items, and daily-use commodities at competitive trade prices.',
    products: ['Stainless steel utensils', 'Plastic household goods', 'Steel containers', 'Kitchenware', 'Cleaning supplies', 'Storage containers', 'Disposable items', 'Crockery & cutlery'],
    description: 'Shahdara\'s wholesale markets supply the everyday items that keep hotels, restaurants, and canteens running. Stainless steel utensils, bulk crockery, plastic containers, and cleaning supplies are available at trade prices that significantly reduce operational costs for hospitality businesses. The market is less crowded than Old Delhi hubs, making bulk buying more efficient.',
    seoKeywords: ['Shahdara wholesale', 'steel utensils wholesale Delhi', 'kitchenware bulk Shahdara', 'plastic goods wholesale Delhi', 'crockery wholesale Shahdara', 'restaurant supplies wholesale Delhi'],
    bestFor: ['hotel', 'restaurant', 'individual'],
  },
  {
    name: 'Welcome (Chandni Chowk area)',
    area: 'Old Delhi',
    famousFor: 'Fabrics, textiles, wedding wear and spices',
    speciality: 'Part of the historic Chandni Chowk wholesale belt — famous for wholesale fabrics, wedding textiles, spices, and dry fruits at the lowest trade prices in India.',
    products: ['Wholesale fabrics', 'Wedding wear & lehengas', 'Silk & cotton textiles', 'Spices (bulk)', 'Dry fruits', 'Sewing materials', 'Embroidery & zari', 'Wholesale sarees'],
    description: 'The Welcome/Chandni Chowk belt is Old Delhi\'s textile and spice wholesale core. Wedding planners and boutiques source bridal lehengas, silk fabrics, and embroidery materials in bulk. Hotels and restaurants buy wholesale spices and dry fruits at prices that no modern supplier can match. The market\'s centuries-old trade networks ensure authentic quality and unmatched variety.',
    seoKeywords: ['Welcome market wholesale Delhi', 'Chandni Chowk fabric wholesale', 'wedding wear wholesale Delhi', 'spice wholesale Chandni Chowk', 'silk fabric bulk Delhi', 'dry fruits wholesale Old Delhi'],
    bestFor: ['hotel', 'restaurant', 'individual'],
  },
]
