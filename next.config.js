/** @type {import('next').NextConfig} */
const nextConfig = {
  // Enable experimental features as needed
  experimental: {
    // Server Actions are stable in Next.js 14+
  },
  // Configure allowed image domains for next/image
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com', // Google profile images
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com', // GitHub avatars
      },
    ],
  },
};

module.exports = nextConfig;

