import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isUiLocale } from "@/config/languages";

const PUBLIC_FILE = /\.[^/]+$/;

function requestHeaders(request: NextRequest, pathname: string, locale?: string) {
  const headers = new Headers(request.headers);
  headers.set("x-pathname", pathname);
  if (locale) headers.set("x-locale", locale);
  return headers;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    PUBLIC_FILE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);
  const maybeLocale = segments[0];
  if (isUiLocale(maybeLocale) && maybeLocale !== "en") {
    const rest = "/" + segments.slice(1).join("/");
    const url = request.nextUrl.clone();
    url.pathname = rest === "/" ? "/" : rest.replace(/\/$/, "") || "/";
    const headers = requestHeaders(request, url.pathname, maybeLocale);
    const response = NextResponse.rewrite(url, { request: { headers } });
    response.cookies.set("rf_locale", maybeLocale, { path: "/", maxAge: 31536000, sameSite: "lax" });
    return response;
  }

  const cookieLocale = request.cookies.get("rf_locale")?.value;
  const locale = isUiLocale(cookieLocale) ? cookieLocale : undefined;
  return NextResponse.next({ request: { headers: requestHeaders(request, pathname, locale) } });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
