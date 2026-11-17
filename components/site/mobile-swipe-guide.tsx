'use client'

import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'

const sections = [
  { id: 'hero', label: 'Hero' },
  { id: 'intro', label: 'About' },
  { id: 'pillars', label: 'Pillars' },
  { id: 'partners', label: 'Partners' },
  { id: 'work', label: 'Products' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'process', label: 'Process' },
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'testimonials', label: 'Perspectives' },
  { id: 'contact', label: 'Contact' },
]

export function MobileSwipeGuide() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [hasScrolled, setHasScrolled] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sections.findIndex((s) => s.id === entry.target.id)
            if (index !== -1) {
              setActiveIndex(index)
              if (index > 0) setHasScrolled(true)
            }
          }
        })
      },
      {
        root: null,
        rootMargin: '-30% 0px -30% 0px',
        threshold: 0.1,
      }
    )

    sections.forEach((sec) => {
      const el = document.getElementById(sec.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (index: number) => {
    const target = sections[index]
    if (!target) return
    const el = document.getElementById(target.id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      setHasScrolled(true)
    }
  }

  const currentSection = sections[activeIndex] || sections[0]
  const total = sections.length
  const isFirst = activeIndex === 0
  const isLast = activeIndex === total - 1

  return (
    <nav className="mobile-swipe-guide" aria-label="Mobile section navigation">
      {/* Initial Swipe Cue for Hero */}
      {!hasScrolled && isFirst && (
        <button
          type="button"
          className="mobile-swipe-cue"
          onClick={() => scrollToSection(1)}
          aria-label="Swipe or tap to explore next section"
        >
          <span className="mobile-swipe-cue-pulse" aria-hidden="true" />
          <span>Swipe or tap ↓</span>
        </button>
      )}

      {/* Floating Section Status & Stepper */}
      <div className="mobile-swipe-dock">
        <button
          type="button"
          className="mobile-swipe-step-btn"
          disabled={isFirst}
          onClick={() => scrollToSection(activeIndex - 1)}
          aria-label={`Previous section: ${isFirst ? 'none' : sections[activeIndex - 1]?.label}`}
        >
          <ChevronUp size={15} />
        </button>

        <div className="mobile-swipe-status">
          <span className="mobile-swipe-count">
            {String(activeIndex + 1).padStart(2, '0')}&thinsp;/&thinsp;{String(total).padStart(2, '0')}
          </span>
          <span className="mobile-swipe-dot" aria-hidden="true">•</span>
          <span className="mobile-swipe-label">{currentSection.label}</span>
        </div>

        <button
          type="button"
          className="mobile-swipe-step-btn"
          disabled={isLast}
          onClick={() => scrollToSection(activeIndex + 1)}
          aria-label={`Next section: ${isLast ? 'none' : sections[activeIndex + 1]?.label}`}
        >
          <ChevronDown size={15} />
        </button>
      </div>
    </nav>
  )
}
