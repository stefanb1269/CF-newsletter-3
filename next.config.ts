import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return { beforeFiles: [
      { source: "/", destination: "/terminal14/a.html" },
      { source: "/issues/2026-week-14", destination: "/terminal14/a.html" },
      { source: "/issues/2026-week-14/b-league", destination: "/terminal14/b.html" },
    ] };
  },
};

export default nextConfig;
