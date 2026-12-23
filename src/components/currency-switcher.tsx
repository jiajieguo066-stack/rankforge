"use client";

import { CURRENCIES } from "@/config/languages";
import type { CurrencyCode } from "@/config/brand";
import { useEffect, useState } from "react";

export function useCurrency() {
  const [currency, setCurrencyState] = useState<CurrencyCode>("USD");
  useEffect(() => {
    const stored = window.localStorage.getItem("rf_currency") as CurrencyCode | null;
    if (stored === "USD" || stored === "EUR" || stored === "GBP") setCurrencyState(stored);
  }, []);
  const setCurrency = (next: CurrencyCode) => {
    setCurrencyState(next);
    window.localStorage.setItem("rf_currency", next);
    document.cookie = `rf_currency=${next}; path=/; max-age=31536000; samesite=lax`;
  };
  return { currency, setCurrency };
}

export function CurrencySwitcher({
  value,
  onChange,
}: {
  value: CurrencyCode;
  onChange: (currency: CurrencyCode) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-line bg-card p-1">
      {CURRENCIES.map((c) => (
        <button
          key={c.code}
          type="button"
          onClick={() => onChange(c.code)}
          className={`rounded-full px-3 py-1 text-xs font-semibold ${value === c.code ? "bg-forest text-white" : "text-muted"}`}
        >
          {c.code}
        </button>
      ))}
    </div>
  );
}
