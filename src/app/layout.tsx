import type { Metadata } from "next";
import { Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { brand, pageTitle } from "@/config/brand";
import { getRequestLocale } from "@/lib/locale";
import { headers } from "next/headers";
import { hreflangLinks, JsonLd, softwareJsonLd } from "@/lib/seo";
import { I18nProvider } from "@/i18n/provider";
import { CookieBanner } from "@/components/cookie-banner";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], weight: ["400", "500", "600", "700", "800"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: pageTitle(),
  description: brand.description,
  applicationName: brand.name,
  alternates: {
    canonical: brand.siteUrl,
    languages: Object.fromEntries(hreflangLinks("/").map((l) => [l.hrefLang, l.href])),
  },
  openGraph: {
    title: pageTitle(),
    description: brand.description,
    url: brand.siteUrl,
    siteName: brand.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle(),
    description: brand.description,
    creator: brand.twitterHandle,
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getRequestLocale();
  const pathname = (await headers()).get("x-pathname") || "/";
  return (
    <html lang={locale}>
      <head>
        {hreflangLinks(pathname.startsWith("/app") ? "/" : pathname).map((link) => (
          <link key={`${link.hrefLang}-${link.href}`} rel="alternate" hrefLang={link.hrefLang} href={link.href} />
        ))}
      </head>
      <body className={`${jakarta.variable} ${geistMono.variable} antialiased`}>
        <I18nProvider initialLocale={locale}>
          <JsonLd data={softwareJsonLd()} />
          {children}
          <CookieBanner />
        </I18nProvider>
      </body>
    </html>
  );
}
