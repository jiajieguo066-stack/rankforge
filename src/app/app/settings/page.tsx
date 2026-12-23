"use client";

import { useEffect, useState } from "react";
import { TIMEZONES } from "@/config/languages";
import { detectBrowserTimeZone } from "@/lib/time";
import { Button, Card, Field, Input } from "@/components/ui";
import { CurrencySwitcher, useCurrency } from "@/components/currency-switcher";
import type { WorkspaceView } from "@/lib/client-types";
import type { CurrencyCode } from "@/config/brand";

export default function SettingsPage() {
  const [workspace, setWorkspace] = useState<WorkspaceView | null>(null);
  const { currency, setCurrency } = useCurrency();
  const [saved, setSaved] = useState("");

  useEffect(() => {
    fetch("/api/settings").then((r) => r.json()).then((d) => {
      setWorkspace(d.workspace);
      if (d.workspace.currency) setCurrency(d.workspace.currency as CurrencyCode);
    });
    // Load once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const save = async () => {
    if (!workspace) return;
    await fetch("/api/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: workspace.name,
        domain: workspace.domain,
        timezone: workspace.timezone,
        locale: workspace.locale,
        currency,
        taxId: workspace.tax_id,
        vatId: workspace.vat_id,
        billingCountry: workspace.billing_country,
        billingName: workspace.billing_name,
        billingAddress: workspace.billing_address,
      }),
    });
    setSaved("Saved");
  };

  const exportData = () => {
    window.location.href = "/api/workspace/export";
  };

  const destroy = async () => {
    if (!confirm("Delete this workspace and all of its data? This cannot be undone.")) return;
    await fetch("/api/workspace", { method: "DELETE" });
    window.location.href = "/";
  };

  if (!workspace) return <p className="text-sm text-muted">Loading settings…</p>;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-forest">Make this workspace yours</p>
        <h1 className="text-4xl">Settings</h1>
      </div>
      <Card className="grid gap-4 p-5 md:grid-cols-2">
        <Field label="Workspace name"><Input value={workspace.name || ""} onChange={(e) => setWorkspace({ ...workspace, name: e.target.value })} /></Field>
        <Field label="Domain"><Input value={workspace.domain || ""} onChange={(e) => setWorkspace({ ...workspace, domain: e.target.value })} /></Field>
        <Field label="Timezone">
          <select className="w-full rounded-xl border border-line bg-card px-3 py-2.5 text-sm" value={workspace.timezone} onChange={(e) => setWorkspace({ ...workspace, timezone: e.target.value })}>
            {[detectBrowserTimeZone(), ...TIMEZONES].filter((v, i, a) => a.indexOf(v) === i).map((tz) => <option key={tz}>{tz}</option>)}
          </select>
        </Field>
        <Field label="Display currency">
          <CurrencySwitcher value={currency} onChange={setCurrency} />
        </Field>
        <Field label="Billing name"><Input value={workspace.billing_name || ""} onChange={(e) => setWorkspace({ ...workspace, billing_name: e.target.value })} /></Field>
        <Field label="Billing country"><Input value={workspace.billing_country || ""} onChange={(e) => setWorkspace({ ...workspace, billing_country: e.target.value })} /></Field>
        <Field label="Tax ID"><Input value={workspace.tax_id || ""} onChange={(e) => setWorkspace({ ...workspace, tax_id: e.target.value })} /></Field>
        <Field label="VAT ID"><Input value={workspace.vat_id || ""} onChange={(e) => setWorkspace({ ...workspace, vat_id: e.target.value })} /></Field>
        <div className="md:col-span-2 flex items-center gap-3">
          <Button onClick={save}>Save settings</Button>
          {saved && <span className="text-sm text-forest">{saved}</span>}
        </div>
      </Card>
      <Card className="p-5">
        <h2 className="text-2xl">Privacy controls</h2>
        <p className="mt-2 text-sm text-muted">Export a JSON copy of this workspace or delete it permanently. Timestamps in the export remain UTC.</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant="secondary" onClick={exportData}>Export JSON</Button>
          <Button variant="danger" onClick={destroy}>Delete workspace</Button>
        </div>
      </Card>
    </div>
  );
}
