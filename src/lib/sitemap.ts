import { brand } from "@/config/brand";
import { UI_LOCALES } from "@/config/languages";
import type { Article } from "./types";

export function publicPaths() {
  return ["/", "/pricing", "/privacy", "/terms", "/login", "/signup"];
}

export function localizedUrl(path: string, locale: string) {
  const base = brand.siteUrl.replace(/\/$/, "");
  if (locale === "en") return `${base}${path === "/" ? "" : path}` || base;
  if (path === "/") return `${base}/${locale}`;
  return `${base}/${locale}${path}`;
}

export function buildSitemapXml(articles: Pick<Article, "slug" | "published_at" | "updated_at" | "language" | "status">[]) {
  const urls: string[] = [];

  for (const path of publicPaths()) {
    const alternates = UI_LOCALES.map(
      (l) => `    <xhtml:link rel="alternate" hreflang="${l.hreflang}" href="${localizedUrl(path, l.code)}" />`,
    ).join("\n");
    urls.push(`  <url>
    <loc>${localizedUrl(path, "en")}</loc>
${alternates}
    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedUrl(path, "en")}" />
    <changefreq>${path === "/" ? "weekly" : "monthly"}</changefreq>
    <priority>${path === "/" ? "1.0" : "0.7"}</priority>
  </url>`);
  }

  for (const article of articles.filter((a) => a.status === "published")) {
    const loc = `${brand.siteUrl.replace(/\/$/, "")}/blog/${article.slug}`;
    urls.push(`  <url>
    <loc>${loc}</loc>
    <lastmod>${(article.published_at || article.updated_at || "").slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>`);
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
}

export function buildRobotsTxt() {
  const base = brand.siteUrl.replace(/\/$/, "");
  return `User-agent: *
Allow: /
Disallow: /app
Disallow: /api
Disallow: /login
Disallow: /signup

Sitemap: ${base}/sitemap.xml
`;
}
