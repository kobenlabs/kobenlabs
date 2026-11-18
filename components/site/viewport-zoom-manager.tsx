'use client'

import { useEffect } from 'react'

export function ViewportZoomManager() {
  useEffect(() => {
    const visualViewport = window.visualViewport
    if (!visualViewport) return

    let isPinching = false

    const resetScale = () => {
      const meta = document.querySelector('meta[name="viewport"]')
      if (!meta) return
      // Momentarily enforce scale 1, then re-enable accessibility zoom in
      meta.setAttribute('content', 'width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=1')
      requestAnimationFrame(() => {
        meta.setAttribute('content', 'width=device-width, initial-scale=1, minimum-scale=1, maximum-scale=3')
      })
    }

    const checkScale = () => {
      const scale = visualViewport.scale
      // If zoomed (in or out), disable scroll snap to prevent violent layout shaking
      if (Math.abs(scale - 1) > 0.02) {
        document.documentElement.classList.add('is-zoomed')
      } else {
        document.documentElement.classList.remove('is-zoomed')
      }

      // If user zoomed out below original size (scale < 1.0), snap back to original size once gesture finishes
      if (scale < 0.96 && !isPinching) {
        resetScale()
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 1) {
        isPinching = true
      }
    }

    const handleTouchEnd = () => {
      isPinching = false
      // If user pinched out and released, return to original size immediately
      if (visualViewport.scale < 0.99) {
        resetScale()
      }
    }

    visualViewport.addEventListener('resize', checkScale, { passive: true })
    visualViewport.addEventListener('scroll', checkScale, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })

    return () => {
      visualViewport.removeEventListener('resize', checkScale)
      visualViewport.removeEventListener('scroll', checkScale)
      window.removeEventListener('touchstart', handleTouchStart)
      window.removeEventListener('touchend', handleTouchEnd)
      document.documentElement.classList.remove('is-zoomed')
    }
  }, [])

  return null
}
