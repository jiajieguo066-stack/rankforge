"use client";

import { useState } from "react";
import { brand, formatMoney, type CurrencyCode } from "@/config/brand";
import { useI18n } from "@/i18n/provider";
import { Button, Card, Field, Input } from "./ui";
import { CurrencySwitcher, useCurrency } from "./currency-switcher";

const FEATURES = [
  "Automated keyword research with difficulty, intent, and GEO citation scores",
  "Near Page 1 Search Console opportunity filter",
  "Blog DNA brand-voice extraction and editing",
  "Long-form SEO + GEO articles with FAQ JSON-LD and hreflang",
  "Autopilot calendar: daily, every other day, or 3× week",
  "WordPress, Webflow, Ghost, Shopify, webhook, and Markdown export",
  "Live sitemap.xml for published articles",
  "GSC and AI citation analytics",
  "30+ article languages and a global workspace",
];

const FAQS = [
  { q: "Can I switch between monthly and annual later?", a: "Yes. Billing settings let you change interval and currency display. Annual is billed once per year." },
  { q: "Do you collect VAT or tax IDs?", a: "Yes. Checkout collects billing country, tax ID, and VAT ID, and Stripe Tax / merchant-of-record metadata is attached when Stripe is configured." },
  { q: "What if Stripe is not connected yet?", a: "Checkout runs in Demo Upgrade mode so evaluators can complete the flow without live keys." },
];

export function PricingClient({ stripeConfigured }: { stripeConfigured: boolean }) {
  const { dict, locale } = useI18n();
  const { currency, setCurrency } = useCurrency();
  const [annual, setAnnual] = useState(true);
  const [taxId, setTaxId] = useState("");
  const [vatId, setVatId] = useState("");
  const [country, setCountry] = useState("US");
  const [busy, setBusy] = useState(false);

  const monthly = annual ? brand.pricing.annualMonthly[currency] : brand.pricing.monthly[currency];

  const checkout = async () => {
    setBusy(true);
    const demoRes = await fetch("/api/auth/demo", { method: "POST" });
    await demoRes.json().catch(() => null);
    const res = await fetch("/api/billing/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        interval: annual ? "annual" : "monthly",
        currency,
        taxId,
        vatId,
        billingCountry: country,
      }),
    });
    const data = await res.json();
    if (data.mode === "demo") {
      await fetch("/api/billing/demo-upgrade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ interval: annual ? "annual" : "monthly", currency }),
      });
      window.location.href = "/app/billing?success=1";
      return;
    }
    if (data.url) window.location.href = data.url;
    setBusy(false);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <p className="inline-flex rounded-full bg-forest-soft px-3 py-1 text-xs font-semibold text-forest">{brand.pricing.planName} plan</p>
        <h1 className="mt-4 text-5xl">{dict.pricing.title}</h1>
        <p className="mt-4 text-lg leading-8 text-ink-soft">{dict.pricing.subtitle}</p>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <div className="inline-flex rounded-full border border-line bg-white p-1">
          <button className={`rounded-full px-4 py-1.5 text-sm font-semibold ${!annual ? "bg-forest text-white" : ""}`} onClick={() => setAnnual(false)}>{dict.pricing.monthly}</button>
          <button className={`rounded-full px-4 py-1.5 text-sm font-semibold ${annual ? "bg-forest text-white" : ""}`} onClick={() => setAnnual(true)}>{dict.pricing.annual}</button>
        </div>
        <CurrencySwitcher value={currency} onChange={setCurrency} />
        {annual && <span className="text-sm text-forest">{dict.pricing.save} {formatMoney(brand.pricing.annualSave[currency], currency, locale)}</span>}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <Card className="p-7">
          <p className="text-sm text-muted">{brand.name} {brand.pricing.planName}</p>
          <p className="mt-3 text-6xl font-extrabold tracking-tight">{formatMoney(monthly, currency as CurrencyCode, locale)}<span className="text-2xl font-semibold text-muted">/mo</span></p>
          <p className="mt-2 text-sm text-muted">
            {annual
              ? `${formatMoney(brand.pricing.annualTotal[currency], currency, locale)} ${dict.pricing.billedAnnual}`
              : "Billed monthly"}
          </p>
          <div className="mt-6 grid gap-3">
            <Field label="Billing country">
              <Input value={country} onChange={(e) => setCountry(e.target.value.toUpperCase())} />
            </Field>
            <Field label="Tax ID">
              <Input value={taxId} onChange={(e) => setTaxId(e.target.value)} placeholder="EIN / local tax ID" />
            </Field>
            <Field label="VAT ID">
              <Input value={vatId} onChange={(e) => setVatId(e.target.value)} placeholder="EU VAT / GST" />
            </Field>
          </div>
          <Button className="mt-6 w-full" onClick={checkout} disabled={busy}>{busy ? "Starting…" : dict.pricing.cta}</Button>
          {!stripeConfigured && <p className="mt-3 text-xs leading-5 text-muted">{dict.pricing.demoNote}</p>}
          <p className="mt-3 text-xs text-muted">{dict.pricing.moneyBack} · {dict.pricing.guarantee}</p>
        </Card>
        <Card className="p-7">
          <h2 className="text-2xl">Everything included</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6">
            {FEATURES.map((f) => (
              <li key={f} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 rounded-full bg-forest" />{f}</li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="mt-14">
        <h2 className="text-3xl">{dict.faq.title}</h2>
        <div className="mt-5 grid gap-3">
          {FAQS.map((item) => (
            <Card key={item.q} className="p-5">
              <p className="font-medium">{item.q}</p>
              <p className="mt-2 text-sm leading-6 text-muted">{item.a}</p>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
