import { NextResponse, type NextRequest } from "next/server";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  isLocale,
  isSearchBot,
  parseAcceptLanguage,
} from "@/lib/i18n/locales";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();
  response.headers.set("Vary", "Accept-Language, Cookie");

  const existing = request.cookies.get(LOCALE_COOKIE)?.value;

  if (isLocale(existing)) {
    return response;
  }

  const ua = request.headers.get("user-agent");
  const locale = isSearchBot(ua)
    ? DEFAULT_LOCALE
    : parseAcceptLanguage(request.headers.get("accept-language"));

  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return response;
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|icon.png|apple-icon.png|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico)$).*)",
  ],
};
