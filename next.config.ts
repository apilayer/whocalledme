import type { NextConfig } from "next";
import { BASE_PATH } from "./lib/basePath";

/**
 * `basePath` lets the tool be served under a sub-path such as
 * /devtools/who-called-me. It's empty by default so local dev runs at the
 * root; the deployment sets NEXT_PUBLIC_BASE_PATH at build time.
 * Every client-side fetch and every public/ asset must be prefixed with it too
 * (see lib/assets.ts): Next applies basePath to routing and next/link only.
 */
const nextConfig: NextConfig = {
  basePath: BASE_PATH,
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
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
