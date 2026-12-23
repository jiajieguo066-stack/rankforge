import { describe, expect, it } from "vitest";
import { generateDeterministic } from "@/lib/generator";
import { ARTICLE_LANGUAGES } from "@/config/languages";

describe("article generation", () => {
  it("writes a publication-ready SEO + GEO article without API keys", () => {
    const article = generateDeterministic({
      keyword: "best vitamin c serum for sensitive skin",
      language: "en",
      dna: {
        niche: "Clean botanical skincare",
        audience: "Adults with reactive skin",
        tone: "Calm and precise",
        language: "en",
      },
      existingArticles: [{ title: "What is skin barrier repair", slug: "what-is-skin-barrier-repair" }],
    });
    expect(article.title.toLowerCase()).toContain("vitamin c");
    expect(article.metaDescription.length).toBeGreaterThan(80);
    expect(article.slug).toContain("vitamin-c");
    expect(article.outline.length).toBeGreaterThan(5);
    expect(article.takeaways.length).toBeGreaterThanOrEqual(3);
    expect(article.faq.length).toBeGreaterThanOrEqual(3);
    expect(article.markdown).toContain("Key takeaways");
    expect(article.html).toContain("<h2>");
    expect(article.internalLinks.length).toBe(1);
    expect(article.seoScore).toBeGreaterThan(50);
    expect(article.geoScore).toBeGreaterThan(50);
    expect(JSON.stringify(article.jsonld)).toContain("FAQPage");
    expect(article.generator).toBe("deterministic");
  });

  it("supports 30+ output languages with hreflang metadata", () => {
    expect(ARTICLE_LANGUAGES.length).toBeGreaterThanOrEqual(30);
    const spanish = generateDeterministic({ keyword: "rutina de barrera cutanea", language: "es" });
    expect(spanish.language).toBe("es");
    expect(spanish.hreflang).toBe("es");
    expect(spanish.markdown).toContain("Conclusiones clave");
    const japanese = generateDeterministic({ keyword: "sensitive skin routine", language: "ja" });
    expect(japanese.hreflang).toBe("ja");
    expect(japanese.markdown).toContain("要点");
  });
});
