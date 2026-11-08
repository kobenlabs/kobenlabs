'use client'

import { useEffect, useRef } from 'react'

const ROAD_PATH = 'M -18 510 C 90 494 155 390 255 374 S 390 474 475 418 S 595 275 700 310 S 755 350 782 340'
const clamp = (value: number, minimum: number, maximum: number) => Math.min(maximum, Math.max(minimum, value))

export function HeroCarScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const roadRef = useRef<SVGPathElement>(null)
  const carRef = useRef<SVGGElement>(null)
  const frontWheelRef = useRef<SVGGElement>(null)
  const rearWheelRef = useRef<SVGGElement>(null)

  useEffect(() => {
    const scene = sceneRef.current
    const road = roadRef.current
    const car = carRef.current
    const frontWheel = frontWheelRef.current
    const rearWheel = rearWheelRef.current
    const hero = scene?.closest<HTMLElement>('.hero')
    if (!scene || !road || !car || !frontWheel || !rearWheel || !hero) return

    const pathLength = road.getTotalLength()
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let currentLength = pathLength * 0.52
    let targetLength = currentLength
    let direction = 1
    let wheelRotation = 0
    let lastSpeed = 0
    let wobbleStartedAt = -1000
    let lastTouchAt = 0
    let touchMode = false
    let touchDragging = false
    let animationFrame = 0

    const placeCar = (distance: number, wobble = 0, angleOffset = 0) => {
      const safeDistance = clamp(distance, 1, pathLength - 1)
      const point = road.getPointAtLength(safeDistance)
      const before = road.getPointAtLength(Math.max(0, safeDistance - 2))
      const after = road.getPointAtLength(Math.min(pathLength, safeDistance + 2))
      const angle = Math.atan2(after.y - before.y, after.x - before.x) * (180 / Math.PI) + angleOffset
      car.setAttribute('transform', `translate(${point.x} ${point.y + wobble}) rotate(${angle}) scale(${direction} 1)`)
    }

    placeCar(currentLength)
    if (reducedMotion) return

    let heroBounds = hero.getBoundingClientRect()
    const refreshHeroBounds = () => {
      heroBounds = hero.getBoundingClientRect()
    }
    const updateTarget = (clientX: number) => {
      targetLength = clamp((clientX - heroBounds.left) / Math.max(heroBounds.width, 1), 0, 1) * pathLength
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'touch') return
      const bounds = heroBounds
      if (event.clientY < bounds.top || event.clientY > bounds.bottom) return
      touchMode = true
      touchDragging = true
      lastTouchAt = performance.now()
      updateTarget(event.clientX)
    }

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        if (!touchDragging) return
        lastTouchAt = performance.now()
        updateTarget(event.clientX)
        return
      }
      if (event.pointerType !== 'mouse' && event.pointerType !== 'pen') return
      const bounds = heroBounds
      if (event.clientY < bounds.top || event.clientY > bounds.bottom) return
      touchMode = false
      touchDragging = false
      updateTarget(event.clientX)
    }

    const handlePointerEnd = (event: PointerEvent) => {
      if (event.pointerType !== 'touch' || !touchDragging) return
      touchDragging = false
      lastTouchAt = performance.now()
    }

    const animate = (now: number) => {
      if (document.hidden) {
        animationFrame = 0
        return
      }

      if (touchMode && !touchDragging && now - lastTouchAt > 2000) {
        const idleTime = now - lastTouchAt - 2000
        targetLength = pathLength * (0.5 + 0.43 * Math.sin(idleTime * 0.00042))
      }

      const desiredLength = clamp(targetLength, 1, pathLength - 1)
      const nextLength = currentLength + (desiredLength - currentLength) * 0.1
      const distanceMoved = nextLength - currentLength
      const speed = Math.abs(distanceMoved)

      if ((lastSpeed < 0.06 && speed >= 0.06) || (lastSpeed >= 0.3 && speed < 0.04)) wobbleStartedAt = now
      if (distanceMoved > 0.08) direction = 1
      if (distanceMoved < -0.08) direction = -1

      wheelRotation += (distanceMoved * direction * 57.2958) / 8
      const wobbleAge = now - wobbleStartedAt
      const wobble = wobbleAge < 500 ? Math.sin(wobbleAge * 0.045) * Math.exp(-wobbleAge / 160) * 2.2 : 0
      currentLength = nextLength
      lastSpeed = speed

      placeCar(currentLength, wobble)
      frontWheel.setAttribute('transform', `translate(23 0) rotate(${wheelRotation})`)
      rearWheel.setAttribute('transform', `translate(-23 0) rotate(${wheelRotation})`)
      animationFrame = window.requestAnimationFrame(animate)
    }

    const handleVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(animationFrame)
        animationFrame = 0
      } else if (!animationFrame) {
        animationFrame = window.requestAnimationFrame(animate)
      }
    }

    window.addEventListener('resize', refreshHeroBounds, { passive: true })
    window.addEventListener('scroll', refreshHeroBounds, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerup', handlePointerEnd, { passive: true })
    window.addEventListener('pointercancel', handlePointerEnd, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    animationFrame = window.requestAnimationFrame(animate)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      window.removeEventListener('resize', refreshHeroBounds)
      window.removeEventListener('scroll', refreshHeroBounds)
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerup', handlePointerEnd)
      window.removeEventListener('pointercancel', handlePointerEnd)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [])

  return (
    <div ref={sceneRef} className="hero-car-scene" aria-hidden="true">
      <svg viewBox="0 0 760 660" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path className="hero-car-hill hero-car-hill--back" d="M0 430 C90 350 184 371 270 420 S432 473 520 360 S660 265 760 315 V660 H0Z" />
        <path className="hero-car-hill hero-car-hill--front" d="M0 535 C100 476 158 387 255 374 S388 474 475 418 S595 275 700 310 S755 350 760 340 V660 H0Z" />
        <g className="hero-car-clouds">
          <path d="M98 184c0-12 10-22 22-22 4-15 17-25 33-25 18 0 33 14 34 32 11 2 19 11 19 22H98Z" />
          <path d="M555 108c0-9 8-17 17-17 4-12 14-19 26-19 14 0 25 11 26 24 9 2 15 9 15 17H555Z" />
        </g>
        <circle className="hero-car-spark" cx="440" cy="118" r="3" />
        <circle className="hero-car-spark" cx="492" cy="148" r="2" />
        <path className="hero-road-edge" d={ROAD_PATH} />
        <path className="hero-road-surface" d={ROAD_PATH} />
        <path ref={roadRef} className="hero-road-center" d={ROAD_PATH} />
        <g ref={carRef} className="hero-car">
          <path className="hero-car-body" d="M-43 -4  -40 -12 Q-38 -16 -32 -17 L-20 -30 Q-17 -34 -11 -34 H10 Q16 -34 20 -29 L30 -17 38 -15 Q43 -13 44 -7 L45 0 H-44Z" />
          <path className="hero-car-window" d="M-15 -30 H-9 V-18 H-27Z M-3 -30 H9 Q13 -30 17 -18 H-3Z" />
          <g ref={rearWheelRef} className="hero-car-wheel" transform="translate(-23 0)">
            <circle r="8" />
            <path d="M0-5V5M-5 0H5" />
          </g>
          <g ref={frontWheelRef} className="hero-car-wheel" transform="translate(23 0)">
            <circle r="8" />
            <path d="M0-5V5M-5 0H5" />
          </g>
        </g>
      </svg>
    </div>
  )
}
