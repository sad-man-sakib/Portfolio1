'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { useGSAP } from '@gsap/react';
import { gsap } from '@/lib/gsap-config';
import { PROJECTS } from '@/data/projects';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ProjectModal } from '@/components/ui/ProjectModal';
import type { Project } from '@/types/project';

export function ProjectsSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useGSAP(() => {
    if (prefersReduced || !containerRef.current) return;

    const cards = gsap.utils.toArray('.project-card-wrapper');
    
    cards.forEach((card: any, index) => {
      // Skip scaling and fading for the very last card
      if (index === cards.length - 1) return;

      const overlay = card.querySelector('.card-overlay');
      // Scale down previous cards as new ones stack on top
      gsap.to(card, {
        scale: 0.95,
        force3D: true, // Hardware acceleration to prevent flicker
        scrollTrigger: {
          trigger: card,
          start: 'top 12%', // Matches top-[12vh]
          endTrigger: containerRef.current,
          end: 'bottom top',
          scrub: true,
        }
      });
      
      if (overlay) {
        gsap.to(overlay, {
          opacity: 0.7,
          force3D: true,
          scrollTrigger: {
            trigger: card,
            start: 'top 12%',
            endTrigger: containerRef.current,
            end: 'bottom top',
            scrub: true,
          }
        });
      }
    });

  }, { scope: containerRef });

  return (
    <>
      <section 
        ref={containerRef} 
        id="projects" 
        className="relative bg-background pt-32 pb-32 border-t border-border"
      >
        <div className="px-6 md:px-12 lg:px-24 mb-32">
          <h2 className="text-[10vw] leading-none font-heading uppercase font-bold tracking-tighter">
            SELECTED <br/> WORKS
          </h2>
        </div>

        <div className="flex flex-col items-center w-full px-4 md:px-12 lg:px-24 gap-[20vh] pb-[20vh]">
          {PROJECTS.map((project, index) => (
            <div 
              key={project.id} 
              className="project-card-wrapper w-full max-w-[1440px] h-[75vh] sticky"
              style={{ top: `calc(12vh + ${index * 40}px)` }}
            >
              <div 
                className="w-full h-full relative rounded-none overflow-hidden cursor-pointer group bg-surface border border-border flex flex-col md:flex-row shadow-2xl"
                onClick={() => setSelectedProject(project)}
              >
                {/* Anti-Flicker Overlay animated by GSAP */}
                <div className="card-overlay absolute inset-0 bg-background opacity-0 z-50 pointer-events-none" />
                
                {/* Image Section */}
                <div 
                  suppressHydrationWarning
                  className="w-full md:w-2/3 h-1/2 md:h-full relative overflow-hidden grayscale contrast-125 transition-all duration-700 group-hover:grayscale-0"
                >
                  <Image
                    suppressHydrationWarning
                    src={project.coverImage}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 66vw"
                  />
                  {/* Harsh Overlay */}
                  <div className="absolute inset-0 bg-background/20 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                
                {/* Content Section */}
                <div className="w-full md:w-1/3 h-1/2 md:h-full bg-surface p-8 md:p-12 flex flex-col justify-between border-t md:border-t-0 md:border-l border-border relative">
                  
                  <div className="absolute top-0 right-0 p-8 text-[4vw] font-heading font-bold text-border/40 pointer-events-none leading-none">
                    0{index + 1}
                  </div>

                  <div className="space-y-6 z-10 mt-12 md:mt-0">
                    <h3 className="text-4xl md:text-5xl font-heading font-bold uppercase tracking-tight">
                      {project.title}
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      <span className="text-sm font-bold tracking-widest uppercase text-accent">
                        {project.category}
                      </span>
                      <span className="text-sm text-foreground-muted">
                        / {project.year}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-8 z-10">
                    <p className="text-lg text-foreground-muted leading-relaxed font-light">
                      {project.shortDescription}
                    </p>
                    <button className="text-sm font-bold tracking-[0.2em] uppercase flex items-center gap-2 group-hover:text-accent transition-colors">
                      Explore Case Study
                      <span className="transform transition-transform group-hover:translate-x-2">→</span>
                    </button>
                  </div>

                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <ProjectModal 
        project={selectedProject} 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
      />
    </>
  );
}
