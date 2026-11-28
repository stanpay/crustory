/**
 * Post-login redirect target. Same-origin relative paths only.
 * Rejects absolute URLs and protocol-relative `//…`.
 */
export function safeNextPath(raw: string | null | undefined): string {
  if (!raw) return "/";
  if (!raw.startsWith("/") || raw.startsWith("//")) return "/";
  if (raw === "/login" || raw.startsWith("/login?")) return "/";
  return raw;
}
