"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./logo";
import { LanguageSwitcher } from "./language-switcher";
import { CurrencySwitcher, useCurrency } from "./currency-switcher";
import { useI18n } from "@/i18n/provider";
import { cn } from "@/lib/utils";

const NAV = [
  ["/app", "overview"],
  ["/app/dna", "dna"],
  ["/app/keywords", "keywords"],
  ["/app/articles", "articles"],
  ["/app/calendar", "calendar"],
  ["/app/cms", "cms"],
  ["/app/analytics", "analytics"],
  ["/app/billing", "billing"],
  ["/app/settings", "settings"],
] as const;

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { dict } = useI18n();
  const { currency, setCurrency } = useCurrency();
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [workspace, setWorkspace] = useState<{ name: string; plan: string } | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then(async (res) => {
        if (!res.ok) {
          window.location.href = "/login";
          return;
        }
        const data = await res.json();
        setWorkspace(data.workspace);
        setReady(true);
      })
      .catch(() => {
        window.location.href = "/login";
      });
  }, []);

  const signOut = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  };

  if (!ready) {
    return <div className="flex min-h-screen items-center justify-center text-sm text-muted">Opening your workspace…</div>;
  }

  const navLink = (href: string, key: (typeof NAV)[number][1]) => {
    const active = pathname === href || (href !== "/app" && pathname.startsWith(href));
    return (
      <Link
        key={href}
        href={href}
        onClick={() => setMenuOpen(false)}
        className={cn(
          "whitespace-nowrap rounded-full px-2.5 py-1.5 text-[13px] font-medium",
          active ? "bg-forest text-white" : "text-ink-soft hover:bg-paper-2",
        )}
      >
        {key === "articles" ? "Writer" : dict.app[key]}
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-paper-2/40">
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 md:px-6">
          <Link href="/app" className="shrink-0">
            <Logo />
          </Link>
          <nav className="hidden min-w-0 flex-1 flex-wrap items-center gap-1 lg:flex">
            {NAV.map(([href, key]) => navLink(href, key))}
          </nav>
          <div className="ml-auto flex items-center gap-2">
            <div className="hidden items-center gap-2 md:flex">
              <LanguageSwitcher compact />
              <CurrencySwitcher value={currency} onChange={setCurrency} />
              <Link href="/app/settings" className="rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-ink-soft">
                {workspace?.name}
              </Link>
            </div>
            <div className="relative">
              <button
                className="rounded-full border border-line bg-white px-3 py-1.5 text-sm font-semibold"
                onClick={() => setUserOpen((v) => !v)}
                aria-label="User menu"
              >
                Account
              </button>
              {userOpen && (
                <div className="absolute right-0 mt-2 w-44 rounded-2xl border border-line bg-white p-2 shadow-[var(--shadow)]">
                  <Link href="/app/settings" className="block rounded-xl px-3 py-2 text-sm hover:bg-paper-2" onClick={() => setUserOpen(false)}>
                    {dict.app.settings}
                  </Link>
                  <Link href="/app/billing" className="block rounded-xl px-3 py-2 text-sm hover:bg-paper-2" onClick={() => setUserOpen(false)}>
                    {dict.app.billing}
                  </Link>
                  <button onClick={signOut} className="block w-full rounded-xl px-3 py-2 text-left text-sm hover:bg-paper-2">
                    {dict.app.signOut}
                  </button>
                </div>
              )}
            </div>
            <button className="rounded-full border border-line px-3 py-1.5 text-sm lg:hidden" onClick={() => setMenuOpen((v) => !v)} aria-label="Menu">
              Menu
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="border-t border-line px-4 py-3 lg:hidden">
            <div className="flex flex-wrap gap-2">{NAV.map(([href, key]) => navLink(href, key))}</div>
            <div className="mt-3 flex flex-wrap items-center gap-2 md:hidden">
              <LanguageSwitcher compact />
              <CurrencySwitcher value={currency} onChange={setCurrency} />
              <span className="text-xs text-muted">{workspace?.name}</span>
            </div>
          </div>
        )}
      </header>
      <main className="mx-auto w-full max-w-7xl px-4 py-8 md:px-6 md:py-10">{children}</main>
    </div>
  );
}
