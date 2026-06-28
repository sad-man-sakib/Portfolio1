'use client';

import { forwardRef } from 'react';
import type { ButtonHTMLAttributes, ElementType, ReactNode } from 'react';
import { cn } from '@/utils/cn';
import type { ButtonVariant, ButtonSize } from '@/types/components';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  as?: ElementType;
  href?: string;
  isLoading?: boolean;
  children: ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-white hover:bg-accent/90 shadow-sm shadow-accent/25 hover:shadow-md hover:shadow-accent/30',
  secondary:
    'bg-surface-elevated text-foreground hover:bg-surface-elevated/80 border border-border',
  ghost:
    'text-foreground hover:bg-surface-elevated/50',
  outline:
    'border border-border text-foreground hover:bg-surface-elevated/30 hover:border-foreground/20',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-2.5 text-sm gap-2',
  lg: 'px-8 py-3 text-base gap-2.5',
};

/**
 * Tactile, accessible button with multiple variants.
 * Supports polymorphic rendering (e.g., as={Link}).
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      as,
      href,
      isLoading = false,
      className,
      disabled,
      children,
      ...rest
    },
    ref
  ) => {
    const Component = as ?? (href ? 'a' : 'button');
    const isDisabled = disabled || isLoading;

    const ActualComponent = Component as any;

    return (
      <ActualComponent
        ref={ref}
        href={href}
        disabled={Component === 'button' ? isDisabled : undefined}
        aria-disabled={isDisabled || undefined}
        className={cn(
          'inline-flex items-center justify-center font-medium',
          'rounded-xl transition-all duration-200 ease-out',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
          'active:scale-[0.97] active:transition-none',
          'select-none',
          variantClasses[variant],
          sizeClasses[size],
          isDisabled && 'pointer-events-none opacity-50',
          className
        )}
        {...rest}
      >
        {isLoading && (
          <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        )}
        {children}
      </ActualComponent>
    );
  }
);

Button.displayName = 'Button';
