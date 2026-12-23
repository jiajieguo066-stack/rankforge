import { describe, expect, it } from "vitest";
import { buildCheckoutMetadata, createCheckoutSession, priceFor, stripeConfigured } from "@/lib/billing";
import { buildRobotsTxt, buildSitemapXml } from "@/lib/sitemap";
import type { Workspace } from "@/lib/types";

const workspace = {
  id: "ws_test",
  user_id: "usr_test",
  name: "Test",
  domain: "example.com",
  timezone: "UTC",
  locale: "en",
  currency: "EUR",
  cadence: "daily",
  plan: "trial",
  plan_status: "trialing",
  stripe_customer_id: null,
  tax_id: "DE123",
  vat_id: "DE123456789",
  billing_country: "DE",
  billing_name: "Test GmbH",
  billing_address: null,
  created_at: new Date().toISOString(),
} as Workspace;

describe("billing and sitemap", () => {
  it("prices monthly and annual plans in USD, EUR, and GBP", () => {
    expect(priceFor("monthly", "USD").chargeAmount).toBe(39);
    expect(priceFor("annual", "USD").chargeAmount).toBe(300);
    expect(priceFor("annual", "EUR").displayMonthly).toBe(23);
    expect(priceFor("monthly", "GBP").chargeAmount).toBe(31);
  });

  it("runs checkout in demo mode without Stripe keys and includes tax metadata", async () => {
    expect(stripeConfigured()).toBe(false);
    const session = await createCheckoutSession({
      workspace,
      interval: "annual",
      currency: "EUR",
      successUrl: "http://localhost:3000/app/billing?success=1",
      cancelUrl: "http://localhost:3000/pricing",
      taxId: "DE123",
      vatId: "DE123456789",
      billingCountry: "DE",
    });
    expect(session.mode).toBe("demo");
    expect(session.url).toContain("demo_upgrade=1");
    const metadata = buildCheckoutMetadata({
      workspace,
      interval: "annual",
      currency: "EUR",
      successUrl: "http://localhost:3000/app/billing",
      cancelUrl: "http://localhost:3000/pricing",
    });
    expect(metadata.vatId).toBe("DE123456789");
    expect(metadata.merchantOfRecordReady).toBe("true");
    expect(metadata.stripeTaxReady).toBeTruthy();
  });

  it("builds a sitemap with hreflang and published articles plus robots.txt", () => {
    const xml = buildSitemapXml([
      {
        slug: "best-vitamin-c-serum-for-sensitive-skin",
        published_at: "2026-10-01T00:00:00.000Z",
        updated_at: "2026-10-01T00:00:00.000Z",
        language: "en",
        status: "published",
      },
    ]);
    expect(xml).toContain("<urlset");
    expect(xml).toContain("hreflang=\"es\"");
    expect(xml).toContain("/blog/best-vitamin-c-serum-for-sensitive-skin");
    expect(xml).toContain("/pricing");
    const robots = buildRobotsTxt();
    expect(robots).toContain("Sitemap:");
    expect(robots).toContain("Disallow: /app");
  });
});
