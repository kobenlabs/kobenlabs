'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import type { Testimonial } from '@/content/home'

interface InnovatorCarouselProps {
  items: Testimonial[]
}

export function InnovatorCarousel({ items }: InnovatorCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)
  const trackRef = useRef<HTMLDivElement>(null)
  const touchStartX = useRef<number | null>(null)
  const touchDeltaX = useRef<number>(0)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const total = items.length

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const handleSelect = (index: number) => {
    setActiveIndex(index)
  }

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        handlePrev()
      } else if (e.key === 'ArrowRight') {
        handleNext()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlePrev, handleNext])

  // Touch handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
    touchDeltaX.current = 0
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    touchDeltaX.current = e.touches[0].clientX - touchStartX.current
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null) return
    if (touchDeltaX.current < -40) {
      handleNext()
    } else if (touchDeltaX.current > 40) {
      handlePrev()
    }
    touchStartX.current = null
    touchDeltaX.current = 0
  }

  // Click on scrubber timeline
  const handleScrubberClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percent = Math.max(0, Math.min(1, clickX / rect.width))
    const targetIndex = Math.round(percent * (total - 1))
    setActiveIndex(targetIndex)
  }

  // Calculate circular offset
  const getOffset = (index: number) => {
    let diff = index - activeIndex
    if (diff > total / 2) diff -= total
    if (diff < -total / 2) diff += total
    return diff
  }

  return (
    <div
      className="innovator-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Trusted by innovators testimonials"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 3D Cylindrical Stage */}
      <div className="innovator-stage" ref={trackRef}>
        {items.map((item, index) => {
          const offset = getOffset(index)
          const isCenter = offset === 0
          const isNear = Math.abs(offset) === 1
          const isFar = Math.abs(offset) === 2
          const isVisible = isMobile ? Math.abs(offset) <= 1 : Math.abs(offset) <= 2

          // Style per offset
          let transformStyle = ''
          let zIndex = 1
          let opacity = 0
          let pointerEvents: 'auto' | 'none' = 'none'

          if (isCenter) {
            transformStyle = 'translateX(-50%) translateY(-50%) translateZ(0px) rotateY(0deg) scale(1)'
            zIndex = 10
            opacity = 1
            pointerEvents = 'auto'
          } else if (isNear) {
            const dir = offset > 0 ? 1 : -1
            const xShift = isMobile ? dir * 180 : dir * 260
            const rotY = dir * -18
            const zShift = isMobile ? -50 : -80
            transformStyle = `translateX(calc(-50% + ${xShift}px)) translateY(-50%) translateZ(${zShift}px) rotateY(${rotY}deg) scale(0.9)`
            zIndex = 6
            opacity = isMobile ? 0.6 : 0.82
            pointerEvents = 'auto'
          } else if (isFar && !isMobile) {
            const dir = offset > 0 ? 1 : -1
            const xShift = dir * 490
            const rotY = dir * -30
            transformStyle = `translateX(calc(-50% + ${xShift}px)) translateY(-50%) translateZ(-160px) rotateY(${rotY}deg) scale(0.78)`
            zIndex = 3
            opacity = 0.5
            pointerEvents = 'auto'
          } else {
            transformStyle = 'translateX(-50%) translateY(-50%) translateZ(-250px) scale(0.6)'
            zIndex = 1
            opacity = 0
            pointerEvents = 'none'
          }

          return (
            <div
              key={item.id}
              className={`innovator-card ${isCenter ? 'is-active' : ''} ${!isCenter ? 'is-flank' : ''}`}
              style={{
                transform: transformStyle,
                zIndex,
                opacity,
                pointerEvents,
              }}
              onClick={() => !isCenter && handleSelect(index)}
              role="group"
              aria-roledescription="slide"
              aria-label={`${item.brand} - ${item.attribution}`}
              aria-hidden={!isVisible}
            >
              {/* Card Window Bezel */}
              <div className="card-window-bar">
                <div className="card-window-dots">
                  <span
                    className="window-dot"
                    style={{ backgroundColor: item.dotColor || '#ff5f56' }}
                    aria-hidden="true"
                  />
                  <span className="window-dot window-dot--dim" aria-hidden="true" />
                  <span className="window-dot window-dot--dim" aria-hidden="true" />
                </div>
                <span className="card-category-pill">{item.category}</span>
              </div>

              {/* Card Visual Artwork & Logo Frame */}
              <div className="card-media-frame">
                <div
                  className="card-ambient-mesh"
                  style={{
                    background: `radial-gradient(circle at 60% 40%, ${item.accent}33 0%, transparent 65%), radial-gradient(circle at 20% 80%, #ffd84d18 0%, transparent 55%)`,
                  }}
                />
                <div className="card-brand-lockup">
                  <span className="card-brand-name">{item.brand}</span>
                </div>
              </div>

              {/* Testimonial Content */}
              <div className="card-testimonial-body">
                <span className="card-quote-glyph">“</span>
                <p className="card-quote-text">{item.quote.replace(/[“”]/g, '')}</p>
                <div className="card-attribution-footer">
                  <strong className="card-author-name">{item.attribution}</strong>
                  <span className="card-author-role">{item.role}</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Minimalist Controls: Arrow Left, Scrubber Line, Arrow Right */}
      <div className="innovator-controls" aria-label="Carousel navigation">
        <button
          type="button"
          className="carousel-arrow-btn"
          onClick={handlePrev}
          aria-label="Previous testimonial"
        >
          <ArrowLeft size={16} />
        </button>

        <div
          className="carousel-scrubber"
          onClick={handleScrubberClick}
          role="slider"
          aria-label="Testimonial slider position"
          aria-valuemin={1}
          aria-valuemax={total}
          aria-valuenow={activeIndex + 1}
          tabIndex={0}
        >
          <div className="carousel-scrubber-track">
            <div
              className="carousel-scrubber-indicator"
              style={{
                left: `${(activeIndex / (total - 1)) * 100}%`,
              }}
            />
          </div>
        </div>

        <button
          type="button"
          className="carousel-arrow-btn"
          onClick={handleNext}
          aria-label="Next testimonial"
        >
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
