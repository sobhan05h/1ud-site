import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { locales, localePath, formatDigits, t } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getProject, getProjectNeighbors, projects } from "@/lib/content";
import { resolveLocale } from "@/lib/route";
import { buildMetadata } from "@/lib/seo";
import { isRepositoryUrl } from "@/lib/utils";
import { siteData } from "@/data/site-data";
import CtaBand from "@/components/layout/CtaBand";
import { ButtonLink, Tag } from "@/components/ui";
import { Reveal } from "@/components/ui/interactive";
import { ClipReveal, SplitWords } from "@/components/motion/effects";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((project) => ({ locale, slug: project.slug })));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const title = `${t(project.title, locale)} | 1UD`;
  return buildMetadata(locale, "projects", `/projects/${slug}`, {
    title,
    description: t(project.description, locale),
    image: project.image,
  });
}

export default async function ProjectDetail({ params }: { params: Params }) {
  const locale = await resolveLocale(params);
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const dict = getDictionary(locale);
  const { prev, next } = getProjectNeighbors(slug);
  const title = t(project.title, locale);
  const description = t(project.description, locale);
  const BackArrow = locale === "fa" ? ArrowRight : ArrowLeft;
  const ForwardArrow = locale === "fa" ? ArrowLeft : ArrowRight;

  return (
    <>
      <section className="mx-auto max-w-7xl px-5 pb-24 pt-36 md:px-8 md:pt-44">
        <Link href={localePath(locale, "/projects")} className="inline-flex items-center gap-2 text-sm text-fg-muted transition-colors hover:text-fg">
          <BackArrow size={16} aria-hidden="true" />
          {dict.common.backToProjects}
        </Link>

        <div className="mt-10 grid items-start gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <Reveal>
            <p className="font-mono text-sm text-brand-electric">{String(projects.indexOf(project) + 1).padStart(2, "0")}</p>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.08] tracking-editorial text-fg sm:text-6xl">
              <SplitWords as="span" className="block" text={title} step={0.06} />
            </h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-fg-muted">{description}</p>

            <dl className="mt-12 grid grid-cols-2 gap-x-8 gap-y-7 border-y border-white/[0.07] py-8">
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-brand-cyan">{dict.projects.category}</dt>
                <dd className="mt-2 text-fg">{t(project.category, locale)}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-[0.18em] text-brand-cyan">{dict.projects.year}</dt>
                <dd className="mt-2 text-fg">{formatDigits(project.year, locale)}</dd>
              </div>
              <div className="col-span-2">
                <dt className="text-xs uppercase tracking-[0.18em] text-brand-cyan">{dict.projects.technologies}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <Tag key={tag}>{tag}</Tag>
                  ))}
                </dd>
              </div>
            </dl>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={project.liveUrl} external>
                {dict.projects.openLive}
                <ArrowUpRight size={16} aria-hidden="true" className="rtl:-scale-x-100" />
              </ButtonLink>
              {isRepositoryUrl(project.repoUrl) ? (
                <ButtonLink href={project.repoUrl} external variant="outline">
                  <Github size={16} aria-hidden="true" />
                  {dict.common.source}
                </ButtonLink>
              ) : null}
            </div>
          </Reveal>

          <Reveal direction="scale" delay={0.15}>
            <ClipReveal radius={24} className="surface relative overflow-hidden rounded-3xl p-4 md:p-6">
              <div className="pointer-events-none absolute inset-0 bg-grid opacity-40" aria-hidden="true" />
              <Image
                src={project.image}
                alt={title}
                width={960}
                height={1341}
                sizes="(min-width: 1024px) 45vw, 100vw"
                priority
                className="relative mx-auto h-auto w-full rounded-2xl"
              />
            </ClipReveal>
          </Reveal>
        </div>

        <nav className="mt-24 grid gap-4 border-t border-white/[0.07] pt-10 sm:grid-cols-2" aria-label={dict.projects.pageTitle}>
          <Link href={localePath(locale, `/projects/${prev.slug}`)} className="surface group flex items-center justify-between gap-4 rounded-2xl p-6 transition-colors hover:border-brand-cyan/30">
            <span>
              <span className="block text-xs text-fg-muted">{dict.common.prevProject}</span>
              <span className="mt-1 block text-lg font-semibold text-fg">{t(prev.title, locale)}</span>
            </span>
            <BackArrow size={18} aria-hidden="true" className="text-fg-muted transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" />
          </Link>
          <Link href={localePath(locale, `/projects/${next.slug}`)} className="surface group flex items-center justify-between gap-4 rounded-2xl p-6 text-end transition-colors hover:border-brand-cyan/30">
            <span>
              <span className="block text-xs text-fg-muted">{dict.common.nextProject}</span>
              <span className="mt-1 block text-lg font-semibold text-fg">{t(next.title, locale)}</span>
            </span>
            <ForwardArrow size={18} aria-hidden="true" className="text-fg-muted transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
          </Link>
        </nav>
      </section>
      <CtaBand locale={locale} dict={dict} />
    </>
  );
}
