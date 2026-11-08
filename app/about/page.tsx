import type { Metadata } from 'next'
import { AboutPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('About', 'Meet the Koben Labs point of view: thoughtful AI, automation, and systems built around people.', '/about')
export default function Page() { return <AboutPage /> }
