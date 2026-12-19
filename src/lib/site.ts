/**
 * Central site-wide SEO configuration and structured-data (JSON-LD) builders.
 *
 * Only real, project-defined information is used here. Nothing (addresses,
 * ratings, reviews, coordinates, social profiles) is invented. Provider values
 * come from environment variables with the same fallbacks used across the app.
 */

import type { Metadata } from 'next'

export const SITE_URL = 'https://radhekrishanacab.com'
export const SITE_NAME = 'Radhe Krishna Cab'
export const SITE_TAGLINE = 'Taxi & Outstation Cab Service in Gujarat, India'
export const SITE_DESCRIPTION =
  'Book reliable taxi and outstation cab service across Gujarat and India. One-way taxi, round trip, airport transfers from Ahmedabad, Surat, Vadodara, Rajkot and all major cities.'

export const BUSINESS_PHONE_DISPLAY = process.env.NEXT_PUBLIC_BUSINESS_PHONE ?? '+91 97230 97832'
export const BUSINESS_PHONE_E164 = '+919723097832'
export const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '919723097832'
export const CONTACT_EMAIL = 'info@radhekrishanacab.com'

/** Existing brand asset used as the default social share image. */
export const OG_IMAGE = '/images/radhe-krishana-logo.png'

/** Service areas the business actually markets (never invent new ones). */
export const AREA_SERVED = [
  'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot',
  'Bhuj', 'Dwarka', 'Somnath', 'Gandhinagar',
  'Bharuch', 'Vapi', 'Bhavnagar', 'Jamnagar',
  'Junagadh', 'Morbi', 'Anand', 'Nadiad',
  'Mehsana', 'Amreli', 'Porbandar', 'Palanpur',
  'Gujarat', 'India',
]

/** Real social profiles, used as `sameAs` entity signals. */
export const SOCIAL_PROFILES = [
  'https://www.facebook.com/people/Radhe-Krishana-Cab-Taxi-Service/61589139216659/',
  'https://www.instagram.com/radhe_krishana_cab_taxi',
]

/** Real office addresses as published in the site footer. */
export const BUSINESS_OFFICES = [
  { city: 'Surat', streetAddress: '137, Muktidham Society, Punagam', postalCode: '395010' },
  { city: 'Ahmedabad', streetAddress: '107, Karunasagar Estate, Bapunagar', postalCode: '382345' },
]

function postalAddress(office: { streetAddress: string; city: string; postalCode: string }) {
  return {
    '@type': 'PostalAddress',
    streetAddress: office.streetAddress,
    addressLocality: office.city,
    postalCode: office.postalCode,
    addressRegion: 'Gujarat',
    addressCountry: 'IN',
  }
}

/** Absolute URL for an internal path (or pass through an external URL). */
export function absoluteUrl(path = '/'): string {
  if (/^https?:\/\//i.test(path)) return path
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`
}

/** Serialize JSON-LD safely for inline <script> tags (escape `<`). */
export function jsonLdHtml(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/**
 * Build consistent per-page metadata (title, description, canonical, Open Graph
 * and Twitter cards). Keeps every page's social output page-specific, because
 * Next.js replaces — not merges — nested objects like `openGraph`/`twitter`.
 */
export function pageMetadata(opts: {
  title: string
  description: string
  path?: string
  keywords?: string[]
  image?: string | null
  ogType?: 'website' | 'article'
  noindex?: boolean
  absoluteTitle?: boolean
}): Metadata {
  const {
    title,
    description,
    path = '/',
    keywords,
    image,
    ogType = 'website',
    noindex = false,
    absoluteTitle = false,
  } = opts
  const url = absoluteUrl(path)
  const imageUrl = absoluteUrl(image || OG_IMAGE)

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: ogType,
      siteName: SITE_NAME,
      locale: 'en_IN',
      url,
      title,
      description,
      images: [{ url: imageUrl, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}

/* ───────────────────────── Admin-managed page SEO defaults ───────────────────────── */

export type PageSeoDefaults = {
  title: string
  description: string
  path: string
  keywords: string[]
  absoluteTitle?: boolean
}

/**
 * Canonical SEO defaults for the admin-managed static pages (the `pageKey`s in
 * `SeoSettings`). Used both as the runtime fallback in `buildPageMetadata()` and
 * as the seed values written by the admin SEO screen, so the two never diverge.
 */
export const PAGE_SEO_DEFAULTS: Record<string, PageSeoDefaults> = {
  home: {
    title: 'Radhe Krishna Cab | One Way Taxi & Outstation Cab Gujarat',
    description:
      'Book affordable one-way taxi & outstation cabs with Radhe Krishna Cab. Serving Ahmedabad, Surat, Vadodara and 250+ cities. Get a quick cab booking quote.',
    path: '/',
    keywords: [
      'taxi India', 'one way taxi', 'outstation cab', 'Ahmedabad taxi',
      'airport taxi India', 'cab service Gujarat', 'Radhe Krishna Cab',
      'cab book', 'taxi book', 'Cabbazzar cab book', 'Savari cab book',
      'one way taxi book', 'one way cab book', 'Makemytrip cab',
      'book taxi book', 'top 10 taxi service', 'near me cab book and taxi service',
      'taxi book online', 'fast taxi service', '30 minutes cab book',
      'best cab service Ahmedabad', 'best taxi service top 10 Ahmedabad',
      'taxi service in city', 'cab book online',
      'Ahmedabad to all states taxi service', 'book one way cab',
      'taxi book outstation service', 'round trip best taxi cab book',
      'corporate taxi service', 'taxi cab book fast cab service',
      'best cab book Ahmedabad', 'Gujarat best cab service',
      'Gujarat all city best cab service', 'Ahmedabad airport cab book',
      'Ahmedabad airport cab book online',
      'Ahmedabad zinzar hotel cab book',
      'Kalupur railway station cab book taxi book',
      'Sabarmati railway station cab taxi book',
      'Shela Ahmedabad cab taxi book',
      'Asarwa railway station cab taxi book',
      'civil hospital near me cab taxi service book',
      'near me taxi cab service',
      'Rajasthan hospital Ahmedabad cab taxi book',
      'near me cab service',
      'Nalsarovar near me cab taxi service online book',
      'Gota Ahmedabad near cab taxi service',
      'CIMS hospital Ahmedabad near me cab taxi service book',
      'Ahmedabad airport to all Gujarat cab service',
      'Ahmedabad airport to Rajasthan cab taxi book',
      'Ahmedabad airport outstation cab taxi service',
      'Ahmedabad city cab taxi service',
      'Ahmedabad fast cab taxi service online book',
      'Surat railway station cab taxi book',
      'Surat airport best cab taxi book',
      'Surat top 10 cab taxi service',
      'Surat best cab service',
      'Surat cab taxi service',
      'Surat one way cab taxi service',
      'Surat outstation cab taxi service',
      'Surat near me cab taxi service',
      'Surat fast cab taxi service',
      'Kamrej outstation cab taxi service online book',
      // Bharuch
      'Bharuch railway station cab taxi book',
      'Bharuch best cab taxi service',
      'Bharuch outstation cab taxi service',
      'Bharuch near me cab taxi service',
      'Bharuch one way cab taxi service',
      'Bharuch fast cab taxi service online book',
      'Bharuch airport cab taxi book',
      'Bharuch top 10 cab taxi service',
      // Amreli
      'Amreli cab taxi service',
      'Amreli best cab service',
      'Amreli outstation cab taxi service',
      'Amreli near me cab taxi service',
      'Amreli one way cab taxi service',
      'Amreli fast cab taxi service online book',
      'Amreli top 10 cab taxi service',
      // Rajkot
      'Rajkot railway station cab taxi book',
      'Rajkot airport best cab taxi book',
      'Rajkot top 10 cab taxi service',
      'Rajkot best cab service',
      'Rajkot cab taxi service',
      'Rajkot one way cab taxi service',
      'Rajkot outstation cab taxi service',
      'Rajkot near me cab taxi service',
      'Rajkot fast cab taxi service online book',
      // Gandhinagar
      'Gandhinagar cab taxi service',
      'Gandhinagar best cab service',
      'Gandhinagar railway station cab taxi book',
      'Gandhinagar outstation cab taxi service',
      'Gandhinagar near me cab taxi service',
      'Gandhinagar one way cab taxi service',
      'Gandhinagar fast cab taxi service online book',
      'Gandhinagar top 10 cab taxi service',
      'Gandhinagar to Ahmedabad cab taxi service',
      // New batch
      'book taxi first',
      'taxi service',
      'Somnath cab book',
      'Surat taxi cab book fast cab service',
      'airport cab book',
      // Ahmedabad
      'Ahmedabad near me cab service', 'Ahmedabad fast taxi service', 'Ahmedabad online cab taxi book', 'Ahmedabad outstation cab taxi book', 'Ahmedabad one way taxi service', 'Ahmedabad one way cab taxi book', 'Ahmedabad best taxi service',
      // Surat
      'Surat near me cab service', 'Surat fast taxi service', 'Surat online cab taxi book', 'Surat outstation cab taxi book', 'Surat one way taxi service', 'Surat one way cab taxi book', 'Surat best taxi service',
      // Vadodara
      'Vadodara near me cab service', 'Vadodara fast taxi service', 'Vadodara online cab taxi book', 'Vadodara outstation cab taxi book', 'Vadodara one way taxi service', 'Vadodara one way cab taxi book', 'Vadodara best taxi service', 'Vadodara cab taxi service',
      // Somnath
      'Somnath near me cab service', 'Somnath fast taxi service', 'Somnath online cab taxi book', 'Somnath outstation cab taxi book', 'Somnath one way taxi service', 'Somnath best taxi service', 'Somnath cab taxi service',
      // Dwarka
      'Dwarka near me cab service', 'Dwarka fast taxi service', 'Dwarka online cab taxi book', 'Dwarka outstation cab taxi book', 'Dwarka one way taxi service', 'Dwarka best taxi service', 'Dwarka cab taxi service',
      // Rajkot
      'Rajkot near me cab service', 'Rajkot online cab taxi book',
      // Bhavnagar
      'Bhavnagar near me cab service', 'Bhavnagar fast taxi service', 'Bhavnagar online cab taxi book', 'Bhavnagar outstation cab taxi book', 'Bhavnagar one way taxi service', 'Bhavnagar one way cab taxi book', 'Bhavnagar best taxi service', 'Bhavnagar cab taxi service',
      // Mahuva
      'Mahuva near me cab service', 'Mahuva fast taxi service', 'Mahuva online cab taxi book', 'Mahuva outstation cab taxi book', 'Mahuva one way taxi service', 'Mahuva best taxi service', 'Mahuva cab taxi service',
      // Diu
      'Diu near me cab service', 'Diu fast taxi service', 'Diu online cab taxi book', 'Diu outstation cab taxi book', 'Diu one way taxi service', 'Diu best taxi service', 'Diu cab taxi service',
      // Udaipur
      'Udaipur near me cab service', 'Udaipur fast taxi service', 'Udaipur online cab taxi book', 'Udaipur outstation cab taxi book', 'Udaipur one way taxi service', 'Udaipur best taxi service', 'Udaipur cab taxi service',
      // Abu Road
      'Abu Road near me cab service', 'Abu Road fast taxi service', 'Abu Road online cab taxi book', 'Abu Road outstation cab taxi book', 'Abu Road one way taxi service', 'Abu Road best taxi service', 'Abu Road cab taxi service',
      // Mount Abu
      'Mount Abu near me cab service', 'Mount Abu fast taxi service', 'Mount Abu online cab taxi book', 'Mount Abu outstation cab taxi book', 'Mount Abu one way taxi service', 'Mount Abu best taxi service', 'Mount Abu cab taxi service',
      // Bhuj
      'Bhuj near me cab service', 'Bhuj fast taxi service', 'Bhuj online cab taxi book', 'Bhuj outstation cab taxi book', 'Bhuj one way taxi service', 'Bhuj best taxi service', 'Bhuj cab taxi service',
      // Gandhidham
      'Gandhidham near me cab service', 'Gandhidham fast taxi service', 'Gandhidham online cab taxi book', 'Gandhidham outstation cab taxi book', 'Gandhidham one way taxi service', 'Gandhidham best taxi service', 'Gandhidham cab taxi service',
      // Morbi
      'Morbi near me cab service', 'Morbi fast taxi service', 'Morbi online cab taxi book', 'Morbi outstation cab taxi book', 'Morbi one way taxi service', 'Morbi best taxi service', 'Morbi cab taxi service',
      // Nathdwara
      'Nathdwara near me cab service', 'Nathdwara fast taxi service', 'Nathdwara online cab taxi book', 'Nathdwara outstation cab taxi book', 'Nathdwara one way taxi service', 'Nathdwara best taxi service', 'Nathdwara cab taxi service',
      // Vapi
      'Vapi near me cab service', 'Vapi fast taxi service', 'Vapi online cab taxi book', 'Vapi outstation cab taxi book', 'Vapi one way taxi service', 'Vapi best taxi service', 'Vapi cab taxi service',
      // Bharuch
      'Bharuch near me cab service', 'Bharuch online cab taxi book',
      // Ankleshwar
      'Ankleshwar near me cab service', 'Ankleshwar fast taxi service', 'Ankleshwar online cab taxi book', 'Ankleshwar outstation cab taxi book', 'Ankleshwar one way taxi service', 'Ankleshwar best taxi service', 'Ankleshwar cab taxi service',
      // Bardoli
      'Bardoli near me cab service', 'Bardoli fast taxi service', 'Bardoli online cab taxi book', 'Bardoli outstation cab taxi book', 'Bardoli one way taxi service', 'Bardoli best taxi service', 'Bardoli cab taxi service',
      // Ujjain
      'Ujjain near me cab service', 'Ujjain fast taxi service', 'Ujjain online cab taxi book', 'Ujjain outstation cab taxi book', 'Ujjain one way taxi service', 'Ujjain best taxi service', 'Ujjain cab taxi service',
      // Indore
      'Indore near me cab service', 'Indore fast taxi service', 'Indore online cab taxi book', 'Indore outstation cab taxi book', 'Indore one way taxi service', 'Indore best taxi service', 'Indore cab taxi service',
      // Anand
      'Anand near me cab service', 'Anand fast taxi service', 'Anand online cab taxi book', 'Anand outstation cab taxi book', 'Anand one way taxi service', 'Anand best taxi service', 'Anand cab taxi service',
      // Nadiad
      'Nadiad near me cab service', 'Nadiad fast taxi service', 'Nadiad online cab taxi book', 'Nadiad outstation cab taxi book', 'Nadiad one way taxi service', 'Nadiad best taxi service', 'Nadiad cab taxi service',
      // Mumbai Airport
      'Mumbai airport near me cab service', 'Mumbai airport fast taxi service', 'Mumbai airport online cab taxi book', 'Mumbai airport outstation cab taxi book', 'Mumbai to Surat taxi service', 'Mumbai airport one way taxi service', 'Mumbai airport one way cab taxi book', 'Mumbai airport best taxi service', 'Mumbai cab taxi service', 'Mumbai airport taxi service',
      // Daman
      'Daman near me cab service', 'Daman fast taxi service', 'Daman online cab taxi book', 'Daman outstation cab taxi book', 'Daman one way taxi service', 'Daman best taxi service', 'Daman cab taxi service',
      // Sagwara
      'Sagwara near me cab service', 'Sagwara fast taxi service', 'Sagwara online cab taxi book', 'Sagwara outstation cab taxi book', 'Sagwara one way taxi service', 'Sagwara best taxi service', 'Sagwara cab taxi service',
      // Silvassa
      'Silvassa near me cab service', 'Silvassa fast taxi service', 'Silvassa online cab taxi book', 'Silvassa outstation cab taxi book', 'Silvassa one way taxi service', 'Silvassa best taxi service', 'Silvassa cab taxi service',
      // Valsad
      'Valsad near me cab service', 'Valsad fast taxi service', 'Valsad online cab taxi book', 'Valsad outstation cab taxi book', 'Valsad one way taxi service', 'Valsad best taxi service', 'Valsad cab taxi service',
      // Kevadia Statue of Unity
      'Kevadia near me cab service', 'Kevadia fast taxi service', 'Kevadia online cab taxi book', 'Statue of Unity cab taxi book', 'Kevadia outstation cab taxi book', 'Kevadia one way taxi service', 'Kevadia best taxi service', 'Statue of Unity cab service',
    ],
    absoluteTitle: true,
  },
  about: {
    title: 'About Us — Trusted Taxi Service in Gujarat',
    description:
      'Radhe Krishna Cab is a trusted taxi & cab service with professional drivers and transparent pricing across 250+ cities in Gujarat & India.',
    path: '/about',
    keywords: [
      'about Radhe Krishna Cab', 'trusted taxi service Gujarat', 'outstation cab company',
      'best cab company Gujarat', 'verified drivers cab service', 'Radhe Krishna Cab reviews',
    ],
  },
  services: {
    title: 'Taxi Services — Airport, Outstation & City Cabs',
    description:
      'Radhe Krishna Cab offers airport transfers, city rides, outstation trips and corporate travel across Gujarat & India. Book now.',
    path: '/services',
    keywords: ['airport taxi service', 'outstation cab service', 'city cab service Gujarat', 'corporate car rental', 'one way taxi service', 'round trip cab Gujarat', 'airport transfer Ahmedabad'],
  },
  vehicles: {
    title: 'Our Fleet — Cabs for Every Journey',
    description:
      'Choose from Swift Dzire, Ertiga, Kia Carens, Innova Crysta, Tata Winger, Tempo Traveller & Urbania. Right vehicle for every group size. Book now.',
    path: '/vehicles',
    keywords: ['taxi fleet Gujarat', 'Innova Crysta booking', 'Tempo Traveller rental Gujarat', 'SUV cab booking', 'Swift Dzire taxi', 'Ertiga cab service', '7 seater cab Gujarat'],
  },
  routes: {
    title: 'All Taxi Routes — One Way & Outstation Cabs',
    description:
      'Browse all intercity taxi routes across Gujarat and India. Select your pickup city to see available one-way cab routes with fixed fares. Radhe Krishna Cab.',
    path: '/routes',
    keywords: ['taxi routes Gujarat', 'one way cab routes', 'intercity taxi routes', 'outstation routes India', 'Gujarat city to city taxi', 'Ahmedabad to Surat cab', 'Gujarat outstation cab'],
  },
  faq: {
    title: 'Frequently Asked Questions — Radhe Krishna Cab',
    description:
      'Answers to common questions about Radhe Krishna Cab — booking, pricing, vehicles, payment, airport transfers and more.',
    path: '/faq',
    keywords: ['taxi booking FAQ', 'cab service questions', 'one way taxi FAQ', 'how to book taxi Gujarat', 'cab fare questions'],
  },
  contact: {
    title: 'Contact Us — Call +91 97230 97832',
    description:
      'Contact Radhe Krishna Cab for taxi booking enquiries. Call or WhatsApp +91 97230 97832. Serving all major cities in Gujarat.',
    path: '/contact',
    keywords: ['contact taxi service', 'cab booking contact', 'taxi number Gujarat', 'WhatsApp cab booking', 'Radhe Krishna Cab contact'],
  },
}

/* ───────────────────────── Structured data builders ───────────────────────── */

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE_NAME,
    alternateName: 'Radhe Krishna Cab Taxi Service',
    url: SITE_URL,
    logo: absoluteUrl(OG_IMAGE),
    image: absoluteUrl(OG_IMAGE),
    email: CONTACT_EMAIL,
    telephone: BUSINESS_PHONE_E164,
    description: SITE_DESCRIPTION,
    address: postalAddress(BUSINESS_OFFICES[0]),
    sameAs: SOCIAL_PROFILES,
    areaServed: AREA_SERVED,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        telephone: BUSINESS_PHONE_E164,
        contactType: 'customer service',
        areaServed: 'IN',
        availableLanguage: ['en', 'hi', 'gu'],
      },
    ],
  }
}

export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    inLanguage: 'en-IN',
    publisher: { '@id': `${SITE_URL}/#organization` },
    // Sitelinks search box — targets the site's real route/city search.
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${SITE_URL}/routes?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

export function localBusinessJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'TaxiService'],
    '@id': `${SITE_URL}/#localbusiness`,
    name: SITE_NAME,
    url: SITE_URL,
    image: absoluteUrl(OG_IMAGE),
    email: CONTACT_EMAIL,
    telephone: BUSINESS_PHONE_E164,
    description: SITE_DESCRIPTION,
    priceRange: '₹₹',
    address: postalAddress(BUSINESS_OFFICES[0]),
    department: BUSINESS_OFFICES.slice(1).map((office) => ({
      '@type': 'LocalBusiness',
      name: `${SITE_NAME} — ${office.city}`,
      telephone: BUSINESS_PHONE_E164,
      address: postalAddress(office),
    })),
    areaServed: AREA_SERVED,
    parentOrganization: { '@id': `${SITE_URL}/#organization` },
  }
}

export function breadcrumbJsonLd(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  }
}

export function faqJsonLd(items: Array<{ q: string; a: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  }
}

export function serviceJsonLd(input: {
  name: string
  description: string
  url: string
  areaServed?: string[]
  offers?: Array<{ name: string; price?: number | null; currency?: string }>
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.url),
    serviceType: 'Taxi service',
    provider: { '@id': `${SITE_URL}/#localbusiness` },
    areaServed: input.areaServed ?? AREA_SERVED,
    ...(input.offers && input.offers.length > 0
      ? {
          offers: input.offers.map((o) => ({
            '@type': 'Offer',
            name: o.name,
            ...(o.price != null
              ? { price: o.price, priceCurrency: o.currency ?? 'INR' }
              : {}),
            availability: 'https://schema.org/InStock',
          })),
        }
      : {}),
  }
}

export function touristAttractionJsonLd(input: {
  name: string
  description: string
  url: string
  image?: string | null
  addressLocality?: string | null
  region?: string | null
  latitude?: number | null
  longitude?: number | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristAttraction',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.url),
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    ...(input.latitude != null && input.longitude != null
      ? {
          geo: {
            '@type': 'GeoCoordinates',
            latitude: input.latitude,
            longitude: input.longitude,
          },
        }
      : {}),
    ...(input.addressLocality || input.region
      ? {
          address: {
            '@type': 'PostalAddress',
            ...(input.addressLocality ? { addressLocality: input.addressLocality } : {}),
            ...(input.region ? { addressRegion: input.region } : {}),
            addressCountry: 'IN',
          },
        }
      : {}),
  }
}

export function articleJsonLd(input: {
  headline: string
  description: string
  url: string
  image?: string | null
  datePublished?: Date | string | null
  dateModified?: Date | string | null
  authorName?: string | null
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: input.headline,
    description: input.description,
    url: absoluteUrl(input.url),
    mainEntityOfPage: { '@type': 'WebPage', '@id': absoluteUrl(input.url) },
    ...(input.image ? { image: absoluteUrl(input.image) } : {}),
    ...(input.datePublished ? { datePublished: new Date(input.datePublished).toISOString() } : {}),
    ...(input.dateModified ? { dateModified: new Date(input.dateModified).toISOString() } : {}),
    ...(input.authorName
      ? { author: { '@type': 'Organization', name: input.authorName } }
      : { author: { '@id': `${SITE_URL}/#organization` } }),
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

/* ────────────────────────────── Shared content ────────────────────────────── */

/** Homepage / FAQ page question set — single source of truth for FAQPage SEO. */
export const HOME_FAQS: Array<{ q: string; a: string }> = [
  { q: 'How do I book a cab?', a: `Fill the booking form on our website or WhatsApp us at ${BUSINESS_PHONE_DISPLAY} with your pickup location, destination, and travel date. We'll confirm availability and share fare details.` },
  { q: 'Are your taxi prices fixed or do they change over time?', a: 'We believe in full pricing transparency. Our taxi fares are fixed at the time of booking based on your route and vehicle type. No surge pricing or hidden charges.' },
  { q: 'Is Radhe Krishna Cab available for airport transfer?', a: 'Yes, we provide reliable airport pickup and drop services in Surat, Ahmedabad, Vadodara, and Rajkot with an on-time guarantee.' },
  { q: 'Are your drivers trained and professional?', a: 'All our chauffeurs are experienced, background-verified, and professionally trained to ensure a safe and comfortable journey.' },
  { q: 'Can I book a cab for the whole day?', a: 'Yes, we offer full-day cab services at affordable pricing. Contact us on WhatsApp or call to know custom day package rates.' },
  { q: 'What safety measures do you follow?', a: 'Our vehicles are regularly sanitized, GPS-enabled, and drivers follow all safety protocols for every trip.' },
  { q: 'Do you provide one-way taxi service?', a: 'Yes, we specialise in one-way intercity taxi across India. You only pay for the one-way distance — no return fare charges.' },
  { q: 'How is the fare calculated?', a: 'Fare depends on the vehicle type, distance, and trip type (one-way or round trip). Tolls and parking are transparently detailed upfront.' },
]
