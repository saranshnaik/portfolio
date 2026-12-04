import { ImageResponse } from 'next/og';
import { db } from '@/lib/db';
import { profile } from '@/lib/db/schema';

// Link-preview card (LinkedIn, WhatsApp, X…), rendered once at build time to /og.png.
// A route named og.png (rather than opengraph-image.tsx) so the static export writes a file
// with a .png extension, which GitHub Pages serves as image/png.
export const dynamic = 'force-static';

const OG_SIZE = { width: 1200, height: 630 };

// Keep in sync with the @theme colors in globals.css.
const colors = { bg: '#0a0a0a', text: '#ededed', muted: '#a1a1a1', accent: '#f59e0b' };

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
          justifyContent: 'center',
          padding: '80px 96px',
          background: colors.bg,
          color: colors.text,
        }}
      >
        <div style={{ width: 96, height: 8, background: colors.accent, borderRadius: 4, marginBottom: 48 }} />
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: -2 }}>{p?.name ?? 'Saransh Naik'}</div>
        <div style={{ fontSize: 40, color: colors.muted, marginTop: 20 }}>{p?.title ?? ''}</div>
        <div style={{ fontSize: 28, color: colors.accent, marginTop: 64 }}>saranshnaik.github.io/portfolio</div>
      </div>
    ),
    OG_SIZE
  );
}
