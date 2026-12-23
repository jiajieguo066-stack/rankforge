"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ARTICLE_LANGUAGES } from "@/config/languages";
import { Badge, Button, Card, Input } from "@/components/ui";
import { LocalTime } from "@/components/local-time";
import type { ArticleView } from "@/lib/client-types";

export default function ArticlesPage() {
  const [articles, setArticles] = useState<ArticleView[]>([]);
  const [phrase, setPhrase] = useState("");
  const [language, setLanguage] = useState("en");
  const [busy, setBusy] = useState(false);

  const load = () => fetch("/api/articles").then((r) => r.json()).then((d) => setArticles(d.articles || []));
  useEffect(() => { load(); }, []);

  const generate = async () => {
    setBusy(true);
    const res = await fetch("/api/articles/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ phrase: phrase || undefined, language }),
    });
    const data = await res.json();
    setBusy(false);
    if (data.article?.id) window.location.href = `/app/articles/${data.article.id}`;
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-forest">Write something people can cite</p>
          <h1 className="text-4xl">Writer</h1>
        </div>
      </div>
      <Card className="grid gap-3 p-4 md:grid-cols-[1fr_180px_auto]">
        <Input value={phrase} onChange={(e) => setPhrase(e.target.value)} placeholder="Keyword or topic" />
        <select className="rounded-xl border border-line bg-card px-3 py-2 text-sm" value={language} onChange={(e) => setLanguage(e.target.value)}>
          {ARTICLE_LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
        </select>
        <Button onClick={generate} disabled={busy}>{busy ? "Writing…" : "Generate article"}</Button>
      </Card>
      <div className="grid gap-3">
        {articles.map((article) => (
          <Link key={article.id} href={`/app/articles/${article.id}`}>
            <Card className="flex flex-wrap items-center justify-between gap-3 p-4">
              <div>
                <p className="font-medium">{article.title}</p>
                <p className="mt-1 text-xs text-muted">/{article.slug} · {article.language} · SEO {article.seo_score} · GEO {article.geo_score}</p>
              </div>
              <div className="flex items-center gap-3">
                <Badge tone={article.status === "published" ? "good" : "warn"}>{article.status}</Badge>
                <span className="text-xs text-muted"><LocalTime iso={article.updated_at} /></span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
