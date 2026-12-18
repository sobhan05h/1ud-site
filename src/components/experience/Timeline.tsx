"use client";

import { motion, useInView, useReducedMotion, useScroll, useSpring } from "framer-motion";
import { useRef, type ReactNode } from "react";
import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatDigits, t } from "@/i18n/config";
import { Reveal } from "@/components/ui/interactive";

/** One entry. It becomes active while it sits near the middle of the viewport. */
function TimelineEntry({ children }: { children: (active: boolean) => ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  const active = useInView(ref, { margin: "-45% 0px -45% 0px" });
  return (
    <li ref={ref} className="relative ps-10 pb-14 last:pb-0 md:ps-14">
      {children(active)}
    </li>
  );
}

export default function Timeline({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const reduce = useReducedMotion();
  const list = useRef<HTMLOListElement>(null);
  // The rail draws as the list passes through the viewport. Motion values only, no React re-renders.
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 75%", "end 60%"] });
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 });

  const periodLabel = (from: string, to: string) => {
    const end = to === "present" ? dict.experience.present : formatDigits(to, locale);
    return `${formatDigits(from, locale)} – ${end}`;
  };

  return (
    <div>
      <ol ref={list} className="relative ms-2 md:ms-4">
        <span aria-hidden="true" className="absolute start-0 top-0 h-full w-px overflow-hidden bg-white/10">
          <motion.span
            className="block h-full w-full origin-top bg-gradient-to-b from-brand-cyan via-brand-electric to-transparent"
            style={{ scaleY: reduce ? 1 : rail }}
          />
        </span>
        {siteData.experiences.map((ex) => (
          <TimelineEntry key={ex.id}>
            {(active) => (
              <>
                <span
                  aria-hidden="true"
                  className={`absolute start-0 top-2 h-3 w-3 -translate-x-1/2 rounded-full transition-all duration-700 rtl:translate-x-1/2 ${
                    active
                      ? "scale-125 bg-brand-cyan shadow-[0_0_0_6px_rgba(85,214,255,0.14),0_0_24px_rgba(85,214,255,0.7)]"
                      : "scale-100 bg-brand-cyan/50 shadow-[0_0_0_4px_rgba(85,214,255,0.08)]"
                  }`}
                />
                <Reveal direction="start" delay={0.05}>
                  <p
                    className={`font-mono text-xs tracking-wider text-brand-cyan transition-opacity duration-500 ${active ? "opacity-100" : "opacity-60"}`}
                    dir="auto"
                  >
                    {periodLabel(ex.from, ex.to)}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-editorial text-fg md:text-3xl">{t(ex.role, locale)}</h3>
                  <p className="mt-2 text-sm font-medium text-fg-muted">{t(ex.company, locale)}</p>
                  <p className="mt-5 max-w-2xl text-pretty leading-relaxed text-fg-muted">{t(ex.description, locale)}</p>
                </Reveal>
              </>
            )}
          </TimelineEntry>
        ))}
      </ol>
      <p className="mt-12 text-xs text-fg-muted/80">{dict.experience.calendarNote}</p>
    </div>
  );
}
