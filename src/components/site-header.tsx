"use client";

import Link from "next/link";
import { useState } from "react";
import { brand } from "@/config/brand";
import { useI18n } from "@/i18n/provider";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { Button } from "./ui";

export function SiteHeader() {
  const { dict } = useI18n();
  const [open, setOpen] = useState(false);

  const demo = async () => {
    const res = await fetch("/api/auth/demo", { method: "POST" });
    await res.json().catch(() => null);
    if (res.ok) window.location.assign("/app");
  };

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <Link href="/" aria-label={brand.name}>
          <Logo />
        </Link>
        <nav className="hidden items-center gap-1 rounded-full border border-line bg-white px-2 py-1.5 text-sm text-ink-soft shadow-[var(--shadow)] md:flex">
          <Link href="/#product" className="rounded-full px-3 py-1.5 hover:bg-paper-2">{dict.nav.product}</Link>
          <Link href="/pricing" className="rounded-full px-3 py-1.5 hover:bg-paper-2">{dict.nav.pricing}</Link>
          <Link href="/login" className="rounded-full px-3 py-1.5 hover:bg-paper-2">{dict.nav.login}</Link>
          <LanguageSwitcher compact />
        </nav>
        <div className="hidden items-center gap-2 md:flex">
          <Button variant="secondary" onClick={demo}>{dict.nav.demo}</Button>
          <Link href="/pricing"><Button>{dict.nav.start}</Button></Link>
        </div>
        <button className="rounded-full border border-line px-3 py-1.5 text-sm md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          Menu
        </button>
      </div>
      {open && (
        <div className="space-y-3 border-t border-line px-5 py-4 md:hidden">
          <Link href="/pricing" className="block">{dict.nav.pricing}</Link>
          <Link href="/login" className="block">{dict.nav.login}</Link>
          <LanguageSwitcher />
          <Button className="w-full" onClick={demo}>{dict.nav.demo}</Button>
        </div>
      )}
    </header>
  );
}
