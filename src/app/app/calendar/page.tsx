"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Badge, Button, Card } from "@/components/ui";
import { LocalTime } from "@/components/local-time";
import type { ArticleView } from "@/lib/client-types";

const COLS = ["queued", "writing", "scheduled", "published"] as const;

type CalendarData = {
  cadence: string;
  pipeline: Record<(typeof COLS)[number], ArticleView[]>;
  articles: ArticleView[];
};

export default function CalendarPage() {
  const [data, setData] = useState<CalendarData | null>(null);
  const [busy, setBusy] = useState(false);

  const load = () => fetch("/api/calendar").then((r) => r.json()).then(setData);
  useEffect(() => { load(); }, []);

  const setCadence = async (cadence: string) => {
    await fetch("/api/calendar", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cadence }) });
    load();
  };

  const generateNext = async () => {
    setBusy(true);
    await fetch("/api/calendar/generate-next", { method: "POST" });
    setBusy(false);
    load();
  };

  const publish = async (id: string) => {
    await fetch(`/api/articles/${id}/publish`, { method: "POST" });
    load();
  };

  if (!data) return <p className="text-sm text-muted">Loading calendar…</p>;

  const scheduled = data.articles.filter((a) => a.scheduled_at || a.published_at);

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-forest">Your publishing rhythm</p>
          <h1 className="text-4xl">Calendar</h1>
        </div>
        <div className="flex flex-wrap gap-2">
          {["daily", "every_other_day", "three_per_week"].map((c) => (
            <Button key={c} variant={data.cadence === c ? "primary" : "secondary"} onClick={() => setCadence(c)}>
              {c.replaceAll("_", " ")}
            </Button>
          ))}
          <Button onClick={generateNext} disabled={busy}>{busy ? "Writing…" : "Generate next article"}</Button>
        </div>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {COLS.map((col) => (
          <Card key={col} className="p-4">
            <p className="text-sm font-semibold capitalize text-muted">{col}</p>
            <div className="mt-3 space-y-2">
              {(data.pipeline[col] || []).map((article) => (
                <div key={article.id} className="rounded-xl border border-line p-3">
                  <Link href={`/app/articles/${article.id}`} className="text-sm font-medium">{article.title}</Link>
                  <div className="mt-2 flex items-center justify-between">
                    <Badge>{article.status}</Badge>
                    {article.status !== "published" && <button className="text-xs underline" onClick={() => publish(article.id)}>Publish now</button>}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
      <Card className="p-5">
        <h2 className="text-2xl">Upcoming and published dates</h2>
        <div className="mt-4 grid gap-2 md:grid-cols-2">
          {scheduled.map((article) => (
            <div key={article.id} className="flex items-center justify-between rounded-xl border border-line px-3 py-2 text-sm">
              <span>{article.title}</span>
              <span className="text-muted"><LocalTime iso={article.published_at || article.scheduled_at} /></span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
