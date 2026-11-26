import { ImageResponse } from 'next/og'

export const alt = 'Koben Labs — Build beyond.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '72px', background: '#F5F8FF', color: '#060B24', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 640 }}>
        <div style={{ color: '#1E40AF', fontSize: 24, letterSpacing: 5, fontWeight: 700 }}>KOBEN LABS</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, lineHeight: 0.95, letterSpacing: -6, fontWeight: 800 }}>Build<br />beyond.</div>
        <div style={{ fontSize: 24, color: '#4A5478' }}>Thoughtful AI and automation, built around people.</div>
      </div>
      <div style={{ display: 'flex', width: 290, height: 290, borderRadius: 70, background: '#1E40AF', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="118" height="174" viewBox="0 0 495 728">
          <polygon points="178.5,255 495,0 495,150 178.5,410" fill="#EFF6FF" />
          <polygon points="0,222 180,90 180,410 0,300" fill="#FFFFFF" />
          <polygon points="178.5,475 495,220 495,310 395,395 495,470 495,565 330,450 178.5,568" fill="#BFDBFE" />
          <polygon points="0,360 180,475 180,568 0,455" fill="#DBEAFE" />
          <polygon points="178.5,635 330,512 495,630 495,725 330,608 178.5,728" fill="#60A5FA" />
          <polygon points="0,518 180,635 180,728 0,610" fill="#93C5FD" />
        </svg>
      </div>
    </div>,
    size,
  )
}
