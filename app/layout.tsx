import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Inter, JetBrains_Mono } from 'next/font/google'
import { SiteShell } from '@/components/site/site-shell'
import { SmoothScroll } from '@/components/site/smooth-scroll'
import { CustomCursor } from '@/components/site/custom-cursor'
import { ViewportZoomManager } from '@/components/site/viewport-zoom-manager'
import { kobenLogoUrl } from '@/lib/brand'
import { siteConfig } from '@/lib/site'
import './globals.css'

const display = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage', display: 'swap' })
const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.defaultTitle, template: '%s — Koben Labs' },
  description: siteConfig.description,
  applicationName: 'Koben Labs',
  alternates: { canonical: '/' },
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
  openGraph: { type: 'website', siteName: 'Koben Labs', title: siteConfig.defaultTitle, description: 'Thoughtful enterprise AI and automation, built around people.' },
  twitter: { card: 'summary_large_image', title: siteConfig.defaultTitle, description: 'Thoughtful enterprise AI and automation, built around people.' },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32 48x48' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', type: 'image/png', sizes: '192x192' },
      { url: '/icon-512.png', type: 'image/png', sizes: '512x512' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/apple-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || process.env.GOOGLE_SITE_VERIFICATION || 'googleaf3fb89c8109bf86',
    other: {
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { 'msvalidate.01': process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : {}),
    },
  },
}

export const viewport: Viewport = {
  colorScheme: 'light',
  themeColor: '#1A38B3',
  width: 'device-width',
  initialScale: 1,
  minimumScale: 1,
  maximumScale: 3,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="antialiased">
        <SmoothScroll><SiteShell>{children}</SiteShell></SmoothScroll>
        <CustomCursor />
        <ViewportZoomManager />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
