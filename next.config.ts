import type { NextConfig } from "next";

// GitHub Pages serves this site under /carrera-911-scroll/. Prefix the
// _next asset URLs in production builds only, so local `next dev` still
// works at the root. Static export writes a fully static ./out folder.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  assetPrefix: process.env.NODE_ENV === "production" ? "/carrera-911-scroll" : undefined,
};

export default nextConfig;
