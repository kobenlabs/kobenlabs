import type { Metadata } from 'next'
import { WorkPage } from '@/components/pages/marketing-pages'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata('Work', 'Explore Koben Labs product concepts for clearer operations, governance, and knowledge work.', '/work')
export default function Page() { return <WorkPage /> }
