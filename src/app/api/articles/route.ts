import { withAuth, json } from "@/lib/api";
import { listArticles, serializeArticle } from "@/lib/queries";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  return json({ articles: listArticles(auth.db, auth.workspace.id).map(serializeArticle) });
}
