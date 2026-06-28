'use client';

import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import { gsap, ScrollTrigger } from '@/lib/gsap-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
}

export function TextReveal({ children, className, delay = 0 }: TextRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Split text into words for staggered animation
  const words = children.split(' ');

  useGSAP(() => {
    if (prefersReduced || !containerRef.current) return;

    const elements = containerRef.current.querySelectorAll('.reveal-word');
    
    gsap.fromTo(
      elements,
      { y: '100%', opacity: 0, rotateZ: 5 },
      {
        y: '0%',
        opacity: 1,
        rotateZ: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.05,
        delay,
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, { scope: containerRef });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div ref={containerRef} className={cn("overflow-hidden flex flex-wrap gap-x-[0.25em]", className)} aria-label={children}>
      {words.map((word, i) => (
        <span key={i} className="overflow-hidden inline-block pb-1">
          <span className="reveal-word inline-block origin-bottom-left will-change-transform" aria-hidden="true">
            {word}
          </span>
        </span>
      ))}
    </div>
  );
}
