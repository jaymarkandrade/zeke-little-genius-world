import type { NextConfig } from "next";

// Static export: the whole app is client-side, so it can be hosted anywhere
// (Vercel, Netlify, GitHub Pages, any static server) and cached completely for offline use.
// BASE_PATH: set when the site lives in a sub-folder, e.g. GitHub Pages project sites
// (BASE_PATH=/zeke-little-genius-world). Leave empty for a site at the domain root.
const basePath = (process.env.BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
