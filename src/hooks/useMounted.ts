'use client';

import { useState, useEffect } from 'react';

/**
 * Returns `true` after the component has mounted on the client.
 * Use to prevent hydration mismatches for theme-dependent UI
 * or other client-only rendering logic.
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
