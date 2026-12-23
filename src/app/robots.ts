import { buildRobotsTxt } from "@/lib/sitemap";

export default function robots() {
  // Next.js robots.ts expects a MetadataRoute object; we also expose a text builder for tests.
  const text = buildRobotsTxt();
  const sitemap = text.match(/Sitemap: (.+)/)?.[1];
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/app", "/api", "/login", "/signup"] },
    sitemap,
  };
}
