import { ARTICLE_LANGUAGES } from "@/config/languages";
import { hashString } from "./utils";

export type DnaExtraction = {
  sourceUrl: string | null;
  niche: string;
  audience: string;
  tone: string;
  ctaRules: string;
  competitorKeywords: string[];
  language: string;
  sampleCopy: string;
};

const NICHE_HINTS: { match: RegExp; niche: string; audience: string }[] = [
  { match: /skin|serum|beauty|cosmetic|botanic/i, niche: "Clean botanical skincare", audience: "Ingredient-literate adults 25–44 seeking calm, effective routines" },
  { match: /dental|tooth|oral/i, niche: "Preventive oral care", audience: "Health-conscious households comparing dentist-grade products" },
  { match: /saas|software|api|cloud/i, niche: "B2B software", audience: "Operators and founders evaluating tools that save weekly hours" },
  { match: /fitness|gym|workout/i, niche: "Performance fitness", audience: "Busy professionals training 3–5 times per week" },
  { match: /finance|invest|tax/i, niche: "Personal finance", audience: "Earners who want clear, non-hype money guidance" },
  { match: /legal|law/i, niche: "Legal services", audience: "People facing a specific legal decision who need plain-language clarity" },
];

export function extractDna(input: { url?: string; sampleCopy?: string; language?: string }): DnaExtraction {
  const url = input.url?.trim() || null;
  const sample = (input.sampleCopy || "").trim();
  const haystack = `${url ?? ""} ${sample}`;
  const hint = NICHE_HINTS.find((h) => h.match.test(haystack));
  const host = url ? safeHost(url) : "your brand";
  const seed = hashString(haystack || "rankforge");
  const language = ARTICLE_LANGUAGES.some((l) => l.code === input.language) ? input.language! : "en";

  const niche = hint?.niche ?? `${titleCase(host.replace(/\..+$/, "").replace(/[-_]/g, " "))} expertise`;
  const audience =
    hint?.audience ??
    "Searchers who want trustworthy, specific answers before they buy or book";
  const toneOptions = [
    "Calm, precise, and editorial — short sentences, concrete nouns, no hype.",
    "Warm expert: confident, second-person, evidence-first, never salesy.",
    "Crisp operator voice: practical steps, named tradeoffs, zero filler.",
  ];
  const tone = toneOptions[seed % toneOptions.length];
  const ctaRules =
    "One primary CTA near the close. Invite the reader to the relevant product or consult page. Never interrupt the first 40% of the article. Prefer 'See the routine' over 'Buy now'.";
  const competitorKeywords = [
    `${niche.split(" ")[0].toLowerCase()} guide`,
    `best ${niche.split(" ")[0].toLowerCase()} 2026`,
    `${host} review`,
    `how to choose ${niche.split(" ")[0].toLowerCase()}`,
  ];

  return {
    sourceUrl: url,
    niche,
    audience,
    tone,
    ctaRules,
    competitorKeywords,
    language,
    sampleCopy:
      sample ||
      `${host} publishes practical, research-backed guidance. Readers should leave knowing exactly what to do next.`,
  };
}

function safeHost(url: string) {
  try {
    return new URL(url.startsWith("http") ? url : `https://${url}`).hostname.replace(/^www\./, "");
  } catch {
    return url.replace(/^https?:\/\//, "").split("/")[0] || "brand";
  }
}

function titleCase(s: string) {
  return s.replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function extractDnaFromUrl(url: string, language?: string): Promise<DnaExtraction> {
  const normalized = url.startsWith("http") ? url : `https://${url}`;
  let sample = "";
  try {
    const controller = new AbortController();
    const t = setTimeout(() => controller.abort(), 4000);
    const res = await fetch(normalized, {
      signal: controller.signal,
      headers: { "User-Agent": "RankForgeBot/1.0 (+https://rankforge.app)" },
    });
    clearTimeout(t);
    if (res.ok) {
      const html = await res.text();
      const title = html.match(/<title[^>]*>([^<]+)<\/title>/i)?.[1] ?? "";
      const desc = html.match(/<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)/i)?.[1] ?? "";
      const text = html
        .replace(/<script[\s\S]*?<\/script>/gi, " ")
        .replace(/<style[\s\S]*?<\/style>/gi, " ")
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .slice(0, 1200);
      sample = [title, desc, text].filter(Boolean).join(". ");
    }
  } catch {
    sample = "";
  }
  return extractDna({ url: normalized, sampleCopy: sample, language });
}
