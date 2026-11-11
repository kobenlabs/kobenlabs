'use client'

import { useEffect, useRef } from 'react'

type Particle = { x: number; y: number; radius: number; life: number; decay: number; color: string }

const MAX_PARTICLES = 64

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const ringRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = rootRef.current
    const canvas = canvasRef.current
    const dot = dotRef.current
    const ring = ringRef.current
    const context = canvas?.getContext('2d')
    if (!root || !canvas || !dot || !ring || !context) return

    const styles = window.getComputedStyle(document.documentElement)
    const colors = [styles.getPropertyValue('--spark').trim(), styles.getPropertyValue('--koben-700').trim()]
    const particles: Particle[] = []
    let width = 0
    let height = 0
    let pixelRatio = 1
    let pointerX = -100
    let pointerY = -100
    let ringX = pointerX
    let ringY = pointerY
    let previousX = pointerX
    let previousY = pointerY
    let hasPointer = false
    let nextColor = 0
    let frame = 0
    let clickTimer = 0
    let hidden = document.hidden

    document.body.classList.add('custom-cursor-enabled')
    root.classList.add('custom-cursor-root--active')

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointerX = event.clientX
      pointerY = event.clientY
      if (!hasPointer) {
        ringX = pointerX
        ringY = pointerY
        hasPointer = true
      }
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`

      const target = event.target instanceof Element ? event.target : null
      const textEntry = Boolean(target?.closest('input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]):not([type="color"]), textarea, [contenteditable="true"]'))
      const interactive = Boolean(target?.closest('a, button, [role="button"], input, select'))
      root.classList.toggle('custom-cursor-root--hidden', textEntry)
      ring.classList.toggle('custom-cursor-ring--interactive', interactive && !textEntry)

      const distance = Math.hypot(pointerX - previousX, pointerY - previousY)
      if (!textEntry && distance >= 9) {
        const steps = Math.min(5, Math.floor(distance / 9))
        for (let index = 1; index <= steps; index += 1) {
          const progress = index / steps
          particles.push({
            x: previousX + (pointerX - previousX) * progress,
            y: previousY + (pointerY - previousY) * progress,
            radius: 1.5 + Math.random() * 1.2,
            life: 1,
            decay: 0.04 + Math.random() * 0.015,
            color: colors[nextColor % colors.length],
          })
          nextColor += 1
        }
        if (particles.length > MAX_PARTICLES) particles.splice(0, particles.length - MAX_PARTICLES)
      }
      previousX = pointerX
      previousY = pointerY
    }

    const handlePointerDown = () => {
      ring.classList.add('custom-cursor-ring--pressed')
      window.clearTimeout(clickTimer)
      clickTimer = window.setTimeout(() => ring.classList.remove('custom-cursor-ring--pressed'), 150)
    }

    const animate = () => {
      frame = 0
      if (hidden || document.hidden) return
      ringX += (pointerX - ringX) * 0.42
      ringY += (pointerY - ringY) * 0.42
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`

      context.clearRect(0, 0, width, height)
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index]
        particle.life -= particle.decay
        if (particle.life <= 0) {
          particles.splice(index, 1)
          continue
        }
        context.globalAlpha = particle.life * 0.62
        context.fillStyle = particle.color
        context.shadowColor = particle.color
        context.shadowBlur = 7
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius * particle.life, 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1
      context.shadowBlur = 0
      frame = window.requestAnimationFrame(animate)
    }

    const scheduleFrame = () => {
      if (!hidden && !document.hidden && !frame) frame = window.requestAnimationFrame(animate)
    }

    const handleVisibility = () => {
      hidden = document.hidden
      if (hidden) {
        window.cancelAnimationFrame(frame)
        frame = 0
      } else {
        scheduleFrame()
      }
    }

    resizeCanvas()
    scheduleFrame()
    window.addEventListener('resize', resizeCanvas, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(clickTimer)
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('visibilitychange', handleVisibility)
      document.body.classList.remove('custom-cursor-enabled')
      root.classList.remove('custom-cursor-root--active', 'custom-cursor-root--hidden')
      particles.length = 0
      context.clearRect(0, 0, width, height)
    }
  }, [])

  return (
    <div ref={rootRef} className="custom-cursor-root" aria-hidden="true">
      <canvas ref={canvasRef} className="custom-cursor-canvas" />
      <span ref={dotRef} className="custom-cursor-dot" />
      <span ref={ringRef} className="custom-cursor-ring" />
    </div>
  )
}
