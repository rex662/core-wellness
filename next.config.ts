import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Self-contained server bundle for a plain Node VPS / Docker (`node .next/standalone/server.js`).
  // Vercel and OpenNext ignore or handle this themselves.
  output: "standalone",
  images: {
    // Escape hatch for sandboxes where the server can't reach the CDN; leave unset in production.
    unoptimized: process.env.NEXT_IMAGE_UNOPTIMIZED === "1",
    remotePatterns: [{ protocol: "https", hostname: "cdn.shopify.com", pathname: "/**" }],
  },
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
