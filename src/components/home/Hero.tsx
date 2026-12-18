import { ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, t } from "@/i18n/config";
import { ButtonLink } from "@/components/ui";
import { Reveal, Stagger, StaggerItem } from "@/components/ui/interactive";
import { AmbientGlow, CountUp, Magnetic, ProgressLine, Parallax, SplitWords } from "@/components/motion/effects";
import HeroVisual from "./HeroVisual";
import ScrollCue from "./ScrollCue";

export default function Hero({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const { hero, brand } = siteData;
  const founderInitial = t(hero.founderName, locale).charAt(0);

  return (
    <section className="relative isolate flex min-h-[100svh] items-center overflow-hidden pb-20 pt-32 md:pt-36">
      {/* Layered background: grid and glows move at different speeds for depth. */}
      <Parallax distance={40} className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid h-full w-full opacity-70" />
      </Parallax>
      <AmbientGlow className="-start-40 top-1/4 h-[520px] w-[520px]" distance={140} />
      <AmbientGlow className="-end-32 bottom-10 h-[380px] w-[380px]" distance={90} />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <Parallax distance={-18}>
          <Reveal direction="down" delay={0.05}>
            <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-ink-800/70 px-4 py-2 text-xs text-fg-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
              </span>
              {t(hero.badge, locale)}
            </span>
          </Reveal>

          <Reveal direction="start" delay={0.15} className="mt-8">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-fg-muted">{dict.hero.eyebrow}</p>
          </Reveal>

          <h1 className="mt-5 text-balance text-[clamp(2.4rem,12vw,3.5rem)] font-semibold leading-[1.02] tracking-editorial text-fg sm:text-6xl lg:text-7xl xl:text-[5.5rem]">
            <SplitWords as="span" className="block" text={t(hero.headline, locale)} accentLast delay={0.25} />
          </h1>

          <Reveal direction="blur" delay={0.6}>
            <p className="mt-6 text-[clamp(1.05rem,5vw,1.35rem)] font-medium tracking-wide text-brand-cyan md:text-2xl">{t(hero.supporting, locale)}</p>
          </Reveal>
          <Reveal direction="up" delay={0.7}>
            <p className="mt-6 max-w-xl text-pretty text-[clamp(0.95rem,4.2vw,1.125rem)] leading-relaxed text-fg-muted md:text-lg">{t(hero.intro, locale)}</p>
          </Reveal>

          <Reveal direction="up" delay={0.85}>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic>
                <ButtonLink href={localePath(locale, "/projects")}>
                  {dict.common.explore}
                  <ArrowUpRight size={16} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
                </ButtonLink>
              </Magnetic>
              <Magnetic>
                <ButtonLink href={localePath(locale, "/contact")} variant="outline">
                  {dict.common.collaborate}
                </ButtonLink>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal direction="up" delay={1}>
            <div className="surface mt-[clamp(1.5rem,8vw,3rem)] flex max-w-xl items-center gap-[clamp(0.75rem,4vw,1.25rem)] rounded-2xl p-[clamp(0.75rem,4vw,1.25rem)]">
              <div className="flex h-[clamp(2.75rem,13vw,3.5rem)] w-[clamp(2.75rem,13vw,3.5rem)] shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-electric to-brand-blue text-lg font-semibold text-white" aria-hidden="true">
                {founderInitial}
              </div>
              <div className="min-w-0">
                <p className="text-xs uppercase tracking-[0.18em] text-brand-cyan">{t(hero.founderLabel, locale)}</p>
                <p className="mt-1 text-[clamp(0.95rem,4.6vw,1.125rem)] font-semibold text-fg">{t(hero.founderName, locale)}</p>
                <p className="mt-0.5 text-sm text-fg-muted">{t(hero.founderRole, locale)}</p>
              </div>
            </div>
          </Reveal>

          <Stagger step={0.1} delay={1.05} className="mt-12 max-w-xl">
            <dl className="grid grid-cols-2 gap-x-[clamp(1rem,6vw,2rem)] gap-y-6 sm:grid-cols-4">
              {hero.stats.map((stat) => (
                <StaggerItem key={stat.id} direction="up" distance={16}>
                  <div className="border-s border-white/10 ps-4">
                    <dt className="sr-only">{t(stat.label, locale)}</dt>
                    <dd className="text-[clamp(1.25rem,6.5vw,1.5rem)] font-semibold tracking-editorial text-fg">
                      <CountUp value={t(stat.value, locale)} locale={locale} />
                    </dd>
                    <dd className="mt-1 text-xs leading-snug text-fg-muted">{t(stat.label, locale)}</dd>
                  </div>
                </StaggerItem>
              ))}
            </dl>
          </Stagger>
        </Parallax>

        <Parallax distance={48}>
          <Reveal direction="scale" delay={0.2} duration={1.3}>
            <HeroVisual label={`${brand.name} — ${t(brand.tagline, locale)}`} />
          </Reveal>
        </Parallax>
      </div>

      <div className="absolute inset-x-0 bottom-0 px-5 md:px-8" aria-hidden="true">
        <div className="mx-auto max-w-7xl">
          <ProgressLine className="reveal-line" delay={1.2} />
        </div>
      </div>
      <ScrollCue label={dict.hero.scrollHint} />
    </section>
  );
}
