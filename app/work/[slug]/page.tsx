import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { WorkDetailPage } from '@/components/pages/marketing-pages'
import { products } from '@/content/home'
import { pageMetadata } from '@/lib/metadata'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.name.toLowerCase().replaceAll(' ', '-') }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const product = products.find((item) => item.name.toLowerCase().replaceAll(' ', '-') === slug)
  return product ? pageMetadata(product.name, `${product.text} Product concept placeholder from Koben Labs.`, `/work/${slug}`) : pageMetadata('Work', 'Koben Labs product concepts.', '/work')
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!products.some((product) => product.name.toLowerCase().replaceAll(' ', '-') === slug)) notFound()
  return <WorkDetailPage slug={slug} />
}
