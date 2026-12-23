import { withAuth, json } from "@/lib/api";
import { nowUtc, uid } from "@/lib/utils";
import { brand, type CurrencyCode } from "@/config/brand";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as { interval?: "monthly" | "annual"; currency?: CurrencyCode };
  const interval = body.interval === "monthly" ? "monthly" : "annual";
  const currency = (body.currency || "USD") as CurrencyCode;
  const plan = interval === "annual" ? "growth_annual" : "growth_monthly";
  const amount = interval === "annual" ? brand.pricing.annualTotal[currency] * 100 : brand.pricing.monthly[currency] * 100;
  auth.db.prepare("UPDATE workspaces SET plan = ?, plan_status = 'active', currency = ? WHERE id = ?").run(plan, currency, auth.workspace.id);
  const start = nowUtc();
  const end = new Date(Date.now() + (interval === "annual" ? 365 : 30) * 86400000).toISOString();
  auth.db
    .prepare("INSERT INTO invoices (id, workspace_id, amount, currency, status, period_start, period_end, created_at) VALUES (?, ?, ?, ?, 'paid', ?, ?, ?)")
    .run(uid("inv"), auth.workspace.id, amount, currency, start, end, start);
  return json({ ok: true, plan, mode: "demo" });
}
