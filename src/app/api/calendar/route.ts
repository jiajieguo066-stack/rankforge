import { withAuth, json } from "@/lib/api";
import { listArticles, serializeArticle } from "@/lib/queries";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const articles = listArticles(auth.db, auth.workspace.id).map(serializeArticle);
  const pipeline = {
    queued: articles.filter((a) => a.status === "queued" || a.status === "draft"),
    writing: articles.filter((a) => a.status === "writing"),
    scheduled: articles.filter((a) => a.status === "scheduled"),
    published: articles.filter((a) => a.status === "published"),
  };
  return json({ cadence: auth.workspace.cadence, pipeline, articles });
}

export async function PUT(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { cadence?: string };
  if (body.cadence && ["daily", "every_other_day", "three_per_week"].includes(body.cadence)) {
    auth.db.prepare("UPDATE workspaces SET cadence = ? WHERE id = ?").run(body.cadence, auth.workspace.id);
  }
  return json({ cadence: body.cadence ?? auth.workspace.cadence });
}
