import { withAuth, json, error } from "@/lib/api";
import { generateAndStoreArticle, listKeywords, serializeArticle } from "@/lib/queries";
import { nextSlot } from "@/lib/calendar";
import { nowUtc } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const keyword =
    listKeywords(auth.db, auth.workspace.id).find((k) => k.status === "queued") ||
    listKeywords(auth.db, auth.workspace.id).find((k) => k.status === "discovered");
  if (!keyword) return error("Queue a keyword first.");
  auth.db.prepare("UPDATE keywords SET status = 'writing' WHERE id = ?").run(keyword.id);
  const article = await generateAndStoreArticle(auth.db, auth.workspace.id, keyword, "writing");
  const scheduledAt = nextSlot(nowUtc(), auth.workspace.cadence, 1);
  auth.db.prepare("UPDATE articles SET status = 'scheduled', scheduled_at = ?, updated_at = ? WHERE id = ?").run(
    scheduledAt,
    nowUtc(),
    article.id,
  );
  const updated = auth.db.prepare("SELECT * FROM articles WHERE id = ?").get(article.id);
  return json({ article: serializeArticle(updated as typeof article) });
}
