import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import path from "node:path";
import { closeDb, resetDbForTests } from "@/lib/db";
import { brand } from "@/config/brand";

const cookieStore: Record<string, string> = {};

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: (name: string) => (cookieStore[name] ? { value: cookieStore[name] } : undefined),
    set: (name: string, value: string) => {
      cookieStore[name] = value;
    },
  }),
  headers: async () => ({
    get: () => null,
  }),
}));

describe("API routes", () => {
  beforeAll(() => {
    resetDbForTests(path.join(process.cwd(), "data", "vitest-api.db"));
  });

  afterAll(() => {
    closeDb();
  });

  it("reports health and seeded counts", async () => {
    const { GET } = await import("@/app/api/health/route");
    const res = await GET();
    const data = await res.json();
    expect(data.ok).toBe(true);
    expect(data.articles).toBeGreaterThanOrEqual(8);
  });

  it("opens a demo session and returns workspace data", async () => {
    const demo = await import("@/app/api/auth/demo/route");
    const loginRes = await demo.POST();
    const setCookie = loginRes.headers.get("set-cookie") || "";
    const token = setCookie.split(";")[0]?.split("=")[1];
    expect(token).toBeTruthy();
    cookieStore.rf_session = token!;

    const me = await import("@/app/api/auth/me/route");
    const meRes = await me.GET();
    const meData = await meRes.json();
    expect(meData.user.email).toBe(brand.demo.email);
    expect(meData.workspace.name).toBe(brand.demo.workspaceName);

    const keywords = await import("@/app/api/keywords/route");
    const kwRes = await keywords.GET(new Request("http://localhost:3000/api/keywords?nearPageOne=1"));
    const kwData = await kwRes.json();
    expect(kwData.keywords.length).toBeGreaterThan(0);
    expect(kwData.keywords.every((k: { gsc_position: number }) => k.gsc_position >= 8 && k.gsc_position <= 20)).toBe(true);

    const articles = await import("@/app/api/articles/route");
    const artRes = await articles.GET();
    const artData = await artRes.json();
    expect(artData.articles.length).toBeGreaterThanOrEqual(8);

    const generate = await import("@/app/api/articles/generate/route");
    const genRes = await generate.POST(
      new Request("http://localhost:3000/api/articles/generate", {
        method: "POST",
        body: JSON.stringify({ phrase: "centella asiatica benefits", language: "fr" }),
      }),
    );
    const genData = await genRes.json();
    expect(genData.article.title).toBeTruthy();
    expect(genData.article.language).toBe("fr");
    expect(genData.article.markdown.length).toBeGreaterThan(400);

    const analytics = await import("@/app/api/analytics/route");
    const anRes = await analytics.GET();
    const anData = await anRes.json();
    expect(anData.metrics.length).toBe(90);
    expect(anData.summary.citations.perplexity).toBeGreaterThan(0);

    const billing = await import("@/app/api/billing/checkout/route");
    const billRes = await billing.POST(
      new Request("http://localhost:3000/api/billing/checkout", {
        method: "POST",
        body: JSON.stringify({ interval: "annual", currency: "GBP", vatId: "GB123", billingCountry: "GB" }),
      }),
    );
    const billData = await billRes.json();
    expect(billData.mode).toBe("demo");
    expect(billData.metadata.currency).toBe("GBP");

    const sitemap = await import("@/app/sitemap.xml/route");
    const mapRes = await sitemap.GET();
    const xml = await mapRes.text();
    expect(xml).toContain("<urlset");
    expect(xml).toContain("/blog/");
  });

  it("analyzes a domain without auth", async () => {
    const analyze = await import("@/app/api/analyze/route");
    const res = await analyze.POST(
      new Request("http://localhost:3000/api/analyze", {
        method: "POST",
        body: JSON.stringify({ url: "https://meridianbotanics.com" }),
      }),
    );
    const data = await res.json();
    expect(data.opportunityScore).toBeGreaterThan(50);
    expect(data.keywords.length).toBeGreaterThan(3);
  });
});
