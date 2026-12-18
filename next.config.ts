import type { NextConfig } from "next";

const wpUrl = process.env.NEXT_PUBLIC_WORDPRESS_URL || 'https://blog.wholesalerji.com';
let wpHostname = 'blog.wholesalerji.com';
try {
  wpHostname = new URL(wpUrl).hostname;
} catch {
  // fallback
}

const nextConfig: NextConfig = {
  experimental: {
    turbopackPluginRuntimeStrategy: 'workerThreads',
  },

  async redirects() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'www.wholesalerji.com',
          },
        ],
        destination: 'https://wholesalerji.com/:path*',
        permanent: true,
      },
      {
        source: '/products/primo-panels',
        destination: '/wall-panels/primo',
        permanent: true,
      },
      {
        source: '/products/elite-panels',
        destination: '/wall-panels/elite',
        permanent: true,
      },
      {
        source: '/products/primo-fluted-panels',
        destination: '/wall-panels/primo-fluted',
        permanent: true,
      },
      {
        source: '/products/elite-fluted-panels',
        destination: '/wall-panels/elite-fluted',
        permanent: true,
      },
      {
        // Old top-traffic blog slug (baseline: 10 clicks) now lives under this slug.
        source: '/blog/spc-vs-laminate-flooring-durability',
        destination: '/blog/spc-vs-laminate-flooring-india',
        permanent: true,
      },
    ];
  },
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'goalsfloors.com',
      },
      {
        protocol: 'https',
        hostname: 'wholesalerji.com',
      },
      {
        protocol: 'https',
        hostname: 'blog.wholesalerji.com',
      },
      {
        protocol: 'https',
        hostname: wpHostname,
      },
    ],
  },
  async rewrites() {
    return [
      {
        source: '/images/:account(def2qsxjg|dcezlxt8r)/:path*',
        destination: 'https://res.cloudinary.com/:account/image/upload/:path*',
      },
      {
        source: '/images/:path*',
        destination: 'https://res.cloudinary.com/def2qsxjg/image/upload/:path*',
      },
    ];
  },
};

export default nextConfig;
