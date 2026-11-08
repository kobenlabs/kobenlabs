import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogDetailPage } from '@/components/pages/marketing-pages'
import { insights } from '@/content/insights'
import { pageMetadata } from '@/lib/metadata'

export function generateStaticParams() { return insights.map((post) => ({ slug: post.slug })) }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = insights.find((item) => item.slug === slug)
  return post ? pageMetadata(post.title, `${post.summary} Editorial placeholder.`, `/blog/${slug}`) : pageMetadata('Ideas', 'Practical perspectives from Koben Labs.', '/blog')
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!insights.some((post) => post.slug === slug)) notFound()
  return <BlogDetailPage slug={slug} />
}
