"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { MetricRow } from "@/lib/client-types";

type AnalyticsData = {
  metrics: MetricRow[];
  summary: {
    clicks: number;
    impressions: number;
    avgPosition: number;
    backlinks: number;
    citations: { aio: number; gemini: number; perplexity: number; chatgpt: number };
  };
};

export default function AnalyticsPage() {
  const [data, setData] = useState<AnalyticsData | null>(null);
  useEffect(() => {
    fetch("/api/analytics").then((r) => r.json()).then(setData);
  }, []);
  if (!data) return <p className="text-sm text-muted">Loading analytics…</p>;

  const citationShare = [
    { name: "AI Overviews", value: data.summary.citations.aio },
    { name: "Gemini", value: data.summary.citations.gemini },
    { name: "Perplexity", value: data.summary.citations.perplexity },
    { name: "ChatGPT", value: data.summary.citations.chatgpt },
  ];

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-forest">Search Console and AI citations</p>
        <h1 className="text-4xl">Analytics</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-4">
        {[
          ["Clicks", data.summary.clicks],
          ["Impressions", data.summary.impressions],
          ["Avg. position", data.summary.avgPosition],
          ["Backlinks", data.summary.backlinks],
        ].map(([label, value]) => (
          <Card key={label} className="p-5">
            <p className="text-sm text-muted">{label}</p>
            <p className="mt-2 text-3xl font-extrabold tracking-tight">{Number(value).toLocaleString()}</p>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-4">
          <p className="mb-3 text-sm font-medium">Organic clicks & impressions</p>
          <div className="h-64">
            <ResponsiveContainer>
              <AreaChart data={data.metrics}>
                <CartesianGrid stroke="#e2dbcf" />
                <XAxis dataKey="date" hide />
                <YAxis yAxisId="impressions" />
                <YAxis yAxisId="clicks" orientation="right" />
                <Tooltip />
                <Area yAxisId="impressions" type="monotone" dataKey="impressions" stroke="#1f4d3a" fill="#e7f0ea" />
                <Area yAxisId="clicks" type="monotone" dataKey="clicks" stroke="#b45309" fill="#f6e4cf" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-4">
          <p className="mb-3 text-sm font-medium">Average position</p>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={data.metrics}>
                <CartesianGrid stroke="#e2dbcf" />
                <XAxis dataKey="date" hide />
                <YAxis reversed />
                <Tooltip />
                <Line type="monotone" dataKey="avg_position" stroke="#141311" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-4">
          <p className="mb-3 text-sm font-medium">Published articles & backlinks</p>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={data.metrics}>
                <CartesianGrid stroke="#e2dbcf" />
                <XAxis dataKey="date" hide />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="published_articles" stroke="#1f4d3a" dot={false} />
                <Line type="monotone" dataKey="backlinks" stroke="#b45309" dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
        <Card className="p-4">
          <p className="mb-3 text-sm font-medium">AI search citation share</p>
          <div className="h-64">
            <ResponsiveContainer>
              <BarChart data={citationShare}>
                <CartesianGrid stroke="#e2dbcf" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="value" fill="#1f4d3a" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}
