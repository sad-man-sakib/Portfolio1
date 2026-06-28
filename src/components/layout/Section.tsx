import { forwardRef } from 'react';
import { cn } from '@/utils/cn';
import type { SectionProps } from '@/types/components';

const spacingClasses: Record<NonNullable<SectionProps['spacing']>, string> = {
  compact: 'py-16 md:py-20',
  default: 'py-24 md:py-32 lg:py-40',
  spacious: 'py-32 md:py-44 lg:py-56',
  none: 'py-0', // Added none for custom spacing
};

/**
 * Full-width section with consistent vertical rhythm.
 * Uses semantic <section> element.
 */
export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ children, className, id, spacing = 'default', ...rest }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        className={cn(spacingClasses[spacing], className)}
        {...rest}
      >
        {children}
      </section>
    );
  }
);

Section.displayName = 'Section';
