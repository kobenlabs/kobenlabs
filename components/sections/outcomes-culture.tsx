'use client'

import { motion, useReducedMotion } from 'motion/react'
import { flags } from '@/lib/flags'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { outcomes, testimonials } from '@/content/home'
import { InnovatorCarousel } from '@/components/sections/innovator-carousel'

export function OutcomesSection() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="section outcomes-section" id="outcomes" data-section-name="Outcomes" aria-labelledby="outcomes-title">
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
    <section className="section testimonials-section" id="testimonials" data-section-name="Perspectives" aria-labelledby="testimonials-title">
      <div className="container testimonials-header">
        <Reveal variant="up">
          <Eyebrow className="eyebrow--light eyebrow--center">Trusted by innovators</Eyebrow>
        </Reveal>
        <Reveal delay={0.03}>
          <h2 id="testimonials-title">The best work is <em>shared.</em></h2>
        </Reveal>
        <Reveal delay={0.06}>
          <p className="testimonials-subtitle">
            Perspectives and measurable outcomes from enterprise teams building responsible AI with Koben Labs.
          </p>
        </Reveal>
      </div>
      <Reveal delay={0.08} className="innovator-carousel-reveal">
        <InnovatorCarousel items={testimonials} />
      </Reveal>
    </section>
  )
}
