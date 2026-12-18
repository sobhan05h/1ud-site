"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import OrbFallback from "./OrbFallback";

/** Loads only in the browser. Until it is ready, the area stays empty, so no placeholder logo flashes. */
const BrandScene = dynamic(() => import("../three/BrandScene"), {
  ssr: false,
  loading: () => null,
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
  const [ready, setReady] = useState(false);
  const reduced = useReducedMotion();
  const container = useRef<HTMLDivElement>(null);
  const progress = useRef(0.5);
  const handleReady = useCallback(() => setReady(true), []);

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
      {webgl === false ? <OrbFallback /> : null}
      {webgl ? (
        <div className={`absolute inset-0 transition-opacity duration-1000 ease-out ${ready ? "opacity-100" : "opacity-0"}`}>
          <BrandScene compact={compact} reduced={Boolean(reduced)} progress={progress} active={active} onReady={handleReady} />
        </div>
      ) : null}
    </div>
  );
}
