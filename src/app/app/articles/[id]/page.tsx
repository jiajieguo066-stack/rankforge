"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { Badge, Button, Card, Field, Input, Textarea } from "@/components/ui";
import type { ArticleView } from "@/lib/client-types";

export default function ArticleEditorPage() {
  const params = useParams<{ id: string }>();
  const [article, setArticle] = useState<ArticleView | null>(null);
  const [mode, setMode] = useState<"markdown" | "html">("markdown");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch(`/api/articles/${params.id}`).then((r) => r.json()).then((d) => setArticle(d.article));
  }, [params.id]);

  const save = async () => {
    if (!article) return;
    setSaving(true);
    const res = await fetch(`/api/articles/${params.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: article.title,
        meta_description: article.meta_description,
        slug: article.slug,
        markdown: article.markdown,
        language: article.language,
        hreflang: article.hreflang,
      }),
    });
    const data = await res.json();
    setArticle(data.article);
    setSaving(false);
  };

  const publish = async () => {
    await save();
    const res = await fetch(`/api/articles/${params.id}/publish`, { method: "POST" });
    const data = await res.json();
    setArticle(data.article);
  };

  const download = (ext: "md" | "html") => {
    if (!article) return;
    const blob = new Blob([ext === "md" ? article.markdown : article.html], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${article.slug}.${ext}`;
    a.click();
  };

  if (!article) return <p className="text-sm text-muted">Loading article…</p>;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-forest">Editor</p>
          <h1 className="text-3xl">{article.title}</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge tone={article.status === "published" ? "good" : "warn"}>{article.status}</Badge>
          <Button variant="secondary" onClick={() => download("md")}>Download MD</Button>
          <Button variant="secondary" onClick={() => download("html")}>Download HTML</Button>
          <Button variant="secondary" onClick={save} disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
          <Button onClick={publish}>Publish now</Button>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <Card className="min-w-0 space-y-3 p-5">
          <Field label="SEO title"><Input value={article.title} onChange={(e) => setArticle({ ...article, title: e.target.value })} /></Field>
          <Field label="Meta description"><Textarea rows={3} value={article.meta_description} onChange={(e) => setArticle({ ...article, meta_description: e.target.value })} /></Field>
          <div className="grid gap-3 md:grid-cols-3">
            <Field label="Slug"><Input value={article.slug} onChange={(e) => setArticle({ ...article, slug: e.target.value })} /></Field>
            <Field label="Language"><Input value={article.language} onChange={(e) => setArticle({ ...article, language: e.target.value })} /></Field>
            <Field label="hreflang"><Input value={article.hreflang} onChange={(e) => setArticle({ ...article, hreflang: e.target.value })} /></Field>
          </div>
          <div className="flex gap-2">
            <Button variant={mode === "markdown" ? "primary" : "secondary"} onClick={() => setMode("markdown")}>Markdown</Button>
            <Button variant={mode === "html" ? "primary" : "secondary"} onClick={() => setMode("html")}>HTML</Button>
          </div>
          {mode === "markdown" ? (
            <Textarea rows={22} value={article.markdown} onChange={(e) => setArticle({ ...article, markdown: e.target.value })} className="font-mono text-[13px] leading-6" />
          ) : (
            <div className="prose max-w-none rounded-xl border border-line bg-paper p-4 text-sm leading-7" dangerouslySetInnerHTML={{ __html: article.html }} />
          )}
        </Card>
        <div className="min-w-0 space-y-4">
          <Card className="p-5">
            <h2 className="text-xl">Scores</h2>
            <div className="mt-3 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-paper-2 p-3"><p className="text-xs text-muted">SEO</p><p className="text-2xl font-extrabold">{article.seo_score}</p></div>
              <div className="rounded-2xl bg-paper-2 p-3"><p className="text-xs text-muted">GEO</p><p className="text-2xl font-extrabold">{article.geo_score}</p></div>
              <div className="rounded-2xl bg-paper-2 p-3"><p className="text-xs text-muted">Read</p><p className="text-2xl font-extrabold">{article.readability_score}</p></div>
            </div>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl">Key takeaways</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6">{(article.takeaways || []).map((t) => <li key={t}>{t}</li>)}</ul>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl">Outline</h2>
            <ul className="mt-3 space-y-1 text-sm">{(article.outline || []).map((o) => <li key={o.heading} className={o.level === 3 ? "pl-4 text-muted" : ""}>{o.heading}</li>)}</ul>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl">FAQ + JSON-LD</h2>
            <div className="mt-3 space-y-3 text-sm">{(article.faq || []).map((f) => <div key={f.question}><p className="font-medium">{f.question}</p><p className="text-muted">{f.answer}</p></div>)}</div>
            <pre className="mt-3 overflow-x-auto rounded-2xl bg-paper-2 p-3 text-[11px] leading-5 text-ink-soft">{JSON.stringify(article.jsonld, null, 2)}</pre>
          </Card>
          <Card className="p-5">
            <h2 className="text-xl">Internal links</h2>
            <ul className="mt-3 space-y-2 text-sm">{(article.internalLinks || []).map((l) => <li key={l.slug}>{l.title} — {l.reason}</li>)}</ul>
          </Card>
        </div>
      </div>
    </div>
  );
}
