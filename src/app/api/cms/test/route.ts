import { withAuth, json, error } from "@/lib/api";
import { testConnector } from "@/lib/cms";
import { listArticles } from "@/lib/queries";
import { nowUtc, parseJson } from "@/lib/utils";
import type { CmsConnector } from "@/lib/types";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { id?: string };
  if (!body.id) return error("Connector id required.");
  const connector = auth.db.prepare("SELECT * FROM cms_connectors WHERE id = ? AND workspace_id = ?").get(body.id, auth.workspace.id) as
    | CmsConnector
    | undefined;
  if (!connector) return error("Connector not found.", 404);
  const article = listArticles(auth.db, auth.workspace.id).find((a) => a.status === "published");
  const result = await testConnector(connector.provider, parseJson(connector.config_json, {}), article);
  auth.db
    .prepare("UPDATE cms_connectors SET last_test_at = ?, last_test_status = ? WHERE id = ?")
    .run(nowUtc(), result.status, connector.id);
  return json(result);
}
