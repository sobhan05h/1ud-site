import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/lib/route";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/layout/CtaBand";
import Timeline from "@/components/experience/Timeline";
import Expertise from "@/components/home/Expertise";
import { SectionHeading } from "@/components/ui";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "experience", "/experience");
}

export default async function ExperiencePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHero tag={dict.experience.pageTag} title={dict.experience.pageTitle} lead={dict.experience.pageLead} />
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <Timeline locale={locale} dict={dict} />
      </section>
      <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8">
        <SectionHeading tag={dict.home.expertiseTag} title={dict.experience.expertiseTitle} lead={dict.experience.expertiseLead} />
        <div className="mt-14">
          <Expertise locale={locale} />
        </div>
      </section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
