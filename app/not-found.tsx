import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { KobenAppIcon } from '@/components/brand/koben-logo'

export default function NotFound() {
  return (
    <main className="not-found">
      <KobenAppIcon variant="blue" className="not-found-logo" label="Koben Labs logo" />
      <p className="eyebrow">That layer slipped away</p>
      <h1>Nothing here<br /><em>for now.</em></h1>
      <p>The page may have moved, or maybe this is a good excuse to start again.</p>
      <Link className="button button--primary" href="/"><ArrowLeft size={16} /> Back home</Link>
    </main>
  )
}
