'use client';

import { motion } from 'motion/react';
import type { Variants } from 'motion/react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/utils/cn';
import type { ReactNode } from 'react';
import { ANIMATION } from '@/utils/constants';

interface StaggerChildrenProps {
  children: ReactNode;
  stagger?: number;
  className?: string;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: (stagger: number) => ({
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: 0.1,
    },
  }),
};

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

/**
 * Wraps children with staggered entrance animation.
 * Each direct child animates in sequence.
 * Use `staggerItemVariants` on children for coordinated animation.
 */
export function StaggerChildren({
  children,
  stagger = ANIMATION.stagger,
  className,
}: StaggerChildrenProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      custom={stagger}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
