import { withAuth, json, error } from "@/lib/api";
import { generateAndStoreArticle, listKeywords, serializeArticle } from "@/lib/queries";
import type { Keyword } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { keywordId?: string; phrase?: string; language?: string };
  let keyword: Keyword | undefined;
  if (body.keywordId) {
    keyword = auth.db.prepare("SELECT * FROM keywords WHERE id = ? AND workspace_id = ?").get(body.keywordId, auth.workspace.id) as
      | Keyword
      | undefined;
  } else if (body.phrase) {
    const { insertScoredKeyword } = await import("@/lib/queries");
    keyword = insertScoredKeyword(auth.db, auth.workspace.id, body.phrase, { language: body.language || "en" });
  } else {
    keyword = listKeywords(auth.db, auth.workspace.id).find((k) => k.status === "queued" || k.status === "discovered");
  }
  if (!keyword) return error("No keyword available to write.");
  if (body.language) {
    auth.db.prepare("UPDATE keywords SET language = ? WHERE id = ?").run(body.language, keyword.id);
    keyword = { ...keyword, language: body.language };
  }
  const article = await generateAndStoreArticle(auth.db, auth.workspace.id, keyword, "draft");
  return json({ article: serializeArticle(article) });
}
