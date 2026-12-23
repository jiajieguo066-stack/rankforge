import { withAuth, json } from "@/lib/api";
import { createBillingPortal } from "@/lib/billing";
import { brand } from "@/config/brand";

export const runtime = "nodejs";

export async function POST() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const portal = await createBillingPortal(auth.workspace.stripe_customer_id || "demo_customer", `${brand.siteUrl}/app/billing`);
  return json(portal);
}
