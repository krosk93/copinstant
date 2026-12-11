import type { NextConfig } from "next";

const isStaticExport = process.env.STATIC_EXPORT === "true";
const basePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim() || undefined;

const nextConfig: NextConfig = {
  output: isStaticExport ? "export" : "standalone",
  basePath,
  assetPrefix: basePath,
  trailingSlash: isStaticExport,
  images: {
    unoptimized: isStaticExport,
  },
  experimental: {
    globalNotFound: true,
  },
  ...(isStaticExport
    ? {}
    : {
        async redirects() {
          return [{ source: "/", destination: "/es", permanent: false }];
        },
      }),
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
