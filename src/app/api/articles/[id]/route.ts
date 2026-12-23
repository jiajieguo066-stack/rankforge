import { withAuth, json, error } from "@/lib/api";
import { getArticle, serializeArticle } from "@/lib/queries";
import { markdownToHtml } from "@/lib/markdown";
import { nowUtc } from "@/lib/utils";
import { scoreArticle } from "@/lib/generator";
import { parseJson } from "@/lib/utils";

export const runtime = "nodejs";

export async function GET(_: Request, context: { params: Promise<{ id: string }> }) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const { id } = await context.params;
  const article = getArticle(auth.db, auth.workspace.id, id);
  if (!article) return error("Article not found.", 404);
  return json({ article: serializeArticle(article) });
}

export async function PUT(request: Request, context: { params: Promise<{ id: string }> }) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const { id } = await context.params;
  const article = getArticle(auth.db, auth.workspace.id, id);
  if (!article) return error("Article not found.", 404);
  const body = (await request.json().catch(() => ({}))) as Record<string, string>;
  const markdown = body.markdown ?? article.markdown;
  const title = body.title ?? article.title;
  const meta = body.meta_description ?? article.meta_description;
  const slug = body.slug ?? article.slug;
  const scores = scoreArticle({
    title,
    metaDescription: meta,
    markdown,
    faq: parseJson(article.faq_json, []),
    takeaways: parseJson(article.takeaways_json, []),
    internalLinks: parseJson(article.internal_links_json, []),
    keyword: title,
  });
  auth.db
    .prepare(
      `UPDATE articles SET title = ?, meta_description = ?, slug = ?, markdown = ?, html = ?, language = ?, hreflang = ?,
       seo_score = ?, geo_score = ?, readability_score = ?, score_breakdown_json = ?, updated_at = ? WHERE id = ?`,
    )
    .run(
      title,
      meta,
      slug,
      markdown,
      markdownToHtml(markdown),
      body.language ?? article.language,
      body.hreflang ?? article.hreflang,
      scores.seo,
      scores.geo,
      scores.readability,
      JSON.stringify(scores),
      nowUtc(),
      id,
    );
  return json({ article: serializeArticle(getArticle(auth.db, auth.workspace.id, id)!) });
}
