import type { Article, CmsProvider } from "./types";

export const CMS_PRESETS: { provider: CmsProvider; label: string; fields: { key: string; label: string; placeholder: string }[] }[] = [
  {
    provider: "wordpress",
    label: "WordPress REST API",
    fields: [
      { key: "siteUrl", label: "Site URL", placeholder: "https://example.com" },
      { key: "username", label: "Username", placeholder: "editor" },
      { key: "applicationPassword", label: "Application password", placeholder: "xxxx xxxx xxxx xxxx" },
    ],
  },
  {
    provider: "webflow",
    label: "Webflow",
    fields: [
      { key: "siteId", label: "Site ID", placeholder: "site_..." },
      { key: "collectionId", label: "Collection ID", placeholder: "col_..." },
      { key: "apiToken", label: "API token", placeholder: "wf_..." },
    ],
  },
  {
    provider: "ghost",
    label: "Ghost",
    fields: [
      { key: "adminUrl", label: "Admin URL", placeholder: "https://example.com" },
      { key: "adminApiKey", label: "Admin API key", placeholder: "id:secret" },
    ],
  },
  {
    provider: "shopify",
    label: "Shopify",
    fields: [
      { key: "shop", label: "Shop domain", placeholder: "store.myshopify.com" },
      { key: "blogId", label: "Blog ID", placeholder: "123456" },
      { key: "accessToken", label: "Admin API token", placeholder: "shpat_..." },
    ],
  },
  {
    provider: "webhook",
    label: "Webhook",
    fields: [
      { key: "url", label: "Endpoint URL", placeholder: "https://hooks.example.com/rankforge" },
      { key: "secret", label: "Signing secret", placeholder: "whsec_..." },
    ],
  },
  {
    provider: "custom",
    label: "Custom HTML / Markdown",
    fields: [{ key: "notes", label: "Notes", placeholder: "Copy or download each article from the editor." }],
  },
];

export function buildPublishPayload(article: Article, provider: CmsProvider) {
  return {
    provider,
    event: "article.publish",
    sentAt: new Date().toISOString(),
    article: {
      id: article.id,
      title: article.title,
      slug: article.slug,
      metaDescription: article.meta_description,
      language: article.language,
      hreflang: article.hreflang,
      markdown: article.markdown,
      html: article.html,
      jsonld: JSON.parse(article.jsonld),
      status: article.status,
    },
  };
}

export async function testConnector(provider: CmsProvider, config: Record<string, string>, article?: Article) {
  if (provider === "custom") {
    return { ok: true, status: "ready", detail: "Copy and download are available from the article editor." };
  }
  if (provider === "webhook") {
    if (!config.url) return { ok: false, status: "missing_url", detail: "Add a webhook URL first." };
    const payload = article
      ? buildPublishPayload(article, provider)
      : { event: "connector.test", sentAt: new Date().toISOString(), provider };
    try {
      const res = await fetch(config.url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-RankForge-Signature": config.secret || "",
        },
        body: JSON.stringify(payload),
      });
      return { ok: res.ok, status: String(res.status), detail: `Webhook responded with HTTP ${res.status}.`, payload };
    } catch (error) {
      return {
        ok: false,
        status: "network_error",
        detail: error instanceof Error ? error.message : "Webhook request failed.",
        payload,
      };
    }
  }

  const required = CMS_PRESETS.find((p) => p.provider === provider)?.fields.map((f) => f.key) ?? [];
  const missing = required.filter((key) => !config[key]);
  if (missing.length) {
    return { ok: false, status: "incomplete", detail: `Missing ${missing.join(", ")}.` };
  }
  return {
    ok: true,
    status: "validated",
    detail: `${provider} credentials are present. Live publish will POST the article payload to the configured endpoint.`,
  };
}
