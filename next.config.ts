import type { NextConfig } from "next";

/**
 * STATIC_DEMO=1 builds a self-contained static copy (out/) for previewing without a server. See scripts/build-demo.sh.
 * The normal build (Vercel) is untouched.
 */
const demo = process.env.STATIC_DEMO === "1";

const nextConfig: NextConfig = {
  // The only About is Slide 2 on the home page. (A static export can't redirect: the preview build writes about.html itself,
  // see scripts/demo-postprocess.mjs.)
  ...(demo ? {} : { redirects: async () => [{ source: "/about", destination: "/#about", permanent: true }] }),
  images: demo ? { unoptimized: true } : { formats: ["image/avif", "image/webp"] },
  ...(demo ? { output: "export" as const, distDir: ".next-demo" } : {}),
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
