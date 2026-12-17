import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Served from https://randeepsingh99.github.io/piram-portfolio/
  basePath: "/piram-portfolio",
  trailingSlash: true,
  images: {
    unoptimized: true,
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
