import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import type { CardVariant, CardPadding } from '@/types/components';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: CardVariant;
  padding?: CardPadding;
  children: ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    'bg-surface border border-border hover:border-foreground/10 shadow-sm',
  glass:
    'bg-surface/60 backdrop-blur-xl border border-white/10 hover:border-white/20 shadow-lg',
  elevated:
    'bg-surface-elevated border border-border shadow-md hover:shadow-lg',
};

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-6 md:p-8',
  lg: 'p-8 md:p-10 lg:p-12',
};

/**
 * Card component with subtle hover animations.
 * Responds to theme (glass variant shines in dark mode).
 */
export function Card({
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl transition-all duration-300 ease-out',
        'hover:translate-y-[-2px]',
        variantClasses[variant],
        paddingClasses[padding],
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
