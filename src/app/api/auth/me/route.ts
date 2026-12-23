import { requireAuth } from "@/lib/auth";
import { error, json } from "@/lib/api";
import { getDna } from "@/lib/queries";

export const runtime = "nodejs";

export async function GET() {
  const auth = await requireAuth();
  if (!auth) return error("Unauthorized", 401);
  return json({
    user: auth.user,
    workspace: auth.workspace,
    dna: getDna(auth.db, auth.workspace.id) ?? null,
  });
}
