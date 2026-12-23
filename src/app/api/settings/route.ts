import { withAuth, json, error } from "@/lib/api";
import { isValidTimeZone } from "@/lib/time";

export const runtime = "nodejs";

export async function GET() {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  return json({ workspace: auth.workspace, user: auth.user });
}

export async function PUT(request: Request) {
  const { auth, response } = await withAuth();
  if (!auth) return response;
  const body = (await request.json().catch(() => ({}))) as Record<string, string>;
  if (body.timezone && !isValidTimeZone(body.timezone)) return error("Invalid timezone.");
  auth.db
    .prepare(
      `UPDATE workspaces SET name = ?, domain = ?, timezone = ?, locale = ?, currency = ?, tax_id = ?, vat_id = ?, billing_country = ?, billing_name = ?, billing_address = ?
       WHERE id = ?`,
    )
    .run(
      body.name ?? auth.workspace.name,
      body.domain ?? auth.workspace.domain,
      body.timezone ?? auth.workspace.timezone,
      body.locale ?? auth.workspace.locale,
      body.currency ?? auth.workspace.currency,
      body.taxId ?? auth.workspace.tax_id,
      body.vatId ?? auth.workspace.vat_id,
      body.billingCountry ?? auth.workspace.billing_country,
      body.billingName ?? auth.workspace.billing_name,
      body.billingAddress ?? auth.workspace.billing_address,
      auth.workspace.id,
    );
  const workspace = auth.db.prepare("SELECT * FROM workspaces WHERE id = ?").get(auth.workspace.id);
  return json({ workspace });
}
