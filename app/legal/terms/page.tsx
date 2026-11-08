import type { Metadata } from 'next'
import { LegalPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('Terms', 'Placeholder terms for Koben Labs. Replace with approved legal language before launch.', '/legal/terms')
export default function Page() { return <LegalPage kind="terms" /> }
