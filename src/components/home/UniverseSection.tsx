"use client";

import dynamic from "next/dynamic";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { cx } from "@/lib/utils";
import { Spotlight, Stagger, StaggerItem, EASE } from "@/components/ui/interactive";
import { AmbientGlow, Parallax } from "@/components/motion/effects";
import type { Locale, UniverseNode } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { t } from "@/i18n/config";

const UniverseScene = dynamic(() => import("../three/UniverseScene"), {
  ssr: false,
  loading: () => <div className="h-full w-full" aria-hidden="true" />,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function UniverseSection({
  nodes,
  locale,
  dict,
}: {
  nodes: UniverseNode[];
  locale: Locale;
  dict: Dictionary;
}) {
  const [selected, setSelected] = useState(nodes[0]?.id ?? "");
  const [use3D, setUse3D] = useState(false);
  const [active, setActive] = useState(false);
  const container = useRef<HTMLDivElement>(null);
  const labelEls = useRef<Record<string, HTMLElement | null>>({});
  const reduced = useReducedMotion();

  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setUse3D(query.matches && supportsWebGL());
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // The scene renders only while it is near the viewport.
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [use3D]);

  const views = useMemo(() => nodes.map((n) => ({ id: n.id, label: t(n.label, locale) })), [nodes, locale]);
  const active_ = nodes.find((n) => n.id === selected) ?? nodes[0];

  if (!use3D) {
    // Mobile, no WebGL, and prerendered HTML: an accessible 2D version with the same content.
    return (
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" step={0.08}>
        {nodes.map((node) => (
          <StaggerItem key={node.id}>
            <Spotlight className="h-full p-6">
              <h3 className="text-lg font-semibold text-fg">{t(node.label, locale)}</h3>
              <p className="mt-3 text-sm leading-relaxed text-fg-muted">{t(node.text, locale)}</p>
            </Spotlight>
          </StaggerItem>
        ))}
      </Stagger>
    );
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr]">
      <Parallax distance={26} className="relative">
        <AmbientGlow className="-inset-10 h-auto w-auto" distance={60} />
        <div
          ref={container}
          className="surface bg-grid relative aspect-[4/3] min-h-[440px] overflow-hidden rounded-3xl"
        >
          <motion.div
            className="absolute inset-0"
            role="application"
            aria-label={dict.home.universeTitle}
            initial={reduced ? false : { opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <UniverseScene nodes={views} selected={selected} onSelect={setSelected} reduced={Boolean(reduced)} labels={labelEls} active={active} />
          </motion.div>
          {/* Labels are DOM elements placed over the canvas. They never pass through React's render cycle. */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            {nodes.map((node) => (
              <span
                key={node.id}
                ref={(el) => {
                  labelEls.current[node.id] = el;
                }}
                className={cx(
                  "absolute start-0 top-0 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-medium tracking-wide opacity-0 backdrop-blur-sm transition-colors duration-500",
                  node.id === selected
                    ? "border-brand-cyan/60 bg-ink-900/90 text-fg"
                    : "border-white/10 bg-ink-900/80 text-fg-muted",
                )}
              >
                {t(node.label, locale)}
              </span>
            ))}
          </div>
        </div>
      </Parallax>

      <div className="surface flex flex-col rounded-3xl p-7 md:p-9">
        <span className="text-xs uppercase tracking-[0.2em] text-brand-cyan">{dict.nodes.selected}</span>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active_?.id}
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <h3 className="mt-4 text-3xl font-semibold tracking-editorial text-fg">{active_ ? t(active_.label, locale) : ""}</h3>
            <p className="mt-4 text-pretty leading-relaxed text-fg-muted">{active_ ? t(active_.text, locale) : ""}</p>
          </motion.div>
        </AnimatePresence>
        <ul className="mt-auto flex flex-wrap gap-2 pt-8" aria-label={dict.home.universeTitle}>
          {nodes.map((node) => {
            const isSelected = node.id === selected;
            return (
              <li key={node.id}>
                <button
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setSelected(node.id)}
                  className={cx(
                    "relative isolate rounded-full border px-4 py-2 text-sm transition-colors duration-300",
                    isSelected ? "border-brand-cyan/60 text-fg" : "border-white/10 text-fg-muted hover:border-white/25 hover:text-fg",
                  )}
                >
                  {isSelected ? (
                    <motion.span
                      layoutId="universe-pill"
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 rounded-full bg-brand-blue/25"
                      transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    />
                  ) : null}
                  {t(node.label, locale)}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
