/** Site-wide constants */
export const SITE = {
  name: 'Sadman Sakib',
  title: 'Sadman Sakib',
  description:
    'Personal portfolio of Sadman Sakib. Building thoughtful software products at the intersection of design and engineering.',
  url: 'https://sadmansakib.com',
  author: 'Sadman Sakib',
} as const;

/** Breakpoints matching Tailwind defaults */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/** Animation constants */
export const ANIMATION = {
  duration: {
    fast: 0.2,
    normal: 0.4,
    slow: 0.8,
    reveal: 1.0,
  },
  ease: {
    default: [0.25, 0.1, 0.25, 1] as const,
    smooth: [0.4, 0, 0.2, 1] as const,
    bounce: [0.68, -0.55, 0.265, 1.55] as const,
    out: [0, 0, 0.2, 1] as const,
  },
  stagger: 0.08,
} as const;

/** Lenis scroll configuration */
export const SCROLL = {
  lerp: 0.1,
  duration: 1.5,
  smoothWheel: true,
} as const;
