import type { NextConfig } from "next";

/**
 * GitHub Pages serves this project from https://<user>.github.io/the-gardenias/.
 * The base path is applied to production builds only, so `npm run dev` still
 * runs at http://localhost:3000/. Set NEXT_PUBLIC_BASE_PATH="" to build for a
 * custom domain served from the root.
 */
const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.NODE_ENV === "production" ? "/the-gardenias" : "");

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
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
