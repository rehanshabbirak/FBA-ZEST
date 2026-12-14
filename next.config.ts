import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
  images: {
    // AVIF first (25-40% smaller than WebP for photographic content); the
    // optimizer caches encoded variants, so the cost is paid once per size.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/**" },
    ],
  },
  // Old WordPress URLs still reported as 404 in Search Console.
  async redirects() {
    const map: [string, string][] = [
      ["/home", "/"],
      ["/about-3", "/about"],
      ["/contact-2", "/contact"],
      ["/connect-with-us", "/contact"],
      ["/services-2", "/services"],
      ["/dtc-growth", "/services"],
      ["/testimonials", "/case-studies"],
      ["/faq", "/#faq"],
      ["/insights", "/blogs"],
      [
        "/blogs/the-complete-guide-to-scaling-your-amazon-brand-in-2024",
        "/blogs/the-complete-guide-to-scaling-your-amazon-brand-in-2026",
      ],
      ["/blogs/brand-registry-benefits-you-can-t-ignore", "/services/brand-management"],
      [
        "/blogs/amazon-ppc-strategy-how-to-build-a-scalable-advertising-system-that-actually-drives-growth",
        "/blogs/7-amazon-ppc-strategies-that-actually-work-in-2026",
      ],
      ["/unlocking-e-commerce-growth-for-multi-channel-brands", "/services/marketplace-expansion"],
      ["/scaling-profitably-insights-for-e-commerce-growth", "/blogs"],
      ["/scaling-profitably-insights-for-e-commerce-growth/feed", "/blogs"],
    ];
    return [
      // Serve the site only on fbazest.com so Google doesn't index www duplicates.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.fbazest.com" }],
        destination: "https://fbazest.com/:path*",
        permanent: true,
      },
      ...map.map(([source, destination]) => ({ source, destination, permanent: true })),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
      {
        // Immutable cache for the self-hosted hero video; its filename never
        // changes, so a year-long TTL only risks staleness if the file is
        // replaced in place.
        source: "/videos/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
        ],
      },
    ];
  },
};

export default nextConfig;
