'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function MobileScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Only run on mobile/tablet touch viewports (<= 1024px)
    const mediaQuery = window.matchMedia('(max-width: 1024px)')
    if (!mediaQuery.matches) return

    // Show when the bottom section (contact / final-cta) comes into view
    const target = document.getElementById('contact')
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!mediaQuery.matches) {
          setVisible(false)
          return
        }
        setVisible(entry.isIntersecting)
      },
      {
        root: null,
        threshold: 0.2,
      }
    )

    observer.observe(target)

    const handleMediaChange = (e: MediaQueryListEvent) => {
      if (!e.matches) setVisible(false)
    }
    mediaQuery.addEventListener('change', handleMediaChange)

    return () => {
      observer.disconnect()
      mediaQuery.removeEventListener('change', handleMediaChange)
    }
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (!visible) return null

  return (
    <button
      type="button"
      className="mobile-scroll-to-top"
      onClick={scrollToTop}
      aria-label="Scroll to top"
    >
      <span>Scroll to top</span>
      <ArrowUp size={16} />
    </button>
  )
}
