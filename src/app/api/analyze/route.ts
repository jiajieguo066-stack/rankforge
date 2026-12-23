import { json, error } from "@/lib/api";
import { extractDnaFromUrl } from "@/lib/dna";
import { discoverKeywords } from "@/lib/keywords";
import { hashString } from "@/lib/utils";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { url?: string };
  if (!body.url?.trim()) return error("Enter a domain or URL.");
  const dna = await extractDnaFromUrl(body.url);
  const keywords = discoverKeywords(dna.niche, dna.language, 8);
  const seed = hashString(body.url.toLowerCase());
  return json({
    domain: dna.sourceUrl,
    niche: dna.niche,
    audience: dna.audience,
    opportunityScore: 62 + (seed % 28),
    geoReadiness: 54 + (seed % 33),
    estimatedMonthlyClicks: 800 + (seed % 4200),
    keywords,
    plan: [
      "Extract Blog DNA and lock tone, audience, and CTA rules.",
      "Queue the eight highest-opportunity keywords, including near-page-1 queries.",
      "Publish on a daily cadence for 90 days and measure Search Console plus AI citations.",
    ],
  });
}
