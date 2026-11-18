'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

const offsets = {
  up: { y: 16 },
  left: { x: -16 },
  right: { x: 16 },
  scale: { scale: 0.97 },
  mask: { clipPath: 'inset(0 0 100% 0)' },
}

type RevealProps = {
  children: ReactNode
  variant?: keyof typeof offsets
  delay?: number
  className?: string
}

export function Reveal({ children, variant = 'up', delay = 0, className }: RevealProps) {
  const reducedMotion = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, ...(reducedMotion ? {} : offsets[variant]) }}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1, clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.04, margin: '0px 0px -40px 0px' }}
      transition={{
        duration: reducedMotion ? 0.12 : 0.36,
        delay: reducedMotion ? 0 : Math.min(delay, 0.08),
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`eyebrow ${className}`.trim()}><span className="eyebrow-mark"><i /><i /><i /></span>{children}</p>
}
