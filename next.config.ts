import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // Set by the Pages workflow ("/portfolio"); empty locally and on a custom domain.
  basePath: process.env.PAGES_BASE_PATH,
  // No image optimization server in a static export.
  images: { unoptimized: true },
  // Stop `next dev` from writing AGENTS.md.
  agentRules: false,
  // globalNotFound: a 404 page outside the two root layouts (English and Polish).
  experimental: { agentUpgrade: false, globalNotFound: true },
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
