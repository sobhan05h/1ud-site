import { notFound } from "next/navigation";
import type { Locale } from "@/data/types";
import { isLocale } from "@/i18n/config";

/** Validates the [locale] route segment. Unknown locales return 404. */
export async function resolveLocale(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
