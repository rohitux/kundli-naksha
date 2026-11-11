import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: "/:path*", headers: [{ key: "X-Content-Type-Options", value: "nosniff" }, { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" }] }];
  },
  partialPrefetching: true,
  transpilePackages: ["@naksha/engine", "@naksha/core"],
  serverExternalPackages: [],
  // Place search reads this file at runtime; make sure hosts that bundle the server (Amplify) ship it.
  outputFileTracingIncludes: {
    "/api/places": ["./data/places.json"],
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
