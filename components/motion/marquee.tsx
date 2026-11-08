'use client'

import type { ReactNode } from 'react'

export function Marquee({ children, reverse = false, label }: { children: ReactNode; reverse?: boolean; label: string }) {
  return (
    <div className={`marquee ${reverse ? 'marquee--reverse' : ''}`} role="group" aria-label={label}>
      <div className="marquee__track">
        <div className="marquee__items">{children}</div>
        <div className="marquee__items" aria-hidden="true">{children}</div>
      </div>
    </div>
  )
}
