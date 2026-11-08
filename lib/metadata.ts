import type { Metadata } from 'next'

export function pageMetadata(title: string, description: string, path: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title: `${title} — Koben Lab`, description, url: path, images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Koben Lab — Build beyond.' }] },
    twitter: { card: 'summary_large_image', title: `${title} — Koben Lab`, description, images: ['/opengraph-image'] },
  }
}
