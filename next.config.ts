import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = dirname(fileURLToPath(import.meta.url));
const workspaceRoot = resolve(projectRoot, "../..");

const nextConfig: NextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],
  turbopack: {
    root: workspaceRoot,
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.qrserver.com",
        pathname: "/v1/create-qr-code/**",
      },
    ],
  },
  async rewrites() {
    // Beagine app links (QR codes, texts) live on beagine.com but are served
    // by the Beagine API: specialist pages (/k), invite pages (/r) and the
    // "stop texts" page (/o). The address bar keeps showing beagine.com.
    const beagineApi = process.env.BEAGINE_API_ORIGIN || "https://beagine-mobile.onrender.com";
    return [
      { source: "/k/:slug", destination: `${beagineApi}/k/:slug` },
      { source: "/k/:slug/:rest*", destination: `${beagineApi}/k/:slug/:rest*` },
      { source: "/r/:code", destination: `${beagineApi}/r/:code` },
      { source: "/r/:code/:rest*", destination: `${beagineApi}/r/:code/:rest*` },
      { source: "/o/:token", destination: `${beagineApi}/o/:token` },
      {
        source: "/ingest/static/:path*",
        destination: "https://us-assets.i.posthog.com/static/:path*",
      },
      {
        source: "/ingest/array/:path*",
        destination: "https://us-assets.i.posthog.com/array/:path*",
      },
      {
        source: "/ingest/:path*",
        destination: "https://us.i.posthog.com/:path*",
      },
    ];
  },
  // This is required to support PostHog trailing slash API requests
  skipTrailingSlashRedirect: true,
  async headers() {
    if (process.env.NODE_ENV !== "development") return [];

    return [
      {
        source: "/images/products/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
        ],
      },
    ];
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
