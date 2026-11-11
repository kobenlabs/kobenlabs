'use client'

import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import Image from 'next/image'
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Eyebrow, Reveal } from '@/components/motion/reveal'
import { ContactButton } from '@/components/site/site-shell'
import { flags } from '@/lib/flags'
import { kobenLogoUrl } from '@/lib/brand'

export function Hero() {
  const reducedMotion = useReducedMotion()
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow--one" aria-hidden="true" />
      <div className="hero-glow hero-glow--two" aria-hidden="true" />
      <div className="container hero-content">
        <div className="hero-copy">
          <Reveal variant="up"><Eyebrow>Applied AI, done responsibly</Eyebrow></Reveal>
          <Reveal delay={0.08}>
            <h1 id="hero-title">Build<br /><span>beyond.</span></h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="hero-description">We design, build, and govern AI and automation that teams actually use — with clear controls and outcomes you can stand behind.</p>
          </Reveal>
          <Reveal delay={0.23}>
            <div className="hero-actions">
              <ContactButton className="button button--primary">Start a conversation <ArrowUpRight size={17} /></ContactButton>
              <Link className="button button--text" href="#work">See our work <ArrowDown size={15} /></Link>
            </div>
          </Reveal>
          <div className="hero-footnote"><span className="status-dot" /> Built around people, not hype.</div>
        </div>
        <div className="hero-art" aria-label="Koben Labs layered ribbon mark with product labels">
          <div className="hero-art-orbit hero-art-orbit--outer" aria-hidden="true" />
          <div className="hero-art-orbit hero-art-orbit--inner" aria-hidden="true" />
          <motion.div className="hero-stack" animate={reducedMotion || !flags.ambientMotion ? undefined : { y: [0, -9, 0], rotate: [0, 1.5, 0] }} transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut' }}>
            <Image
              src={kobenLogoUrl}
              alt="Koben Labs logo"
              width={380}
              height={380}
              unoptimized
              priority
              className="hero-brand-logo"
            />
          </motion.div>
          <motion.span className="product-chip product-chip--flow" animate={reducedMotion || !flags.ambientMotion ? undefined : { y: [0, -8, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 0.1 }}><i /> Koben Flow</motion.span>
          <motion.span className="product-chip product-chip--guard" animate={reducedMotion || !flags.ambientMotion ? undefined : { y: [0, 7, 0] }} transition={{ duration: 4.8, repeat: Infinity, delay: 0.4 }}><i /> Koben Guard</motion.span>
          <motion.span className="product-chip product-chip--atlas" animate={reducedMotion || !flags.ambientMotion ? undefined : { y: [0, -6, 0] }} transition={{ duration: 4.4, repeat: Infinity, delay: 0.8 }}><i /> Koben Atlas</motion.span>
          <div className="hero-art-caption"><span>ONE LAYER AT A TIME</span><ArrowRight size={14} /><span>BUILT TO LAST</span></div>
        </div>
      </div>
      <a href="#intro" className="scroll-cue" aria-label="Scroll to learn about Koben Labs"><span>Scroll to explore</span><span className="scroll-cue-icon"><ArrowDown size={15} /></span></a>
    </section>
  )
}
