import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Instructor, gallery and course pictures come from the live site.
    remotePatterns: [
      new URL("https://www.hasforall.com/uploads/**"),
      new URL("https://www.hasforall.com/assets/**"),
    ],
    // Keep each resized picture for a month. The files get a new name when they change.
    minimumCacheTTL: 60 * 60 * 24 * 31,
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
