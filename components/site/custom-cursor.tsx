'use client'

import { useEffect, useRef } from 'react'

type TrailParticle = {
  x: number
  y: number
  radius: number
  life: number
  decay: number
  color: string
  driftX: number
  driftY: number
}

const MAX_PARTICLES = 72

export function CustomCursor() {
  const rootRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const ringRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = rootRef.current
    const canvas = canvasRef.current
    const dot = dotRef.current
    const ring = ringRef.current
    const context = canvas?.getContext('2d')
    if (!finePointer || reducedMotion || !root || !canvas || !dot || !ring || !context) return

    const body = document.body
    const documentElement = document.documentElement
    const styles = window.getComputedStyle(documentElement)
    const accent = styles.getPropertyValue('--accent').trim() || '#ffd84d'
    const primary = styles.getPropertyValue('--primary').trim() || '#1a38b3'
    const particles: TrailParticle[] = []
    let width = 0
    let height = 0
    let pixelRatio = 1
    let pointerX = -100
    let pointerY = -100
    let ringX = pointerX
    let ringY = pointerY
    let previousX = pointerX
    let previousY = pointerY
    let particleColor = accent
    let frame = 0
    let clickTimer = 0
    let hidden = document.hidden

    body.classList.add('custom-cursor-enabled')
    root.classList.add('custom-cursor-root--active')

    const resizeCanvas = () => {
      pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.round(width * pixelRatio)
      canvas.height = Math.round(height * pixelRatio)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0)
    }

    const spawnTrail = (x: number, y: number) => {
      const distance = Math.hypot(x - previousX, y - previousY)
      if (distance >= 9) {
        const steps = Math.min(5, Math.floor(distance / 9))
        for (let index = 1; index <= steps; index += 1) {
          const progress = index / steps
          particles.push({
            x: previousX + (x - previousX) * progress,
            y: previousY + (y - previousY) * progress,
            radius: 1.6 + Math.random() * 1.4,
            life: 1,
            decay: 0.035 + Math.random() * 0.018,
            color: particleColor,
            driftX: (Math.random() - 0.5) * 0.5,
            driftY: (Math.random() - 0.5) * 0.5,
          })
          particleColor = particleColor === accent ? primary : accent
        }
        if (particles.length > MAX_PARTICLES) particles.splice(0, particles.length - MAX_PARTICLES)
      }
      previousX = x
      previousY = y
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      pointerX = event.clientX
      pointerY = event.clientY
      dot.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0) translate(-50%, -50%)`

      const target = event.target instanceof Element ? event.target : null
      const isTextEntry = Boolean(target?.closest('input:not([type="button"]):not([type="submit"]):not([type="reset"]):not([type="checkbox"]):not([type="radio"]):not([type="range"]):not([type="file"]):not([type="color"]), textarea, [contenteditable="true"]'))
      const isInteractive = Boolean(target?.closest('a, button, [role="button"], input, textarea, select'))
      root.classList.toggle('custom-cursor-root--hidden', isTextEntry)
      ring.classList.toggle('custom-cursor-ring--interactive', isInteractive && !isTextEntry)

      if (!isTextEntry) spawnTrail(pointerX, pointerY)
      else {
        previousX = pointerX
        previousY = pointerY
      }
    }

    const handlePointerDown = () => {
      ring.classList.add('custom-cursor-ring--pressed')
      window.clearTimeout(clickTimer)
      clickTimer = window.setTimeout(() => ring.classList.remove('custom-cursor-ring--pressed'), 160)
    }

    const animate = () => {
      if (hidden || document.hidden) {
        frame = 0
        return
      }

      ringX += (pointerX - ringX) * 0.11
      ringY += (pointerY - ringY) * 0.11
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`

      context.clearRect(0, 0, width, height)
      for (let index = particles.length - 1; index >= 0; index -= 1) {
        const particle = particles[index]
        particle.x += particle.driftX
        particle.y += particle.driftY
        particle.life -= particle.decay
        if (particle.life <= 0) {
          particles.splice(index, 1)
          continue
        }
        context.globalAlpha = particle.life * 0.65
        context.fillStyle = particle.color
        context.shadowColor = particle.color
        context.shadowBlur = 8
        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius * particle.life, 0, Math.PI * 2)
        context.fill()
      }
      context.globalAlpha = 1
      context.shadowBlur = 0
      frame = window.requestAnimationFrame(animate)
    }

    const startAnimation = () => {
      if (!hidden && !document.hidden && !frame) frame = window.requestAnimationFrame(animate)
    }

    const handleVisibility = () => {
      hidden = document.hidden
      if (hidden) {
        window.cancelAnimationFrame(frame)
        frame = 0
      } else {
        startAnimation()
      }
    }

    resizeCanvas()
    startAnimation()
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
      body.classList.remove('custom-cursor-enabled')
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
