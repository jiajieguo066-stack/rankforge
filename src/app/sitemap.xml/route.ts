import { getDb } from "@/lib/db";
import { buildSitemapXml } from "@/lib/sitemap";
import type { Article } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const db = getDb();
  const articles = db.prepare("SELECT slug, published_at, updated_at, language, status FROM articles WHERE status = 'published'").all() as Pick<
    Article,
    "slug" | "published_at" | "updated_at" | "language" | "status"
  >[];
  return new Response(buildSitemapXml(articles), {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
