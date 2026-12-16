import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Instructor and gallery photos come from the live site.
    remotePatterns: [
      new URL("https://www.hasforall.com/uploads/**"),
      new URL("https://www.hasforall.com/assets/**"),
    ],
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
