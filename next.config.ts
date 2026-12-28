import type { NextConfig } from "next";
import path from "path";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  turbopack: {
    // Pin the workspace root so parent-folder lockfiles can't confuse Turbopack.
    root: path.join(__dirname),
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      {
        source: "/services/infrastructure-monitoring",
        destination: "/services/ai-monitoring-maintenance",
        permanent: true,
      },
      // Retired industry pages that have a genuinely relevant successor. The other retired
      // industries return 410 Gone from src/proxy.ts instead of a soft-404 redirect.
      {
        source: "/industries/logistics",
        destination: "/services/inventory-management",
        permanent: true,
      },
      {
        source: "/industries/healthcare",
        destination: "/services/workflow-automation",
        permanent: true,
      },
      // Legacy URLs previously indexed by search engines
      {
        source: "/ai-agent-development",
        destination: "/services/ai-agent-development",
        permanent: true,
      },
      {
        source: "/web-development-company-india",
        destination: "/services/custom-software-development",
        permanent: true,
      },
      {
        source: "/industries/logistics-transportation",
        destination: "/services/inventory-management",
        permanent: true,
      },
      {
        source: "/industries/manufacturing-it-services",
        destination: "/industries/manufacturing",
        permanent: true,
      },
      {
        source: "/custom-crm-development",
        destination: "/services/crm-development",
        permanent: true,
      },
      {
        source: "/ecommerce-website-development",
        destination: "/industries/retail-ecommerce",
        permanent: true,
      },
      {
        source: "/ai-ml-development",
        destination: "/services/generative-ai-custom-llms",
        permanent: true,
      },
      {
        source: "/seo-services-india",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
