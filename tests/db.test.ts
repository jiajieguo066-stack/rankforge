import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { closeDb, getDb, resetDbForTests } from "@/lib/db";
import { DEMO_IDS } from "@/lib/seed";
import { listArticles, listKeywords, listMetrics } from "@/lib/queries";
import path from "node:path";

const dbPath = path.join(process.cwd(), "data", "vitest-db.db");

describe("sqlite persistence and seed", () => {
  beforeAll(() => {
    resetDbForTests(dbPath);
  });

  afterAll(() => {
    closeDb();
  });

  it("seeds demo DNA, keywords, articles, metrics, and connectors", () => {
    const db = getDb();
    const dna = db.prepare("SELECT * FROM brand_dna WHERE workspace_id = ?").get(DEMO_IDS.workspaceId) as { niche: string };
    expect(dna.niche).toMatch(/skincare/i);
    expect(listKeywords(db, DEMO_IDS.workspaceId).length).toBeGreaterThanOrEqual(25);
    expect(listArticles(db, DEMO_IDS.workspaceId).length).toBeGreaterThanOrEqual(8);
    expect(listMetrics(db, DEMO_IDS.workspaceId).length).toBe(90);
    const connectors = db.prepare("SELECT COUNT(*) as n FROM cms_connectors WHERE workspace_id = ?").get(DEMO_IDS.workspaceId) as { n: number };
    expect(connectors.n).toBeGreaterThanOrEqual(6);
  });

  it("stores timestamps as UTC ISO strings", () => {
    const db = getDb();
    const row = db.prepare("SELECT created_at FROM workspaces WHERE id = ?").get(DEMO_IDS.workspaceId) as { created_at: string };
    expect(row.created_at).toMatch(/Z$/);
    expect(Number.isNaN(Date.parse(row.created_at))).toBe(false);
  });
});
