import type { Locale } from "./locales";

/** KO는 기본 필드에 두고, 여기엔 EN/ZH/JA만 저장한다. */
export const CONTENT_LOCALES = ["en", "zh", "ja"] as const;
export type ContentLocale = (typeof CONTENT_LOCALES)[number];

export type LocalizedMap = Partial<Record<ContentLocale, string>>;

export const CONTENT_LOCALE_LABELS: Record<ContentLocale, string> = {
  en: "English",
  zh: "中文",
  ja: "日本語",
};

export function parseLocalizedMap(raw: string | null | undefined): LocalizedMap {
  if (!raw?.trim()) return {};
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return {};
    const out: LocalizedMap = {};
    for (const locale of CONTENT_LOCALES) {
      const value = (parsed as Record<string, unknown>)[locale];
      if (typeof value === "string" && value.trim()) {
        out[locale] = value;
      }
    }
    return out;
  } catch {
    return {};
  }
}

export function stringifyLocalizedMap(map: LocalizedMap): string {
  const out: LocalizedMap = {};
  for (const locale of CONTENT_LOCALES) {
    const value = map[locale]?.trim();
    if (value) out[locale] = value;
  }
  return JSON.stringify(out);
}

export function emptyLocalizedMap(): LocalizedMap {
  return { en: "", zh: "", ja: "" };
}

export function toFormLocalizedMap(raw: string | null | undefined): LocalizedMap {
  const parsed = parseLocalizedMap(raw);
  return {
    en: parsed.en ?? "",
    zh: parsed.zh ?? "",
    ja: parsed.ja ?? "",
  };
}

/** locale에 맞는 문구. 없으면 KO(fallback) */
export function pickLocalized(
  fallback: string,
  map: LocalizedMap | string | null | undefined,
  locale: Locale,
): string {
  if (locale === "ko") return fallback;
  const parsed = typeof map === "string" || map == null ? parseLocalizedMap(map) : map;
  const value = parsed[locale as ContentLocale]?.trim();
  return value || fallback;
}
