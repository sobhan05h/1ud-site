import type { Metadata } from "next";
import { siteData } from "@/data/site-data";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/lib/route";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/layout/CtaBand";
import ProjectsGrid from "@/components/projects/ProjectsGrid";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "projects", "/projects");
}

export default async function ProjectsPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHero tag={dict.projects.pageTag} title={dict.projects.pageTitle} lead={dict.projects.pageLead} />
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-8">
        <ProjectsGrid projects={siteData.projects} locale={locale} dict={dict} />
      </section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
