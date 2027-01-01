import type { NextConfig } from "next";
import { IMAGE_HOSTS } from "./src/lib/images";

const isDev = process.env.NODE_ENV === "development";

/** What a page may load, and from where. Everything else is blocked. */
const CONTENT_POLICY = [
  "default-src 'self'",
  // Pages are built in advance, so their own small scripts can't carry one-time
  // codes. React needs "eval" while developing only.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  // blob: shows a photo while it uploads.
  `img-src 'self' blob: data: ${IMAGE_HOSTS.map((host) => `https://${host}`).join(" ")}`,
  `connect-src 'self'${isDev ? " ws:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const SECURITY_HEADERS = {
  "Content-Security-Policy": CONTENT_POLICY,
  // Browsers ignore this one on http://localhost.
  "Strict-Transport-Security": "max-age=31536000",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Passes /api to the server, so the site and server share one address and
  // login cookies work in every browser. Read when the site is built.
  async rewrites() {
    const api = process.env.API_ORIGIN;
    return api ? [{ source: "/api/:path*", destination: `${api}/api/:path*` }] : [];
  },
  // The server sets its own headers on /api.
  async headers() {
    const headers = Object.entries(SECURITY_HEADERS).map(([key, value]) => ({ key, value }));
    return [{ source: "/((?!api/).*)", headers }];
  },
  // The edit page's old address.
  async redirects() {
    return [{ source: "/my-listings/:id/edit", destination: "/studios/edit/:id", permanent: true }];
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  images: {
    remotePatterns: IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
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
