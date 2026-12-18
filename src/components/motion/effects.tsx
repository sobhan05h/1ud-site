"use client";

import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useEffect, useRef, useState, type ElementType, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { cx } from "@/lib/utils";
import { EASE } from "@/components/ui/interactive";
import { useDir } from "./context";
import type { Locale } from "@/data/types";
import { formatDigits, toLatinDigits } from "@/i18n/config";

/** Reveals a heading word by word, each word rising from a mask. */
export function SplitWords({
  text,
  as = "span",
  className,
  accentLast = false,
  delay = 0,
  step = 0.07,
}: {
  text: string;
  as?: ElementType;
  className?: string;
  accentLast?: boolean;
  delay?: number;
  step?: number;
}) {
  const reduce = useReducedMotion();
  const words = text.split(/\s+/).filter(Boolean);
  const Tag = as;
  return (
    <Tag className={className} aria-label={text}>
      {words.map((word, i) => (
        <span key={`${word}-${i}`}>
          <span aria-hidden="true" className="inline-block -my-[0.16em] overflow-hidden py-[0.16em] align-top">
            <motion.span
              className={cx("inline-block", accentLast && i === words.length - 1 && "text-gradient")}
              initial={reduce ? false : { y: "110%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 1, delay: delay + i * step, ease: EASE }}
            >
              {word}
            </motion.span>
          </span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </Tag>
  );
}

/** Reveals an image or panel through a rounded clipping mask. */
export function ClipReveal({ children, className, radius = 20 }: { children: ReactNode; className?: string; radius?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { clipPath: `inset(10% 8% 10% 8% round ${radius}px)`, opacity: 0.2 }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${radius}px)`, opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.2, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Moves its content vertically as the element crosses the viewport, creating depth between layers. */
/** True only for desktop-style pointers and wide screens. Phones skip depth transforms to stay smooth. */
function useCanParallax() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px) and (pointer: fine)");
    const update = () => setEnabled(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return enabled;
}

export function Parallax({ children, className, distance = 60 }: { children: ReactNode; className?: string; distance?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const canParallax = useCanParallax();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [distance, -distance]);
  // Scroll offset needs a positioned container, otherwise the measurement is wrong.
  const positioned = /\b(absolute|fixed|sticky|relative)\b/.test(className ?? "");
  return (
    <div ref={ref} className={cx(!positioned && "relative", className)}>
      <motion.div className="h-full w-full" style={{ y: reduce || !canParallax ? 0 : y }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Soft light that drifts slower than the page, used behind sections. */
export function AmbientGlow({ className, distance = 90 }: { className?: string; distance?: number }) {
  return (
    <Parallax distance={distance} className={cx("pointer-events-none absolute -z-10", className)}>
      <div className="h-full w-full rounded-full bg-[radial-gradient(circle,rgba(57,139,255,0.20),rgba(57,139,255,0.06)_40%,transparent_68%)]" />
    </Parallax>
  );
}

/** A hairline that draws itself from the start side when it enters the viewport. */
export function ProgressLine({ className, delay = 0 }: { className?: string; delay?: number }) {
  const dir = useDir();
  return (
    <motion.div
      aria-hidden="true"
      className={cx("h-px w-full", className)}
      style={{ transformOrigin: dir === "rtl" ? "right" : "left" }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 1.4, delay, ease: EASE }}
    />
  );
}

/** Thin divider between sections. It draws in once, then stays quiet. */
export function SectionDivider() {
  return (
    <div className="mx-auto max-w-7xl px-5 md:px-8" aria-hidden="true">
      <ProgressLine className="reveal-line" />
    </div>
  );
}

/**
 * Hairline meter for a skill. It is filled to the level stored in the content data.
 * No percentage text is displayed.
 */
export function SkillMeter({ level, className }: { level: number; className?: string }) {
  const dir = useDir();
  const scale = Math.min(100, Math.max(0, level)) / 100;
  return (
    <div aria-hidden="true" className={cx("h-px w-full overflow-hidden bg-white/10", className)}>
      <motion.div
        className="h-full w-full bg-gradient-to-r from-brand-blue via-brand-electric to-brand-cyan"
        style={{ transformOrigin: dir === "rtl" ? "right" : "left" }}
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: scale }}
        viewport={{ once: true }}
        transition={{ duration: 1.5, delay: 0.15, ease: EASE }}
      />
    </div>
  );
}

/**
 * Animates a statistic from zero to its exact stored value. The final text is identical to
 * the content value, including its digit system and any prefix or suffix.
 */
export function CountUp({ value, locale, className }: { value: string; locale: Locale; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduce = useReducedMotion();
  const [text, setText] = useState(value);

  useEffect(() => {
    const latin = toLatinDigits(value);
    const match = latin.match(/^(\D*)(\d+)(.*)$/);
    if (!inView || reduce || !match) return;
    const [, pre, num, post] = match;
    const target = Number(num);
    const controls = animate(0, target, {
      duration: 1.5,
      ease: EASE,
      onUpdate: (v) => setText(formatDigits(`${pre}${Math.round(v)}${post}`, locale)),
      onComplete: () => setText(value),
    });
    return () => controls.stop();
  }, [inView, reduce, value, locale]);

  return (
    <span ref={ref} className={cx(locale === "en" && "tabular-nums", className)}>
      {text}
    </span>
  );
}

/** Subtle magnetic pull toward the pointer. Desktop mouse only. */
export function Magnetic({ children, className, strength = 0.22 }: { children: ReactNode; className?: string; strength?: number }) {
  const reduce = useReducedMotion();
  const x = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });
  const y = useSpring(0, { stiffness: 220, damping: 18, mass: 0.4 });
  return (
    <motion.div
      className={cx("inline-flex", className)}
      style={{ x: reduce ? 0 : x, y: reduce ? 0 : y }}
      onPointerMove={(event: ReactPointerEvent<HTMLDivElement>) => {
        if (reduce || event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
        y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
