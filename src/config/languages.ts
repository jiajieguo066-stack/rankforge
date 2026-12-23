export type UiLocale = "en" | "es" | "fr" | "de" | "ja" | "zh";

export const UI_LOCALES: { code: UiLocale; label: string; native: string; hreflang: string }[] = [
  { code: "en", label: "English", native: "English", hreflang: "en" },
  { code: "es", label: "Spanish", native: "Español", hreflang: "es" },
  { code: "fr", label: "French", native: "Français", hreflang: "fr" },
  { code: "de", label: "German", native: "Deutsch", hreflang: "de" },
  { code: "ja", label: "Japanese", native: "日本語", hreflang: "ja" },
  { code: "zh", label: "Chinese", native: "中文", hreflang: "zh-Hans" },
];

export const UI_LOCALE_CODES = UI_LOCALES.map((l) => l.code);

export function isUiLocale(value: string | undefined | null): value is UiLocale {
  return !!value && (UI_LOCALE_CODES as string[]).includes(value);
}

export type ArticleLanguage = {
  code: string;
  name: string;
  native: string;
  hreflang: string;
  dir?: "rtl" | "ltr";
};

/** 36 output languages for SEO/GEO article generation. */
export const ARTICLE_LANGUAGES: ArticleLanguage[] = [
  { code: "en", name: "English", native: "English", hreflang: "en" },
  { code: "zh", name: "Mandarin Chinese", native: "中文", hreflang: "zh-Hans" },
  { code: "hi", name: "Hindi", native: "हिन्दी", hreflang: "hi" },
  { code: "es", name: "Spanish", native: "Español", hreflang: "es" },
  { code: "fr", name: "French", native: "Français", hreflang: "fr" },
  { code: "ar", name: "Arabic", native: "العربية", hreflang: "ar", dir: "rtl" },
  { code: "bn", name: "Bengali", native: "বাংলা", hreflang: "bn" },
  { code: "pt", name: "Portuguese", native: "Português", hreflang: "pt" },
  { code: "ru", name: "Russian", native: "Русский", hreflang: "ru" },
  { code: "ur", name: "Urdu", native: "اردو", hreflang: "ur", dir: "rtl" },
  { code: "id", name: "Indonesian", native: "Bahasa Indonesia", hreflang: "id" },
  { code: "de", name: "German", native: "Deutsch", hreflang: "de" },
  { code: "ja", name: "Japanese", native: "日本語", hreflang: "ja" },
  { code: "tr", name: "Turkish", native: "Türkçe", hreflang: "tr" },
  { code: "ko", name: "Korean", native: "한국어", hreflang: "ko" },
  { code: "vi", name: "Vietnamese", native: "Tiếng Việt", hreflang: "vi" },
  { code: "it", name: "Italian", native: "Italiano", hreflang: "it" },
  { code: "fa", name: "Persian", native: "فارسی", hreflang: "fa", dir: "rtl" },
  { code: "pl", name: "Polish", native: "Polski", hreflang: "pl" },
  { code: "nl", name: "Dutch", native: "Nederlands", hreflang: "nl" },
  { code: "th", name: "Thai", native: "ไทย", hreflang: "th" },
  { code: "uk", name: "Ukrainian", native: "Українська", hreflang: "uk" },
  { code: "ro", name: "Romanian", native: "Română", hreflang: "ro" },
  { code: "sv", name: "Swedish", native: "Svenska", hreflang: "sv" },
  { code: "el", name: "Greek", native: "Ελληνικά", hreflang: "el" },
  { code: "cs", name: "Czech", native: "Čeština", hreflang: "cs" },
  { code: "hu", name: "Hungarian", native: "Magyar", hreflang: "hu" },
  { code: "he", name: "Hebrew", native: "עברית", hreflang: "he", dir: "rtl" },
  { code: "da", name: "Danish", native: "Dansk", hreflang: "da" },
  { code: "fi", name: "Finnish", native: "Suomi", hreflang: "fi" },
  { code: "nb", name: "Norwegian", native: "Norsk", hreflang: "nb" },
  { code: "sk", name: "Slovak", native: "Slovenčina", hreflang: "sk" },
  { code: "bg", name: "Bulgarian", native: "Български", hreflang: "bg" },
  { code: "hr", name: "Croatian", native: "Hrvatski", hreflang: "hr" },
  { code: "ms", name: "Malay", native: "Bahasa Melayu", hreflang: "ms" },
  { code: "fil", name: "Filipino", native: "Filipino", hreflang: "fil" },
];

export function getArticleLanguage(code: string): ArticleLanguage {
  return ARTICLE_LANGUAGES.find((l) => l.code === code) ?? ARTICLE_LANGUAGES[0];
}

export const CURRENCIES = [
  { code: "USD" as const, label: "USD", symbol: "$" },
  { code: "EUR" as const, label: "EUR", symbol: "€" },
  { code: "GBP" as const, label: "GBP", symbol: "£" },
];

export const TIMEZONES = [
  "UTC",
  "America/New_York",
  "America/Chicago",
  "America/Denver",
  "America/Los_Angeles",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Europe/Madrid",
  "Asia/Dubai",
  "Asia/Kolkata",
  "Asia/Singapore",
  "Asia/Shanghai",
  "Asia/Tokyo",
  "Australia/Sydney",
  "Pacific/Auckland",
];
