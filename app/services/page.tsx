import type { Metadata } from 'next'
import { ServicesPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('Services', 'From strategy to delivery, explore Koben Labs services for responsible enterprise AI and automation.', '/services')
export default function Page() { return <ServicesPage /> }
