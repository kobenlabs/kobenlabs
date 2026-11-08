'use client'

import { useState, type ReactNode } from 'react'
import { Pause, Play } from 'lucide-react'

export function Marquee({ children, reverse = false, label }: { children: ReactNode; reverse?: boolean; label: string }) {
  const [paused, setPaused] = useState(false)
  return (
    <div className={`marquee-shell ${paused ? 'marquee-shell--paused' : ''}`}>
      <button className="marquee-control" type="button" aria-pressed={paused} aria-label={`${paused ? 'Resume' : 'Pause'} ${label} marquee`} onClick={() => setPaused((value) => !value)}>
        {paused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}<span>{paused ? 'Play' : 'Pause'}</span>
      </button>
      <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} role="group" aria-label={label}>
        <div className="marquee__track">
          <div className="marquee__items">{children}</div>
          <div className="marquee__items" aria-hidden="true">{children}</div>
        </div>
      </div>
    </div>
  )
}
