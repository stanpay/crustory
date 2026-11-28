/** HTML에서 첫 번째 img src를 뽑아 목록 썸네일로 쓴다. */
export function extractFirstImageSrc(html: string): string {
  const match = html.match(/<img\b[^>]*\bsrc\s*=\s*("([^"]*)"|'([^']*)'|([^\s>]+))/i);
  if (!match) return "";
  return (match[2] || match[3] || match[4] || "").trim();
}

export const DEFAULT_HOME_BANNER_HTML = `<img class="banner-fill" src="/images/banners/home-intro-default.webp" alt="러니 — 홈 intro" />`;

export const DEFAULT_HOME_BANNER_CSS = `.banner-fill {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}`;
