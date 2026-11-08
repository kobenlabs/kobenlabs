import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google'
import { SiteShell } from '@/components/site/site-shell'
import { SmoothScroll } from '@/components/site/smooth-scroll'
import { CustomCursor } from '@/components/site/custom-cursor'
import { kobenLogoUrl } from '@/lib/brand'
import './globals.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' })
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL('https://kobenlab.example'),
  title: { default: 'Koben Labs — Build beyond.', template: '%s — Koben Labs' },
  description: 'Koben Labs designs, builds, and governs AI and automation that teams actually use — with clear controls and outcomes you can stand behind.',
  applicationName: 'Koben Labs',
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Koben Labs', title: 'Koben Labs — Build beyond.', description: 'Thoughtful enterprise AI and automation, built around people.' },
  twitter: { card: 'summary_large_image', title: 'Koben Labs — Build beyond.', description: 'Thoughtful enterprise AI and automation, built around people.' },
  icons: { icon: [{ url: kobenLogoUrl, type: 'image/png', sizes: '200x200' }], apple: kobenLogoUrl },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1A38B3',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="antialiased">
        <SmoothScroll><SiteShell>{children}</SiteShell></SmoothScroll>
        <CustomCursor />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
