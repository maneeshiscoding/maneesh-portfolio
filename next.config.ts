import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { formats: ["image/webp"] },
  // Keeps the build inside this folder, even when a parent folder has its own lockfile.
  turbopack: { root: path.resolve(".") },
};

export default nextConfig;
