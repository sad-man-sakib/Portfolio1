'use client';

import { SOCIAL_LINKS } from '@/data/navigation';
import { motion } from 'motion/react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-[#0a0a0a] overflow-hidden pt-24 pb-8 px-6 md:px-12 lg:px-24 flex flex-col z-20 border-t border-border">
      
      {/* Huge Background Text */}
      <div className="w-full mb-16 md:mb-24 flex justify-center">
        <h2 className="text-[15vw] leading-none font-bold font-heading uppercase text-white/5 tracking-tighter whitespace-nowrap select-none pointer-events-none">
          SADMAN SAKIB
        </h2>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-end gap-12 relative z-10">
        
        <div className="flex flex-col gap-6 w-full md:w-auto">
          <h3 className="text-sm font-bold tracking-[0.3em] uppercase text-accent mb-4">
            // Let's connect
          </h3>
          <div className="flex flex-wrap gap-4">
            {SOCIAL_LINKS.map(link => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden px-8 py-4 bg-white/5 backdrop-blur-md border border-white/10 rounded-full"
              >
                <span className="relative z-10 text-xs font-bold uppercase tracking-widest text-white group-hover:text-black transition-colors duration-500">
                  {link.label}
                </span>
                <span className="absolute inset-0 bg-white origin-bottom scale-y-0 transition-transform duration-500 ease-out group-hover:scale-y-100" />
              </a>
            ))}
          </div>
        </div>

        <div className="flex flex-col items-start md:items-end gap-4 w-full md:w-auto">
          <p className="text-xs font-bold uppercase tracking-widest text-foreground-muted">
            Designed & Engineered with ❤️
          </p>
          <span className="text-xs font-bold uppercase tracking-widest text-white/30">
            © {currentYear} ALL RIGHTS RESERVED
          </span>
        </div>

      </div>
    </footer>
  );
}
