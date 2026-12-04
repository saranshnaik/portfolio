import type { Metadata, Viewport } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
});

const title = 'Saransh Naik | B.Tech CSE';
const description = 'Portfolio of Saransh Sarang Naik • AI/ML & Software Systems';

export const metadata: Metadata = {
  // Absolute base for link-preview URLs. PAGES_BASE_PATH is /portfolio in the Pages build.
  metadataBase: new URL(`https://saranshnaik.github.io${process.env.PAGES_BASE_PATH ?? ''}/`),
  title,
  description,
  openGraph: {
    type: 'website',
    title,
    description,
    siteName: 'Saransh Naik',
    locale: 'en_IN',
    images: [{ url: 'og.png', width: 1200, height: 630, alt: 'Saransh Naik: portfolio' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['og.png'],
  },
};

// Browser UI colour, matching the light/dark theme in globals.css.
export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf9' },
    { media: '(prefers-color-scheme: dark)', color: '#0b1120' },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
