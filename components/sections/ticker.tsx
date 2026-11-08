'use client'

import { LayerStack } from '@/components/brand/layer-stack'
import { Marquee } from '@/components/motion/marquee'

const phrases = ['Strategy meets systems', 'AI at scale', 'Governance and outcomes', 'Responsible deployment']

export function Ticker() {
  return (
    <div className="ticker" aria-label="Strategy meets systems. AI at scale. Governance and outcomes. Responsible deployment.">
      <Marquee label="Koben Labs areas of focus">
        {phrases.map((phrase) => <span className="ticker-item" key={phrase}>{phrase}<LayerStack size="xs" layers={2} /></span>)}
      </Marquee>
    </div>
  )
}
