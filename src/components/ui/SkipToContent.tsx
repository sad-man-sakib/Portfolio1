import { cn } from '@/utils/cn';

/**
 * Accessibility skip-to-content link.
 * Visible only on keyboard focus, jumps to #main-content.
 */
export function SkipToContent() {
  return (
    <a
      href="#main-content"
      className={cn(
        'fixed left-4 top-4 z-[100] px-4 py-2 rounded-lg',
        'bg-accent text-white font-medium text-sm',
        'opacity-0 -translate-y-full pointer-events-none',
        'focus:opacity-100 focus:translate-y-0 focus:pointer-events-auto',
        'transition-all duration-200',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
      )}
    >
      Skip to main content
    </a>
  );
}
