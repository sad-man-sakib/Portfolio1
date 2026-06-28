'use client';

import { useRef } from 'react';
import { motion } from 'motion/react';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { InteractiveBackground } from '@/components/ui/InteractiveBackground';

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textContainerRef = useRef<HTMLDivElement>(null);
  const h1Ref = useRef<HTMLHeadingElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(() => {
    if (prefersReduced || !containerRef.current || !textContainerRef.current || !pillRef.current || !bgRef.current || !h1Ref.current) return;

    const chars = h1Ref.current.querySelectorAll('.center-char');

    // Initial reveal of center text
    gsap.from(chars, {
      yPercent: 100,
      opacity: 0,
      stagger: 0.05,
      duration: 1.5,
      ease: 'power4.out',
      delay: 0.2
    });

    // Explicitly set initial position with GSAP to avoid Tailwind transform matrix conflicts
    gsap.set(textContainerRef.current, {
      top: '50%',
      left: '50%',
      xPercent: -50,
      yPercent: -50,
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '80% top',
        scrub: 1.5,
      }
    });

    // Calculate exact scale ratio mathematically
    const isMobile = window.innerWidth < 768;
    const startFontSize = isMobile ? 11 : 8; // vw, reduced to prevent screen overflow
    const startSizePx = (window.innerWidth * startFontSize) / 100;
    const scaleRatio = 15 / startSizePx; // Target is 15px

    // Animate text position and scale to fit perfectly into the pill
    tl.to(textContainerRef.current, {
      top: '48px', // Vertical center of the pill
      left: '64px', // Left padding inside the pill (pill left 24px + pill padding px-10 which is 40px)
      xPercent: 0,
      yPercent: -50,
      scale: scaleRatio,
      transformOrigin: 'left center', // Left edge stays anchored
      ease: 'power3.inOut',
      duration: 1
    }, 0);

    // Slide in liquid glass pill background
    tl.to(pillRef.current, {
      scaleX: 1,
      opacity: 1,
      ease: 'power2.out',
      duration: 0.4
    }, 0.6); 

    // Background reveal on scroll
    gsap.to(bgRef.current, {
      clipPath: 'inset(0% 0% 0% 0%)',
      scale: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

  }, { scope: containerRef });

  return (
    <>
      <div className="fixed inset-0 z-[999] pointer-events-none">
        
        {/* Apple True Liquid Glass Pill - lively, thick, refractive. 
            Uses w-auto and px-10 with hidden text inside to auto-size perfectly! */}
        <div 
          ref={pillRef} 
          className="absolute top-6 left-6 h-12 w-auto px-10 flex items-center justify-center bg-white/10 backdrop-blur-[24px] backdrop-saturate-[2] rounded-full border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),_inset_0_0_12px_rgba(255,255,255,0.2),_0_8px_32px_rgba(0,0,0,0.3)] pointer-events-auto origin-left will-change-transform"
          style={{ transform: 'scaleX(0)', opacity: 0 }}
        >
          {/* Hidden text purely for sizing the pill perfectly */}
          <div className="text-[15px] leading-none font-bold font-heading uppercase tracking-[0.1em] text-transparent select-none whitespace-nowrap">
            {"Sadman".split('').map((char, i) => (
              <span key={`first-hid-${i}`} className="inline-block">{char}</span>
            ))}
            <span className="inline-block">&nbsp;</span>
            {"Sakib".split('').map((char, i) => (
              <span key={`last-hid-${i}`} className="inline-block">{char}</span>
            ))}
          </div>
        </div>

        {/* The Animating Text */}
        <div 
          ref={textContainerRef} 
          className="absolute will-change-transform pointer-events-auto flex items-center justify-center z-10"
        >
          <a href="#home" className="block outline-none">
            <h1 
              ref={h1Ref}
              className="leading-none font-bold font-heading uppercase tracking-[0.1em] text-white mix-blend-difference whitespace-nowrap overflow-visible will-change-transform text-[11vw] md:text-[8vw]"
            >
              {"Sadman".split('').map((char, i) => (
                <span key={`first-${i}`} className="center-char inline-block will-change-transform">{char}</span>
              ))}
              <span className="center-char inline-block will-change-transform">&nbsp;</span>
              {"Sakib".split('').map((char, i) => (
                <span key={`last-${i}`} className="center-char inline-block will-change-transform">{char}</span>
              ))}
            </h1>
          </a>
        </div>

      </div>

    <section 
      ref={containerRef} 
      id="home" 
      className="relative h-[150vh] bg-background w-full"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col items-center justify-center bg-background">
        
        {/* Dynamic Aesthetic Background that reveals */}
        <div 
          ref={bgRef}
          className="absolute inset-0 z-0 w-full h-full will-change-transform clip-path-inset-100 scale-110 overflow-hidden bg-background"
        >
          <InteractiveBackground />
        </div>

        {/* Foreground Typography */}
        <div className="z-10 w-full flex flex-col items-center justify-center pointer-events-none px-4 h-full">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            className="mb-8 overflow-hidden absolute top-1/3"
          >
            <p className="text-foreground tracking-[0.2em] uppercase text-xs md:text-sm font-bold font-body bg-black/20 backdrop-blur-md px-6 py-2 rounded-full border border-white/10">
              Software Engineer & Designer
            </p>
          </motion.div>
        </div>
        
      </div>
    </section>
    </>
  );
}
