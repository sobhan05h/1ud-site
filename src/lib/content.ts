import { siteData } from "@/data/site-data";
import type { Locale, Project, Skill } from "@/data/types";
import { t } from "@/i18n/config";

export const projects: Project[] = siteData.projects;

export const getProject = (slug: string): Project | undefined =>
  projects.find((p) => p.slug === slug);

export const getService = (slug: string) =>
  siteData.services.find((s) => s.slug === slug);

/** Previous and next projects, wrapping around at the ends. */
export function getProjectNeighbors(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  const count = projects.length;
  return {
    prev: projects[(index - 1 + count) % count],
    next: projects[(index + 1) % count],
  };
}

/** Groups skills by their category text in the given locale, preserving source order. */
export function groupSkills(skills: Skill[], locale: Locale) {
  const groups = new Map<string, Skill[]>();
  for (const skill of skills) {
    const label = t(skill.category, locale);
    groups.set(label, [...(groups.get(label) ?? []), skill]);
  }
  return Array.from(groups, ([label, items]) => ({ label, items }));
}

/** Converts a Localized-badge skill into its label for the given locale. */
export const skillBadge = (skill: Skill, locale: Locale) => t(skill.badge, locale);
