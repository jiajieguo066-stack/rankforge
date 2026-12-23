import type Database from "better-sqlite3";
import { brand } from "@/config/brand";
import { hashPassword } from "./auth";
import { CMS_PRESETS } from "./cms";
import { generateDeterministic } from "./generator";
import { insertScoredKeyword, persistGeneratedArticle } from "./queries";
import { nowUtc, uid } from "./utils";
import type { SearchIntent } from "./types";

const DEMO_USER_ID = "usr_demo_rankforge";
const DEMO_WS_ID = "ws_demo_meridian";

const KEYWORDS: {
  phrase: string;
  volume: number;
  difficulty: number;
  intent: SearchIntent;
  gsc?: number;
  impressions?: number;
  clicks?: number;
  status?: "discovered" | "queued" | "writing" | "published";
}[] = [
  { phrase: "best vitamin c serum for sensitive skin", volume: 2400, difficulty: 28, intent: "commercial", gsc: 11.2, impressions: 1860, clicks: 74, status: "published" },
  { phrase: "niacinamide vs vitamin c", volume: 1900, difficulty: 24, intent: "commercial", gsc: 9.4, impressions: 1420, clicks: 61, status: "published" },
  { phrase: "how to layer retinol and peptides", volume: 880, difficulty: 19, intent: "informational", gsc: 14.8, impressions: 960, clicks: 28, status: "published" },
  { phrase: "bakuchiol for sensitive skin", volume: 720, difficulty: 17, intent: "informational", status: "published" },
  { phrase: "ceramide moisturizer winter routine", volume: 640, difficulty: 21, intent: "informational", gsc: 12.1, impressions: 740, clicks: 22, status: "published" },
  { phrase: "hyaluronic acid vs glycerin", volume: 1100, difficulty: 26, intent: "commercial", status: "published" },
  { phrase: "fragrance free skincare routine", volume: 1600, difficulty: 31, intent: "commercial", gsc: 16.3, impressions: 1210, clicks: 33, status: "queued" },
  { phrase: "what is skin barrier repair", volume: 1300, difficulty: 22, intent: "informational", status: "published" },
  { phrase: "best sunscreen for rosacea", volume: 2100, difficulty: 34, intent: "commercial", gsc: 18.6, impressions: 1680, clicks: 29 },
  { phrase: "azelaic acid how to use", volume: 990, difficulty: 18, intent: "informational", gsc: 8.7, impressions: 870, clicks: 41 },
  { phrase: "slugging skincare method", volume: 1500, difficulty: 23, intent: "informational" },
  { phrase: "double cleansing oily skin", volume: 1700, difficulty: 27, intent: "informational", gsc: 13.5, impressions: 1100, clicks: 36 },
  { phrase: "peptide serum benefits", volume: 800, difficulty: 20, intent: "informational" },
  { phrase: "clean beauty vs clinical skincare", volume: 540, difficulty: 16, intent: "commercial" },
  { phrase: "how to patch test skincare", volume: 480, difficulty: 12, intent: "informational" },
  { phrase: "morning skincare routine order", volume: 2900, difficulty: 36, intent: "informational", gsc: 19.2, impressions: 2400, clicks: 48 },
  { phrase: "retinol purge how long", volume: 1200, difficulty: 25, intent: "informational" },
  { phrase: "best moisturizer for compromised barrier", volume: 760, difficulty: 22, intent: "commercial", status: "queued" },
  { phrase: "niacinamide side effects", volume: 1400, difficulty: 29, intent: "informational" },
  { phrase: "vitamin c serum oxidized", volume: 390, difficulty: 14, intent: "informational" },
  { phrase: "botanical oils for dry skin", volume: 610, difficulty: 18, intent: "commercial" },
  { phrase: "spf reapplication makeup", volume: 870, difficulty: 21, intent: "informational", gsc: 10.6, impressions: 690, clicks: 24 },
  { phrase: "gentle exfoliant for sensitive skin", volume: 1050, difficulty: 27, intent: "commercial" },
  { phrase: "skin cycling schedule", volume: 1800, difficulty: 24, intent: "informational" },
  { phrase: "meridian botanics review", volume: 210, difficulty: 8, intent: "navigational" },
  { phrase: "how to introduce actives slowly", volume: 430, difficulty: 15, intent: "informational" },
  { phrase: "best night routine for dehydration", volume: 690, difficulty: 20, intent: "commercial", status: "queued" },
  { phrase: "centella asiatica benefits", volume: 920, difficulty: 19, intent: "informational" },
];

const ARTICLE_SEEDS: { keyword: string; status: "published" | "scheduled" | "queued" | "writing"; daysAgo?: number; daysAhead?: number }[] = [
  { keyword: "best vitamin c serum for sensitive skin", status: "published", daysAgo: 62 },
  { keyword: "niacinamide vs vitamin c", status: "published", daysAgo: 54 },
  { keyword: "how to layer retinol and peptides", status: "published", daysAgo: 41 },
  { keyword: "bakuchiol for sensitive skin", status: "published", daysAgo: 33 },
  { keyword: "ceramide moisturizer winter routine", status: "published", daysAgo: 24 },
  { keyword: "hyaluronic acid vs glycerin", status: "published", daysAgo: 16 },
  { keyword: "what is skin barrier repair", status: "published", daysAgo: 7 },
  { keyword: "fragrance free skincare routine", status: "scheduled", daysAhead: 1 },
  { keyword: "best moisturizer for compromised barrier", status: "queued" },
  { keyword: "best night routine for dehydration", status: "writing" },
];

export function seedDatabase(db: Database.Database) {
  const existing = db.prepare("SELECT id FROM users WHERE id = ?").get(DEMO_USER_ID);
  if (existing) return;

  const created = nowUtc();
  const tx = db.transaction(() => {
    db.prepare("INSERT INTO users (id, email, password_hash, name, created_at) VALUES (?, ?, ?, ?, ?)").run(
      DEMO_USER_ID,
      brand.demo.email,
      hashPassword(brand.demo.password),
      "Demo Editor",
      created,
    );
    db.prepare(
      `INSERT INTO workspaces (id, user_id, name, domain, timezone, locale, currency, cadence, plan, plan_status, billing_country, billing_name, created_at)
       VALUES (?, ?, ?, ?, 'America/New_York', 'en', 'USD', 'daily', 'growth_annual', 'active', 'US', 'Meridian Botanics', ?)`,
    ).run(DEMO_WS_ID, DEMO_USER_ID, brand.demo.workspaceName, brand.demo.domain, created);

    db.prepare(
      `INSERT INTO brand_dna (workspace_id, source_url, niche, audience, tone, cta_rules, competitor_keywords, language, sample_copy, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, 'en', ?, ?)`,
    ).run(
      DEMO_WS_ID,
      `https://${brand.demo.domain}`,
      "Clean botanical skincare",
      "Ingredient-literate adults 25–44 with reactive or dehydrated skin who want calm, evidence-led routines.",
      "Calm, precise, and editorial — short sentences, concrete nouns, no hype.",
      "One primary CTA near the close. Invite the reader to the relevant routine page. Never interrupt the first 40% of the article.",
      JSON.stringify(["best clean vitamin c serum", "sensitive skin routine", "barrier repair moisturizer", "fragrance free spf"]),
      "Meridian Botanics formulates fragrance-free botanical skincare for reactive skin. Every guide should feel like a careful chemist explaining a routine to a friend.",
      created,
    );

    for (const kw of KEYWORDS) {
      insertScoredKeyword(db, DEMO_WS_ID, kw.phrase, {
        volume: kw.volume,
        difficulty: kw.difficulty,
        intent: kw.intent,
        gsc_position: kw.gsc ?? null,
        gsc_impressions: kw.impressions ?? null,
        gsc_clicks: kw.clicks ?? null,
        status: kw.status ?? "discovered",
        language: "en",
      });
    }

    const publishedSoFar: { title: string; slug: string }[] = [];
    for (const item of ARTICLE_SEEDS) {
      const keyword = db.prepare("SELECT * FROM keywords WHERE workspace_id = ? AND phrase = ?").get(DEMO_WS_ID, item.keyword) as
        | { id: string; phrase: string; language: string }
        | undefined;
      if (!keyword) continue;
      const generated = generateDeterministic({
        keyword: keyword.phrase,
        language: "en",
        dna: {
          niche: "Clean botanical skincare",
          audience: "Ingredient-literate adults 25–44 with reactive or dehydrated skin",
          tone: "Calm, precise, and editorial — short sentences, concrete nouns, no hype.",
          cta_rules: "One primary CTA near the close.",
          source_url: `https://${brand.demo.domain}`,
          language: "en",
        },
        existingArticles: publishedSoFar,
      });
      const publishedAt =
        item.status === "published" && item.daysAgo != null
          ? new Date(Date.now() - item.daysAgo * 86400000).toISOString()
          : null;
      const scheduledAt =
        item.status === "scheduled" && item.daysAhead != null
          ? new Date(Date.now() + item.daysAhead * 86400000).toISOString()
          : null;
      persistGeneratedArticle(db, DEMO_WS_ID, generated, {
        keywordId: keyword.id,
        status: item.status,
        publishedAt,
        scheduledAt,
      });
      if (item.status === "published") publishedSoFar.push({ title: generated.title, slug: generated.slug });
    }

    for (const preset of CMS_PRESETS) {
      db.prepare(
        `INSERT INTO cms_connectors (id, workspace_id, provider, config_json, enabled, last_test_at, last_test_status)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
      ).run(
        uid("cms"),
        DEMO_WS_ID,
        preset.provider,
        JSON.stringify(
          preset.provider === "wordpress"
            ? { siteUrl: `https://${brand.demo.domain}`, username: "editor", applicationPassword: "" }
            : preset.provider === "webhook"
              ? { url: "", secret: "" }
              : {},
        ),
        preset.provider === "wordpress" || preset.provider === "custom" ? 1 : 0,
        preset.provider === "wordpress" ? created : null,
        preset.provider === "wordpress" ? "validated" : null,
      );
    }

    const insertMetric = db.prepare(
      `INSERT INTO metrics_daily (workspace_id, date, clicks, impressions, avg_position, published_articles, backlinks, citations_aio, citations_gemini, citations_perplexity, citations_chatgpt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    );
    for (let i = 89; i >= 0; i--) {
      const date = new Date(Date.now() - i * 86400000).toISOString().slice(0, 10);
      const t = (89 - i) / 89;
      const clicks = Math.round(42 + t * 310 + Math.sin(i / 4) * 12);
      const impressions = Math.round(1800 + t * 9200 + Math.cos(i / 5) * 180);
      const avgPosition = Number((18.4 - t * 8.6 + Math.sin(i / 7) * 0.4).toFixed(1));
      const published = Math.min(7, Math.floor(t * 8));
      const backlinks = Math.round(6 + t * 28);
      insertMetric.run(
        DEMO_WS_ID,
        date,
        clicks,
        impressions,
        avgPosition,
        published,
        backlinks,
        Math.round(2 + t * 18),
        Math.round(1 + t * 14),
        Math.round(1 + t * 16),
        Math.round(t * 11),
      );
    }

    db.prepare(
      `INSERT INTO invoices (id, workspace_id, amount, currency, status, period_start, period_end, created_at)
       VALUES (?, ?, ?, 'USD', 'paid', ?, ?, ?)`,
    ).run(uid("inv"), DEMO_WS_ID, 30000, new Date(Date.now() - 40 * 86400000).toISOString(), new Date(Date.now() + 325 * 86400000).toISOString(), created);
    db.prepare(
      `INSERT INTO invoices (id, workspace_id, amount, currency, status, period_start, period_end, created_at)
       VALUES (?, ?, ?, 'USD', 'paid', ?, ?, ?)`,
    ).run(
      uid("inv"),
      DEMO_WS_ID,
      30000,
      new Date(Date.now() - 405 * 86400000).toISOString(),
      new Date(Date.now() - 40 * 86400000).toISOString(),
      new Date(Date.now() - 405 * 86400000).toISOString(),
    );
  });

  tx();
}

export const DEMO_IDS = { userId: DEMO_USER_ID, workspaceId: DEMO_WS_ID };
