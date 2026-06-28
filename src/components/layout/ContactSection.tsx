'use client';

import { useRef } from 'react';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function ContactSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(() => {
    if (prefersReduced || !textRef.current || !containerRef.current) return;

    gsap.to(textRef.current, {
      xPercent: -30, // Subtle parallax slide on the huge text
      ease: "none",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  }, { scope: containerRef });

  return (
    <section 
      id="contact" 
      ref={containerRef}
      className="relative min-h-screen bg-background text-foreground flex flex-col justify-between overflow-hidden pt-32 pb-12 z-20 border-t border-border"
    >
      <div className="flex-1 flex flex-col justify-center w-full px-6 md:px-12 lg:px-24">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-32 gap-12">
          <div className="space-y-6 max-w-xl">
            <span className="text-foreground-muted font-bold tracking-[0.3em] uppercase text-xs">
              // Open for opportunities
            </span>
            <p className="text-2xl md:text-4xl font-light leading-snug">
              Have a visionary project? Let's engineer something that defies expectations and elevates the web.
            </p>
          </div>

          <a 
            href="mailto:hello@sadmansakib.com"
            className="group relative inline-flex items-center justify-center px-12 py-6 text-sm font-bold uppercase tracking-[0.2em] border border-border overflow-hidden rounded-full hover:bg-foreground hover:text-background transition-all duration-500"
          >
            <span className="relative z-10 flex items-center gap-4">
              hello@sadmansakib.com
              <span className="transform transition-transform duration-300 group-hover:translate-x-2">→</span>
            </span>
          </a>
        </div>
      </div>

      {/* Massive Edge-to-Edge Marquee / Parallax Text */}
      <div className="w-full overflow-hidden border-b border-border pb-12">
        <h2 
          ref={textRef}
          className="text-[20vw] font-heading font-bold uppercase tracking-tighter leading-none whitespace-nowrap opacity-90 text-foreground"
        >
          WORK TOGETHER <span className="text-foreground/20">WORK TOGETHER</span>
        </h2>
      </div>

    </section>
  );
}
