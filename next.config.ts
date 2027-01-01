import type { NextConfig } from "next";

// サーバーを持たない静的なサイトとして書き出す（out/）
const config: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  turbopack: { root: import.meta.dirname },
};

export default config;
