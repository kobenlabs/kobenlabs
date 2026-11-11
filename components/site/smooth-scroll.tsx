'use client'

import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'

export function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return
    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      anchors: true,
      prevent: (node) => {
        return (
          node.hasAttribute('data-lenis-prevent') ||
          Boolean(node.closest('[data-lenis-prevent]')) ||
          Boolean(node.closest('.contact-dialog')) ||
          Boolean(node.closest('.mobile-menu'))
        )
      },
    })

    let frame = 0
    let isStopped = false

    const animate = (time: number) => {
      const shouldLock = document.body.classList.contains('scroll-locked')
      if (shouldLock && !isStopped) {
        lenis.stop()
        isStopped = true
      } else if (!shouldLock && isStopped) {
        lenis.start()
        isStopped = false
      }

      if (!isStopped) {
        lenis.raf(time)
      }
      frame = window.requestAnimationFrame(animate)
    }
    frame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(frame)
      lenis.destroy()
    }
  }, [])

  return children
}
