import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com", // Most standard Cloudinary hostname
        pathname: "/**", // Allow any path under this hostname
      },
      {
        protocol: "https",
        hostname: "es.cloudinary.com", // Your current hostname
        pathname: "/**", // Allow any path
      },
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
  },
};

export default nextConfig;
