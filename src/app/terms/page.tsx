import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { brand, pageTitle } from "@/config/brand";

export const metadata: Metadata = {
  title: pageTitle("Terms"),
  alternates: { canonical: `${brand.siteUrl}/terms` },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-5xl">The simple version of our terms</h1>
        <p className="mt-4 text-sm text-muted">Last updated 23 December 2026</p>
        <div className="mt-8 space-y-5 text-sm leading-7 text-ink-soft">
          <p>These terms govern use of {brand.name}, operated by {brand.legalName}.</p>
          <h2 className="text-2xl text-ink">The service</h2>
          <p>{brand.name} provides automated keyword research, article generation, scheduling, publishing connectors, and analytics. You remain responsible for the claims published on your site and for complying with advertising and consumer law in your market.</p>
          <h2 className="text-2xl text-ink">Plans and guarantees</h2>
          <p>Growth is billed monthly or annually. New subscriptions include a {brand.pricing.moneyBackDays}-day money-back window. The {brand.pricing.resultsGuaranteeDays}-day results guarantee applies after the product is connected and live with Search Console, as described on the marketing site.</p>
          <h2 className="text-2xl text-ink">Acceptable use</h2>
          <p>Do not use {brand.name} to publish unlawful, deceptive, or infringing content, or to attempt unauthorized access to other workspaces.</p>
          <h2 className="text-2xl text-ink">Contact</h2>
          <p>{brand.supportEmail}</p>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
