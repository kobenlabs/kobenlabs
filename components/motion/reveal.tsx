'use client'

import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

const offsets = {
  up: { y: 24 },
  left: { x: -24 },
  right: { x: 24 },
  scale: { scale: 0.96 },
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
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: reducedMotion ? 0.14 : 0.65, delay: reducedMotion ? 0 : delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="eyebrow"><span className="eyebrow-mark"><i /><i /><i /></span>{children}</p>
}
