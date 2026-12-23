import { withAuth, json, error } from "@/lib/api";
import { createCheckoutSession } from "@/lib/billing";
import { brand, type CurrencyCode } from "@/config/brand";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as {
    interval?: "monthly" | "annual";
    currency?: CurrencyCode;
    taxId?: string;
    vatId?: string;
    billingCountry?: string;
    billingName?: string;
  };
  const interval = body.interval === "monthly" ? "monthly" : "annual";
  const currency = (body.currency || auth.workspace.currency || "USD") as CurrencyCode;
  if (!["USD", "EUR", "GBP"].includes(currency)) return error("Unsupported currency.");

  if (body.taxId || body.vatId || body.billingCountry || body.billingName) {
    auth.db
      .prepare("UPDATE workspaces SET tax_id = ?, vat_id = ?, billing_country = ?, billing_name = ?, currency = ? WHERE id = ?")
      .run(
        body.taxId ?? auth.workspace.tax_id,
        body.vatId ?? auth.workspace.vat_id,
        body.billingCountry ?? auth.workspace.billing_country,
        body.billingName ?? auth.workspace.billing_name,
        currency,
        auth.workspace.id,
      );
  }

  const origin = brand.siteUrl.replace(/\/$/, "");
  const session = await createCheckoutSession({
    workspace: { ...auth.workspace, currency },
    interval,
    currency,
    successUrl: `${origin}/app/billing?success=1`,
    cancelUrl: `${origin}/pricing`,
    taxId: body.taxId,
    vatId: body.vatId,
    billingCountry: body.billingCountry,
    billingName: body.billingName,
  });
  return json(session);
}
