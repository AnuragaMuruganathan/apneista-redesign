import type { NextConfig } from "next";

// Old Squarespace URLs → consolidated routes, so existing links and search results keep working.
const legacyRedirects: Array<[string, string]> = [
  ["/freediving", "/courses"],
  ["/freedivingcourses", "/courses"],
  ["/reviews-2", "/courses#level-1"],
  ["/reviews-2-1", "/courses#level-2"],
  ["/level-3", "/courses#level-3"],
  ["/masters", "/courses#masters"],
  ["/instructor-training", "/courses#instructor"],
  ["/advanced-training", "/training"],
  ["/training-group", "/training#training-group"],
  ["/boat-dives", "/training#boat-dives"],
  ["/yoga-for-freedivers", "/training#yoga"],
  ["/services-1", "/trips"],
  ["/new-page", "/trips#mantas"],
  ["/liberty-wreck", "/trips#liberty-wreck"],
  ["/freediving-live-aboard", "/trips#liveaboard"],
  ["/locatoin", "/#amed"],
  ["/book-now", "/?book=1"],
  ["/events/:slug+", "/events"],
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Files are pre-sized and compressed by scripts/optimize-images.mjs and served as-is,
    // so no request ever goes through (or counts against) Vercel Image Optimization.
    unoptimized: true,
  },
  async redirects() {
    return legacyRedirects.map(([source, destination]) => ({ source, destination, permanent: true }));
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
