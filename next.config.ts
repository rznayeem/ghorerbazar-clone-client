import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const backendOrigin = (
  process.env.INTERNAL_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  "http://localhost:4000"
)
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api$/i, "");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactCompiler: true,
  cacheComponents: true,
  partialPrefetching: true,
  cacheLife: {
    storefront: {
      stale: 300, // 5 min client router cache for instant route switching
      revalidate: 60, // 1 min stale-while-revalidate background refresh
      expire: 86400, // 1 day hard expiration
    },
    catalog: {
      stale: 300,
      revalidate: 120,
      expire: 86400,
    },
    staticContent: {
      stale: 3600,
      revalidate: 3600,
      expire: 604800,
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      ...(!isProd ? [{ protocol: "http" as const, hostname: "localhost" }] : []),
    ],
  },
  async headers() {
    const securityHeaders = [
      { key: "X-DNS-Prefetch-Control", value: "on" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=()",
      },
      ...(isProd
        ? [
            {
              key: "Strict-Transport-Security",
              value: "max-age=63072000; includeSubDomains; preload",
            },
          ]
        : []),
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      // Runs AFTER local Next.js Route Handlers (e.g. /api/revalidate), proxying all other API & upload calls cleanly
      afterFiles: [
        {
          source: "/api/:path*",
          destination: `${backendOrigin}/api/:path*`,
        },
        {
          source: "/uploads/:path*",
          destination: `${backendOrigin}/uploads/:path*`,
        },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/about", destination: "/page/about-us", permanent: true },
      { source: "/privacy", destination: "/page/privacy-policy", permanent: true },
      { source: "/returns", destination: "/page/happy-return", permanent: true },
      { source: "/terms", destination: "/page/terms-conditions-2", permanent: true },
    ];
  },
};

export default nextConfig;
