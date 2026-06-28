'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-config';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollWrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  useGSAP(() => {
    if (prefersReduced || !containerRef.current || !scrollWrapperRef.current) return;

    const wrapper = scrollWrapperRef.current;
    
    // Calculate total scroll distance based on wrapper width vs viewport width
    const getScrollAmount = () => -(wrapper.scrollWidth - window.innerWidth);

    const tween = gsap.to(wrapper, {
      x: getScrollAmount,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: () => `+=${wrapper.scrollWidth}`, // Scroll distance equals width
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true, // Recalculate on resize
      }
    });

    return () => {
      tween.kill();
    };
  }, { scope: containerRef });

  return (
    <section 
      ref={containerRef} 
      id="about" 
      className="relative h-screen bg-background text-foreground overflow-hidden border-t border-border bg-grid"
    >
      <div 
        ref={scrollWrapperRef}
        className="flex h-full w-[300vw] md:w-[250vw] will-change-transform"
      >
        
        {/* Panel 1: Intro */}
        <div className="w-screen h-full flex flex-col justify-center px-12 md:px-24 border-r border-border">
          <h2 className="text-[14vw] md:text-[8vw] leading-none font-heading uppercase font-bold tracking-tighter">
            I craft <br/>
            digital <br/>
            experiences.
          </h2>
        </div>

        {/* Panel 2: Image & Philosophy */}
        <div className="w-screen h-full flex flex-col md:flex-row items-center justify-center px-12 md:px-24 gap-12 md:gap-24 border-r border-border">
          <div 
            suppressHydrationWarning
            className="relative w-full max-w-[400px] md:max-w-[500px] h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image
              suppressHydrationWarning
              src="/projects/web_g1.jpg"
              alt="Design Philosophy"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-full md:w-1/2 max-w-2xl bg-background">
            <p className="text-xl md:text-4xl leading-relaxed font-light">
              My work exists at the intersection of <strong className="font-bold">brutal minimalism</strong> and <strong className="font-bold">hyper-performance</strong>. I believe that true luxury in software is the absolute absence of friction.
            </p>
          </div>
        </div>

        {/* Panel 3: Engineering */}
        <div className="w-screen h-full flex flex-col items-start md:items-end justify-center px-12 md:px-24 text-left md:text-right">
          <h2 className="text-[14vw] md:text-[10vw] leading-none font-heading uppercase font-bold tracking-tighter mix-blend-difference z-10">
            ENGINEERED <br/>
            TO PERFECTION
          </h2>
          <p className="max-w-2xl mt-8 md:mt-12 text-lg md:text-2xl leading-relaxed text-foreground-muted font-light mix-blend-difference z-10">
            Every pixel is intentional. Every animation is physically accurate. From complex WebGL shaders to sub-millisecond API responses, the architecture is designed to disappear.
          </p>
        </div>

      </div>
    </section>
  );
}
