import { withAuth, json, error } from "@/lib/api";
import { getArticle, serializeArticle } from "@/lib/queries";
import { nowUtc } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(_: Request, context: { params: Promise<{ id: string }> }) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const { id } = await context.params;
  const article = getArticle(auth.db, auth.workspace.id, id);
  if (!article) return error("Article not found.", 404);
  const ts = nowUtc();
  auth.db.prepare("UPDATE articles SET status = 'published', published_at = ?, updated_at = ? WHERE id = ?").run(ts, ts, id);
  if (article.keyword_id) auth.db.prepare("UPDATE keywords SET status = 'published' WHERE id = ?").run(article.keyword_id);
  return json({ article: serializeArticle(getArticle(auth.db, auth.workspace.id, id)!) });
}
