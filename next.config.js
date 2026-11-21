/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    outputFileTracingIncludes: {
      '/asset/**': ['./asset/**/*'],
      '/api/**': ['./data/**/*'],
      '/': ['./asset/**/*', './data/**/*'],
    },
  },
};

module.exports = nextConfig;
