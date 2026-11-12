'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { RotateCcw, Volume2, VolumeX, Sparkles } from 'lucide-react'

// Lightweight Web Audio API synthesizer for tactile marimba and chime feedback
function createWebAudioSynth() {
  let ctx: AudioContext | null = null

  const getAudioContext = () => {
    if (!ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
      if (AudioCtx) {
        ctx = new AudioCtx()
      }
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {})
    }
    return ctx
  }

  const playTone = (freq: number, startTime: number, duration: number, gainVal = 0.22, type: OscillatorType = 'triangle') => {
    const ac = getAudioContext()
    if (!ac) return
    const now = startTime

    // Fundamental note
    const osc = ac.createOscillator()
    const gain = ac.createGain()
    osc.type = type
    osc.frequency.setValueAtTime(freq, now)

    // Overtone for wooden bar resonance
    const osc2 = ac.createOscillator()
    const gain2 = ac.createGain()
    osc2.type = 'sine'
    osc2.frequency.setValueAtTime(freq * 2.76, now)

    gain.gain.setValueAtTime(gainVal, now)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    gain2.gain.setValueAtTime(gainVal * 0.35, now)
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.4)

    osc.connect(gain)
    gain.connect(ac.destination)
    osc2.connect(gain2)
    gain2.connect(ac.destination)

    osc.start(now)
    osc.stop(now + duration)
    osc2.start(now)
    osc2.stop(now + duration * 0.4)
  }

  return {
    snapGreat: () => {
      const ac = getAudioContext()
      if (!ac) return
      playTone(659.25, ac.currentTime, 0.42, 0.22, 'triangle') // E5 chime
    },
    snapPerfect: () => {
      const ac = getAudioContext()
      if (!ac) return
      const t = ac.currentTime
      playTone(659.25, t, 0.35, 0.2, 'triangle') // E5
      playTone(987.77, t + 0.08, 0.55, 0.26, 'triangle') // B5 (sparkling 5th)
    },
    miss: () => {
      const ac = getAudioContext()
      if (!ac) return
      const now = ac.currentTime
      const osc = ac.createOscillator()
      const gain = ac.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(240, now)
      osc.frequency.exponentialRampToValueAtTime(170, now + 0.24)
      gain.gain.setValueAtTime(0.18, now)
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.24)
      osc.connect(gain)
      gain.connect(ac.destination)
      osc.start(now)
      osc.stop(now + 0.24)
    },
    complete: () => {
      const ac = getAudioContext()
      if (!ac) return
      const t = ac.currentTime
      // Triumphant 4-note marimba arpeggio (E5 -> G#5 -> B5 -> E6)
      const notes = [659.25, 830.61, 987.77, 1318.51]
      notes.forEach((f, idx) => {
        playTone(f, t + idx * 0.085, idx === 3 ? 0.9 : 0.4, 0.25)
      })
    },
  }
}

type StackLogoGameProps = {
  onCompleteChange?: (completed: boolean) => void
}

export function StackLogoGame({ onCompleteChange }: StackLogoGameProps) {
  const [activeLayer, setActiveLayer] = useState<2 | 3 | null>(2)
  const [layer2Locked, setLayer2Locked] = useState(false)
  const [layer3Locked, setLayer3Locked] = useState(false)
  const [isCompleted, setIsCompleted] = useState(false)
  const [offset, setOffset] = useState(0)
  const [feedback, setFeedback] = useState<{ text: string; type: 'perfect' | 'great' | 'miss' } | null>(null)
  const [isShaking, setIsShaking] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)

  const offsetRef = useRef(0)
  const synthRef = useRef<ReturnType<typeof createWebAudioSynth> | null>(null)
  const feedbackTimerRef = useRef<NodeJS.Timeout | null>(null)

  // Initialize synth on demand
  const getSynth = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = createWebAudioSynth()
    }
    return synthRef.current
  }, [])

  // Detect touch device for prompt text
  useEffect(() => {
    if (typeof window !== 'undefined' && ('ontouchstart' in window || navigator.maxTouchPoints > 0)) {
      setIsTouchDevice(true)
    }
  }, [])

  // Inform parent of completion state
  useEffect(() => {
    onCompleteChange?.(isCompleted)
  }, [isCompleted, onCompleteChange])

  // Horizontal sliding animation
  useEffect(() => {
    if (isCompleted || !activeLayer) return

    let animId: number
    let startTime: number | null = null
    const amplitude = 66 // max horizontal travel in SVG units (viewBox 300x300)
    const period = activeLayer === 2 ? 2100 : 1750 // Layer 3 moves slightly quicker

    const step = (time: number) => {
      if (startTime === null) startTime = time
      const elapsed = time - startTime
      // Smooth sinusoidal oscillation across the card
      const current = Math.sin((elapsed / period) * Math.PI * 2) * amplitude
      offsetRef.current = current
      setOffset(current)
      animId = requestAnimationFrame(step)
    }

    animId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(animId)
  }, [activeLayer, isCompleted])

  // Show transient micro-badge feedback
  const triggerFeedback = useCallback((text: string, type: 'perfect' | 'great' | 'miss') => {
    if (feedbackTimerRef.current) clearTimeout(feedbackTimerRef.current)
    setFeedback({ text, type })
    feedbackTimerRef.current = setTimeout(() => {
      setFeedback(null)
    }, 1300)
  }, [])

  // Reset the game to play again
  const handleReplay = useCallback(() => {
    setLayer2Locked(false)
    setLayer3Locked(false)
    setIsCompleted(false)
    setFeedback(null)
    setIsShaking(false)
    setOffset(0)
    offsetRef.current = 0
    setActiveLayer(2)
  }, [])

  // Main action handler: click/tap on card or press Space
  const handleDrop = useCallback(() => {
    if (isCompleted) {
      handleReplay()
      return
    }

    if (!activeLayer) return

    const current = offsetRef.current
    const absOffset = Math.abs(current)
    const synth = getSynth()

    if (absOffset <= 10) {
      // PERFECT SNAP (within ±10px)
      if (!isMuted) synth.snapPerfect()
      triggerFeedback('PERFECT!', 'perfect')

      if (activeLayer === 2) {
        setLayer2Locked(true)
        setOffset(0)
        offsetRef.current = 0
        setActiveLayer(null)
        setTimeout(() => setActiveLayer(3), 320)
      } else {
        setLayer3Locked(true)
        setOffset(0)
        offsetRef.current = 0
        setActiveLayer(null)
        setIsCompleted(true)
        if (!isMuted) setTimeout(() => synth.complete(), 280)
      }
    } else if (absOffset <= 30) {
      // GREAT SNAP (within ±30px)
      if (!isMuted) synth.snapGreat()
      triggerFeedback('GREAT!', 'great')

      if (activeLayer === 2) {
        setLayer2Locked(true)
        setOffset(0)
        offsetRef.current = 0
        setActiveLayer(null)
        setTimeout(() => setActiveLayer(3), 320)
      } else {
        setLayer3Locked(true)
        setOffset(0)
        offsetRef.current = 0
        setActiveLayer(null)
        setIsCompleted(true)
        if (!isMuted) setTimeout(() => synth.complete(), 280)
      }
    } else {
      // MISSED SNAP: outside snap zone (> ±30px)
      if (!isMuted) synth.miss()
      const hint = activeLayer === 2 ? 'ALIGN WITH BASE' : 'CENTER THE APEX'
      triggerFeedback(hint, 'miss')
      setIsShaking(true)
      setTimeout(() => setIsShaking(false), 420)
    }
  }, [activeLayer, isCompleted, isMuted, getSynth, triggerFeedback, handleReplay])

  // Keyboard shortcut listener (Space to drop/replay, R to replay)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      // Avoid firing when focusing inputs or textareas
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

      if (e.code === 'Space') {
        e.preventDefault()
        handleDrop()
      } else if ((e.key === 'r' || e.key === 'R') && isCompleted) {
        e.preventDefault()
        handleReplay()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [handleDrop, handleReplay, isCompleted])

  const isAligned = Math.abs(offset) <= 30 && Boolean(activeLayer) && !isCompleted

  return (
    <div
      className={`stack-game-card ${isCompleted ? 'stack-game-card--complete' : ''} ${isShaking ? 'stack-game-card--shake' : ''}`}
      onClick={handleDrop}
      role="region"
      aria-label="Stack the Koben Labs logo mini-game"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.code === 'Space') {
          e.preventDefault()
          handleDrop()
        }
      }}
    >
      {/* Background card lighting / celebratory glow */}
      <div className="stack-game-aura" aria-hidden="true" />
      <div className="stack-game-glare" aria-hidden="true" />

      {/* Top Bar: Progress status & Audio Mute Toggle */}
      <div className="stack-game-topbar">
        {!isCompleted && activeLayer ? (
          <span className="stack-game-layer-pill">
            <span className="stack-game-layer-dot" />
            LAYER {activeLayer} OF 3
          </span>
        ) : (
          <span className="stack-game-layer-pill stack-game-layer-pill--complete">
            <Sparkles size={11} />
            STACK COMPLETE
          </span>
        )}

        <button
          type="button"
          className="stack-game-mute-btn"
          aria-label={isMuted ? 'Unmute mini-game sound' : 'Mute mini-game sound'}
          title={isMuted ? 'Unmute sound' : 'Mute sound'}
          onClick={(e) => {
            e.stopPropagation()
            setIsMuted((prev) => !prev)
          }}
        >
          {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
        </button>
      </div>

      {/* Feedback Micro-Badge */}
      {feedback && (
        <div className={`stack-game-feedback stack-game-feedback--${feedback.type}`} role="status">
          {feedback.text}
        </div>
      )}

      {/* Interactive SVG Logo Emblem */}
      <svg
        className="stack-game-svg"
        viewBox="0 0 300 300"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          {/* Subtle drop shadows for depth */}
          <filter id="koben-layer-shadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#04124c" floodOpacity="0.45" />
          </filter>
          <filter id="koben-complete-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0" dy="0" stdDeviation="10" floodColor="#60a5fa" floodOpacity="0.5" />
          </filter>
        </defs>

        {/* Vertical Center Alignment Line */}
        {!isCompleted && (
          <g className={`stack-game-guide ${isAligned ? 'stack-game-guide--active' : ''}`}>
            <line
              x1="150"
              y1="42"
              x2="150"
              y2="258"
              stroke={isAligned ? 'rgba(124, 196, 250, 0.95)' : 'rgba(255, 255, 255, 0.16)'}
              strokeWidth={isAligned ? '1.75' : '1'}
              strokeDasharray={isAligned ? 'none' : '4 4'}
            />
            {/* Alignment center tick marks */}
            <circle cx="150" cy="48" r={isAligned ? '3' : '2'} fill={isAligned ? '#7cc4fa' : 'rgba(255,255,255,0.3)'} />
            <circle cx="150" cy="252" r={isAligned ? '3' : '2'} fill={isAligned ? '#7cc4fa' : 'rgba(255,255,255,0.3)'} />
          </g>
        )}

        {/* ========================================================
            LAYER 1 (Bottom / Base): Light sky-blue chevron (#7cc4fa)
            Always locked in the center
            ======================================================== */}
        <g className="stack-layer stack-layer--1" filter="url(#koben-layer-shadow)">
          {/* Left facet */}
          <path d="M 84,194 L 132,212 L 132,246 L 84,216 Z" fill="#52a7f5" />
          {/* Right facet */}
          <path d="M 132,212 L 216,178 L 216,212 L 132,246 Z" fill="#7cc4fa" />
        </g>

        {/* ========================================================
            LAYER 2 (Middle): Medium-bright cyan-blue chevron (#38a3f8)
            Slides back and forth first
            ======================================================== */}
        {/* Ghost target outline when unplaced */}
        {!layer2Locked && (
          <path
            d="M 84,150 L 132,168 L 216,134 L 216,168 L 132,202 L 84,172 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="stack-ghost-outline"
          />
        )}
        <g
          className={`stack-layer stack-layer--2 ${layer2Locked ? 'stack-layer--locked' : ''}`}
          transform={`translate(${layer2Locked ? 0 : activeLayer === 2 ? offset : 0}, 0)`}
          filter="url(#koben-layer-shadow)"
        >
          {/* Left facet */}
          <path d="M 84,150 L 132,168 L 132,202 L 84,172 Z" fill="#2387e3" />
          {/* Right facet */}
          <path d="M 132,168 L 216,134 L 216,168 L 132,202 Z" fill="#38a3f8" />
        </g>

        {/* ========================================================
            LAYER 3 (Top): Crisp white upward-right arrow chevron (#ffffff)
            Slides once Layer 2 is locked
            ======================================================== */}
        {/* Ghost target outline when unplaced */}
        {!layer3Locked && (
          <path
            d="M 84,98 L 132,78 L 216,52 L 216,124 L 132,158 L 84,128 Z"
            fill="none"
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="1.5"
            strokeDasharray="4 4"
            className="stack-ghost-outline"
          />
        )}
        <g
          className={`stack-layer stack-layer--3 ${layer3Locked ? 'stack-layer--locked' : ''}`}
          transform={`translate(${layer3Locked ? 0 : activeLayer === 3 ? offset : 0}, 0)`}
          filter={isCompleted ? 'url(#koben-complete-glow)' : 'url(#koben-layer-shadow)'}
        >
          {/* Left facet (soft white highlight) */}
          <path d="M 84,98 L 132,78 L 132,158 L 84,128 Z" fill="#e2edff" />
          {/* Right arrow facet (crisp pure white) */}
          <path d="M 132,78 L 216,52 L 216,124 L 132,158 Z" fill="#ffffff" />
        </g>
      </svg>

      {/* Bottom Controls / Status Prompt */}
      <div className="stack-game-footer">
        {!isCompleted ? (
          <div className="stack-game-prompt-pill">
            <span className="stack-game-prompt-pulse" />
            <span>{isTouchDevice ? 'TAP TO STACK' : 'CLICK OR SPACE TO STACK'}</span>
          </div>
        ) : (
          <button
            type="button"
            className="stack-game-replay-btn"
            onClick={(e) => {
              e.stopPropagation()
              handleReplay()
            }}
          >
            <RotateCcw size={13} />
            <span>Replay</span>
            <span className="stack-game-replay-key" aria-hidden="true">[R]</span>
          </button>
        )}
      </div>
    </div>
  )
}
