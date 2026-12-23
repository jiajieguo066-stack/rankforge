import { withAuth, json } from "@/lib/api";
import { discoverKeywords } from "@/lib/keywords";
import { insertScoredKeyword, listKeywords } from "@/lib/queries";
import { getDna } from "@/lib/queries";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { seed?: string };
  const dna = getDna(auth.db, auth.workspace.id);
  const seed = body.seed || dna?.niche || auth.workspace.domain || "organic growth";
  const discovered = discoverKeywords(seed, dna?.language || "en", 10);
  const existing = new Set(listKeywords(auth.db, auth.workspace.id).map((k) => k.phrase.toLowerCase()));
  const inserted = [];
  for (const item of discovered) {
    if (existing.has(item.phrase.toLowerCase())) continue;
    inserted.push(
      insertScoredKeyword(auth.db, auth.workspace.id, item.phrase, {
        volume: item.volume,
        difficulty: item.difficulty,
        intent: item.intent,
        geo_potential: item.geoPotential,
        opportunity: item.opportunity,
        gsc_position: item.gscPosition,
        language: dna?.language || "en",
      }),
    );
  }
  return json({ discovered: inserted, keywords: listKeywords(auth.db, auth.workspace.id) });
}
