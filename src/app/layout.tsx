import type { Metadata, Viewport } from 'next';
import Script from 'next/script';
import './globals.css';
import IconSprite from '@/components/ui/IconSprite';
import ModeController from '@/components/shared/ModeController';
import { MODE_BOOT_SCRIPT } from '@/lib/mode';
import { site } from '@/config/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} — ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: 'website', locale: 'en_BD' },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FBFBF7' },
    { media: '(prefers-color-scheme: dark)', color: '#0A0E1A' },
  ],
};

const FONTS =
  'https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=Figtree:wght@400;500;600;700&family=Lilita+One&family=JetBrains+Mono:wght@500;600;700&family=Caveat:wght@600&family=Noto+Sans+Bengali:wght@600&display=swap';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-adsense-account" content="ca-pub-7644705301038439" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7644705301038439"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
        <script dangerouslySetInnerHTML={{ __html: MODE_BOOT_SCRIPT }} />
      </head>
      <body>
        <IconSprite />
        <ModeController />
        {children}
      </body>
    </html>
  );
}