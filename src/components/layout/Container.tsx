import { cn } from '@/utils/cn';
import type { ContainerProps } from '@/types/components';

const sizeClasses: Record<NonNullable<ContainerProps['size']>, string> = {
  narrow: 'max-w-3xl',
  default: 'max-w-6xl',
  wide: 'max-w-7xl',
  full: 'max-w-full',
};

/**
 * Responsive max-width container with horizontal padding.
 * Supports polymorphic rendering via the `as` prop.
 */
export function Container({
  children,
  className,
  size = 'default',
  as = 'div',
}: ContainerProps) {
  const Component = as as any;
  return (
    <Component
      className={cn(
        'mx-auto w-full px-5 sm:px-8 lg:px-12',
        sizeClasses[size],
        className
      )}
    >
      {children}
    </Component>
  );
}
