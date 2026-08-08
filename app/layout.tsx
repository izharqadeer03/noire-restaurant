import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Inter } from 'next/font/google'
import './globals.css'
import { BRAND } from '@/lib/content'
import { SmoothScrollProvider } from '@/components/providers/SmoothScrollProvider'
import { ExperienceProvider } from '@/components/providers/ExperienceProvider'
import { CursorProvider } from '@/components/cursor/CursorProvider'
import { Cursor } from '@/components/cursor/Cursor'
import { Preloader } from '@/components/preloader/Preloader'
import { Navbar } from '@/components/navigation/Navbar'
import { ReservationModal } from '@/components/reservation/ReservationModal'

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://noire.restaurant'),
  title: {
    default: `${BRAND.name} — ${BRAND.tagline}`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    'NOIRÉ — modern European and contemporary fusion cuisine in New Delhi. Fire, flavour and imagination across eleven movements.',
  keywords: ['fine dining', 'New Delhi', 'tasting menu', 'modern European', 'NOIRÉ'],
  openGraph: {
    title: `${BRAND.name} — ${BRAND.tagline}`,
    description: BRAND.statement,
    type: 'website',
    locale: 'en_IN',
    siteName: BRAND.name,
  },
  robots: { index: true, follow: true },
}

export const viewport: Viewport = {
  themeColor: '#080808',
  colorScheme: 'dark',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="grain antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-6 focus:top-6 focus:z-[110] focus:bg-bone focus:px-5 focus:py-3 focus:text-void focus:eyebrow"
        >
          Skip to content
        </a>

        <ExperienceProvider>
          <SmoothScrollProvider>
            <CursorProvider>
              <Preloader />
              <Cursor />
              <Navbar />
              <main id="main">{children}</main>
              <ReservationModal />
            </CursorProvider>
          </SmoothScrollProvider>
        </ExperienceProvider>
      </body>
    </html>
  )
}
