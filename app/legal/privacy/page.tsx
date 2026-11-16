import type { Metadata } from 'next'
import { PrivacyPageContent } from '@/components/legal/privacy-content'
import { pageMetadata } from '@/lib/metadata'

export const metadata: Metadata = pageMetadata(
  'Privacy Policy',
  'Data governance and privacy standards at Koben Labs. Transparent practices, GDPR/CCPA rights, and our zero foundation model training guarantee.',
  '/legal/privacy'
)

export default function PrivacyPage() {
  return <PrivacyPageContent />
}
