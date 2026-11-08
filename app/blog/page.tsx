import type { Metadata } from 'next'
import { BlogPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('Ideas', 'Notes and practical perspectives on responsible AI, automation, and the people who use it.', '/blog')
export default function Page() { return <BlogPage /> }
