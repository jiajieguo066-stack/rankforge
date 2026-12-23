import { withAuth, json } from "@/lib/api";
import { listInvoices } from "@/lib/queries";
import { stripeConfigured } from "@/lib/billing";
import { brand } from "@/config/brand";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  return json({
    workspace: auth.workspace,
    invoices: listInvoices(auth.db, auth.workspace.id),
    stripeConfigured: stripeConfigured(),
    pricing: brand.pricing,
  });
}
