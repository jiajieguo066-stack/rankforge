"use client";

import { useEffect, useState } from "react";
import { Badge, Button, Card, Input } from "@/components/ui";
import type { KeywordRow } from "@/lib/client-types";

export default function KeywordsPage() {
  const [keywords, setKeywords] = useState<KeywordRow[]>([]);
  const [q, setQ] = useState("");
  const [near, setNear] = useState(false);
  const [sort, setSort] = useState("opportunity");
  const [custom, setCustom] = useState("");
  const [seed, setSeed] = useState("clean botanical skincare");

  const load = async () => {
    const params = new URLSearchParams({ sort, q, nearPageOne: near ? "1" : "0" });
    const res = await fetch(`/api/keywords?${params}`);
    const data = await res.json();
    setKeywords(data.keywords || []);
  };

  useEffect(() => {
    void load();
    // Filter changes should refetch; load closes over the latest filter state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, near, sort]);

  const add = async () => {
    if (!custom.trim()) return;
    await fetch("/api/keywords", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phrase: custom }) });
    setCustom("");
    load();
  };

  const discover = async () => {
    await fetch("/api/keywords/discover", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ seed }) });
    load();
  };

  const queue = async (id: string) => {
    await fetch(`/api/keywords/${id}/queue`, { method: "POST" });
    load();
  };

  const write = async (id: string) => {
    const res = await fetch("/api/articles/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ keywordId: id }) });
    const data = await res.json();
    if (data.article?.id) window.location.href = `/app/articles/${data.article.id}`;
  };

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-forest">Find the easy wins</p>
        <h1 className="text-4xl">Keywords</h1>
      </div>
      <Card className="grid gap-3 p-4 md:grid-cols-[1fr_1fr_auto_auto]">
        <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter keywords" />
        <select className="rounded-xl border border-line bg-card px-3 py-2 text-sm" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="opportunity">Sort by opportunity</option>
          <option value="volume">Sort by volume</option>
          <option value="difficulty">Sort by difficulty</option>
          <option value="geo">Sort by GEO potential</option>
        </select>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={near} onChange={(e) => setNear(e.target.checked)} /> Near Page 1 (8–20)</label>
        <Button variant="secondary" onClick={discover}>Discover more</Button>
      </Card>
      <div className="flex flex-col gap-3 md:flex-row">
        <Input value={seed} onChange={(e) => setSeed(e.target.value)} placeholder="Discovery seed" />
        <Input value={custom} onChange={(e) => setCustom(e.target.value)} placeholder="Add a custom keyword" />
        <Button onClick={add}>Add keyword</Button>
      </div>
      <div className="grid gap-3 md:hidden">
        {keywords.map((kw) => (
          <Card key={kw.id} className="p-4">
            <p className="font-medium">{kw.phrase}</p>
            <p className="mt-1 text-xs text-muted">Vol {kw.volume.toLocaleString()} · KD {kw.difficulty} · GEO {kw.geo_potential} · Opp {kw.opportunity}{kw.gsc_position ? ` · GSC ${kw.gsc_position}` : ""}</p>
            <div className="mt-3 flex gap-2">
              <Button variant="secondary" onClick={() => queue(kw.id)}>Queue</Button>
              <Button onClick={() => write(kw.id)}>Write</Button>
            </div>
          </Card>
        ))}
      </div>
      <Card className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="border-b border-line text-xs font-semibold text-muted">
            <tr>
              {["Keyword", "Volume", "KD", "Intent", "GEO", "Opportunity", "GSC", "Status", ""].map((h) => <th key={h} className="px-4 py-3 font-medium">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {keywords.map((kw) => (
              <tr key={kw.id} className="border-b border-line/70">
                <td className="px-4 py-3">{kw.phrase}</td>
                <td className="px-4 py-3">{kw.volume.toLocaleString()}</td>
                <td className="px-4 py-3">{kw.difficulty}</td>
                <td className="px-4 py-3">{kw.intent}</td>
                <td className="px-4 py-3">{kw.geo_potential}</td>
                <td className="px-4 py-3 font-medium">{kw.opportunity}</td>
                <td className="px-4 py-3">{kw.gsc_position ?? "—"}</td>
                <td className="px-4 py-3"><Badge tone={kw.status === "published" ? "good" : "neutral"}>{kw.status}</Badge></td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <Button variant="secondary" onClick={() => queue(kw.id)}>Queue</Button>
                    <Button onClick={() => write(kw.id)}>Write</Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
