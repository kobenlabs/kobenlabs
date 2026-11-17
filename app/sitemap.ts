import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site'
import { products } from '@/content/home'
import { insights } from '@/content/insights'

const staticPages = [
  '',
  '/about',
  '/services',
  '/work',
  '/blog',
  '/careers',
  '/pricing',
  '/legal/terms',
  '/legal/privacy',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: `${siteConfig.url}${path}`,
    lastModified: new Date(),
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }))

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteConfig.url}/work/${product.name.toLowerCase().replaceAll(' ', '-')}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  const insightRoutes: MetadataRoute.Sitemap = insights.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }))

  return [...staticRoutes, ...productRoutes, ...insightRoutes]
}
