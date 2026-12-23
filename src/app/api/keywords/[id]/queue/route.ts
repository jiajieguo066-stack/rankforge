import { withAuth, json, error } from "@/lib/api";

export const runtime = "nodejs";

export async function POST(_: Request, context: { params: Promise<{ id: string }> }) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const { id } = await context.params;
  const keyword = auth.db.prepare("SELECT * FROM keywords WHERE id = ? AND workspace_id = ?").get(id, auth.workspace.id);
  if (!keyword) return error("Keyword not found.", 404);
  auth.db.prepare("UPDATE keywords SET status = 'queued' WHERE id = ?").run(id);
  return json({ ok: true });
}
