import type Database from "better-sqlite3";
import { generateArticle } from "./generator";
import { scoreKeyword } from "./keywords";
import { nowUtc, parseJson, uid } from "./utils";
import type { Article, BrandDna, CmsConnector, DailyMetric, GeneratedArticle, Invoice, Keyword } from "./types";

export function getDna(db: Database.Database, workspaceId: string) {
  return db.prepare("SELECT * FROM brand_dna WHERE workspace_id = ?").get(workspaceId) as BrandDna | undefined;
}

export function listKeywords(db: Database.Database, workspaceId: string) {
  return db.prepare("SELECT * FROM keywords WHERE workspace_id = ? ORDER BY opportunity DESC").all(workspaceId) as Keyword[];
}

export function listArticles(db: Database.Database, workspaceId: string) {
  return db.prepare("SELECT * FROM articles WHERE workspace_id = ? ORDER BY updated_at DESC").all(workspaceId) as Article[];
}

export function getArticle(db: Database.Database, workspaceId: string, id: string) {
  return db.prepare("SELECT * FROM articles WHERE workspace_id = ? AND id = ?").get(workspaceId, id) as Article | undefined;
}

export function listConnectors(db: Database.Database, workspaceId: string) {
  return db.prepare("SELECT * FROM cms_connectors WHERE workspace_id = ?").all(workspaceId) as CmsConnector[];
}

export function listMetrics(db: Database.Database, workspaceId: string) {
  return db.prepare("SELECT * FROM metrics_daily WHERE workspace_id = ? ORDER BY date ASC").all(workspaceId) as DailyMetric[];
}

export function listInvoices(db: Database.Database, workspaceId: string) {
  return db.prepare("SELECT * FROM invoices WHERE workspace_id = ? ORDER BY created_at DESC").all(workspaceId) as Invoice[];
}

export function persistGeneratedArticle(
  db: Database.Database,
  workspaceId: string,
  generated: GeneratedArticle,
  extras: { keywordId?: string | null; status: Article["status"]; scheduledAt?: string | null; publishedAt?: string | null },
) {
  const id = uid("art");
  const ts = nowUtc();
  db.prepare(
    `INSERT INTO articles (
      id, workspace_id, keyword_id, title, meta_description, slug, language, hreflang,
      outline_json, takeaways_json, faq_json, jsonld, internal_links_json, markdown, html,
      seo_score, geo_score, readability_score, score_breakdown_json, status, scheduled_at, published_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    id,
    workspaceId,
    extras.keywordId ?? null,
    generated.title,
    generated.metaDescription,
    generated.slug,
    generated.language,
    generated.hreflang,
    JSON.stringify(generated.outline),
    JSON.stringify(generated.takeaways),
    JSON.stringify(generated.faq),
    JSON.stringify(generated.jsonld),
    JSON.stringify(generated.internalLinks),
    generated.markdown,
    generated.html,
    generated.seoScore,
    generated.geoScore,
    generated.readabilityScore,
    JSON.stringify(generated.scoreBreakdown),
    extras.status,
    extras.scheduledAt ?? null,
    extras.publishedAt ?? null,
    ts,
    ts,
  );
  return getArticle(db, workspaceId, id)!;
}

export async function generateAndStoreArticle(
  db: Database.Database,
  workspaceId: string,
  keyword: Keyword,
  status: Article["status"] = "draft",
) {
  const dna = getDna(db, workspaceId);
  const existing = listArticles(db, workspaceId)
    .filter((a) => a.status === "published")
    .map((a) => ({ title: a.title, slug: a.slug }));
  const generated = await generateArticle({
    keyword: keyword.phrase,
    language: keyword.language || dna?.language || "en",
    dna,
    existingArticles: existing,
    intent: keyword.intent,
  });
  const article = persistGeneratedArticle(db, workspaceId, generated, {
    keywordId: keyword.id,
    status,
    publishedAt: status === "published" ? nowUtc() : null,
    scheduledAt: status === "scheduled" ? nowUtc() : null,
  });
  db.prepare("UPDATE keywords SET status = ? WHERE id = ?").run(status === "published" ? "published" : "writing", keyword.id);
  return article;
}

export function insertScoredKeyword(
  db: Database.Database,
  workspaceId: string,
  phrase: string,
  extras?: Partial<Keyword>,
) {
  const scored = scoreKeyword({
    phrase,
    volume: extras?.volume,
    difficulty: extras?.difficulty,
    intent: extras?.intent,
    gscPosition: extras?.gsc_position,
    gscImpressions: extras?.gsc_impressions,
    language: extras?.language,
  });
  const id = extras?.id ?? uid("kw");
  db.prepare(
    `INSERT INTO keywords (id, workspace_id, phrase, volume, difficulty, intent, geo_potential, opportunity, gsc_position, gsc_impressions, gsc_clicks, status, language, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
  ).run(
    id,
    workspaceId,
    scored.phrase,
    extras?.volume ?? scored.volume,
    extras?.difficulty ?? scored.difficulty,
    extras?.intent ?? scored.intent,
    extras?.geo_potential ?? scored.geoPotential,
    extras?.opportunity ?? scored.opportunity,
    extras?.gsc_position ?? scored.gscPosition,
    extras?.gsc_impressions ?? null,
    extras?.gsc_clicks ?? null,
    extras?.status ?? "discovered",
    extras?.language ?? "en",
    extras?.created_at ?? nowUtc(),
  );
  return db.prepare("SELECT * FROM keywords WHERE id = ?").get(id) as Keyword;
}

export function exportWorkspace(db: Database.Database, workspaceId: string, userId: string) {
  return {
    exportedAt: nowUtc(),
    user: db.prepare("SELECT id, email, name, created_at FROM users WHERE id = ?").get(userId),
    workspace: db.prepare("SELECT * FROM workspaces WHERE id = ?").get(workspaceId),
    dna: getDna(db, workspaceId),
    keywords: listKeywords(db, workspaceId),
    articles: listArticles(db, workspaceId),
    connectors: listConnectors(db, workspaceId),
    metrics: listMetrics(db, workspaceId),
    invoices: listInvoices(db, workspaceId),
  };
}

export function deleteWorkspace(db: Database.Database, workspaceId: string, userId: string) {
  const tx = db.transaction(() => {
    db.prepare("DELETE FROM workspaces WHERE id = ? AND user_id = ?").run(workspaceId, userId);
    db.prepare("DELETE FROM sessions WHERE user_id = ?").run(userId);
    db.prepare("DELETE FROM users WHERE id = ?").run(userId);
  });
  tx();
}

export function serializeArticle(article: Article) {
  return {
    ...article,
    outline: parseJson(article.outline_json, []),
    takeaways: parseJson(article.takeaways_json, []),
    faq: parseJson(article.faq_json, []),
    jsonld: parseJson(article.jsonld, {}),
    internalLinks: parseJson(article.internal_links_json, []),
    scoreBreakdown: parseJson(article.score_breakdown_json, {}),
  };
}
