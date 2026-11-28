import { cookies, headers } from "next/headers";
import {
  LOCALE_COOKIE,
  resolveRequestLocale,
  type Locale,
} from "@/lib/i18n/locales";

/** App Router helper: read cookie + headers and resolve locale. */
export async function getRequestLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const headerStore = await headers();
  return resolveRequestLocale({
    cookieValue: cookieStore.get(LOCALE_COOKIE)?.value,
    acceptLanguage: headerStore.get("accept-language"),
    userAgent: headerStore.get("user-agent"),
  });
}
