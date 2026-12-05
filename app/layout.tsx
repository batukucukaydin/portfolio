import type { Metadata, Viewport } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { site } from '@/lib/site'
import { siteUrl } from '@/lib/site-url'
import './globals.css'

const title = `${site.fullName} — ${site.role}`
const description =
  'Software engineer building intelligent digital products. AI, mobile and software systems — designed with an engineering mindset.'

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: site.fullName,
      url: siteUrl,
      image: `${siteUrl}/og.png`,
      jobTitle: site.role,
      email: `mailto:${site.email}`,
      sameAs: [site.github, site.linkedin],
      knowsAbout: site.keywords,
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: title,
      description,
      inLanguage: 'en',
      publisher: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'ProfilePage',
      '@id': `${siteUrl}/#page`,
      url: siteUrl,
      name: title,
      description,
      isPartOf: { '@id': `${siteUrl}/#website` },
      mainEntity: { '@id': `${siteUrl}/#person` },
    },
  ],
}

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: site.fullName,
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Batuhan Kucukaydin',
    'Software Engineer',
    'Computer Engineer',
    'Artificial Intelligence',
    'Machine Learning',
    'iOS',
    'Swift',
    'Automation',
    'Developer Tools',
  ],
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  appleWebApp: {
    capable: true,
    title: site.fullName,
    statusBarStyle: 'black-translucent',
  },
  openGraph: {
    title,
    description,
    type: 'website',
    locale: 'en_US',
    url: '/',
    siteName: site.fullName,
    images: [
      {
        url: '/og.png',
        width: 1200,
        height: 630,
        alt: title,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og.png'],
  },
}

export const viewport: Viewport = {
  themeColor: '#0a0a0a',
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:bg-paper focus:px-3 focus:py-2 focus:font-mono focus:text-[10px] focus:uppercase focus:tracking-[0.18em] focus:text-ink"
        >
          Skip to content
        </a>
        {children}
        <noscript>
          <style>{`[style]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  )
}
