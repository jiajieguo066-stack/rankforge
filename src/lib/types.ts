export type PlanId = "trial" | "growth_monthly" | "growth_annual";
export type Cadence = "daily" | "every_other_day" | "three_per_week";
export type ArticleStatus = "draft" | "queued" | "writing" | "scheduled" | "published";
export type KeywordStatus = "discovered" | "queued" | "writing" | "published";
export type SearchIntent = "informational" | "commercial" | "transactional" | "navigational";
export type CmsProvider = "wordpress" | "webflow" | "ghost" | "shopify" | "webhook" | "custom";

export type User = {
  id: string;
  email: string;
  name: string | null;
  created_at: string;
};

export type Workspace = {
  id: string;
  user_id: string;
  name: string;
  domain: string | null;
  timezone: string;
  locale: string;
  currency: string;
  cadence: Cadence;
  plan: PlanId;
  plan_status: string;
  stripe_customer_id: string | null;
  tax_id: string | null;
  vat_id: string | null;
  billing_country: string | null;
  billing_name: string | null;
  billing_address: string | null;
  created_at: string;
};

export type BrandDna = {
  workspace_id: string;
  source_url: string | null;
  niche: string | null;
  audience: string | null;
  tone: string | null;
  cta_rules: string | null;
  competitor_keywords: string;
  language: string;
  sample_copy: string | null;
  updated_at: string;
};

export type Keyword = {
  id: string;
  workspace_id: string;
  phrase: string;
  volume: number;
  difficulty: number;
  intent: SearchIntent;
  geo_potential: number;
  opportunity: number;
  gsc_position: number | null;
  gsc_impressions: number | null;
  gsc_clicks: number | null;
  status: KeywordStatus;
  language: string;
  created_at: string;
};

export type OutlineItem = { level: 2 | 3; heading: string };
export type FaqItem = { question: string; answer: string };
export type InternalLink = { title: string; slug: string; reason: string };
export type ScoreBreakdown = {
  seo: number;
  geo: number;
  readability: number;
  title: number;
  meta: number;
  structure: number;
  citations: number;
  faq: number;
  links: number;
};

export type Article = {
  id: string;
  workspace_id: string;
  keyword_id: string | null;
  title: string;
  meta_description: string;
  slug: string;
  language: string;
  hreflang: string;
  outline_json: string;
  takeaways_json: string;
  faq_json: string;
  jsonld: string;
  internal_links_json: string;
  markdown: string;
  html: string;
  seo_score: number;
  geo_score: number;
  readability_score: number;
  score_breakdown_json: string;
  status: ArticleStatus;
  scheduled_at: string | null;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type CmsConnector = {
  id: string;
  workspace_id: string;
  provider: CmsProvider;
  config_json: string;
  enabled: number;
  last_test_at: string | null;
  last_test_status: string | null;
};

export type DailyMetric = {
  workspace_id: string;
  date: string;
  clicks: number;
  impressions: number;
  avg_position: number;
  published_articles: number;
  backlinks: number;
  citations_aio: number;
  citations_gemini: number;
  citations_perplexity: number;
  citations_chatgpt: number;
};

export type Invoice = {
  id: string;
  workspace_id: string;
  amount: number;
  currency: string;
  status: string;
  period_start: string;
  period_end: string;
  created_at: string;
};

export type GeneratedArticle = {
  title: string;
  metaDescription: string;
  slug: string;
  language: string;
  hreflang: string;
  outline: OutlineItem[];
  takeaways: string[];
  faq: FaqItem[];
  jsonld: object;
  internalLinks: InternalLink[];
  markdown: string;
  html: string;
  seoScore: number;
  geoScore: number;
  readabilityScore: number;
  scoreBreakdown: ScoreBreakdown;
  generator: "openai" | "anthropic" | "deterministic";
};
