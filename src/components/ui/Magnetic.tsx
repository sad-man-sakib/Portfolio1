'use client';

import { useRef, useEffect, ReactElement, cloneElement } from 'react';
import { gsap } from '@/lib/gsap-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';

interface MagneticProps {
  children: ReactElement;
  power?: number;
}

export function Magnetic({ children, power = 0.3 }: MagneticProps) {
  const ref = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (prefersReduced || !ref.current) return;

    const element = ref.current;
    
    // Using quickTo for massive performance boost
    const xTo = gsap.quickTo(element, 'x', { duration: 1, ease: 'elastic.out(1, 0.3)' });
    const yTo = gsap.quickTo(element, 'y', { duration: 1, ease: 'elastic.out(1, 0.3)' });

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { left, top, width, height } = element.getBoundingClientRect();
      
      const x = clientX - (left + width / 2);
      const y = clientY - (top + height / 2);
      
      xTo(x * power);
      yTo(y * power);
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    element.addEventListener('mousemove', handleMouseMove);
    element.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      element.removeEventListener('mousemove', handleMouseMove);
      element.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [power, prefersReduced]);

  return cloneElement(children, { ref } as any);
}
