'use client'

import { Marquee } from '@/components/motion/marquee'
import { partners } from '@/content/home'

export function PartnersSection() {
  return (
    <section className="partners-section section-tight" id="partners" data-section-name="Partners" aria-labelledby="partners-title">
      <div className="container"><p className="eyebrow" id="partners-title"><span className="eyebrow-mark"><i /><i /><i /></span>Trusted by organizations</p></div>
      <Marquee label="Partner placeholders">
        {partners.map((partner) => <span key={partner} className="partner-logo">{partner}</span>)}
      </Marquee>
      <Marquee reverse label="More partner placeholders">
        {partners.slice().reverse().map((partner) => <span key={partner} className="partner-logo partner-logo--outline">{partner}</span>)}
      </Marquee>
      <p className="partner-note">Partner marks are placeholders and will be replaced with approved names and logos.</p>
    </section>
  )
}
