'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';
import type { RevealDirection } from '@/types/components';
import type { ReactNode } from 'react';

interface RevealOnScrollProps {
  children: ReactNode;
  direction?: RevealDirection;
  delay?: number;
  duration?: number;
  threshold?: number;
  className?: string;
  as?: 'div' | 'section' | 'article' | 'span';
}

const directionOffsets: Record<RevealDirection, { x: number; y: number }> = {
  up: { x: 0, y: 40 },
  down: { x: 0, y: -40 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
};

/**
 * GSAP ScrollTrigger-based reveal animation.
 * Animates children into view when scrolled into the viewport.
 * Respects prefers-reduced-motion.
 */
export function RevealOnScroll({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.8,
  threshold = 0.2,
  className,
  as: Component = 'div',
}: RevealOnScrollProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(
    () => {
      if (prefersReduced || !containerRef.current) return;

      const offset = directionOffsets[direction];

      gsap.fromTo(
        containerRef.current,
        { opacity: 0, x: offset.x, y: offset.y },
        {
          opacity: 1,
          x: 0,
          y: 0,
          duration,
          delay,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: containerRef.current,
            start: `top bottom-=${threshold * 100}%`,
            toggleActions: 'play none none none',
          },
        }
      );
    },
    { scope: containerRef, dependencies: [direction, delay, duration, threshold, prefersReduced] }
  );

  return (
    <Component
      ref={containerRef}
      className={cn(!prefersReduced && 'opacity-0', className)}
    >
      {children}
    </Component>
  );
}
