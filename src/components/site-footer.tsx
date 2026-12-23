"use client";

import Link from "next/link";
import { brand } from "@/config/brand";
import { useI18n } from "@/i18n/provider";
import { Logo } from "./logo";

export function SiteFooter() {
  const { dict } = useI18n();
  return (
    <footer className="border-t border-line bg-paper-2">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-12 md:flex-row md:items-start md:justify-between">
        <div className="space-y-3">
          <Logo />
          <p className="max-w-sm text-sm leading-6 text-muted">{dict.footer.guarantee}</p>
        </div>
        <div className="flex gap-10 text-sm text-ink-soft">
          <div className="space-y-2">
            <Link href="/pricing" className="block hover:text-forest">{dict.nav.pricing}</Link>
            <Link href="/privacy" className="block hover:text-forest">{dict.nav.privacy}</Link>
            <Link href="/terms" className="block hover:text-forest">{dict.nav.terms}</Link>
          </div>
          <div className="space-y-2">
            <a href={`mailto:${brand.supportEmail}`}>{brand.supportEmail}</a>
            <p className="text-muted">© {new Date().getUTCFullYear()} {brand.legalName}. {dict.footer.rights}</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
