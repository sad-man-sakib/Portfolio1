import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* Transpile Three.js ecosystem for proper ESM handling */
  transpilePackages: ['three', '@react-three/fiber', '@react-three/drei'],

  /* Image optimization */
  images: {
    formats: ['image/avif', 'image/webp'],
  },

  /* Headers for font caching */
  async headers() {
    return [
      {
        source: '/fonts/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
