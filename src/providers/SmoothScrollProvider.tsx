'use client';

import { ReactLenis } from 'lenis/react';
import type { ReactNode } from 'react';
import { SCROLL } from '@/utils/constants';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface SmoothScrollProviderProps {
  children: ReactNode;
}

/**
 * Wraps the app in Lenis smooth scrolling.
 * Automatically disables smooth scrolling when the user
 * prefers reduced motion.
 */
export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const prefersReduced = useReducedMotion();

  // When reduced motion is preferred, render children without Lenis
  if (prefersReduced) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        lerp: SCROLL.lerp,
        duration: SCROLL.duration,
        smoothWheel: SCROLL.smoothWheel,
      }}
    >
      {children}
    </ReactLenis>
  );
}
