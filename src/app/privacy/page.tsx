import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { brand, pageTitle } from "@/config/brand";

export const metadata: Metadata = {
  title: pageTitle("Privacy"),
  alternates: { canonical: `${brand.siteUrl}/privacy` },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <article className="mx-auto max-w-3xl px-5 py-16">
        <h1 className="text-5xl">Privacy, in plain language</h1>
        <p className="mt-4 text-sm text-muted">Last updated 23 December 2026</p>
        <div className="mt-8 space-y-5 text-sm leading-7 text-ink-soft">
          <p>{brand.legalName} operates {brand.name}. This notice explains what we store, why, and the controls you have under GDPR and similar laws.</p>
          <h2 className="text-2xl text-ink">What we store</h2>
          <p>Account email, workspace settings, Blog DNA, keywords, articles, CMS connector configuration, billing metadata, and product analytics needed to run the service. Session cookies keep you signed in. Optional analytics cookies run only if you accept them.</p>
          <h2 className="text-2xl text-ink">Legal bases</h2>
          <p>We process account and workspace data to perform the contract, essential cookies to operate the product, and optional analytics only with consent.</p>
          <h2 className="text-2xl text-ink">Your rights</h2>
          <p>From Settings you can export a JSON copy of your workspace or delete the workspace entirely. You may also write to {brand.privacyEmail} to request access, correction, or restriction.</p>
          <h2 className="text-2xl text-ink">International transfers</h2>
          <p>The application stores timestamps in UTC and can be hosted in the region you choose at deployment. Payment data is handled by Stripe when live keys are configured.</p>
        </div>
      </article>
      <SiteFooter />
    </>
  );
}
