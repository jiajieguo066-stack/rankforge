"use client";

import { useEffect, useState } from "react";
import { brand, formatMoney, type CurrencyCode } from "@/config/brand";
import { Button, Card, Field, Input } from "@/components/ui";
import { CurrencySwitcher, useCurrency } from "@/components/currency-switcher";
import { LocalTime } from "@/components/local-time";
import type { InvoiceView, WorkspaceView } from "@/lib/client-types";

type BillingData = {
  workspace: WorkspaceView;
  invoices: InvoiceView[];
  stripeConfigured: boolean;
};

export default function BillingPage() {
  const [data, setData] = useState<BillingData | null>(null);
  const { currency, setCurrency } = useCurrency();
  const [annual, setAnnual] = useState(true);
  const [taxId, setTaxId] = useState("");
  const [vatId, setVatId] = useState("");
  const [country, setCountry] = useState("US");

  const load = () => fetch("/api/billing").then((r) => r.json()).then((d) => {
    setData(d);
    setTaxId(d.workspace.tax_id || "");
    setVatId(d.workspace.vat_id || "");
    setCountry(d.workspace.billing_country || "US");
  });
  useEffect(() => { load(); }, []);

  const checkout = async () => {
    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ interval: annual ? "annual" : "monthly", currency, taxId, vatId, billingCountry: country }),
    });
    const payload = await res.json();
    if (payload.mode === "demo") {
      await fetch("/api/billing/demo-upgrade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interval: annual ? "annual" : "monthly", currency }),
      });
      load();
      return;
    }
    if (payload.url) window.location.href = payload.url;
  };

  const portal = async () => {
    const res = await fetch("/api/billing/portal", { method: "POST" });
    const payload = await res.json();
    if (payload.url) window.location.href = payload.url;
  };

  if (!data) return <p className="text-sm text-muted">Loading billing…</p>;

  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-semibold text-forest">One plan, no surprises</p>
        <h1 className="text-4xl">Billing</h1>
      </div>
      <Card className="p-5">
        <p className="text-sm text-muted">Current plan</p>
        <p className="mt-1 text-2xl">{data.workspace.plan} · {data.workspace.plan_status}</p>
        <p className="mt-2 text-sm text-muted">{data.stripeConfigured ? "Stripe is configured." : "Demo Upgrade mode — Stripe keys are not set."}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button variant={!annual ? "primary" : "secondary"} onClick={() => setAnnual(false)}>Monthly {formatMoney(brand.pricing.monthly[currency], currency)}</Button>
          <Button variant={annual ? "primary" : "secondary"} onClick={() => setAnnual(true)}>Annual {formatMoney(brand.pricing.annualMonthly[currency], currency)}/mo</Button>
          <CurrencySwitcher value={currency} onChange={setCurrency} />
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <Field label="Billing country"><Input value={country} onChange={(e) => setCountry(e.target.value)} /></Field>
          <Field label="Tax ID"><Input value={taxId} onChange={(e) => setTaxId(e.target.value)} /></Field>
          <Field label="VAT ID"><Input value={vatId} onChange={(e) => setVatId(e.target.value)} /></Field>
        </div>
        <div className="mt-4 flex gap-2">
          <Button onClick={checkout}>Upgrade / change plan</Button>
          <Button variant="secondary" onClick={portal}>Billing portal</Button>
        </div>
      </Card>
      <Card className="p-5">
        <h2 className="text-2xl">Invoices</h2>
        <div className="mt-3 space-y-2">
          {data.invoices.map((inv) => (
            <div key={inv.id} className="flex items-center justify-between rounded-xl border border-line px-3 py-2 text-sm">
              <span>{formatMoney(inv.amount / 100, (inv.currency as CurrencyCode) || "USD")} · {inv.status}</span>
              <span className="text-muted"><LocalTime iso={inv.created_at} timeZone={data.workspace.timezone} /></span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
