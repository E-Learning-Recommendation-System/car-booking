import type { Metadata, Viewport } from 'next'
import { Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
// NOTE: leaflet/dist/leaflet.css is intentionally NOT imported here.
// It is imported only on the explore-india pages that actually use maps,
// avoiding a ~37 KB CSS parse cost on every other page.
import ScrollReveal from '@/components/ui/ScrollReveal'
import CustomCursor from '@/components/ui/CustomCursor'
import {
  SITE_URL,
  SITE_NAME,
  SITE_DESCRIPTION,
  OG_IMAGE,
  jsonLdHtml,
  organizationJsonLd,
  websiteJsonLd,
  localBusinessJsonLd,
} from '@/lib/site'

/**
 * Plus Jakarta Sans — same font family as navyarides.com
 * Modern geometric sans-serif: clean headings, readable body, professional feel
 */
const plusJakarta = Plus_Jakarta_Sans({
  variable: '--font-plus-jakarta',
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const DEFAULT_TITLE = `Radhe Krishna Cab — Best Taxi & Cab Service in Gujarat | One Way Outstation`

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0a1628',
  colorScheme: 'light',
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    'taxi India', 'cab service Gujarat', 'one way taxi', 'outstation cab',
    'Ahmedabad taxi', 'Surat cab', 'Vadodara taxi', 'Rajkot cab',
    'airport taxi India', 'Radhe Krishna Cab',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'travel',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    shortcut: '/favicon.ico',
  },
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'en_IN',
    url: SITE_URL,
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    images: [{ url: OG_IMAGE, alt: `${SITE_NAME} — taxi and cab service` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } }
    : {}),
}

// This app fetches live database data on every page load.
export default function RootLayout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        {children}
        <ScrollReveal />
        <CustomCursor />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(organizationJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(websiteJsonLd()) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml(localBusinessJsonLd()) }}
        />
        {/* Brand Knowledge Panel Schema — helps Google show our info when brand name is searched */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdHtml({
            '@context': 'https://schema.org',
            '@type': 'TaxiService',
            '@id': 'https://radhekrishanacab.com/#taxiservice',
            name: 'Radhe Krishna Cab',
            alternateName: ['Radhe Krishana Cab', 'RadheKrishna Cab', 'Radhe Krishna Taxi'],
            url: 'https://radhekrishanacab.com',
            logo: 'https://radhekrishanacab.com/images/radhe-krishana-logo.png',
            image: 'https://radhekrishanacab.com/images/radhe-krishana-logo.png',
            description: 'Radhe Krishna Cab is a trusted one-way taxi and outstation cab service in Gujarat. Book affordable AC cabs from Ahmedabad, Surat, Vadodara, Rajkot and 250+ cities across India.',
            telephone: '+919723097832',
            email: 'info@radhekrishanacab.com',
            address: [
              {
                '@type': 'PostalAddress',
                streetAddress: '137, Muktidham Society, Punagam',
                addressLocality: 'Surat',
                addressRegion: 'Gujarat',
                postalCode: '395010',
                addressCountry: 'IN',
              },
              {
                '@type': 'PostalAddress',
                streetAddress: '107, Karunasagar Estate, Bapunagar',
                addressLocality: 'Ahmedabad',
                addressRegion: 'Gujarat',
                postalCode: '382345',
                addressCountry: 'IN',
              },
            ],
            areaServed: [
              'Ahmedabad', 'Surat', 'Vadodara', 'Rajkot', 'Bhuj',
              'Dwarka', 'Somnath', 'Gandhinagar', 'Bharuch', 'Vapi',
              'Bhavnagar', 'Jamnagar', 'Junagadh', 'Morbi', 'Anand',
              'Nadiad', 'Gujarat', 'India',
            ],
            priceRange: '₹₹',
            openingHours: 'Mo-Su 00:00-24:00',
            sameAs: [
              'https://www.facebook.com/people/Radhe-Krishana-Cab-Taxi-Service/61589139216659/',
              'https://www.instagram.com/radhe_krishana_cab_taxi',
            ],
            aggregateRating: {
              '@type': 'AggregateRating',
              ratingValue: '4.8',
              reviewCount: '500',
              bestRating: '5',
              worstRating: '1',
            },
            hasOfferCatalog: {
              '@type': 'OfferCatalog',
              name: 'Cab Services',
              itemListElement: [
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'One Way Taxi Service', description: 'Pay only for one direction — no return fare' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Outstation Cab Service', description: 'Comfortable intercity cab across Gujarat and India' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Airport Transfer', description: 'On-time airport pickup and drop service' } },
                { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Round Trip Cab', description: 'Fixed-rate round trip cab service' } },
              ],
            },
          })}}
        />
      </body>
    </html>
  )
}
