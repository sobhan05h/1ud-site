import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/lib/route";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/layout/CtaBand";
import About from "@/components/home/About";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "about", "/about");
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHero tag={dict.about.pageTag} title={dict.about.pageTitle} />
      <section className="mx-auto max-w-7xl px-5 pb-16 md:px-8 md:pb-24">
        <About locale={locale} dict={dict} />
      </section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
