import type { Metadata, Viewport } from 'next';
import { headingFont, bodyFont } from '@/lib/fonts';
import { createMetadata } from '@/lib/metadata';
import { SmoothScrollProvider } from '@/providers/SmoothScrollProvider';
import { MenuOverlay } from '@/components/layout/MenuOverlay';
import { Footer } from '@/components/layout/Footer';
import { SkipToContent } from '@/components/ui/SkipToContent';
import { LoadingScreen } from '@/components/ui/LoadingScreen';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { DynamicTitle } from '@/components/ui/DynamicTitle';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { SITE } from '@/utils/constants';
import './globals.css';

export const metadata: Metadata = createMetadata();

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: SITE.name,
  url: SITE.url,
  jobTitle: 'Software Engineer & Designer',
  sameAs: [
    'https://github.com/sadmansakib',
    'https://linkedin.com/in/sadmansakib',
    'https://x.com/sadmansakib',
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#fafaf8' },
    { media: '(prefers-color-scheme: dark)', color: '#1a1a2e' },
  ],
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${headingFont.variable} ${bodyFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-body antialiased">
        <SmoothScrollProvider>
            <CustomCursor />
            <DynamicTitle />
            <ScrollProgress />
            <LoadingScreen />
            <SkipToContent />
            <MenuOverlay />
            <main id="main-content" className="min-h-screen">
              {children}
            </main>
            <Footer />
          </SmoothScrollProvider>

        {/* Subtle noise texture overlay */}
        <div className="noise-overlay pointer-events-none fixed inset-0 z-max" aria-hidden="true" />
      </body>
    </html>
  );
}
