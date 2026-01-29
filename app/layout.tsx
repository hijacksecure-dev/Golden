import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Montserrat } from 'next/font/google'
import './globals.css'

// Font configuration
const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cormorant',
  display: 'swap',
})

const montserrat = Montserrat({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-montserrat',
  display: 'swap',
})

// SEO Metadata
export const metadata: Metadata = {
  title: 'Golden Cuts RVA | Premium Barbershop in Glen Allen, VA',
  description: 'Experience precision cuts and premium grooming at Golden Cuts RVA. Located at 10971 W Broad St, Glen Allen, Virginia. Book your appointment today.',
  keywords: [
    'barbershop',
    'Glen Allen',
    'Richmond VA',
    'haircut',
    'mens grooming',
    'beard trim',
    'premium barbershop',
    'Golden Cuts RVA',
  ],
  authors: [{ name: 'Golden Cuts RVA' }],
  creator: 'Golden Cuts RVA',
  publisher: 'Golden Cuts RVA',
  
  // Open Graph
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://goldencutsrva.com',
    siteName: 'Golden Cuts RVA',
    title: 'Golden Cuts RVA | Premium Barbershop in Glen Allen, VA',
    description: 'Experience precision cuts and premium grooming at Golden Cuts RVA. Located in Glen Allen, Virginia.',
    images: [
      {
        url: '/logo.png',
        width: 1200,
        height: 630,
        alt: 'Golden Cuts RVA - Premium Barbershop',
      },
    ],
  },
  
  // Twitter Card
  twitter: {
    card: 'summary_large_image',
    title: 'Golden Cuts RVA | Premium Barbershop',
    description: 'Richmond\'s premier barbershop. Precision cuts and premium grooming.',
    images: ['/logo.png'],
  },
  
  // Icons
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
  
  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

// Viewport configuration (for mobile)
export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  viewportFit: 'cover',
  themeColor: '#1A1A1A',
}

// JSON-LD Schema for Local Business
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BarberShop',
  name: 'Golden Cuts RVA',
  description: 'Premium barbershop in Glen Allen, Virginia offering precision haircuts and grooming services.',
  image: 'https://goldencutsrva.com/logo.png',
  '@id': 'https://goldencutsrva.com',
  url: 'https://goldencutsrva.com',
  telephone: '+1-804-555-1234', // Placeholder
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '10971 W Broad St',
    addressLocality: 'Glen Allen',
    addressRegion: 'VA',
    postalCode: '23060',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 37.6565,
    longitude: -77.5636,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Tuesday', 'Thursday', 'Friday'],
      opens: '09:00',
      closes: '17:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Wednesday'],
      opens: '12:00',
      closes: '17:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '09:00',
      closes: '14:00',
    },
  ],
  sameAs: [
    'https://instagram.com/goldencutsrva',
    'https://facebook.com/goldencutsrva',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Barbershop Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Adult Haircut',
          description: 'Precision cut with clippers and shears, styled to finish.',
        },
        price: '35.00',
        priceCurrency: 'USD',
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Haircut & Beard Trim',
          description: 'Complete haircut with full beard sculpting and conditioning.',
        },
        price: '50.00',
        priceCurrency: 'USD',
      },
    ],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${montserrat.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  )
}
