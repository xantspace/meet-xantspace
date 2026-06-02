import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'XantSpace — Pleasant Johnson Portfolio';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#05071a',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Grid pattern */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, position: 'relative' }}>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 18, letterSpacing: '0.2em', textTransform: 'uppercase', margin: 0 }}>
            Welcome to
          </p>
          <h1 style={{ color: 'white', fontSize: 96, fontWeight: 900, margin: 0, lineHeight: 1 }}>
            XantSpace
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 28, margin: 0 }}>
            Full Stack Developer & Tech Educator
          </p>
          <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 20, margin: 0 }}>
            Aba, Nigeria · Django · React · PostgreSQL
          </p>
        </div>
      </div>
    ),
    { ...size }
  );
}
