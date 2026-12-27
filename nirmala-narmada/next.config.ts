import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // AVIF is a good third smaller than WebP on the photos; browsers without it get WebP.
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 2678400, // 31 days: replace a photo by giving it a new file name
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
