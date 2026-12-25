import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
    remotePatterns: [],
  },
  output: 'standalone',
  experimental: {
    isrFlushToDisk: false,
  },
  transpilePackages: ['motion'],
  async redirects() {
    return [
      { source: '/en/tentang-kami', destination: '/en/about-us', permanent: true },
      { source: '/en/produk', destination: '/en/products', permanent: true },
      { source: '/en/harga-beras', destination: '/en/rice-prices', permanent: true },
      { source: '/en/pertanian', destination: '/en/agriculture', permanent: true },
      { source: '/en/artikel', destination: '/en/articles', permanent: true },
      { source: '/en/artikel/:slug', destination: '/en/articles/:slug', permanent: true },
      { source: '/en/kontak', destination: '/en/contact', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/id/:path*',
        headers: [{ key: 'Content-Language', value: 'id-ID' }],
      },
      {
        source: '/id',
        headers: [{ key: 'Content-Language', value: 'id-ID' }],
      },
      {
        source: '/en/:path*',
        headers: [{ key: 'Content-Language', value: 'en' }],
      },
      {
        source: '/en',
        headers: [{ key: 'Content-Language', value: 'en' }],
      },
      {
        source: '/images/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=2592000, stale-while-revalidate=86400',
          },
        ],
      },
      {
        source:
          '/(favicon.ico|favicon.svg|favicon-32x32.png|favicon-48x48.png|apple-touch-icon.png|android-chrome-192x192.png|android-chrome-512x512.png|site.webmanifest)',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=604800, stale-while-revalidate=86400',
          },
        ],
      },
    ];
  },
  webpack: (config, { dev }) => {
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
