"use client";

import dynamic from "next/dynamic";
import { useReducedMotion, useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import OrbFallback from "./OrbFallback";

/** The 3D scene loads only in the browser, after the page has rendered. */
const BrandScene = dynamic(() => import("../three/BrandScene"), {
  ssr: false,
  loading: () => <OrbFallback />,
});

function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export default function HeroVisual({ label }: { label: string }) {
  const [webgl, setWebgl] = useState<boolean | null>(null);
  const [compact, setCompact] = useState(false);
  const [active, setActive] = useState(true);
  const reduced = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);
  const progress = useRef(0.5);

  // Scroll progress is stored in a ref. The 3D scene reads it each frame, so React does not re-render on scroll.
  const { scrollYProgress } = useScroll({ target: container, offset: ["start end", "end start"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => {
    progress.current = v;
  });

  useEffect(() => {
    setWebgl(supportsWebGL());
    const query = window.matchMedia("(max-width: 767px)");
    const update = () => setCompact(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Pause rendering while the hero visual is off screen.
  useEffect(() => {
    const el = container.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: "120px 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, [webgl]);

  return (
    <div ref={container} className="relative mx-auto aspect-square w-full max-w-[560px]" role="img" aria-label={label}>
      <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgba(57,139,255,0.18),transparent_62%)]" aria-hidden="true" />
      {webgl ? (
        <BrandScene compact={compact} reduced={Boolean(reduced)} progress={progress} active={active} />
      ) : (
        <OrbFallback />
      )}
    </div>
  );
}
