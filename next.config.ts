import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  agentRules: false,
  experimental: { agentUpgrade: false },
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [90],
    localPatterns: [{ pathname: "/media/**", search: "" }],
  },
  async redirects() {
    const dropped =
      "casehug|digital-journalism-csa|finsweet|matrix-technology|restaurant-business|swiperoulette";
    const pages = (prefix: string, home: string) => [
      { source: `${prefix}/index.html`, destination: home, permanent: true },
      { source: `${prefix}/privacy`, destination: home, permanent: true },
      { source: `${prefix}/privacy.html`, destination: home, permanent: true },
      { source: `${prefix}/projects.html`, destination: `${prefix}/projects`, permanent: true },
      {
        source: `${prefix}/project-detail.html`,
        destination: `${prefix}/projects`,
        permanent: true,
      },
      {
        source: `${prefix}/projects/index.html`,
        destination: `${prefix}/projects`,
        permanent: true,
      },
      {
        source: `${prefix}/projects/:slug(${dropped})`,
        destination: `${prefix}/projects`,
        permanent: true,
      },
      {
        source: `${prefix}/projects/:slug/index.html`,
        destination: `${prefix}/projects/:slug`,
        permanent: true,
      },
    ];
    return [...pages("", "/"), ...pages("/pl", "/pl")];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
