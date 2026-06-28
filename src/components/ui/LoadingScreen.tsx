'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export function LoadingScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isSkipped, setIsSkipped] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsSkipped(true);
      setIsVisible(false);
      return;
    }

    document.body.style.overflow = 'hidden';

    let current = 0;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 8) + 2;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setTimeout(() => {
          setIsVisible(false);
          document.body.style.overflow = '';
        }, 800); // Hold at 100% for a moment
      }
      setProgress(current);
    }, 100);

    return () => {
      clearInterval(interval);
      document.body.style.overflow = '';
    };
  }, [prefersReducedMotion]);

  if (isSkipped) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0, 
            y: '-100%', 
            transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } 
          }}
          className="fixed inset-0 z-[99999] flex flex-col items-center justify-center bg-[#050505] overflow-hidden"
          suppressHydrationWarning
        >
          {/* Subtle Background Pattern */}
          <div 
            suppressHydrationWarning
            className="absolute inset-0 opacity-10" 
            style={{ 
              backgroundImage: 'radial-gradient(circle at center, #ffffff 1px, transparent 1px)', 
              backgroundSize: '24px 24px' 
            }} 
          />

          <div className="relative z-10 w-full max-w-sm px-6 flex flex-col items-center">
            
            {/* Glitching/Loading Core */}
            <div className="relative w-48 h-1 bg-white/10 rounded-full overflow-hidden mb-12">
              <motion.div 
                className="absolute top-0 left-0 h-full bg-white"
                initial={{ width: "0%" }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              />
            </div>

            <div className="flex flex-col items-center gap-2">
              <motion.div
                key={progress}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="font-heading text-6xl font-bold tracking-tighter text-white mix-blend-difference"
              >
                {progress}
                <span className="text-2xl text-white/50 ml-1">%</span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="font-body text-[10px] tracking-[0.5em] uppercase text-white/30"
              >
                Initializing Core Systems
              </motion.div>
            </div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
