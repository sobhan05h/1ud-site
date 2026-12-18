"use client";

import { createContext, useContext, type ReactNode } from "react";
import { MotionConfig } from "framer-motion";

export type Dir = "rtl" | "ltr";

const DirContext = createContext<Dir>("ltr");

/**
 * Wraps the locale layout. Provides the text direction to motion components
 * and sets Framer Motion to honour the visitor's reduced-motion preference.
 */
export function MotionRoot({ dir, children }: { dir: Dir; children: ReactNode }) {
  return (
    <DirContext.Provider value={dir}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </DirContext.Provider>
  );
}

export const useDir = (): Dir => useContext(DirContext);
