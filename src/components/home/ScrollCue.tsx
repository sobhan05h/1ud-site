"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import Link from "next/link";

/** Bottom-of-hero cue: a thin line that travels once per cycle, then rests for reduced motion. */
export default function ScrollCue({ label }: { label: string }) {
  const reduce = useReducedMotion();
  return (
    <Link
      href="#about"
      className="absolute bottom-6 start-1/2 hidden -translate-x-1/2 items-center gap-3 text-xs text-fg-muted transition-colors hover:text-fg md:inline-flex rtl:translate-x-1/2"
    >
      <span className="relative block h-9 w-px overflow-hidden bg-white/15" aria-hidden="true">
        <motion.span
          className="absolute inset-x-0 top-0 h-1/2 bg-brand-cyan"
          animate={reduce ? undefined : { y: ["-100%", "220%"] }}
          transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        />
      </span>
      {label}
      <ArrowDown size={13} aria-hidden="true" className="sr-only" />
    </Link>
  );
}
