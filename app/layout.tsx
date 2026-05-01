import type { Metadata, Viewport } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const geistSans = Geist({ 
  subsets: ["latin"],
  variable: "--font-geist-sans"
})

const geistMono = Geist_Mono({ 
  subsets: ["latin"],
  variable: "--font-geist-mono"
})

export const metadata: Metadata = {
  metadataBase: new URL('https://personalweb-roy.web.app'),
  title: 'Roys Wanimbo | Web Developer & Programmer Papua',
  description: 'Portfolio Roys Wanimbo - Mahasiswa Informatika Uningrat Papua, Web Developer, dan Programmer. Aktif di komunitas SaCode Papua. Belajar HTML, CSS, JavaScript, dan Tailwind CSS.',
  keywords: [
    'Roys Wanimbo',
    'Web Developer Papua',
    'Programmer Papua',
    'Portfolio Roys Wanimbo',
    'SaCode Papua',
    'Mahasiswa Informatika Papua',
    'Web Developer Indonesia',
    'Pirime Papua',
    'Developer Jayapura',
    'Coding Papua',
    'Informatika Uningrat',
    'HTML CSS JavaScript',
    'Frontend Developer Papua'
  ],
  authors: [{ name: 'Roys Wanimbo', url: 'https://personalweb-roy.web.app' }],
  creator: 'Roys Wanimbo',
  publisher: 'Roys Wanimbo',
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
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://personalweb-roy.web.app',
    siteName: 'Roys Wanimbo Portfolio',
    title: 'Roys Wanimbo | Web Developer & Programmer Papua',
    description: 'Portfolio Roys Wanimbo - Mahasiswa Informatika Uningrat Papua, Web Developer aktif di komunitas SaCode. Dari pedalaman Pirime, mengejar mimpi di dunia IT.',
    images: [
      {
        url: 'https://personalweb-roy.web.app/assets/images/roys/Roys%20Wanimbo.png',
        width: 800,
        height: 800,
        alt: 'Roys Wanimbo - Web Developer Papua',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Roys Wanimbo | Web Developer & Programmer Papua',
    description: 'Portfolio Roys Wanimbo - Mahasiswa Informatika Uningrat Papua, Web Developer aktif di komunitas SaCode.',
    images: ['https://personalweb-roy.web.app/assets/images/roys/Roys%20Wanimbo.png'],
    creator: '@royswanimbo',
  },
  alternates: {
    canonical: 'https://personalweb-roy.web.app',
  },
  category: 'technology',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: 'https://personalweb-roy.web.app/favicon.png',
        type: 'image/png',
      },
    ],
    apple: 'https://personalweb-roy.web.app/apple-icon.png',
  },
  verification: {
    google: 'your-google-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#0a1628',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Roys Wanimbo',
    url: 'https://personalweb-roy.web.app',
    image: 'https://personalweb-roy.web.app/assets/images/roys/Roys%20Wanimbo.png',
    jobTitle: 'Web Developer',
    worksFor: {
      '@type': 'Organization',
      name: 'SaCode Papua',
    },
    alumniOf: {
      '@type': 'EducationalOrganization',
      name: 'Universitas Informatika Papua (Uningrat)',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Jayapura',
      addressRegion: 'Papua',
      addressCountry: 'Indonesia',
    },
    sameAs: [
      'https://github.com/royswanimbo',
      'https://linkedin.com/in/royswanimbo',
      'https://instagram.com/royswanimbo',
    ],
    knowsAbout: ['Web Development', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'React', 'Next.js'],
  }

  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} bg-background`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased bg-background">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
