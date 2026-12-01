import type { NextConfig } from "next";

// Static export: the whole app is client-side, so it can be hosted anywhere
// (Vercel, Netlify, any static server) and cached completely for offline use.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
