'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal, Eyebrow } from '@/components/motion/reveal'
import { pillars } from '@/content/home'

export function IntroSection() {
  return (
    <section className="section intro-section" id="intro" data-section-name="About" aria-labelledby="intro-title">
      <div className="container intro-grid">
        <div className="intro-aside"><Reveal><Eyebrow>About us</Eyebrow></Reveal><Reveal delay={0.08}><p>Good technology should make room for better work.</p></Reveal></div>
        <div className="intro-main">
          <Reveal><h2 id="intro-title" className="display-heading">Make the complex feel <em>clear.</em></h2></Reveal>
          <Reveal delay={0.08}><p className="body-large">We bring people, process, and technology together to make AI and automation useful in the real world — not just impressive in a demo.</p><Link className="text-link" href="/about">A little more about us <ArrowRight size={16} /></Link></Reveal>
        </div>
      </div>
    </section>
  )
}

export function PillarsSection() {
  const gridRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  const handleScroll = () => {
    const el = gridRef.current
    if (!el) return
    const firstCard = el.firstElementChild as HTMLElement | null
    const step = firstCard ? firstCard.offsetWidth + 14 : el.clientWidth * 0.82
    const idx = Math.min(pillars.length - 1, Math.max(0, Math.round(el.scrollLeft / step)))
    setActiveIndex(idx)
  }

  const handleNext = () => {
    const el = gridRef.current
    if (!el) return
    const nextIdx = (activeIndex + 1) % pillars.length
    const targetCard = el.children[nextIdx] as HTMLElement | undefined
    if (targetCard) {
      el.scrollTo({ left: targetCard.offsetLeft - 2, behavior: 'smooth' })
    }
    setActiveIndex(nextIdx)
  }

  return (
    <section className="section pillars-section" id="pillars" data-section-name="Pillars" aria-labelledby="pillars-title">
      <div className="container">
        <div className="section-heading section-heading--split"><div><Eyebrow>How we help</Eyebrow><h2 id="pillars-title">Three ways to<br /><em>move forward.</em></h2></div><p>One partner from the first question to the systems your people use every day.</p></div>
        <Reveal delay={0.06}>
          <div ref={gridRef} className="pillar-grid" onScroll={handleScroll}>
            {pillars.map((pillar) => (
              <article key={pillar.number} className={`pillar-card pillar-card--${pillar.accent}`}>
                <div className="pillar-card-top"><span className="mono-label">{pillar.number} / 03</span><div className="pillar-orbit" aria-hidden="true"><i /><i /><i /></div></div>
                <div><h3>{pillar.title}</h3><p>{pillar.text}</p></div>
                <span className="pillar-foot">KOBEN LABS <span>+</span> YOUR TEAM</span>
              </article>
            ))}
          </div>
          <div className="pillar-scroll-cue">
            <button type="button" className="pillar-scroll-btn" onClick={handleNext} aria-label="Scroll to next pillar card">
              <span>Scroll to explore</span>
              <ArrowRight size={14} />
            </button>
            <div className="pillar-scroll-dots" aria-hidden="true">
              {pillars.map((pillar, index) => (
                <span key={pillar.number} className={index === activeIndex ? 'is-active' : ''} />
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
