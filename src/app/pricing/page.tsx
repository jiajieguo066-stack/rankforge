import type { Metadata } from "next";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { PricingClient } from "@/components/pricing-client";
import { brand, pageTitle } from "@/config/brand";
import { stripeConfigured } from "@/lib/billing";
import { faqJsonLd, JsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: pageTitle("Pricing"),
  description: `${brand.name} Growth plan from $${brand.pricing.annualMonthly.USD}/mo billed annually.`,
  alternates: { canonical: `${brand.siteUrl}/pricing` },
};

export default function PricingPage() {
  return (
    <>
      <JsonLd
        data={faqJsonLd([
          { q: "How much does RankForge cost?", a: "Growth is $39/month or $25/month billed annually at $300/year." },
          { q: "Is there a guarantee?", a: "Yes. 7-day money-back and a 90-day results guarantee." },
        ])}
      />
      <SiteHeader />
      <PricingClient stripeConfigured={stripeConfigured()} />
      <SiteFooter />
    </>
  );
}
