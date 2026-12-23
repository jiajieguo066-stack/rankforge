"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, Badge, Button } from "@/components/ui";
import { LocalTime } from "@/components/local-time";
import type { ArticleView, KeywordRow, WorkspaceView } from "@/lib/client-types";

type OverviewData = {
  me: { workspace: WorkspaceView };
  analytics: { summary: { clicks: number; impressions: number; avgPosition: number } };
  articles: { articles: ArticleView[] };
  keywords: { keywords: KeywordRow[] };
};

export default function OverviewPage() {
  const [data, setData] = useState<OverviewData | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/auth/me").then((r) => r.json()),
      fetch("/api/analytics").then((r) => r.json()),
      fetch("/api/articles").then((r) => r.json()),
      fetch("/api/keywords").then((r) => r.json()),
    ]).then(([me, analytics, articles, keywords]) => setData({ me, analytics, articles, keywords }));
  }, []);

  if (!data) return <p className="text-sm text-muted">Loading overview…</p>;

  const published = data.articles.articles.filter((a) => a.status === "published");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-forest">Good to see you</p>
          <h1 className="text-4xl">{data.me.workspace.name}</h1>
        </div>
        <Link href="/app/calendar"><Button>Open calendar</Button></Link>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Organic clicks", data.analytics.summary.clicks.toLocaleString()],
          ["Impressions", data.analytics.summary.impressions.toLocaleString()],
          ["Avg. position", data.analytics.summary.avgPosition],
          ["Published", published.length],
        ].map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight">{value}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl">Latest articles</h2>
            <Link href="/app/articles" className="text-sm text-muted">View all</Link>
          </div>
          <div className="mt-4 space-y-3">
            {data.articles.articles.slice(0, 5).map((article) => (
              <Link key={article.id} href={`/app/articles/${article.id}`} className="flex items-center justify-between rounded-xl border border-line px-3 py-2">
                <span className="text-sm">{article.title}</span>
                <Badge tone={article.status === "published" ? "good" : "warn"}>{article.status}</Badge>
              </Link>
            ))}
          </div>
        </Card>
        <Card className="p-5">
          <h2 className="text-2xl">Top opportunities</h2>
          <div className="mt-4 space-y-3">
            {data.keywords.keywords.slice(0, 6).map((kw) => (
              <div key={kw.id} className="flex items-center justify-between text-sm">
                <span>{kw.phrase}</span>
                <span className="text-muted">Opp {kw.opportunity}</span>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-muted">Workspace created <LocalTime iso={data.me.workspace.created_at} timeZone={data.me.workspace.timezone} /></p>
        </Card>
      </div>
    </div>
  );
}
