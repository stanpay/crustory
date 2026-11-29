/** HTML에서 첫 번째 img src를 뽑아 목록 썸네일로 쓴다. */
export function extractFirstImageSrc(html: string): string {
  const match = html.match(/<img\b[^>]*\bsrc\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i);
  if (!match) return "";
  return (match[2] || match[3] || match[4] || "").trim();
}

const HOME_INTRO_SRC = "/images/banners/home-intro-default.webp";

/** Locale-scoped intro banner (alt per language). */
export const DEFAULT_HOME_BANNER_HTML = [
  `<section data-locale="ko"><img class="banner-fill" src="${HOME_INTRO_SRC}" alt="러니" /></section>`,
  `<section data-locale="en"><img class="banner-fill" src="${HOME_INTRO_SRC}" alt="Runie" /></section>`,
  `<section data-locale="zh"><img class="banner-fill" src="${HOME_INTRO_SRC}" alt="Runie" /></section>`,
  `<section data-locale="ja"><img class="banner-fill" src="${HOME_INTRO_SRC}" alt="Runie" /></section>`,
].join("");

export const DEFAULT_HOME_BANNER_CSS = `section {
  width: 100%;
  height: 100%;
  margin: 0;
}
.banner-fill {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}`;
