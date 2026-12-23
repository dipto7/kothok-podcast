import type { NextConfig } from "next";

// GitHub Pages build: static export served from https://<user>.github.io/kothok-podcast
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? "/kothok-podcast" : "";

const nextConfig: NextConfig = isPages
  ? {
      // Cache Components / Partial Prefetching are not supported with static export.
      output: "export",
      basePath,
      trailingSlash: true,
      images: { unoptimized: true },
      env: { NEXT_PUBLIC_BASE_PATH: basePath },
    }
  : {
      cacheComponents: true,
      partialPrefetching: true,
      env: { NEXT_PUBLIC_BASE_PATH: basePath },
    };

export default nextConfig;
