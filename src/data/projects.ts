import type { Project } from '@/types/project';

export const PROJECTS: Project[] = [
  {
    id: 'lumina-app',
    title: 'Lumina',
    shortDescription: 'AI-powered workspace for deep focus and flow state.',
    category: 'Apps',
    status: 'Completed',
    year: 2025,
    coverImage: '/projects/app.jpg',
    galleryImages: [
      '/projects/app_g1.jpg',
      '/projects/app_g2.jpg',
      '/projects/app_g3.jpg',
    ],
    fullDescription: 'Lumina is a desktop application designed to eliminate digital distractions. By leveraging local machine learning, it analyzes usage patterns and gently nudges users back into a flow state without feeling intrusive.',
    technologies: ['Electron', 'React', 'TypeScript', 'Tailwind', 'TensorFlow.js'],
    features: [
      'Local-first data architecture',
      'Real-time distraction blocking',
      'Custom flow-state analytics',
      'Zero-latency keystroke monitoring'
    ],
    challenges: [
      'Processing background ML models without draining laptop batteries.',
      'Creating an OS-level overlay that doesn\'t interfere with system shortcuts.'
    ],
    solutions: [
      'Implemented WebGL-accelerated inference running on a throttled background thread.',
      'Used native Node.js addons for low-level window management.'
    ],
    links: [
      { type: 'github', url: 'https://github.com' },
      { type: 'demo', url: 'https://example.com' }
    ]
  },
  {
    id: 'studio-landing',
    title: 'Morning Studio',
    shortDescription: 'Cinematic e-commerce experience for a boutique design agency.',
    category: 'Websites',
    status: 'Completed',
    year: 2024,
    coverImage: '/projects/web.jpg',
    galleryImages: [
      '/projects/web_g1.jpg',
      '/projects/web_g2.jpg',
      '/projects/web_g3.jpg',
    ],
    fullDescription: 'A headless Shopify storefront that feels like a high-end editorial magazine. Features deep integration with WebGL for fluid page transitions and a custom cart experience.',
    technologies: ['Next.js', 'Framer Motion', 'Three.js', 'Shopify Storefront API'],
    features: [
      'Sub-second page loads',
      'Continuous WebGL background',
      'Custom typography scale',
      'Optimized image pipeline'
    ],
    links: [
      { type: 'demo', url: 'https://example.com' }
    ]
  },
  {
    id: 'nexus-engine',
    title: 'Nexus Engine',
    shortDescription: 'A browser-based 2D physics engine and game editor.',
    category: 'Games',
    status: 'In Progress',
    year: 2026,
    coverImage: '/projects/game.jpg',
    galleryImages: [
      '/projects/game_g1.jpg',
      '/projects/game_g2.jpg',
      '/projects/game_g3.jpg',
    ],
    fullDescription: 'Nexus is an experimental project aimed at bringing Unity-like visual scripting and physics simulation directly into the browser, entirely utilizing WebAssembly for near-native speeds.',
    technologies: ['Rust', 'WebAssembly', 'Canvas API', 'React'],
    challenges: [
      'Bridging state between Rust/Wasm and React without massive serialization overhead.'
    ],
    solutions: [
      'Utilized SharedArrayBuffer and a custom memory allocator to let React read physics states directly.'
    ],
    links: [
      { type: 'github', url: 'https://github.com' }
    ]
  },
  {
    id: 'chronos-dashboard',
    title: 'Chronos',
    shortDescription: 'Enterprise time-tracking for asynchronous engineering teams.',
    category: 'Apps',
    status: 'Completed',
    year: 2024,
    coverImage: '/projects/app.jpg',
    galleryImages: [
      '/projects/app_g1.jpg',
      '/projects/app_g2.jpg',
      '/projects/app_g3.jpg',
    ],
    fullDescription: 'Chronos solves the pain of time tracking for distributed teams by connecting directly to GitHub, Jira, and Slack to auto-generate timesheets based on actual developer activity.',
    technologies: ['Vue 3', 'Nuxt', 'PostgreSQL', 'Go'],
    links: [
      { type: 'demo', url: 'https://example.com' }
    ]
  }
];
