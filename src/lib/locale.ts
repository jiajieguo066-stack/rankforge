import { cookies, headers } from "next/headers";
import { isUiLocale, type UiLocale } from "@/config/languages";

export async function getRequestLocale(): Promise<UiLocale> {
  const headerStore = await headers();
  const fromHeader = headerStore.get("x-locale");
  if (isUiLocale(fromHeader)) return fromHeader;
  const cookieStore = await cookies();
  const fromCookie = cookieStore.get("rf_locale")?.value;
  if (isUiLocale(fromCookie)) return fromCookie;
  return "en";
}
