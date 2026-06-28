'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Centralized GSAP plugin registration.
 * Import gsap and ScrollTrigger from this file instead of directly
 * from 'gsap' to avoid duplicate registrations.
 */
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export { gsap, ScrollTrigger };
