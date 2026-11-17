'use client'

import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'

export function MobileScrollToTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Show when the bottom section (contact / final-cta) comes into view
    const target = document.getElementById('contact')
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setVisible(entry.isIntersecting)
      },
      {
        root: null,
        threshold: 0.2,
      }
    )

    observer.observe(target)
    return () => observer.disconnect()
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
