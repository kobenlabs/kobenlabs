import { ImageResponse } from 'next/og'

export const alt = 'Koben Labs — Build beyond.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '72px', background: '#F5F8FF', color: '#060B24', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 640 }}>
        <div style={{ color: '#1A38B3', fontSize: 24, letterSpacing: 5, fontWeight: 700 }}>KOBEN LABS</div>
        <div style={{ display: 'flex', flexDirection: 'column', fontSize: 92, lineHeight: 0.95, letterSpacing: -6, fontWeight: 800 }}>Build<br />beyond.</div>
        <div style={{ fontSize: 24, color: '#4A5478' }}>Thoughtful AI and automation, built around people.</div>
      </div>
      <div style={{ display: 'flex', width: 290, height: 290, borderRadius: 62, background: '#1A38B3', alignItems: 'center', justifyContent: 'center', transform: 'rotate(8deg)' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 0, transform: 'rotate(-8deg)' }}>
          <div style={{ width: 142, height: 44, background: '#FFFFFF', clipPath: 'polygon(0 0, 50% 0, 100% 100%, 72% 100%)' }} />
          <div style={{ width: 142, height: 44, marginTop: -10, marginLeft: 15, background: '#D3E0FD', clipPath: 'polygon(0 0, 50% 0, 100% 100%, 72% 100%)' }} />
          <div style={{ width: 142, height: 44, marginTop: -10, marginLeft: 30, background: '#A9C0FB', clipPath: 'polygon(0 0, 50% 0, 100% 100%, 72% 100%)' }} />
        </div>
      </div>
    </div>,
    size,
  )
}
