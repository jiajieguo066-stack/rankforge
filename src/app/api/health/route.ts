import { getDb } from "@/lib/db";
import { json } from "@/lib/api";

export const runtime = "nodejs";

export async function GET() {
  const db = getDb();
  const users = db.prepare("SELECT COUNT(*) as n FROM users").get() as { n: number };
  const articles = db.prepare("SELECT COUNT(*) as n FROM articles").get() as { n: number };
  return json({ ok: true, users: users.n, articles: articles.n, time: new Date().toISOString() });
}
