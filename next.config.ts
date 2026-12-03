import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for the Arena live-preview proxy in development.
  allowedDevOrigins: [
    "3000-i2oqce9u9u8dnyvhcvrqr.e2b.app",
    "3002-i2oqce9u9u8dnyvhcvrqr.e2b.app",
    "sbx-2hmt3exoa72do3nz.arena.site",
  ],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
