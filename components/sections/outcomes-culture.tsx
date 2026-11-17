'use client'

import { motion, useReducedMotion } from 'motion/react'
import { flags } from '@/lib/flags'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { outcomes, testimonials } from '@/content/home'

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
      <div className="container testimonials-layout">
        <div>
          <Eyebrow>Trusted by innovators</Eyebrow>
          <h2 id="testimonials-title">The best work<br />is <em>shared.</em></h2>
          <p className="placeholder-disclaimer">Future client perspectives will appear here. These quotes are clearly marked placeholders.</p>
        </div>
        <Reveal delay={0.06}>
          <div className="testimonial-list">
            {testimonials.map((item, index) => (
              <blockquote key={`${item.attribution}-${index}`} className="testimonial-card">
                <span className="quote-mark">“</span>
                <p>{item.quote.replace(/[“”]/g, '')}</p>
                <footer><strong>{item.attribution}</strong><span>{item.role}</span></footer>
              </blockquote>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
