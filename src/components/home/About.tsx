import { ArrowUpRight, Sparkles } from "lucide-react";
import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { t } from "@/i18n/config";
import { Reveal, Spotlight, Stagger, StaggerItem } from "@/components/ui/interactive";
import { AmbientGlow, ProgressLine, SplitWords } from "@/components/motion/effects";
import { SectionHeading } from "@/components/ui";

/** Brand (1UD) and founder (Sobhan) are presented as two separate blocks. */
export default function About({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { about, hero, brand } = siteData;
  return (
    <div className="relative grid gap-16 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <AmbientGlow className="-start-24 -top-16 h-[360px] w-[360px]" distance={70} />
      <div>
        <SectionHeading tag={dict.home.aboutTag} title={t(about.title, locale)} lead={t(about.subtitle, locale)} />
        <div className="mt-10 space-y-6">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08} direction={i % 2 === 0 ? "start" : "up"} distance={20}>
              <p className="text-pretty text-base leading-[1.85] text-fg-muted md:text-lg">{t(p, locale)}</p>
            </Reveal>
          ))}
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          <Reveal direction="scale">
            <Spotlight className="h-full p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-brand-cyan">{dict.about.brandTitle}</p>
              <p className="mt-4 text-lg font-semibold text-fg">{t(brand.positioning, locale)}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{dict.about.brandText}</p>
            </Spotlight>
          </Reveal>
          <Reveal direction="scale" delay={0.12}>
            <Spotlight className="h-full p-7">
              <p className="text-xs uppercase tracking-[0.2em] text-brand-cyan">{dict.about.founderTitle}</p>
              <p className="mt-4 text-lg font-semibold text-fg">{t(hero.founderName, locale)}</p>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{t(hero.founderRole, locale)}</p>
            </Spotlight>
          </Reveal>
        </div>
      </div>

      <div className="lg:pt-16">
        <p className="mb-6 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-fg-muted">
          <Sparkles size={14} aria-hidden="true" className="text-brand-cyan" />
          {dict.home.principlesTitle}
        </p>
        <ProgressLine className="reveal-line mb-0" />
        <Stagger className="divide-y divide-white/[0.07]" step={0.08}>
          {about.principles.map((principle, i) => (
            <StaggerItem key={principle.id} direction="start" distance={18}>
              <div className="group grid grid-cols-[2.5rem_1fr] gap-4 py-6 md:grid-cols-[3rem_1fr]">
                <span className="pt-1 font-mono text-sm text-brand-electric/80 transition-colors duration-500 group-hover:text-brand-cyan">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-semibold text-fg">
                    {principle.title}
                    <ArrowUpRight size={15} aria-hidden="true" className="text-brand-cyan opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 rtl:-scale-x-100" />
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-fg-muted">{t(principle.text, locale)}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
        <ProgressLine className="reveal-line" />
      </div>
    </div>
  );
}
