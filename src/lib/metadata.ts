import type { Metadata } from 'next';
import { SITE } from '@/utils/constants';

interface PageMetadataOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

/**
 * Factory for generating page-level SEO metadata.
 * Provides sensible defaults from site constants.
 */
export function createMetadata(options: PageMetadataOptions = {}): Metadata {
  const {
    title,
    description = SITE.description,
    path = '',
    image = '/og-image.png',
  } = options;

  const url = `${SITE.url}${path}`;
  const pageTitle = title ? `${title} \u2014 ${SITE.name}` : SITE.title;

  return {
    title: pageTitle,
    description,
    metadataBase: new URL(SITE.url),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: pageTitle,
      description,
      url,
      siteName: SITE.name,
      images: [{ url: image, width: 1200, height: 630 }],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}
