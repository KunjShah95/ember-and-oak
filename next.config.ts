import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Optional separate build dir so two local servers never share .next
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Dev only: ignore tool output folders so the watcher doesn't rebuild in a loop
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ...config.watchOptions,
        ignored: ["**/node_modules/**", "**/.git/**", "**/.next*/**", "**/.playwright-mcp/**", "**/*.log", "**/build-log.txt"],
      };
    }
    return config;
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-*",
      },
    ],
  },
};

export default nextConfig;
