import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { brand } from "@/config/brand";
import type { Article } from "@/lib/types";
import { JsonLd } from "@/lib/seo";
import { parseJson } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function PublicArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getDb().prepare("SELECT * FROM articles WHERE slug = ? AND status = 'published' LIMIT 1").get(slug) as Article | undefined;
  if (!article) notFound();
  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <JsonLd data={parseJson(article.jsonld, {})} />
      <p className="text-xs uppercase tracking-[0.16em] text-muted">{brand.name} · {article.hreflang}</p>
      <h1 className="mt-3 text-5xl">{article.title}</h1>
      <p className="mt-4 text-lg leading-8 text-ink-soft">{article.meta_description}</p>
      <div className="prose mt-8 max-w-none text-[15px] leading-8" dangerouslySetInnerHTML={{ __html: article.html }} />
    </article>
  );
}
