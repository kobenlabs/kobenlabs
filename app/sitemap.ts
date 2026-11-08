import type { MetadataRoute } from 'next'

const pages = ['', '/about', '/services', '/work', '/blog', '/careers', '/pricing', '/legal/privacy', '/legal/terms']

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((path) => ({ url: `https://kobenlab.example${path}`, lastModified: new Date(), changeFrequency: path === '' ? 'weekly' : 'monthly', priority: path === '' ? 1 : 0.65 }))
}
