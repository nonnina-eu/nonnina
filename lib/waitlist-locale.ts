import type { Locale } from "@/lib/i18n";

export function waitlistLocaleFromReferer(referer: string | null): Locale {
  if (!referer) return "it";
  try {
    const path = new URL(referer).pathname;
    if (path === "/en" || path.startsWith("/en/")) return "en";
    if (path === "/ro" || path.startsWith("/ro/")) return "ro";
  } catch {
    /* ignore */
  }
  return "it";
}