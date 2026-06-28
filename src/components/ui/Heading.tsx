import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import type { HeadingLevel, HeadingSize } from '@/types/components';

interface HeadingProps extends HTMLAttributes<HTMLHeadingElement> {
  level?: HeadingLevel;
  size?: HeadingSize;
  gradient?: boolean;
  children: ReactNode;
}

const sizeClasses: Record<HeadingSize, string> = {
  xs: 'text-lg md:text-xl',
  sm: 'text-xl md:text-2xl',
  md: 'text-2xl md:text-3xl lg:text-4xl',
  lg: 'text-3xl md:text-4xl lg:text-5xl',
  xl: 'text-4xl md:text-5xl lg:text-6xl',
  '2xl': 'text-5xl md:text-6xl lg:text-7xl',
  '3xl': 'text-6xl md:text-7xl lg:text-8xl',
  '4xl': 'text-7xl md:text-8xl lg:text-9xl',
};

/**
 * Semantic heading with independent visual sizing.
 * The `level` prop controls the HTML element (h1-h6).
 * The `size` prop controls the visual size.
 */
export function Heading({
  level = 2,
  size = 'lg',
  gradient = false,
  className,
  children,
  ...rest
}: HeadingProps) {
  const Tag = `h${level}` as const;

  return (
    <Tag
      className={cn(
        'font-heading font-semibold tracking-tight text-foreground',
        'text-balance',
        sizeClasses[size],
        gradient &&
          'bg-gradient-to-r from-foreground via-foreground/80 to-foreground/60 bg-clip-text text-transparent',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
