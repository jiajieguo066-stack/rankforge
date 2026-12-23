"use client";

import { UI_LOCALES, type UiLocale } from "@/config/languages";
import { useI18n } from "@/i18n/provider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale } = useI18n();
  return (
    <label className="inline-flex items-center gap-2 text-xs text-muted">
      {!compact && <span className="uppercase tracking-[0.14em]">Lang</span>}
      <select
        aria-label="Language"
        value={locale}
        onChange={(e) => {
          const next = e.target.value as UiLocale;
          setLocale(next);
          const path = window.location.pathname.replace(/^\/(es|fr|de|ja|zh)(?=\/|$)/, "") || "/";
          if (!path.startsWith("/app")) {
            window.location.href = next === "en" ? path : `/${next}${path === "/" ? "" : path}`;
          }
        }}
        className="rounded-full border border-line bg-card px-2.5 py-1 text-xs text-ink outline-none"
      >
        {UI_LOCALES.map((l) => (
          <option key={l.code} value={l.code}>
            {l.native}
          </option>
        ))}
      </select>
    </label>
  );
}
