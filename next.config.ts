import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Ensures Three.js ES modules compile smoothly across Next.js server/client boundaries
  transpilePackages: ["three"],
  // Allows live preview proxy hostnames during development
  allowedDevOrigins: ["*.e2b.app"],
};

export default nextConfig;
