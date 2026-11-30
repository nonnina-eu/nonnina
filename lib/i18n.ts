import { en } from "./dictionaries/en";
import { it } from "./dictionaries/it";
import { ro } from "./dictionaries/ro";
import type { Dictionary } from "./dictionaries/en";

export const locales = ["it", "en", "ro"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "it";
export const LOCALE_COOKIE = "nonnina-locale";

const dictionaries: Record<Locale, Dictionary> = { it, en, ro };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

/** Public path of a locale's home page: Italian lives at "/". */
export function localePath(locale: Locale): string {
  return locale === defaultLocale ? "/" : `/${locale}`;
}

export const ogLocale: Record<Locale, string> = { it: "it_IT", en: "en_GB", ro: "ro_RO" };
export type { Dictionary };
