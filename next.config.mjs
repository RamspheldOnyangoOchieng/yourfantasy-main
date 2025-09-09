/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    domains: ['YourFantasy.ai'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'YourFantasy.ai',
        pathname: '/assets/**',
      },
    ],
  },
}

export default nextConfig
