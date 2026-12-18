import type { Metadata } from 'next';
import {
  Pixelify_Sans,
  Plus_Jakarta_Sans,
  Sacramento,
  Allura,
  Parisienne,
  IBM_Plex_Mono,
  Noto_Sans_JP,
} from 'next/font/google';
import './globals.css';

const pixelifySans = Pixelify_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-bitmap',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

const sacramento = Sacramento({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script-sacramento',
  display: 'swap',
});

const allura = Allura({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script-allura',
  display: 'swap',
});

const parisienne = Parisienne({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-script-parisienne',
  display: 'swap',
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ['400', '500'],
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
});

const notoSansJp = Noto_Sans_JP({
  weight: ['400', '500'],
  preload: false,
  variable: '--font-jp',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://aikoaii.github.io'),
  title: 'AIKO — Annur Musthofa · Creative Developer, Photographer & Musician',
  description:
    'Japanese indie editorial portfolio of Annur Musthofa (AIKO) — software engineering, indie game development, visual journal photography, and sound notes.',
  openGraph: {
    title: 'AIKO — Annur Musthofa · Creative Developer, Photographer & Musician',
    description:
      'Japanese indie editorial portfolio of Annur Musthofa (AIKO) — software engineering, indie game development, visual journal photography, and sound notes.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AIKO — Annur Musthofa · Creative Developer, Photographer & Musician',
    description:
      'Japanese indie editorial portfolio of Annur Musthofa (AIKO) — software engineering, indie game development, visual journal photography, and sound notes.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${pixelifySans.variable} ${plusJakarta.variable} ${sacramento.variable} ${allura.variable} ${parisienne.variable} ${ibmPlexMono.variable} ${notoSansJp.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#0A0A0B] text-[#F4F1EA] antialiased selection:bg-[#E63B2E] selection:text-[#F4F1EA]"
      >
        {children}
      </body>
    </html>
  );
}
