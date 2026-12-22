import type { Metadata, Viewport } from 'next'
import { Cormorant_Garamond, Great_Vibes, Lora } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { AmbientBackdrop } from '@/components/invitation/ambient-backdrop'
import { OpeningVeil } from '@/components/invitation/opening-veil'
import './globals.css'

const greatVibes = Great_Vibes({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-great-vibes',
  display: 'swap',
})

const cormorant = Cormorant_Garamond({
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-cormorant',
  display: 'swap',
})

const lora = Lora({
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  subsets: ['latin'],
  variable: '--font-lora',
  display: 'swap',
})

const title = 'Isabella Grace · First Holy Communion — Sacred Royalty'
const description =
  'You are warmly invited to celebrate the First Holy Communion of Isabella Grace on Sunday, 17 May 2026 at ten o’clock in the morning, St. Michael the Archangel Church, Savannah, Georgia.'

export const metadata: Metadata = {
  title,
  description,
  generator: 'v0.app',
  keywords: [
    'First Holy Communion',
    'First Communion invitation',
    'Sacred Royalty',
    'Pastel Royal Edition',
    'Catholic celebration',
    'Isabella Grace',
  ],
  icons: {
    icon: [{ url: '/icon.svg', type: 'image/svg+xml' }],
    apple: '/icon.svg',
  },
  openGraph: {
    title,
    description,
    type: 'website',
    siteName: 'Sacred Royalty',
  },
  twitter: {
    card: 'summary',
    title,
    description,
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#FFF8EE',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${greatVibes.variable} ${cormorant.variable} ${lora.variable} bg-background`}
    >
      <body className="font-body antialiased">
        <a href="#content" className="skip-link">
          Skip to the invitation
        </a>
        <AmbientBackdrop />
        <OpeningVeil />
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
