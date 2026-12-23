import { withAuth } from "@/lib/api";
import { exportWorkspace } from "@/lib/queries";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const data = exportWorkspace(auth.db, auth.workspace.id, auth.user.id);
  return new Response(JSON.stringify(data, null, 2), {
    headers: {
      "Content-Type": "application/json",
      "Content-Disposition": `attachment; filename="rankforge-export.json"`,
    },
  });
}
