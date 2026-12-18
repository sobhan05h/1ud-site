import type { Metadata } from "next";
import type { Locale } from "@/data/types";
import { siteData } from "@/data/site-data";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";

export const siteUrl = siteData.brand.url;

type MetaKey = "home" | "about" | "services" | "projects" | "experience" | "contact";

const absolute = (path: string) => `${siteUrl}${path}`;

/** Builds full page metadata with canonical, hreflang alternates, Open Graph, and Twitter cards. */
export function buildMetadata(
  locale: Locale,
  key: MetaKey,
  path: string,
  override?: { title?: string; description?: string; image?: string },
): Metadata {
  const meta = getDictionary(locale).meta[key];
  const title = override?.title ?? meta.title;
  const description = override?.description ?? meta.description;
  const url = absolute(localePath(locale, path));
  const image = absolute(override?.image ?? siteData.brand.logo);

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    alternates: {
      canonical: url,
      languages: {
        fa: absolute(localePath("fa", path)),
        en: absolute(localePath("en", path)),
        "x-default": absolute(localePath("fa", path)),
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "1UD",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      alternateLocale: locale === "fa" ? ["en_US"] : ["fa_IR"],
      type: "website",
      images: [{ url: image, width: 512, height: 512, alt: "1UD" }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}
