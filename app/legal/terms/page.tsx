import type { Metadata } from 'next'
import { TermsPageContent } from '@/components/legal/terms-content'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata(
  'Terms & Conditions',
  'Terms of Service governing access to Koben Labs website, digital resources, interactive tools, and software product concept previews.',
  '/legal/terms'
)

export default function TermsPage() {
  return <TermsPageContent />
}
