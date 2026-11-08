import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('Privacy', 'Placeholder privacy information for Koben Labs. Replace with approved legal language before launch.', '/legal/privacy')
export default function Page() { return <LegalPage kind="privacy" /> }
