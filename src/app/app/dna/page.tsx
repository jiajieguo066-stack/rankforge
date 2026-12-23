"use client";

import { useEffect, useState } from "react";
import { ARTICLE_LANGUAGES } from "@/config/languages";
import { Button, Card, Field, Input, Textarea } from "@/components/ui";
import type { DnaView } from "@/lib/client-types";

export default function DnaPage() {
  const [dna, setDna] = useState<DnaView | null>(null);
  const [url, setUrl] = useState("https://meridianbotanics.com");
  const [sample, setSample] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetch("/api/dna").then((r) => r.json()).then((d) => {
      setDna(d.dna);
      if (d.dna?.source_url) setUrl(d.dna.source_url);
      if (d.dna?.sample_copy) setSample(d.dna.sample_copy);
    });
  }, []);

  const extract = async () => {
    setSaving(true);
    const res = await fetch("/api/dna/extract", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, sampleCopy: sample, language: dna?.language || "en" }),
    });
    const data = await res.json();
    const refreshed = await fetch("/api/dna").then((r) => r.json());
    setDna(refreshed.dna);
    setSaving(false);
    return data;
  };

  const save = async () => {
    if (!dna) return;
    setSaving(true);
    await fetch("/api/dna", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        sourceUrl: dna.source_url,
        niche: dna.niche,
        audience: dna.audience,
        tone: dna.tone,
        ctaRules: dna.cta_rules,
        competitorKeywords: JSON.parse(dna.competitor_keywords || "[]"),
        language: dna.language,
        sampleCopy: dna.sample_copy,
      }),
    });
    setSaving(false);
  };

  if (!dna) return <p className="text-sm text-muted">Loading Blog DNA…</p>;

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold text-forest">Teach RankForge how you sound</p>
        <h1 className="text-4xl">Blog DNA</h1>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-muted">Extract a brand voice from a URL or sample copy, then edit every field before articles are written.</p>
      </div>
      <Card className="grid gap-4 p-5 md:grid-cols-2">
        <Field label="Website URL"><Input value={url} onChange={(e) => setUrl(e.target.value)} /></Field>
        <Field label="Sample copy"><Textarea rows={3} value={sample} onChange={(e) => setSample(e.target.value)} /></Field>
        <div className="md:col-span-2"><Button onClick={extract} disabled={saving}>{saving ? "Extracting…" : "Extract Blog DNA"}</Button></div>
      </Card>
      <Card className="grid gap-4 p-5 md:grid-cols-2">
        <Field label="Niche"><Input value={dna.niche || ""} onChange={(e) => setDna({ ...dna, niche: e.target.value })} /></Field>
        <Field label="Audience"><Input value={dna.audience || ""} onChange={(e) => setDna({ ...dna, audience: e.target.value })} /></Field>
        <Field label="Tone of voice"><Textarea rows={3} value={dna.tone || ""} onChange={(e) => setDna({ ...dna, tone: e.target.value })} /></Field>
        <Field label="CTA rules"><Textarea rows={3} value={dna.cta_rules || ""} onChange={(e) => setDna({ ...dna, cta_rules: e.target.value })} /></Field>
        <Field label="Competitor keywords">
          <Input
            value={(JSON.parse(dna.competitor_keywords || "[]") as string[]).join(", ")}
            onChange={(e) => setDna({ ...dna, competitor_keywords: JSON.stringify(e.target.value.split(",").map((s) => s.trim()).filter(Boolean)) })}
          />
        </Field>
        <Field label="Target language">
          <select className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm" value={dna.language} onChange={(e) => setDna({ ...dna, language: e.target.value })}>
            {ARTICLE_LANGUAGES.map((l) => <option key={l.code} value={l.code}>{l.name}</option>)}
          </select>
        </Field>
        <div className="md:col-span-2"><Button onClick={save} disabled={saving}>Save DNA</Button></div>
      </Card>
    </div>
  );
}
