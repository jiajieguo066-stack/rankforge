import { clamp, hashString, seededRandom } from "./utils";
import type { SearchIntent } from "./types";

export type KeywordScoreInput = {
  phrase: string;
  volume?: number;
  difficulty?: number;
  intent?: SearchIntent;
  gscPosition?: number | null;
  gscImpressions?: number | null;
  language?: string;
};

export type KeywordScore = {
  phrase: string;
  volume: number;
  difficulty: number;
  intent: SearchIntent;
  geoPotential: number;
  opportunity: number;
  gscPosition: number | null;
  nearPageOne: boolean;
};

const INTENTS: SearchIntent[] = ["informational", "commercial", "transactional", "navigational"];

export function inferIntent(phrase: string): SearchIntent {
  const p = phrase.toLowerCase();
  if (/\b(buy|price|discount|order|shop|coupon)\b/.test(p)) return "transactional";
  if (/\b(best|vs|review|compare|top|alternative)\b/.test(p)) return "commercial";
  if (/\b(login|sign in|official|website)\b/.test(p)) return "navigational";
  return "informational";
}

export function scoreKeyword(input: KeywordScoreInput): KeywordScore {
  const phrase = input.phrase.trim();
  const rng = seededRandom(hashString(phrase.toLowerCase()));
  const volume = input.volume ?? Math.round(80 + rng() * 4200);
  const difficulty = clamp(input.difficulty ?? Math.round(8 + rng() * 72), 0, 100);
  const intent = input.intent ?? inferIntent(phrase);
  const words = phrase.split(/\s+/).length;
  const questionBoost = /^(how|what|why|when|which|can|does|is)\b/i.test(phrase) ? 14 : 0;
  const longTailBoost = words >= 4 ? 10 : words === 3 ? 5 : 0;
  const intentBoost = intent === "informational" ? 8 : intent === "commercial" ? 6 : 2;
  const geoPotential = clamp(
    Math.round(42 + questionBoost + longTailBoost + intentBoost + (100 - difficulty) * 0.18 + rng() * 8),
    1,
    100,
  );

  const volumeScore = clamp(Math.log10(Math.max(volume, 10)) * 11, 6, 26);
  const easeScore = (100 - difficulty) * 0.27;
  const geoScore = geoPotential * 0.12;
  const gscBoost =
    input.gscPosition && input.gscPosition >= 8 && input.gscPosition <= 20
      ? 8 + (20 - input.gscPosition) * 0.35
      : input.gscPosition && input.gscPosition < 8
        ? 3
        : 0;
  const opportunity = clamp(Math.round(volumeScore + easeScore + geoScore + gscBoost), 1, 99);
  const gscPosition = input.gscPosition ?? null;

  return {
    phrase,
    volume,
    difficulty,
    intent,
    geoPotential,
    opportunity,
    gscPosition,
    nearPageOne: gscPosition !== null && gscPosition >= 8 && gscPosition <= 20,
  };
}

export function discoverKeywords(seed: string, language = "en", count = 12): KeywordScore[] {
  const base = seed.trim() || "organic growth";
  const modifiers = [
    `best ${base}`,
    `${base} guide`,
    `how to ${base}`,
    `${base} for beginners`,
    `${base} vs alternatives`,
    `${base} 2026`,
    `what is ${base}`,
    `${base} benefits`,
    `${base} routine`,
    `${base} mistakes`,
    `affordable ${base}`,
    `${base} checklist`,
    `${base} for sensitive skin`,
    `does ${base} work`,
    `${base} ingredients`,
    `${base} reviews`,
  ];
  const unique = Array.from(new Set([base, ...modifiers])).slice(0, count);
  return unique
    .map((phrase, i) => {
      const rng = seededRandom(hashString(`${phrase}:${language}:${i}`));
      const gscPosition = i % 5 === 0 ? Number((8 + rng() * 12).toFixed(1)) : i % 7 === 0 ? Number((2 + rng() * 5).toFixed(1)) : null;
      return scoreKeyword({
        phrase,
        language,
        gscPosition,
        gscImpressions: gscPosition ? Math.round(200 + rng() * 2400) : null,
      });
    })
    .sort((a, b) => b.opportunity - a.opportunity);
}

export function isNearPageOne(position: number | null | undefined) {
  return position != null && position >= 8 && position <= 20;
}

export { INTENTS };
