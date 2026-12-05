import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono, Newsreader } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

// Serif for the name and section titles; gives the page an editorial voice.
const serif = Newsreader({
  subsets: ['latin'],
  weight: ['400', '500'],
  style: ['normal', 'italic'],
  variable: '--font-serif-face',
});

// Mono is only used for dates and tech lists.
const mono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400'],
  variable: '--font-mono-face',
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

// Browser UI colour, matching --color-bg in globals.css.
export const viewport: Viewport = {
  themeColor: '#110f11',
  colorScheme: 'dark',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${mono.variable} ${serif.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
