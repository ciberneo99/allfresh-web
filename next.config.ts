import type { NextConfig } from "next";
import { redirects, securityHeaders } from "./hosting-rules.mjs";

const isDev = process.env.NODE_ENV !== "production";
const indexable = process.env.NEXT_PUBLIC_SITE_INDEXABLE === "true";
/** Plain HTML export for shared hosting: see scripts/hostinger-zip.mjs. */
const isStatic = process.env.STATIC_EXPORT === "true";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Tailwind v4 wiring from the project scaffold.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // A static export cannot set headers or redirects; the zip script writes
  // the same rules to .htaccess instead.
  ...(isStatic
    ? { output: "export" as const, images: { unoptimized: true } }
    : {
        async headers() {
          return [{ source: "/:path*", headers: securityHeaders({ isDev, indexable }) }];
        },
        async redirects() {
          return redirects;
        },
      }),
};

export default nextConfig;
