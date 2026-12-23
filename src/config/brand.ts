/**
 * RankForge brand & commercial configuration.
 * Rename the product, change pricing, or swap support contacts here — every
 * surface (marketing, app, emails, metadata, Stripe descriptors) reads from this file.
 */

export const brand = {
  name: "RankForge",
  legalName: "RankForge, Inc.",
  shortName: "RankForge",
  tagline: "Automated SEO & GEO that compounds.",
  description:
    "RankForge is a 100% automated AI SEO and GEO blog engine. It researches keywords, writes publication-ready articles, and publishes them so you grow organic traffic from Google Search and AI engines — Gemini, Perplexity, Google AI Overviews, and ChatGPT Search.",
  domain: "rankforge.app",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  supportEmail: "hello@rankforge.app",
  privacyEmail: "privacy@rankforge.app",
  twitterHandle: "@rankforge",
  localeDefault: "en",
  currencyDefault: "USD" as const,
  demo: {
    email: "demo@rankforge.app",
    password: "demo",
    workspaceName: "Meridian Botanics",
    domain: "meridianbotanics.com",
  },
  pricing: {
    planName: "Growth",
    monthly: { USD: 39, EUR: 36, GBP: 31 },
    annualMonthly: { USD: 25, EUR: 23, GBP: 20 },
    annualTotal: { USD: 300, EUR: 276, GBP: 240 },
    annualSave: { USD: 168, EUR: 156, GBP: 132 },
    moneyBackDays: 7,
    resultsGuaranteeDays: 90,
    trialDays: 7,
  },
  socialProof: {
    businesses: "1,240+",
    articlesPublished: "86,000+",
    languages: 36,
  },
  colors: {
    ink: "#141311",
    paper: "#F4F1EA",
    copper: "#B45309",
    forest: "#1F4D3A",
  },
} as const;

export type CurrencyCode = keyof typeof brand.pricing.monthly;

export function formatMoney(amount: number, currency: CurrencyCode, locale = "en") {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
  }).format(amount);
}

export function pageTitle(page?: string) {
  return page ? `${page} · ${brand.name}` : `${brand.name} — ${brand.tagline}`;
}
