export const LOCALES = ["ko", "en", "zh", "ja"] as const;

export type Locale = (typeof LOCALES)[number];

export const LOCALE_COOKIE = "crustory-locale";

/** 사이트 기본 로케일 — Accept-Language·쿠키 없을 때 / 검색봇 */
export const DEFAULT_LOCALE: Locale = "ko";

export const LOCALE_LABELS: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  zh: "中文",
  ja: "日本語",
};

export const LOCALE_SHORT: Record<Locale, string> = {
  ko: "KO",
  en: "EN",
  zh: "ZH",
  ja: "JA",
};

const SEARCH_BOT_UA =
  /Googlebot|Google-InspectionTool|bingbot|DuckDuckBot|Baiduspider|YandexBot|Slurp|facebookexternalhit|Twitterbot|LinkedInBot|Applebot|Yeti|NaverBot|ia_archiver/i;

export function isSearchBot(userAgent: string | null | undefined): boolean {
  return Boolean(userAgent && SEARCH_BOT_UA.test(userAgent));
}

export function isLocale(value: string | null | undefined): value is Locale {
  return LOCALES.includes(value as Locale);
}

/** Accept-Language / navigator.language → 지원 로케일. 그 외는 ko */
export function resolveLocaleFromLanguageTag(tag: string | null | undefined): Locale {
  if (!tag) return DEFAULT_LOCALE;
  const base = tag.trim().toLowerCase().split("-")[0];
  if (base === "ko") return "ko";
  if (base === "en") return "en";
  if (base === "zh") return "zh";
  if (base === "ja") return "ja";
  return DEFAULT_LOCALE;
}

export function parseAcceptLanguage(header: string | null | undefined): Locale {
  if (!header) return DEFAULT_LOCALE;

  const candidates = header
    .split(",")
    .map((part) => {
      const [rawTag, rawQ] = part.trim().split(";q=");
      const q = rawQ ? Number.parseFloat(rawQ) : 1;
      return { tag: rawTag?.trim() ?? "", q: Number.isFinite(q) ? q : 0 };
    })
    .filter((c) => c.tag)
    .sort((a, b) => b.q - a.q);

  for (const { tag } of candidates) {
    const locale = resolveLocaleFromLanguageTag(tag);
    const base = tag.toLowerCase().split("-")[0];
    if (base === "ko" || base === "en" || base === "zh" || base === "ja") {
      return locale;
    }
  }

  return DEFAULT_LOCALE;
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === "undefined") return DEFAULT_LOCALE;
  const tags =
    Array.isArray(navigator.languages) && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];

  for (const tag of tags) {
    const base = tag?.toLowerCase().split("-")[0];
    if (base === "ko" || base === "en" || base === "zh" || base === "ja") {
      return resolveLocaleFromLanguageTag(tag);
    }
  }

  return DEFAULT_LOCALE;
}

/** Open Graph locale tags */
export const OG_LOCALE: Record<Locale, string> = {
  ko: "ko_KR",
  en: "en_US",
  zh: "zh_CN",
  ja: "ja_JP",
};

/**
 * Cookie → (search bot → DEFAULT) → Accept-Language.
 * For server components / generateMetadata.
 */
export async function resolveRequestLocale(opts: {
  cookieValue?: string | null;
  acceptLanguage?: string | null;
  userAgent?: string | null;
}): Promise<Locale> {
  if (isLocale(opts.cookieValue)) return opts.cookieValue;
  if (isSearchBot(opts.userAgent)) return DEFAULT_LOCALE;
  return parseAcceptLanguage(opts.acceptLanguage);
}
