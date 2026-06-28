'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/data/navigation';
import { useLenis } from 'lenis/react';
import { cn } from '@/utils/cn';

export function MenuOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  // Handle lenis scroll locking
  useEffect(() => {
    if (isOpen) {
      lenis?.stop();
      document.body.style.overflow = 'hidden';
    } else {
      lenis?.start();
      document.body.style.overflow = '';
    }
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [isOpen, lenis]);

  const toggleMenu = () => setIsOpen(!isOpen);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    
    // Wait for menu closing animation
    setTimeout(() => {
      if (href.startsWith('#')) {
        const id = href.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          lenis?.scrollTo(element, { offset: 0 });
        }
      }
    }, 800);
  };

  return (
    <>
      {/* Menu Toggle Button */}
      <button
        onClick={toggleMenu}
        className="fixed top-6 right-6 z-[9999] flex flex-col justify-center items-center w-12 h-12 gap-1.5 group pointer-events-auto bg-white/10 backdrop-blur-[24px] backdrop-saturate-[2] rounded-full border border-white/30 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),_inset_0_0_12px_rgba(255,255,255,0.2),_0_8px_32px_rgba(0,0,0,0.3)] transition-colors hover:bg-white/20"
        aria-label="Toggle Menu"
      >
        <span className={cn(
          "block w-5 h-[2px] bg-white transition-transform duration-500 origin-center",
          isOpen && "rotate-45 translate-y-[8px]"
        )} />
        <span className={cn(
          "block w-5 h-[2px] bg-white transition-all duration-500",
          isOpen && "opacity-0 translate-x-4"
        )} />
        <span className={cn(
          "block w-5 h-[2px] bg-white transition-transform duration-500 origin-center",
          isOpen && "-rotate-45 -translate-y-[8px]"
        )} />
      </button>

      {/* Full Screen Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[9998] bg-background flex flex-col justify-center px-12 md:px-24 border-b border-border pointer-events-auto"
          >
            
            <div className="flex flex-col md:flex-row justify-between w-full h-full pt-32 pb-12">
              
              {/* Navigation Links */}
              <div className="flex flex-col justify-center gap-4 md:gap-8">
                {NAV_ITEMS.map((item, i) => (
                  <div key={item.label} className="overflow-hidden">
                    <motion.div
                      initial={{ y: '100%' }}
                      animate={{ y: '0%' }}
                      exit={{ y: '100%' }}
                      transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.76, 0, 0.24, 1] }}
                    >
                      <a
                        href={item.href}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="text-[10vw] md:text-[6vw] font-heading font-bold uppercase tracking-tighter leading-none group relative inline-block"
                      >
                        <span className="relative z-10 transition-colors duration-500 group-hover:text-background mix-blend-difference">{item.label}</span>
                        <span className="absolute bottom-0 left-0 w-full h-[10%] bg-accent origin-left scale-x-0 transition-transform duration-500 ease-out group-hover:scale-x-100 group-hover:h-full z-0" />
                      </a>
                    </motion.div>
                  </div>
                ))}
              </div>

              {/* Socials & Info */}
              <div className="flex flex-col justify-end mt-12 md:mt-0 max-w-lg w-full">
                
                {/* Email Block */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  className="pb-12 border-b border-border/50"
                >
                  <p className="text-sm font-bold tracking-[0.3em] uppercase text-foreground-muted mb-4">
                    // Start a Conversation
                  </p>
                  <a href="mailto:hello@sadmansakib.com" className="text-3xl md:text-5xl hover:text-accent transition-colors block font-heading font-bold uppercase tracking-tighter leading-none">
                    hello@
                    <br />
                    sadmansakib.com
                  </a>
                </motion.div>
                
                {/* Socials Block */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="pt-12"
                >
                  <p className="text-sm font-bold tracking-[0.3em] uppercase text-foreground-muted mb-6">
                    // Connect
                  </p>
                  <div className="flex flex-col gap-4">
                    {SOCIAL_LINKS.map((link) => (
                      <a 
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-2xl uppercase font-bold tracking-widest hover:text-accent transition-colors relative group w-fit"
                      >
                        {link.label}
                        <span className="absolute top-1/2 -left-8 w-4 h-[2px] bg-accent origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                      </a>
                    ))}
                  </div>
                </motion.div>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
