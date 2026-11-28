const SCRIPT_RE = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
const EVENT_ATTR_RE = /\son[a-z]+\s*=\s*("[^"]*"|'[^']*'|[^\s>]+)/gi;

/** Admin HTML은 허용하되 script / 인라인 이벤트는 제거 */
export function sanitizeDetailHtml(html: string) {
  return html.replace(SCRIPT_RE, "").replace(EVENT_ATTR_RE, "").trim();
}

const DETAIL_LOCALES = ["ko", "en", "zh", "ja"] as const;

/**
 * 하나의 HTML 안에 `data-locale="ko|en|zh|ja"` 블록이 있으면
 * 현재 언어 블록만 남긴다. 해당 언어가 없으면 ko, 그것도 없으면 원본.
 * data-locale 이 전혀 없으면 그대로 반환(구형 단일 HTML 호환).
 *
 * SSR(Node)·브라우저 모두 동일하게 동작하도록 DOMParser 없이 문자열만 사용한다.
 * (서버에서 미필터 → 클라이언트만 필터하면 hydration 불일치로 4개 언어가 그대로 남을 수 있음)
 */
export function filterDetailHtmlByLocale(html: string, locale: string) {
  const input = html.trim();
  if (!input || !/data-locale\s*=/i.test(input)) return input;

  const sectionRe =
    /<([a-z0-9]+)\b([^>]*\bdata-locale\s*=\s*(["'])(ko|en|zh|ja)\3[^>]*)>([\s\S]*?)<\/\1>/gi;
  const available = new Set<string>();
  const sections: { locale: string; html: string }[] = [];
  let match: RegExpExecArray | null;
  while ((match = sectionRe.exec(input)) !== null) {
    const loc = match[4]!.toLowerCase();
    available.add(loc);
    sections.push({ locale: loc, html: match[0] });
  }
  if (sections.length === 0) return input;

  const normalized = locale.trim().toLowerCase();
  const wanted = available.has(normalized)
    ? normalized
    : available.has("ko")
      ? "ko"
      : sections[0]!.locale;

  return sections
    .filter((s) => s.locale === wanted)
    .map((s) =>
      s.html.replace(/\sdata-locale\s*=\s*(["'])(?:ko|en|zh|ja)\1/i, ""),
    )
    .join("\n")
    .trim();
}

/** 현재 UI 언어 외 data-locale 블록을 숨기는 안전망 CSS */
export function localeVisibilityCss(locale: string) {
  const normalized = DETAIL_LOCALES.includes(
    locale as (typeof DETAIL_LOCALES)[number],
  )
    ? locale
    : "ko";
  return DETAIL_LOCALES.filter((code) => code !== normalized)
    .map(
      (code) =>
        `.pdp-custom-detail [data-locale="${code}"]{display:none!important}`,
    )
    .join("");
}

/**
 * 상세 CSS를 `.pdp-custom-detail` 안으로 스코프해 사이트 전체를 깨지 않게 한다.
 * @media / @keyframes 등은 블록 단위로 재귀 처리한다.
 */
export function scopeDetailCss(css: string, scope = ".pdp-custom-detail") {
  const input = css.trim();
  if (!input) return "";

  let i = 0;
  let out = "";

  function skipWs() {
    while (i < input.length && /\s/.test(input[i]!)) i += 1;
  }

  function readUntil(char: string) {
    let buf = "";
    while (i < input.length && input[i] !== char) {
      buf += input[i];
      i += 1;
    }
    return buf;
  }

  function scopeSelectors(raw: string) {
    return raw
      .split(",")
      .map((part) => {
        const s = part.trim();
        if (!s) return s;
        if (s.startsWith(scope)) return s;
        if (s === "body" || s === "html" || s === ":root") return scope;
        if (s.startsWith("&")) return `${scope}${s.slice(1)}`;
        return `${scope} ${s}`;
      })
      .filter(Boolean)
      .join(", ");
  }

  function parseBlock(): string {
    let result = "";
    while (i < input.length) {
      skipWs();
      if (i >= input.length) break;
      if (input[i] === "}") {
        i += 1;
        break;
      }

      if (input[i] === "/" && input[i + 1] === "*") {
        i += 2;
        while (i < input.length && !(input[i] === "*" && input[i + 1] === "/")) i += 1;
        i += 2;
        continue;
      }

      if (input[i] === "@") {
        const prelude = readUntil("{").trim();
        if (input[i] === "{") i += 1;
        const isNesting =
          prelude.startsWith("@media") ||
          prelude.startsWith("@supports") ||
          prelude.startsWith("@layer") ||
          prelude.startsWith("@container");
        if (isNesting) {
          result += `${prelude} {${parseBlock()}}`;
        } else {
          const body = readUntil("}");
          if (input[i] === "}") i += 1;
          result += `${prelude} {${body}}`;
        }
        continue;
      }

      const selectors = readUntil("{").trim();
      if (input[i] === "{") i += 1;
      const body = readUntil("}");
      if (input[i] === "}") i += 1;
      if (!selectors) continue;
      result += `${scopeSelectors(selectors)} {${body}}`;
    }
    return result;
  }

  out = parseBlock();
  return out;
}

export function hasDetailContent(html: string) {
  return sanitizeDetailHtml(html).length > 0;
}

/**
 * 커스텀 상세 HTML 이미지는 갤러리 LCP보다 아래로 둔다.
 * loading/fetchpriority가 없는 img에 lazy + low를 붙여 대역폭 경쟁을 줄인다.
 */
export function deprioritizeDetailImages(html: string) {
  return html.replace(/<img\b([^>]*)>/gi, (full, rawAttrs: string) => {
    let attrs = rawAttrs;
    if (!/\bloading\s*=/i.test(attrs)) {
      attrs += ' loading="lazy"';
    }
    if (!/\bfetchpriority\s*=/i.test(attrs)) {
      attrs += ' fetchpriority="low"';
    }
    return `<img${attrs}>`;
  });
}
