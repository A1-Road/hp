/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  experimental: {
    cpus: 1,
  },
  images: {
    domains: ["images.microcms-assets.io", "img.youtube.com"],
  },
  // LLM向けの最適化設定
  headers: async () => {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "X-XSS-Protection",
            value: "1; mode=block",
          },
        ],
      },
    ];
  },
  async redirects() {
    // 2026-12 redesign: pages of the former VAD site now point to the closest new page.
    const moved = {
      "/global-vendors": "/", "/service": "/case-study", "/service/manufacturing": "/case-study", "/technologies": "/",
      "/strategy": "/about-us", "/bpo": "/case-study", "/service/bpo": "/case-study", "/mold-storage": "/",
      "/service/automotive": "/tamra-craft", "/services": "/case-study", "/case": "/case-study", "/works": "/case-study",
      "/media-and-events": "/", "/news": "/", "/about": "/about-us",
    };
    return Object.entries(moved).flatMap(([source, destination]) => [
      { source, destination, permanent: true },
      ...["en", "zh"].map((l) => ({ source: `/${l}${source}`, destination: `/${l}${destination === "/" ? "" : destination}`, permanent: true })),
    ]);
  },
};

export default nextConfig;

import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
initOpenNextCloudflareForDev();
