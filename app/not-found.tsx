import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { kobenLogoUrl } from '@/lib/brand'

export default function NotFound() {
  return (
    <main className="not-found">
      <Image src={kobenLogoUrl} alt="Koben Labs logo" width={140} height={140} unoptimized priority className="not-found-logo" />
      <p className="eyebrow">That layer slipped away</p>
      <h1>Nothing here<br /><em>for now.</em></h1>
      <p>The page may have moved, or maybe this is a good excuse to start again.</p>
      <Link className="button button--primary" href="/"><ArrowLeft size={16} /> Back home</Link>
    </main>
  )
}
