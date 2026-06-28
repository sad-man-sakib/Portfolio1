'use client';

import { useEffect, useRef } from 'react';
import { SITE } from '@/utils/constants';

export function DynamicTitle() {
  const originalTitle = useRef('');

  useEffect(() => {
    // Keep it minimal and strictly the site title (name)
    document.title = SITE.title;
  }, []);

  return null;
}
