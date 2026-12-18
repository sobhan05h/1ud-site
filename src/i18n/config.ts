import type { Locale, Localized } from "@/data/types";

export const locales: readonly Locale[] = ["fa", "en"] as const;
export const defaultLocale: Locale = "fa";
export const localeStorageKey = "1ud-locale";

export const isLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

export const dirOf = (locale: Locale): "rtl" | "ltr" => (locale === "fa" ? "rtl" : "ltr");

export const localeName: Record<Locale, string> = { fa: "فارسی", en: "English" };

/** Returns the Localized value for the locale. */
export const t = (value: Localized, locale: Locale): string => value[locale];

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

/** Converts Latin digits to Persian digits. */
export function toPersianDigits(input: string): string {
  return input.replace(/[0-9]/g, (d) => PERSIAN_DIGITS[Number(d)]);
}

/** Converts Persian and Arabic-Indic digits to Latin digits. */
export function toLatinDigits(input: string): string {
  return input
    .replace(/[۰-۹]/g, (d) => String(PERSIAN_DIGITS.indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
}

/** Formats numeric-looking text for the given locale. */
export function formatDigits(input: string, locale: Locale): string {
  return locale === "fa" ? toPersianDigits(toLatinDigits(input)) : toLatinDigits(input);
}

/** Builds a locale-prefixed path, for example localePath("fa", "/about") => "/fa/about". */
export function localePath(locale: Locale, path = ""): string {
  const clean = path === "/" ? "" : path;
  return `/${locale}${clean}`;
}

/** Keeps the current page when switching languages, for example /fa/projects/x => /en/projects/x. */
export function switchLocalePath(pathname: string, to: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length === 0 || !isLocale(segments[0])) return localePath(to);
  segments[0] = to;
  return `/${segments.join("/")}`;
}

export const localeAlternates = (path: string) => ({
  fa: localePath("fa", path),
  en: localePath("en", path),
  "x-default": localePath("fa", path),
});
