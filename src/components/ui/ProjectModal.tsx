'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ExternalLink } from 'lucide-react';
import { GithubIcon } from '@/components/ui/BrandIcons';
import type { Project } from '@/types/project';
import { Heading } from '@/components/ui/Heading';
import { Text } from '@/components/ui/Text';
import { Button } from '@/components/ui/Button';
import { useFocusTrap } from '@/hooks/useFocusTrap';
import { cn } from '@/utils/cn';

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  // Cache the project data so we can still render it during the exit animation
  // when the parent sets the selected project to null.
  const [cachedProject, setCachedProject] = useState<Project | null>(project);

  useEffect(() => {
    if (project) {
      setCachedProject(project);
    }
  }, [project]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const containerRef = useFocusTrap(isOpen);

  // Use cachedProject for rendering instead of project
  const displayProject = isOpen ? project : cachedProject;

  return (
    <AnimatePresence>
      {isOpen && displayProject && (
        <motion.div key="modal-wrapper" className="fixed inset-0 z-[9999] flex items-center justify-center p-0 md:p-6 lg:p-8">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 bg-black/80 backdrop-blur-md cursor-pointer"
            onClick={onClose}
          />

          {/* Modal Content */}
          <motion.div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            key="modal-content"
            initial={{ y: 50, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.95, opacity: 0, transition: { duration: 0.4, ease: 'easeIn' } }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative w-full max-w-[1800px] h-full max-h-[95vh] bg-background border border-border shadow-2xl flex flex-col overflow-hidden md:rounded-3xl"
          >
            
            {/* Close Button */}
            <button 
              onClick={onClose}
              className="fixed md:absolute top-4 right-4 md:top-8 md:right-8 z-50 p-4 bg-background/50 backdrop-blur-xl border border-white/20 rounded-full hover:bg-white hover:text-black transition-all duration-300 text-white shadow-2xl group"
              aria-label="Close modal"
            >
              <X className="h-6 w-6 group-hover:scale-90 transition-transform" />
            </button>

            <div data-lenis-prevent className="w-full h-full overflow-y-auto custom-scrollbar flex flex-col">
                
                {/* Immersive Hero Header */}
                <div className="relative w-full h-[70vh] md:h-[80vh] shrink-0 overflow-hidden bg-black group border-b border-border">
                  <motion.div 
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.76, 0, 0.24, 1] }}
                    className="absolute inset-0"
                  >
                    <Image 
                      src={displayProject.coverImage} 
                      alt={displayProject.title} 
                      fill 
                      className="object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-1000" 
                      priority 
                      sizes="100vw" 
                    />
                  </motion.div>
                  
                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
                  
                  {/* Floating Glass Content Card OVER the image */}
                  <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 lg:px-24 pb-12 flex flex-col lg:flex-row justify-between items-end gap-12 pointer-events-none">
                    
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.3 }}
                      className="max-w-4xl"
                    >
                      <div className="flex flex-wrap items-center gap-4 text-xs font-bold uppercase tracking-widest text-accent mb-6">
                        <span>{displayProject.category}</span>
                        <span>/</span>
                        <span>{displayProject.year}</span>
                      </div>
                      <h2 id="modal-title" className="text-6xl md:text-8xl lg:text-[10vw] font-heading font-bold uppercase tracking-tighter leading-none text-white mix-blend-difference mb-8">
                        {displayProject.title}
                      </h2>
                      <p className="text-xl md:text-3xl font-light leading-relaxed text-white/90 max-w-2xl mix-blend-difference">
                        {displayProject.shortDescription}
                      </p>
                    </motion.div>

                    {/* Quick Stats & Links Glass Card */}
                    <motion.div
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.8, delay: 0.5 }}
                      className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 shadow-2xl pointer-events-auto min-w-[300px]"
                    >
                      <div className="mb-8">
                        <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-white/50 mb-4">
                          // Tech Stack
                        </h4>
                        <ul className="flex flex-wrap gap-2">
                          {displayProject.technologies.map(tech => (
                            <li key={tech} className="px-3 py-1.5 border border-white/20 rounded-full text-[10px] font-bold uppercase tracking-widest text-white">
                              {tech}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-bold tracking-[0.3em] uppercase text-white/50 mb-4">
                          // Links
                        </h4>
                        <div className="flex flex-col gap-3">
                          {displayProject.links.map((link, i) => (
                            <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between px-5 py-3 text-xs font-bold uppercase tracking-widest bg-white text-black rounded-full hover:scale-105 transition-transform">
                              <span className="flex items-center gap-2">
                                {link.type === 'github' ? <GithubIcon className="h-4 w-4" /> : <ExternalLink className="h-4 w-4" />}
                                {link.label || (link.type === 'github' ? 'Source Code' : 'Live Site')}
                              </span>
                              <span>→</span>
                            </a>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Brutalist Content Grid */}
                <div className="flex-1 w-full bg-background relative z-10">
                  <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-24 py-16 md:py-24 space-y-24">
                    
                    <div className="space-y-8 max-w-4xl">
                      <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-foreground-muted border-b border-border pb-4">
                        01 / The Challenge
                      </h3>
                      <p className="text-lg md:text-2xl font-light leading-relaxed text-foreground">
                        {displayProject.fullDescription}
                      </p>
                    </div>

                    {displayProject.features && (
                      <div className="space-y-8 max-w-4xl">
                        <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-foreground-muted border-b border-border pb-4">
                          02 / Key Features
                        </h3>
                        <ul className="grid gap-6 sm:grid-cols-2">
                          {displayProject.features.map((feature, i) => (
                            <li key={i} className="flex gap-4">
                              <span className="text-accent text-xl mt-1 leading-none">▹</span>
                              <span className="text-base md:text-lg font-light leading-relaxed">{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Full Width Gallery */}
                    {displayProject.galleryImages.length > 0 && (
                      <div className="space-y-8 py-8 w-full">
                        {displayProject.galleryImages.map((img, i) => (
                          <div key={i} className="relative aspect-video w-full overflow-hidden border border-border rounded-2xl">
                            <Image src={img} alt={`${displayProject.title} gallery ${i + 1}`} fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" sizes="(max-width: 1024px) 100vw, 80vw" />
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {displayProject.challenges && (
                      <div className="space-y-8 max-w-5xl">
                        <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-foreground-muted border-b border-border pb-4">
                          03 / Implementation Details
                        </h3>
                        <div className="space-y-12 pt-8">
                          {displayProject.challenges.map((challenge, i) => (
                            <div key={i} className="flex flex-col md:flex-row gap-6 md:gap-12 border-l-4 border-accent pl-8">
                              <div className="md:w-5/12">
                                <h4 className="text-sm md:text-base font-bold uppercase tracking-widest text-foreground leading-relaxed">{challenge}</h4>
                              </div>
                              <div className="md:w-7/12">
                                {displayProject.solutions && displayProject.solutions[i] && (
                                  <p className="text-base md:text-lg font-light leading-relaxed text-foreground-muted">
                                    {displayProject.solutions[i]}
                                  </p>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                  </div>
                </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
