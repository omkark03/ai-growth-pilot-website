import type { NextConfig } from "next";

// STATIC_EXPORT=1 builds a plain HTML preview (used for review links).
// The real deploy (Vercel/Hostinger Node) leaves it off so server features work.
const isStatic = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(isStatic ? { output: "export", trailingSlash: true, images: { unoptimized: true } } : {}),
};

export default nextConfig;
