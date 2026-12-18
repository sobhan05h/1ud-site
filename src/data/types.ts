export type Locale = "fa" | "en";

/** Every human-readable string is stored in both languages. Persian is the original source text. */
export interface Localized {
  fa: string;
  en: string;
}

export type ProjectKind = "web" | "vision" | "data";

export interface Stat {
  id: string;
  value: Localized;
  label: Localized;
}

export interface Principle {
  id: string;
  title: string;
  text: Localized;
}

export interface Skill {
  id: string;
  name: string;
  category: Localized;
  /** Kept in the content source for reference. It is intentionally not rendered as a percentage. */
  level: number;
  badge: Localized;
}

export interface Service {
  id: string;
  slug: string;
  title: Localized;
  description: Localized;
  tags: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: Localized;
  category: Localized;
  description: Localized;
  tags: string[];
  kinds: ProjectKind[];
  /** Solar Hijri (Persian calendar) year, stored with Latin digits. */
  year: string;
  image: string;
  liveUrl: string;
  repoUrl: string;
}

export interface Experience {
  id: string;
  role: Localized;
  company: Localized;
  description: Localized;
  /** Solar Hijri year. "present" means ongoing. */
  from: string;
  to: string;
}

export interface UniverseNode {
  id: string;
  label: Localized;
  text: Localized;
}

export interface SiteData {
  brand: {
    name: string;
    shortName: string;
    domain: string;
    url: string;
    logo: string;
    tagline: Localized;
    positioning: Localized;
  };
  hero: {
    badge: Localized;
    headline: Localized;
    supporting: Localized;
    intro: Localized;
    founderLabel: Localized;
    founderName: Localized;
    founderRole: Localized;
    founderBio: Localized;
    founderAvatar: string;
    stats: Stat[];
  };
  about: {
    title: Localized;
    subtitle: Localized;
    paragraphs: Localized[];
    principles: Principle[];
  };
  services: Service[];
  skills: Skill[];
  projects: Project[];
  experiences: Experience[];
  universe: UniverseNode[];
  contact: {
    email: string;
    /** Latin digits, national format, for example 09919666206. */
    phone: string;
    telegram: string;
    github: string;
    linkedin: string;
    location: Localized;
    footerNote: Localized;
  };
}
