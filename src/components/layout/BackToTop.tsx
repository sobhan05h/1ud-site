"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { EASE } from "@/components/ui/interactive";

/** Appears after the visitor has scrolled about one and a bit screens. Only state changes at the threshold. */
export default function BackToTop({ label }: { label: string }) {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (y) => {
    setVisible(y > window.innerHeight * 1.2);
  });

  return (
    <AnimatePresence>
      {visible ? (
        <motion.button
          key="back-to-top"
          type="button"
          aria-label={label}
          title={label}
          initial={{ opacity: 0, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.9 }}
          transition={{ duration: 0.35, ease: EASE }}
          onClick={() => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          className="fixed bottom-4 end-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-ink-800/95 text-fg shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] transition-colors hover:border-brand-cyan/50 hover:text-brand-cyan md:bottom-6 md:end-6 md:h-11 md:w-11 md:backdrop-blur"
        >
          <ArrowUp size={18} aria-hidden="true" />
        </motion.button>
      ) : null}
    </AnimatePresence>
  );
}
