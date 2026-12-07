import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { BlogDetailPage } from '@/components/pages/marketing-pages'
import { blogPosts } from '@/content/insights'
import { pageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = blogPosts.find((item) => item.slug === slug)
  return post
    ? pageMetadata(post.title, post.summary, `/blog/${slug}`)
    : pageMetadata('Blog', 'Articles and practical perspectives from Koben Labs.', '/blog')
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!blogPosts.some((post) => post.slug === slug)) notFound()
  return <BlogDetailPage slug={slug} />
}
