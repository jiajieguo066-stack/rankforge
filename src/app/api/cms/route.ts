import { withAuth, json } from "@/lib/api";
import { listConnectors } from "@/lib/queries";
import { CMS_PRESETS } from "@/lib/cms";
import { nowUtc } from "@/lib/utils";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  return json({ presets: CMS_PRESETS, connectors: listConnectors(auth.db, auth.workspace.id) });
}

export async function PUT(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { id?: string; config?: Record<string, string>; enabled?: boolean };
  if (!body.id) return json({ error: "Connector id required" }, 400);
  const current = auth.db.prepare("SELECT * FROM cms_connectors WHERE id = ? AND workspace_id = ?").get(body.id, auth.workspace.id);
  if (!current) return json({ error: "Connector not found" }, 404);
  auth.db
    .prepare("UPDATE cms_connectors SET config_json = ?, enabled = ? WHERE id = ?")
    .run(JSON.stringify(body.config ?? {}), body.enabled ? 1 : 0, body.id);
  return json({ connectors: listConnectors(auth.db, auth.workspace.id), updatedAt: nowUtc() });
}
