import type { NextConfig } from "next";

// English is served at "/" (the original canonical URL) from the app/[lang] route.
const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/", destination: "/en" },
      { source: "/opengraph-image", destination: "/en/opengraph-image" },
    ];
  },
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      // Next.js generates the English share image URL under /en; serve it directly so link previews avoid a redirect.
      {
        source: "/en/:path((?!opengraph-image).*)",
        destination: "/:path",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
