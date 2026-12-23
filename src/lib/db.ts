import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { seedDatabase } from "./seed";

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  name TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS workspaces (
  id TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  domain TEXT,
  timezone TEXT NOT NULL DEFAULT 'UTC',
  locale TEXT NOT NULL DEFAULT 'en',
  currency TEXT NOT NULL DEFAULT 'USD',
  cadence TEXT NOT NULL DEFAULT 'daily',
  plan TEXT NOT NULL DEFAULT 'trial',
  plan_status TEXT NOT NULL DEFAULT 'trialing',
  stripe_customer_id TEXT,
  tax_id TEXT,
  vat_id TEXT,
  billing_country TEXT,
  billing_name TEXT,
  billing_address TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS brand_dna (
  workspace_id TEXT PRIMARY KEY REFERENCES workspaces(id) ON DELETE CASCADE,
  source_url TEXT,
  niche TEXT,
  audience TEXT,
  tone TEXT,
  cta_rules TEXT,
  competitor_keywords TEXT NOT NULL DEFAULT '[]',
  language TEXT NOT NULL DEFAULT 'en',
  sample_copy TEXT,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS keywords (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  phrase TEXT NOT NULL,
  volume INTEGER NOT NULL,
  difficulty INTEGER NOT NULL,
  intent TEXT NOT NULL,
  geo_potential INTEGER NOT NULL,
  opportunity INTEGER NOT NULL,
  gsc_position REAL,
  gsc_impressions INTEGER,
  gsc_clicks INTEGER,
  status TEXT NOT NULL DEFAULT 'discovered',
  language TEXT NOT NULL DEFAULT 'en',
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS articles (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  keyword_id TEXT,
  title TEXT NOT NULL,
  meta_description TEXT NOT NULL,
  slug TEXT NOT NULL,
  language TEXT NOT NULL DEFAULT 'en',
  hreflang TEXT NOT NULL DEFAULT 'en',
  outline_json TEXT NOT NULL,
  takeaways_json TEXT NOT NULL,
  faq_json TEXT NOT NULL,
  jsonld TEXT NOT NULL,
  internal_links_json TEXT NOT NULL,
  markdown TEXT NOT NULL,
  html TEXT NOT NULL,
  seo_score INTEGER NOT NULL,
  geo_score INTEGER NOT NULL,
  readability_score INTEGER NOT NULL,
  score_breakdown_json TEXT NOT NULL,
  status TEXT NOT NULL,
  scheduled_at TEXT,
  published_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS cms_connectors (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  provider TEXT NOT NULL,
  config_json TEXT NOT NULL DEFAULT '{}',
  enabled INTEGER NOT NULL DEFAULT 0,
  last_test_at TEXT,
  last_test_status TEXT
);

CREATE TABLE IF NOT EXISTS metrics_daily (
  workspace_id TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  date TEXT NOT NULL,
  clicks INTEGER NOT NULL,
  impressions INTEGER NOT NULL,
  avg_position REAL NOT NULL,
  published_articles INTEGER NOT NULL,
  backlinks INTEGER NOT NULL,
  citations_aio INTEGER NOT NULL,
  citations_gemini INTEGER NOT NULL,
  citations_perplexity INTEGER NOT NULL,
  citations_chatgpt INTEGER NOT NULL,
  PRIMARY KEY (workspace_id, date)
);

CREATE TABLE IF NOT EXISTS invoices (
  id TEXT PRIMARY KEY,
  workspace_id TEXT NOT NULL REFERENCES workspaces(id) ON DELETE CASCADE,
  amount INTEGER NOT NULL,
  currency TEXT NOT NULL,
  status TEXT NOT NULL,
  period_start TEXT NOT NULL,
  period_end TEXT NOT NULL,
  created_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_keywords_ws ON keywords(workspace_id);
CREATE INDEX IF NOT EXISTS idx_articles_ws ON articles(workspace_id);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_workspaces_user ON workspaces(user_id);
`;

type GlobalDb = typeof globalThis & { __rankforgeDb?: Database.Database };

export function databasePath() {
  if (process.env.DATABASE_PATH) return process.env.DATABASE_PATH;
  return path.join(process.cwd(), "data", "rankforge.db");
}

export function openDatabase(filePath = databasePath()): Database.Database {
  if (filePath !== ":memory:") {
    fs.mkdirSync(path.dirname(filePath), { recursive: true });
  }
  const db = new Database(filePath);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(SCHEMA);
  return db;
}

export function getDb(): Database.Database {
  const g = globalThis as GlobalDb;
  if (!g.__rankforgeDb) {
    g.__rankforgeDb = openDatabase();
    seedDatabase(g.__rankforgeDb);
  }
  return g.__rankforgeDb;
}

export function resetDbForTests(filePath: string) {
  const g = globalThis as GlobalDb;
  if (g.__rankforgeDb) {
    g.__rankforgeDb.close();
    g.__rankforgeDb = undefined;
  }
  if (filePath !== ":memory:" && fs.existsSync(filePath)) fs.unlinkSync(filePath);
  process.env.DATABASE_PATH = filePath;
  g.__rankforgeDb = openDatabase(filePath);
  seedDatabase(g.__rankforgeDb);
  return g.__rankforgeDb;
}

export function closeDb() {
  const g = globalThis as GlobalDb;
  if (g.__rankforgeDb) {
    g.__rankforgeDb.close();
    g.__rankforgeDb = undefined;
  }
}
