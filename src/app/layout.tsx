import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { PERSON } from '@/lib/data'
import './globals.css'

// Self-hosted (OFL) so builds never depend on Google Fonts being reachable.
const sans = localFont({
  src: '../fonts/source-sans-3.woff2',
  weight: '200 900',
  variable: '--font',
  display: 'swap',
})

const URL_BASE = 'https://gauthammanuruprabhu.netlify.app'
const title = 'Gautham Manuru Prabhu · Software Engineer'
const description =
  'Software Engineer II at Cisco, building AI agents and the backend systems behind them.'

export const metadata: Metadata = {
  metadataBase: new URL(URL_BASE),
  title,
  description,
  authors: [{ name: PERSON.name }],
  alternates: { canonical: '/' },
  openGraph: { title, description, type: 'website', url: URL_BASE, locale: 'en_US', siteName: PERSON.name },
  twitter: { card: 'summary_large_image', title, description },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = { themeColor: '#1b2e4b', colorScheme: 'dark light' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: PERSON.name,
  jobTitle: 'Software Engineer II',
  url: URL_BASE,
  worksFor: { '@type': 'Organization', name: 'Cisco Systems' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Manipal Institute of Technology' },
  sameAs: [PERSON.github, PERSON.linkedin, PERSON.research],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" className={sans.variable} suppressHydrationWarning>
      <body>
        {/* First in body, not in head: Netlify injects a comment into head, which breaks hydration there. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.dataset.theme='light'}catch(e){}" }} />
        <a href="#main" className="skip">Skip to content</a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  )
}
