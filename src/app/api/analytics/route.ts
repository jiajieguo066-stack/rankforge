import { withAuth, json } from "@/lib/api";
import { listArticles, listMetrics } from "@/lib/queries";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const metrics = listMetrics(auth.db, auth.workspace.id);
  const articles = listArticles(auth.db, auth.workspace.id);
  const last = metrics[metrics.length - 1];
  const first = metrics[0];
  const sum = (key: keyof (typeof metrics)[0]) => metrics.reduce((acc, row) => acc + Number(row[key] || 0), 0);
  return json({
    metrics,
    summary: {
      clicks: sum("clicks"),
      impressions: sum("impressions"),
      avgPosition: last?.avg_position ?? 0,
      published: articles.filter((a) => a.status === "published").length,
      backlinks: last?.backlinks ?? 0,
      citations: {
        aio: last?.citations_aio ?? 0,
        gemini: last?.citations_gemini ?? 0,
        perplexity: last?.citations_perplexity ?? 0,
        chatgpt: last?.citations_chatgpt ?? 0,
      },
      clickDelta: first && last ? last.clicks - first.clicks : 0,
    },
  });
}
