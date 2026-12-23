import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { HomeClient } from "@/components/home-client";
import { HOME_FAQS } from "@/lib/marketing-faq";
import { faqJsonLd, JsonLd } from "@/lib/seo";
import { brand, pageTitle } from "@/config/brand";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: pageTitle(),
  description: brand.description,
  alternates: { canonical: brand.siteUrl },
};

export default function HomePage() {
  return (
    <>
      <JsonLd data={faqJsonLd(HOME_FAQS)} />
      <SiteHeader />
      <HomeClient />
      <SiteFooter />
    </>
  );
}
