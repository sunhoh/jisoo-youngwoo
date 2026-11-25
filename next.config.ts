import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 예전 디자인 경로로 공유된 링크는 메인으로 보낸다
  async redirects() {
    return ["/envelope", "/magazine", "/exhibition"].map((source) => ({
      source,
      destination: "/",
      permanent: true,
    }));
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
