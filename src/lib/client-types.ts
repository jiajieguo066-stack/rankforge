export type KeywordRow = {
  id: string;
  phrase: string;
  volume: number;
  difficulty: number;
  intent: string;
  geo_potential: number;
  opportunity: number;
  gsc_position: number | null;
  status: string;
};

export type ArticleView = {
  id: string;
  title: string;
  meta_description: string;
  slug: string;
  language: string;
  hreflang: string;
  markdown: string;
  html: string;
  seo_score: number;
  geo_score: number;
  readability_score: number;
  status: string;
  scheduled_at: string | null;
  published_at: string | null;
  updated_at: string;
  outline?: { level: number; heading: string }[];
  takeaways?: string[];
  faq?: { question: string; answer: string }[];
  jsonld?: unknown;
  internalLinks?: { title: string; slug: string; reason: string }[];
};

export type WorkspaceView = {
  id: string;
  name: string;
  domain: string | null;
  timezone: string;
  locale: string;
  currency: string;
  cadence: string;
  plan: string;
  plan_status: string;
  tax_id: string | null;
  vat_id: string | null;
  billing_country: string | null;
  billing_name: string | null;
  billing_address: string | null;
  created_at: string;
};

export type DnaView = {
  source_url: string | null;
  niche: string | null;
  audience: string | null;
  tone: string | null;
  cta_rules: string | null;
  competitor_keywords: string;
  language: string;
  sample_copy: string | null;
};

export type MetricRow = {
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

export type ConnectorView = {
  id: string;
  provider: string;
  config_json: string;
  enabled: number;
  last_test_status: string | null;
};

export type InvoiceView = {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created_at: string;
};
