"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Locale, Project, ProjectKind } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatDigits, localePath, t } from "@/i18n/config";
import { isRepositoryUrl, cx } from "@/lib/utils";
import { Tag } from "@/components/ui";
import { TiltCard } from "@/components/ui/interactive";
import { ClipReveal } from "@/components/motion/effects";

type Filter = "all" | ProjectKind;
const filters: Filter[] = ["all", "web", "data", "vision"];

export default function ProjectsGrid({
  projects,
  locale,
  dict,
}: {
  projects: Project[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [filter, setFilter] = useState<Filter>("all");
  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.kinds.includes(filter))),
    [filter, projects],
  );

  const label = (f: Filter) => (f === "all" ? dict.projects.filterAll : dict.projects.kinds[f]);

  return (
    <div>
      <div role="group" aria-label={dict.projects.pageTitle} className="mb-10 flex flex-wrap gap-2">
        {filters.map((f) => (
          <button
            key={f}
            type="button"
            aria-pressed={filter === f}
            onClick={() => setFilter(f)}
            className={cx(
              "rounded-full border px-4 py-2 text-sm transition-colors",
              filter === f
                ? "border-brand-cyan/50 bg-brand-blue/20 text-fg"
                : "border-white/10 text-fg-muted hover:border-white/25 hover:text-fg",
            )}
          >
            {label(f)}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="py-16 text-center text-fg-muted">{dict.projects.nothingHere}</p>
      ) : null}

      <motion.ul layout className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, index) => {
            const number = formatDigits(String(projects.indexOf(project) + 1).padStart(2, "0"), locale);
            const detail = localePath(locale, `/projects/${project.slug}`);
            const title = t(project.title, locale);
            return (
              <motion.li
                key={project.id}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12, transition: { duration: 0.2 } }}
                transition={{ duration: 0.6, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
              >
                <TiltCard className="h-full">
                  <article className="surface group flex h-full flex-col overflow-hidden rounded-3xl transition-colors duration-500 hover:border-brand-cyan/25">
                    <ClipReveal radius={24} className="overflow-hidden">
                      <Link href={detail} className="relative block aspect-[16/11] overflow-hidden bg-ink-800" tabIndex={-1} aria-hidden="true">
                        <Image
                          src={project.image}
                          alt=""
                          fill
                          sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink-900/80 via-transparent to-transparent" aria-hidden="true" />
                        <span className="absolute start-4 top-4 rounded-full bg-ink-900/80 px-3 py-1 font-mono text-xs text-brand-cyan backdrop-blur transition-transform duration-500 group-hover:-translate-y-0.5">
                          {number}
                        </span>
                      </Link>
                    </ClipReveal>

                    <div className="flex flex-1 flex-col p-7">
                      <div className="flex items-center justify-between gap-3">
                        <p className="text-xs uppercase tracking-[0.16em] text-brand-cyan transition-opacity duration-500 group-hover:opacity-80">{t(project.category, locale)}</p>
                        <span className="shrink-0 whitespace-nowrap text-xs text-fg-muted">
                          {dict.projects.year} {formatDigits(project.year, locale)}
                        </span>
                      </div>
                      <h3 className="mt-3 text-2xl font-semibold tracking-editorial text-fg">
                        <Link href={detail} className="inline-block transition-transform duration-500 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 hover:text-brand-cyan">
                          {title}
                        </Link>
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-fg-muted">{t(project.description, locale)}</p>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {project.tags.map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>

                      <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-7 text-sm">
                        <Link href={detail} className="link-underline inline-flex items-center gap-1.5 font-medium text-fg transition-colors hover:text-brand-cyan">
                          {dict.common.viewProject}
                          <ArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5" />
                        </Link>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${dict.projects.openLive}: ${title}`}
                          className="link-underline text-fg-muted transition-colors hover:text-fg"
                        >
                          {dict.projects.openLive}
                        </a>
                        {isRepositoryUrl(project.repoUrl) ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-fg-muted transition-colors hover:text-fg"
                          >
                            <Github size={14} aria-hidden="true" />
                            {dict.common.source}
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
}
