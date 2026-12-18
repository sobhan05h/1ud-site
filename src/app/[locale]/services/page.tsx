import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/site-data";
import { getDictionary } from "@/i18n/dictionaries";
import { localePath, t } from "@/i18n/config";
import { resolveLocale } from "@/lib/route";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/layout/PageHero";
import CtaBand from "@/components/layout/CtaBand";
import { Tag } from "@/components/ui";
import { Reveal, Spotlight } from "@/components/ui/interactive";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "services", "/services");
}

export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHero tag={dict.services.pageTag} title={dict.services.pageTitle} lead={dict.services.pageLead} />
      <section className="mx-auto max-w-7xl px-5 pb-10 md:px-8">
        <div className="grid gap-6">
          {siteData.services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.04}>
              <Spotlight className="scroll-mt-28" >
                <article id={service.slug} className="grid gap-10 p-8 md:grid-cols-[0.8fr_1.2fr] md:p-12">
                  <div>
                    <p className="font-mono text-sm text-brand-electric">{String(i + 1).padStart(2, "0")}</p>
                    <h2 className="mt-4 text-3xl font-semibold tracking-editorial text-fg md:text-4xl">{t(service.title, locale)}</h2>
                  </div>
                  <div className="flex flex-col">
                    <p className="text-pretty text-base leading-relaxed text-fg-muted md:text-lg">{t(service.description, locale)}</p>
                    <p className="mt-8 text-xs uppercase tracking-[0.2em] text-brand-cyan">{dict.services.technologies}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {service.tags.map((tag) => (
                        <Tag key={tag}>{tag}</Tag>
                      ))}
                    </div>
                    <Link href={localePath(locale, "/contact")} className="mt-auto inline-flex items-center gap-2 pt-10 text-sm font-medium text-fg transition-colors hover:text-brand-cyan">
                      {dict.services.contactCta}
                      <ArrowUpRight size={16} aria-hidden="true" className="rtl:-scale-x-100" />
                    </Link>
                  </div>
                </article>
              </Spotlight>
            </Reveal>
          ))}
        </div>
      </section>
      <div className="mt-24">
        <CtaBand locale={locale} dict={dict} />
      </div>
    </>
  );
}
