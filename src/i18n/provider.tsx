"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { isUiLocale, type UiLocale } from "@/config/languages";
import { getDictionary, type Dictionary } from "./dictionaries";

type Ctx = {
  locale: UiLocale;
  dict: Dictionary;
  setLocale: (locale: UiLocale) => void;
};

const I18nContext = createContext<Ctx>({
  locale: "en",
  dict: getDictionary("en"),
  setLocale: () => undefined,
});

export function I18nProvider({ initialLocale, children }: { initialLocale: UiLocale; children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<UiLocale>(initialLocale);

  useEffect(() => {
    const stored = window.localStorage.getItem("rf_locale");
    if (isUiLocale(stored)) setLocaleState(stored);
  }, []);

  const setLocale = (next: UiLocale) => {
    setLocaleState(next);
    window.localStorage.setItem("rf_locale", next);
    document.cookie = `rf_locale=${next}; path=/; max-age=31536000; samesite=lax`;
    document.documentElement.lang = next;
  };

  const value = useMemo(() => ({ locale, dict: getDictionary(locale), setLocale }), [locale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
