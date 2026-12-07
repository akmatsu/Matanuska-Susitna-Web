import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@matsugov/ui', '@msb/cms-sdk', '@msb/map'],
  reactStrictMode: true,

  experimental: {
    optimizePackageImports: ['@matsugov/ui', '@matsugov/ui/client'],
  },
  images: {
    remotePatterns: [
      new URL('https://d1159zutbdy4l.cloudfront.net/**'),
      new URL('https://images.matsu.gov/**'),
      new URL('https://msb-cms-documents.s3.us-west-2.amazonaws.com/**'),
    ],
  },
};

export default nextConfig;
