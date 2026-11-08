import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { LayerStack } from '@/components/brand/layer-stack'

export default function NotFound() {
  return (
    <main className="not-found">
      <LayerStack size="md" layers={3} animated label="A gently tilted Koben Labs ribbon mark" />
      <p className="eyebrow">That layer slipped away</p>
      <h1>Nothing here<br /><em>for now.</em></h1>
      <p>The page may have moved, or maybe this is a good excuse to start again.</p>
      <Link className="button button--primary" href="/"><ArrowLeft size={16} /> Back home</Link>
    </main>
  )
}
