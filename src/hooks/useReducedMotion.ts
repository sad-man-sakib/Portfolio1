'use client';

import { useState, useEffect } from 'react';

/**
 * Detects the user's `prefers-reduced-motion` setting.
 * Returns `true` when the user prefers reduced motion.
 * SSR-safe: defaults to `false` on the server.
 */
export function useReducedMotion(): boolean {
  const [prefersReduced, setPrefersReduced] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReduced(mql.matches);

    const handler = (event: MediaQueryListEvent) => {
      setPrefersReduced(event.matches);
    };

    mql.addEventListener('change', handler);
    return () => mql.removeEventListener('change', handler);
  }, []);

  return prefersReduced;
}
