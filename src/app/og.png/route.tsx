import { ImageResponse } from 'next/og';
import { db } from '@/lib/db';
import { profile } from '@/lib/db/schema';
import { availability } from '@/content/site';

// Link-preview card (LinkedIn, WhatsApp, X…), rendered once at build time to /og.png.
// A route named og.png (rather than opengraph-image.tsx) so the static export writes a file
// with a .png extension, which GitHub Pages serves as image/png.
export const dynamic = 'force-static';

const OG_SIZE = { width: 1200, height: 630 };

// Keep in sync with the @theme colors in globals.css.
const colors = { bg: '#110f11', text: '#efeaee', muted: '#aba2aa', accent: '#f0a8c0', border: '#2a252c' };

export async function GET() {
  const p = await db.select().from(profile).limit(1).then((rows) => rows[0]);

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '88px 96px',
          background: colors.bg,
          color: colors.text,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 80, letterSpacing: -2 }}>{p?.name ?? 'Saransh Naik'}</div>
          <div style={{ fontSize: 36, color: colors.muted, marginTop: 16 }}>{p?.title ?? ''}</div>
        </div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            borderTop: `1px solid ${colors.border}`,
            paddingTop: 32,
            fontSize: 28,
            color: colors.muted,
          }}
        >
          <div style={{ color: colors.accent }}>{availability.open ? availability.badge : ''}</div>
          <div style={{ color: colors.text }}>saranshnaik.github.io/portfolio</div>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
