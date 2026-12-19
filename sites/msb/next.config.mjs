const basePath = process.env.NEXT_PUBLIC_BASE_PATH;

/** @type {import('next').NextConfig} */
const nextConfig = {
  basePath,
  transpilePackages: ['mui-color-input', '@msb/cms-sdk'],
  reactStrictMode: true,

  experimental: {
    optimizePackageImports: [
      '@matsugov/ui',
      '@matsugov/ui/client',
      './components/server',
      './components/client',
      './components',
    ],
  },

  images: {
    // Next blocks images that resolve to a private IP, and the local CMS
    // at localhost:8000 resolves to 127.0.0.1. Only allowed in development.
    dangerouslyAllowLocalIP: process.env.NODE_ENV === 'development',
    remotePatterns: [
      new URL('https://d1159zutbdy4l.cloudfront.net/**'),
      new URL('https://images.matsu.gov/**'),
      new URL('https://msb-cms-documents.s3.us-west-2.amazonaws.com/**'),
      new URL('https://picsum.photos/**'),
      new URL('https://services.arcgis.com/**'),
      new URL('https://loremflickr.com/**'),
      ...(process.env.NODE_ENV === 'development'
        ? [
            // Images uploaded to a local Laravel CMS.
            new URL('http://localhost:8000/**'),
          ]
        : []),
    ],
  },
};

export default nextConfig;
