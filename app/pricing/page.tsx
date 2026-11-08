import type { Metadata } from 'next'
import { PricingPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('Ways to engage', 'Explore placeholder engagement approaches for strategy, building, and ongoing improvement.', '/pricing')
export default function Page() { return <PricingPage /> }
