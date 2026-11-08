export const spring = {
  soft: { type: 'spring', stiffness: 120, damping: 18, mass: 0.9 },
  snappy: { type: 'spring', stiffness: 380, damping: 28 },
  bouncy: { type: 'spring', stiffness: 260, damping: 14 },
} as const

export const ease = {
  out: [0.16, 1, 0.3, 1] as const,
  inOut: [0.65, 0, 0.35, 1] as const,
}

export const dur = { fast: 0.18, base: 0.45, slow: 0.9 } as const
export const stagger = 0.06
