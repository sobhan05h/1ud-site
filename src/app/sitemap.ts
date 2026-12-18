import type { MetadataRoute } from "next";
import { locales, localePath } from "@/i18n/config";
import { projects } from "@/lib/content";
import { siteUrl } from "@/lib/seo";

export const dynamic = "force-static";

const paths = [
  "",
  "/about",
  "/services",
  "/projects",
  "/experience",
  "/contact",
  ...projects.map((p) => `/projects/${p.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: `${siteUrl}${localePath(locale, path)}`,
      lastModified: new Date("2026-12-01"),
      changeFrequency: "monthly" as const,
      priority: path === "" ? 1 : 0.7,
      alternates: {
        languages: {
          fa: `${siteUrl}${localePath("fa", path)}`,
          en: `${siteUrl}${localePath("en", path)}`,
        },
      },
    })),
  );
}
