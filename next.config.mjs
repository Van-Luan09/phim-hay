import dotenv from 'dotenv';

// Load environment variables
dotenv.config({ path: '.env.local' });

/** @type {import('next').NextConfig} */
const nextConfig = {
  env: {
    BASE_URL: process.env.BASE_URL,
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    IMG_URL: process.env.IMG_URL,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.ophim.cc",
      },
      {
        protocol: "https",
        hostname: "img.ophim.live",
      },
    ],
  },
};

export default nextConfig;
