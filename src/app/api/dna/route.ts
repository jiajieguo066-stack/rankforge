import { withAuth, json, error } from "@/lib/api";
import { getDna } from "@/lib/queries";
import { nowUtc } from "@/lib/utils";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  return json({ dna: getDna(auth.db, auth.workspace.id) });
}

export async function PUT(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  const current = getDna(auth.db, auth.workspace.id);
  if (!current) return error("Brand DNA is missing.", 404);
  auth.db
    .prepare(
      `UPDATE brand_dna SET source_url = ?, niche = ?, audience = ?, tone = ?, cta_rules = ?, competitor_keywords = ?, language = ?, sample_copy = ?, updated_at = ?
       WHERE workspace_id = ?`,
    )
    .run(
      (body.sourceUrl as string) ?? current.source_url,
      (body.niche as string) ?? current.niche,
      (body.audience as string) ?? current.audience,
      (body.tone as string) ?? current.tone,
      (body.ctaRules as string) ?? current.cta_rules,
      JSON.stringify(body.competitorKeywords ?? JSON.parse(current.competitor_keywords || "[]")),
      (body.language as string) ?? current.language,
      (body.sampleCopy as string) ?? current.sample_copy,
      nowUtc(),
      auth.workspace.id,
    );
  return json({ dna: getDna(auth.db, auth.workspace.id) });
}
