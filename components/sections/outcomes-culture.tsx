'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { LayerStack } from '@/components/brand/layer-stack'
import { flags } from '@/lib/flags'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { ContactButton } from '@/components/site/site-shell'
import { outcomes, testimonials } from '@/content/home'

export function OutcomesSection() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="section outcomes-section" aria-labelledby="outcomes-title">
      <div className="container">
        <div className="section-heading section-heading--center"><Eyebrow>Outcomes-driven, disciplined delivery</Eyebrow><h2 id="outcomes-title">Good work adds<br /><em>up.</em></h2><p>Progress is more than a launch. It&apos;s clarity, confidence, and change your team can carry forward.</p></div>
        <div className="outcome-cloud" aria-label="Areas of focus">
          {outcomes.map((outcome, index) => <motion.span key={outcome} className={`outcome-chip outcome-chip--${index % 4}`} animate={reducedMotion || !flags.ambientMotion ? undefined : { y: [0, index % 2 ? -6 : 5, 0] }} transition={{ duration: 3.2 + (index % 3) * 0.45, repeat: Infinity, ease: 'easeInOut', delay: index * 0.12 }}>{outcome}</motion.span>)}
        </div>
      </div>
    </section>
  )
}

export function TestimonialsSection() {
  return (
    <section className="section testimonials-section" aria-labelledby="testimonials-title">
      <div className="container testimonials-layout"><div><Eyebrow>Trusted by innovators</Eyebrow><h2 id="testimonials-title">The best work<br />is <em>shared.</em></h2><p className="placeholder-disclaimer">Future client perspectives will appear here. These quotes are clearly marked placeholders.</p></div><div className="testimonial-list">{testimonials.map((item, index) => <Reveal key={`${item.attribution}-${index}`} delay={index * 0.08}><blockquote className="testimonial-card"><span className="quote-mark">“</span><p>{item.quote.replace(/[“”]/g, '')}</p><footer><strong>{item.attribution}</strong><span>{item.role}</span></footer></blockquote></Reveal>)}</div></div>
    </section>
  )
}

export function CultureSection() {
  const [party, setParty] = useState(false)
  return (
    <section className="culture-section" aria-labelledby="culture-title">
      <div className="culture-marquee" aria-hidden="true">KOBEN LAB <span>✦</span> KOBEN LAB <span>✦</span></div>
      <div className="container culture-content">
        <div className="culture-art" aria-hidden="true"><div className="culture-shape culture-shape--one"><span>PEOPLE</span></div><div className="culture-shape culture-shape--two"><span>IDEAS</span></div><LayerStack size="md" layers={3} /></div>
        <div className="culture-copy"><Eyebrow>For the culture</Eyebrow><h2 id="culture-title">Curiosity is<br /><em>part of the job.</em></h2><p>We make space for good questions, generous collaboration, and a little delight along the way.</p><a className="text-link" href="/about#culture">Discover our culture <ArrowRight size={16} /></a></div>
        {flags.whimsy && <button className={`party-badge ${party ? 'party-badge--active' : ''}`} type="button" aria-live="polite" onClick={() => { setParty(true); window.setTimeout(() => setParty(false), 1400) }}><Sparkles size={15} /> {party ? 'Nice energy' : 'A little extra joy'} <span>↗</span></button>}
      </div>
    </section>
  )
}
