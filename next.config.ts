import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the design demos out of Google; only the main page should rank.
  async headers() {
    return [{ source: "/:page(demos|demo-1|demo-2|demo-3)", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
