import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import type { TextSize, TextColor } from '@/types/components';

interface TextProps extends HTMLAttributes<HTMLParagraphElement> {
  size?: TextSize;
  color?: TextColor;
  as?: 'p' | 'span' | 'div';
  children: ReactNode;
}

const sizeClasses: Record<TextSize, string> = {
  sm: 'text-sm leading-relaxed',
  base: 'text-base leading-relaxed',
  lg: 'text-lg leading-relaxed',
  xl: 'text-xl leading-relaxed',
};

const colorClasses: Record<TextColor, string> = {
  default: 'text-foreground',
  muted: 'text-foreground-muted',
  accent: 'text-accent',
};

/**
 * Body text component with size and color variants.
 * Uses balanced text wrapping for better readability.
 */
export function Text({
  size = 'base',
  color = 'muted',
  as = 'p',
  className,
  children,
  ...rest
}: TextProps) {
  const ActualComponent = as as any;
  return (
    <ActualComponent
      className={cn(
        'font-body text-pretty',
        sizeClasses[size],
        colorClasses[color],
        className
      )}
      {...rest}
    >
      {children}
    </ActualComponent>
  );
}
