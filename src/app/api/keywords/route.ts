import { withAuth, json, error } from "@/lib/api";
import { insertScoredKeyword, listKeywords } from "@/lib/queries";
import { isNearPageOne } from "@/lib/keywords";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const url = new URL(request.url);
  const near = url.searchParams.get("nearPageOne") === "1";
  const q = (url.searchParams.get("q") || "").toLowerCase();
  const sort = url.searchParams.get("sort") || "opportunity";
  let rows = listKeywords(auth.db, auth.workspace.id);
  if (near) rows = rows.filter((k) => isNearPageOne(k.gsc_position));
  if (q) rows = rows.filter((k) => k.phrase.toLowerCase().includes(q));
  rows = [...rows].sort((a, b) => {
    if (sort === "volume") return b.volume - a.volume;
    if (sort === "difficulty") return a.difficulty - b.difficulty;
    if (sort === "geo") return b.geo_potential - a.geo_potential;
    return b.opportunity - a.opportunity;
  });
  return json({ keywords: rows });
}

export async function POST(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { phrase?: string; language?: string };
  if (!body.phrase?.trim()) return error("Keyword phrase is required.");
  const keyword = insertScoredKeyword(auth.db, auth.workspace.id, body.phrase.trim(), { language: body.language || "en" });
  return json({ keyword });
}
