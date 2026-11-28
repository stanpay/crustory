import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Content-Security-Policy",
    value: [
      "default-src 'self'",
      "base-uri 'self'",
      "object-src 'none'",
      "frame-ancestors 'self'",
      "form-action 'self' https://kauth.kakao.com",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.clarity.ms",
      "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net",
      "font-src 'self' data: https://cdn.jsdelivr.net",
      "img-src 'self' data: blob: https:",
      "connect-src 'self' https://www.clarity.ms https://*.clarity.ms https://www.google-analytics.com https://*.google-analytics.com https://www.googletagmanager.com https://kapi.kakao.com",
      "frame-src 'self' https://www.googletagmanager.com https://pf.kakao.com",
    ].join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Tailwind@turbopack 4.3.3은 CSS가 한 버전 늦게 나오는 버그가 있음 → 4.3.4+ 필수
  // 파일시스템 캐시가 오래된 globals.css chunk를 붙잡는 경우도 있어 dev에서는 끔
  experimental: {
    turbopackFileSystemCacheForDev: false,
  },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/meet-runie/story",
        destination: "/meet-runie",
        permanent: true,
      },
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.crustory.co.kr" }],
        destination: "https://crustory.co.kr/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
