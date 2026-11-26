import type { CSSProperties } from 'react'

export type KobenMarkVariant = 'light' | 'dark' | 'blue'

const PALETTES: Record<
  KobenMarkVariant,
  {
    topRight: string
    topLeft: string
    midRight: string
    midLeft: string
    botRight: string
    botLeft: string
  }
> = {
  light: {
    topRight: '#60A5FA',
    topLeft: '#93C5FD',
    midRight: '#2563EB',
    midLeft: '#3B82F6',
    botRight: '#172554',
    botLeft: '#1E40AF',
  },
  dark: {
    topRight: '#BFDBFE',
    topLeft: '#DBEAFE',
    midRight: '#60A5FA',
    midLeft: '#93C5FD',
    botRight: '#2563EB',
    botLeft: '#3B82F6',
  },
  blue: {
    topRight: '#EFF6FF',
    topLeft: '#FFFFFF',
    midRight: '#BFDBFE',
    midLeft: '#DBEAFE',
    botRight: '#60A5FA',
    botLeft: '#93C5FD',
  },
}

export function KobenMarkLayer({
  layer,
  variant = 'light',
  className = '',
  style,
}: {
  layer: 1 | 2 | 3
  variant?: KobenMarkVariant
  className?: string
  style?: CSSProperties
}) {
  const colors = PALETTES[variant]

  return (
    <svg
      viewBox="0 0 495 728"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {layer === 3 && (
        <>
          <polygon points="178.5,255 495,0 495,150 178.5,410" fill={colors.topRight} />
          <polygon points="0,222 180,90 180,410 0,300" fill={colors.topLeft} />
        </>
      )}
      {layer === 2 && (
        <>
          <polygon
            points="178.5,475 495,220 495,310 395,395 495,470 495,565 330,450 178.5,568"
            fill={colors.midRight}
          />
          <polygon points="0,360 180,475 180,568 0,455" fill={colors.midLeft} />
        </>
      )}
      {layer === 1 && (
        <>
          <polygon
            points="178.5,635 330,512 495,630 495,725 330,608 178.5,728"
            fill={colors.botRight}
          />
          <polygon points="0,518 180,635 180,728 0,610" fill={colors.botLeft} />
        </>
      )}
    </svg>
  )
}

export function KobenMark({
  variant = 'light',
  className = '',
  label,
}: {
  variant?: KobenMarkVariant
  className?: string
  label?: string
}) {
  const colors = PALETTES[variant]

  return (
    <svg
      viewBox="0 0 495 728"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <polygon points="178.5,255 495,0 495,150 178.5,410" fill={colors.topRight} />
      <polygon points="0,222 180,90 180,410 0,300" fill={colors.topLeft} />
      <polygon
        points="178.5,475 495,220 495,310 395,395 495,470 495,565 330,450 178.5,568"
        fill={colors.midRight}
      />
      <polygon points="0,360 180,475 180,568 0,455" fill={colors.midLeft} />
      <polygon
        points="178.5,635 330,512 495,630 495,725 330,608 178.5,728"
        fill={colors.botRight}
      />
      <polygon points="0,518 180,635 180,728 0,610" fill={colors.botLeft} />
    </svg>
  )
}

export function KobenAppIcon({
  variant = 'blue',
  className = '',
  label,
}: {
  variant?: 'blue' | 'dark'
  className?: string
  label?: string
}) {
  const tileFill = variant === 'dark' ? '#0B1220' : '#1E40AF'
  const colors = PALETTES[variant === 'dark' ? 'dark' : 'blue']

  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <rect width="100" height="100" rx="24" fill={tileFill} />
      <svg x="29.6" y="20" width="40.8" height="60" viewBox="0 0 495 728">
        <polygon points="178.5,255 495,0 495,150 178.5,410" fill={colors.topRight} />
        <polygon points="0,222 180,90 180,410 0,300" fill={colors.topLeft} />
        <polygon
          points="178.5,475 495,220 495,310 395,395 495,470 495,565 330,450 178.5,568"
          fill={colors.midRight}
        />
        <polygon points="0,360 180,475 180,568 0,455" fill={colors.midLeft} />
        <polygon
          points="178.5,635 330,512 495,630 495,725 330,608 178.5,728"
          fill={colors.botRight}
        />
        <polygon points="0,518 180,635 180,728 0,610" fill={colors.botLeft} />
      </svg>
    </svg>
  )
}
