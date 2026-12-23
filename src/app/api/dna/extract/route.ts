import { withAuth, json, error } from "@/lib/api";
import { extractDna, extractDnaFromUrl } from "@/lib/dna";
import { nowUtc } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { url?: string; sampleCopy?: string; language?: string };
  if (!body.url && !body.sampleCopy) return error("Provide a website URL or sample copy.");
  const extracted = body.url ? await extractDnaFromUrl(body.url, body.language) : extractDna(body);
  auth.db
    .prepare(
      `UPDATE brand_dna SET source_url = ?, niche = ?, audience = ?, tone = ?, cta_rules = ?, competitor_keywords = ?, language = ?, sample_copy = ?, updated_at = ?
       WHERE workspace_id = ?`,
    )
    .run(
      extracted.sourceUrl,
      extracted.niche,
      extracted.audience,
      extracted.tone,
      extracted.ctaRules,
      JSON.stringify(extracted.competitorKeywords),
      extracted.language,
      extracted.sampleCopy,
      nowUtc(),
      auth.workspace.id,
    );
  if (extracted.sourceUrl) {
    try {
      const host = new URL(extracted.sourceUrl).hostname.replace(/^www\./, "");
      auth.db.prepare("UPDATE workspaces SET domain = ? WHERE id = ?").run(host, auth.workspace.id);
    } catch {
      // ignore invalid URLs
    }
  }
  return json({ dna: extracted });
}
