/**
 * Post-login redirect target. Same-origin relative paths only.
 * Rejects absolute URLs, protocol-relative `//…`, and `\` host tricks
 * (e.g. `/\\evil.example.com` → https://evil.example.com/).
 */
export function safeNextPath(raw: string | null | undefined): string {
  if (!raw) return "/";
  let value = raw.trim();
  try {
    value = decodeURIComponent(value);
  } catch {
    return "/";
  }
  if (
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.includes("\\")
  ) {
    return "/";
  }
  if (value === "/login" || value.startsWith("/login?")) return "/";

  try {
    const base = "https://crustory.invalid";
    const url = new URL(value, base);
    if (url.origin !== base) return "/";
    if (url.username || url.password) return "/";
    const next = `${url.pathname}${url.search}${url.hash}`;
    if (next === "/login" || next.startsWith("/login?")) return "/";
    return next;
  } catch {
    return "/";
  }
}
