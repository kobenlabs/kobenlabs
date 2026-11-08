'use client'

import { motion, useReducedMotion } from 'motion/react'

type LayerStackProps = {
  className?: string
  size?: 'xs' | 'sm' | 'md' | 'lg'
  layers?: number
  animated?: boolean
  label?: string
}

const ribbonColors = ['#FFFFFF', '#D3E0FD', '#A9C0FB', '#7C9DF7']

export function LayerStack({ className = '', size = 'md', layers = 4, animated = false, label }: LayerStackProps) {
  const reducedMotion = useReducedMotion()
  const width = size === 'xs' ? 18 : size === 'sm' ? 38 : size === 'lg' ? 400 : 220
  const height = Math.round(width * 0.88)

  return (
    <motion.svg
      className={`layer-stack layer-stack--${size} ${className}`}
      viewBox="0 0 240 210"
      width={width}
      height={height}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      initial={animated && !reducedMotion ? { opacity: 0, y: 24, rotate: -7 } : false}
      animate={animated && !reducedMotion ? { opacity: 1, y: 0, rotate: 0 } : undefined}
      transition={{ type: 'spring', stiffness: 170, damping: 17, staggerChildren: 0.09 }}
    >
      <motion.rect x="8" y="8" width="224" height="194" rx="48" fill="#1A38B3" initial={animated && !reducedMotion ? { scale: 0.92 } : false} animate={{ scale: 1 }} />
      {ribbonColors.slice(0, Math.min(4, Math.max(1, layers))).map((color, index) => (
        <motion.path
          key={color}
          d={`M${48 + index * 14} ${57 + index * 17} L${94 + index * 12} ${57 + index * 17} L${153 + index * 5} ${105 + index * 8} L${115 + index * 8} ${137 + index * 8} Z`}
          fill={color}
          initial={animated && !reducedMotion ? { opacity: 0, x: -10, y: -12 } : false}
          animate={{ opacity: 1, x: 0, y: 0 }}
          transition={{ delay: index * 0.075, type: 'spring', stiffness: 230, damping: 16 }}
        />
      ))}
    </motion.svg>
  )
}
