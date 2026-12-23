import { brand } from "@/config/brand";
import { UI_LOCALES } from "@/config/languages";
import { localizedUrl } from "./sitemap";

export function hreflangLinks(path: string) {
  return [
    ...UI_LOCALES.map((l) => ({ rel: "alternate" as const, hrefLang: l.hreflang, href: localizedUrl(path, l.code) })),
    { rel: "alternate" as const, hrefLang: "x-default", href: localizedUrl(path, "en") },
  ];
}

export function softwareJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: brand.name,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: brand.description,
    url: brand.siteUrl,
    offers: {
      "@type": "Offer",
      price: brand.pricing.annualMonthly.USD,
      priceCurrency: "USD",
    },
    publisher: { "@type": "Organization", name: brand.legalName, url: brand.siteUrl },
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
