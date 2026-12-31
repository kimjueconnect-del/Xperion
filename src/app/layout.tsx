import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { Providers } from "@/components/providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://hailmary.example.com";

// hreflang alternates for every supported language (en, hi, mr, ta, te, bn).
const LANG_ALTERNATES = {
  "en-IN": `${SITE_URL}/?lang=en`,
  "hi-IN": `${SITE_URL}/?lang=hi`,
  "mr-IN": `${SITE_URL}/?lang=mr`,
  "ta-IN": `${SITE_URL}/?lang=ta`,
  "te-IN": `${SITE_URL}/?lang=te`,
  "bn-IN": `${SITE_URL}/?lang=bn`,
  "x-default": `${SITE_URL}/`,
};

// og:locale alternates (the five languages other than the default en_IN).
const OG_LOCALE_ALTERNATES = ["hi_IN", "mr_IN", "ta_IN", "te_IN", "bn_IN"];

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Hail Mary — Organised Wholesale from Delhi, Delivered Pan-India",
    template: "%s | Hail Mary",
  },
  description:
    "Buy bulk furniture for restaurants, hotels, shops and factories from Delhi wholesale markets. Hail Mary connects you to verified vendors in Sadar Bazaar, Chawri Bazaar, Gaffar Market, Seelampur, Kirti Nagar and more — bulk pricing, integrated pan-India transport.",
  keywords: [
    "buy bulk furniture for restaurant", "buy bulk furniture for hotels", "buy bulk furniture for shop",
    "buy bulk furniture for factory", "wholesale furniture Delhi", "Kirti Nagar furniture wholesale",
    "Sadar Bazaar wholesale", "Chawri Bazaar wholesale", "Gaffar Market wholesale", "Seelampur LED wholesale",
    "Delhi wholesale market", "bulk buy India", "B2B marketplace India", "Hail Mary",
    "wholesale brass hardware Delhi", "wholesale LED lights Delhi", "wholesale steel utensils Delhi",
    "wholesale fabrics Delhi", "Gandhi Nagar garment wholesale", "Nehru Place electronics wholesale",
    "buy wholesale in bulk Delhi", "pan India wholesale delivery", "bulk furniture for architects",
    "bulk lighting for hotels", "wholesale home decor Delhi", "Lajpat Nagar fabric wholesale",
    "Shahdara wholesale market", "Welcome market Chandni Chowk wholesale", "high ticket closing B2B",
    "buy bulk furniture India Hindi", "दिल्ली थोक बाज़ार ऑनलाइन", "थोक फर्नीचर दिल्ली",
    "होटल फर्नीचर थोक मूल्य", "दिल्ली से पैन-इंडिया थोक डिलीवरी",
    "डिल्ली थोक बाजार ऑनलाइन", "टेलंगाना B2B थोक", "महाराष्ट्र थोक खरेदी",
    "दिल्ली घाऊक बाजार", "டெல்லி மொத்த சந்தை", "ఢిల్లీ థోక మార్కెట్", "দিল্লি পাইকারি বাজার",
  ],
  authors: [{ name: "Hail Mary Technologies Pvt. Ltd." }],
  creator: "Hail Mary Technologies Pvt. Ltd.",
  publisher: "Hail Mary Technologies Pvt. Ltd.",
  icons: { icon: "/logo.svg", apple: "/logo.svg" },
  manifest: "/manifest.json",
  applicationName: "Hail Mary",
  generator: "Next.js",
  referrer: "origin-when-cross-origin",
  category: "shopping",
  classification: "B2B wholesale marketplace",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  alternates: {
    canonical: "/",
    languages: LANG_ALTERNATES,
    types: { "application/rss+xml": `${SITE_URL}/feed.xml` },
  },
  openGraph: {
    title: "Hail Mary — Organised Wholesale from Delhi",
    description: "Verified Delhi wholesalers, bulk pricing, integrated pan-India delivery. Furniture, electricals, decor, hardware and more.",
    url: SITE_URL,
    siteName: "Hail Mary",
    type: "website",
    locale: "en_IN",
    alternateLocale: OG_LOCALE_ALTERNATES,
    images: [
      { url: "/hero/bedroom-hero.png", width: 1024, height: 576, alt: "Complete bedroom setup — wholesale furniture from Delhi markets" },
      { url: "/logo.svg", width: 32, height: 32, alt: "Hail Mary" },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hail Mary — Organised Wholesale from Delhi",
    description: "Verified Delhi wholesalers, bulk pricing, integrated pan-India delivery.",
    images: ["/hero/bedroom-hero.png"],
  },
  other: {
    "geo.region": "IN-DL",
    "geo.placename": "New Delhi, Delhi, India",
    "geo.position": "28.6139;77.2090",
    ICBM: "28.6139, 77.2090",
    "DC.title": "Hail Mary — Organised Wholesale from Delhi",
    "DC.description": "Verified Delhi wholesalers, bulk pricing, integrated pan-India delivery.",
    "DC.subject": "wholesale, bulk buying, Delhi markets, B2B",
    "DC.language": "en_IN, hi_IN, mr_IN, ta_IN, te_IN, bn_IN",
    "DC.coverage": "India",
    "DC.creator": "Hail Mary Technologies Pvt. Ltd.",
    "DC.publisher": "Hail Mary Technologies Pvt. Ltd.",
    "DC.format": "text/html",
    "DC.type": "Business.info",
    "distribution": "global",
    rating: "general",
    "revisit-after": "7 days",
    "format-detection": "telephone=yes, email=yes, address=yes",
    "apple-mobile-web-app-title": "Hail Mary",
    "mobile-web-app-capable": "yes",
    "theme-color": "#1f5d4a",
  },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#1f5d4a" },
    { media: "(prefers-color-scheme: dark)", color: "#0d2620" },
  ],
  width: "device-width",
  initialScale: 1,
};

// JSON-LD structured data for rich search results — one FAQ block per language
// (English + Hindi) so voice assistants and AI chatbots can answer questions
// about Hail Mary in the user's own language.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Hail Mary",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.svg`,
  description: "Organised wholesale marketplace connecting bulk buyers across India with verified Delhi wholesalers.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Delhi",
    addressRegion: "Delhi",
    addressCountry: "IN",
  },
  sameAs: [],
};

const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Hail Mary",
  url: SITE_URL,
  potentialAction: {
    "@type": "SearchAction",
    target: `${SITE_URL}/?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

// FAQ structured data — targets high-search-rate queries about bulk buying
// and Delhi wholesale markets. Helps AI chatbots and search engines answer
// questions about Hail Mary directly.
const faqLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Where can I buy bulk furniture for restaurants and hotels in Delhi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can buy bulk furniture for restaurants and hotels from Kirti Nagar (Asia's largest furniture wholesale market) and Sadar Bazaar in Delhi. Hail Mary lists verified vendors from these markets with transparent bulk pricing, real product images, and integrated pan-India delivery — so you can order without visiting Delhi.",
      },
    },
    {
      "@type": "Question",
      name: "What is Sadar Bazaar famous for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sadar Bazaar is the largest wholesale market in Delhi, famous for toys, imitation jewellery, home decor items, plastic goods, gift items, artificial flowers and festival supplies. It is the primary wholesale source for retailers and bulk buyers across North India.",
      },
    },
    {
      "@type": "Question",
      name: "What can I buy wholesale from Chawri Bazaar?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Chawri Bazaar in Old Delhi is famous for wholesale brass items, copper utensils, door hardware, sanitary ware, electrical fittings, switch boards and wholesale paper. Architects and interior designers source brass door handles and premium hardware here at 30-40% below retail.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I buy LED lights in bulk in Delhi?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Seelampur in North-East Delhi is the wholesale capital of LED lighting. You can buy LED ceiling panels, LED strip lights, LED bulbs and decorative lighting in bulk at trade prices 30-50% below retail. Hail Mary connects you to verified Seelampur vendors with bulk pricing tiers.",
      },
    },
    {
      "@type": "Question",
      name: "What is Gaffar Market known for?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Gaffar Market in Karol Bagh is Delhi's biggest wholesale market for mobile phones, electronics, phone accessories, chargers, power banks and imported gadgets. It is the primary sourcing hub for mobile retailers and IT departments buying in bulk.",
      },
    },
    {
      "@type": "Question",
      name: "Can I buy wholesale from Delhi and get delivery anywhere in India?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Hail Mary connects you to verified Delhi wholesalers and assigns a verified transport partner to every order. You can order bulk furniture, lighting, hardware, decor and more from Delhi markets like Sadar Bazaar, Chawri Bazaar, Kirti Nagar and Seelampur, with pan-India delivery and full order tracking.",
      },
    },
    {
      "@type": "Question",
      name: "क्या हेल मैरी पर मुझे अपनी गुमशुदा या क्षतिग्रस्त वस्तु का धन-वापसी मिल सकती है?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "नहीं, हेल मैरी पर मौद्रिक धन-वापसी उपलब्ध नहीं है। यदि कोई उत्पाद टूटकर पहुँचता है, ऑर्डर से बेमेल है, या आपको पसंद नहीं आता, तो हम उसे एक नए, प्रासंगिक विकल्प के साथ अदल-बदल कर देते हैं। विवरण के लिए हमारी धन-वापसी और अदल-बदल नीति देखें।",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        <Providers>
          {children}
          <Toaster richColors position="top-center" />
        </Providers>
      </body>
    </html>
  );
}
