import type { Metadata } from 'next'
import { CareersPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('Careers', 'Learn about the Koben Labs culture and current opportunities to work on thoughtful AI and automation.', '/careers')
export default function Page() { return <CareersPage /> }
