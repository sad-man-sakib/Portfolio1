import { Playfair_Display, Manrope } from 'next/font/google';

/**
 * Neo-Editorial Brutalism Font Pairing
 * Playfair Display - Highly elegant, high-contrast serif for massive display headings.
 * Manrope - Stark, geometric sans-serif for body text and UI elements.
 */
export const headingFont = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-heading',
  style: ['normal', 'italic'],
});

export const bodyFont = Manrope({
  subsets: ['latin'],
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-body',
});
