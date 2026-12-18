"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cx } from "@/lib/utils";
import { useDir } from "@/components/motion/context";

export type Direction = "up" | "down" | "start" | "end" | "scale" | "blur";

export const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Hidden and visible states for each direction. "start" and "end" are logical:
 * in an RTL page, content that enters from the start side arrives from the right.
 */
function directional(direction: Direction, distance: number, dir: "rtl" | "ltr", reduce: boolean) {
  const hidden: Record<string, string | number> = { opacity: 0 };
  const shown: Record<string, string | number> = { opacity: 1 };
  if (!reduce) {
    const sign = dir === "rtl" ? 1 : -1;
    switch (direction) {
      case "up":
        hidden.y = distance;
        shown.y = 0;
        break;
      case "down":
        hidden.y = -distance;
        shown.y = 0;
        break;
      case "start":
        hidden.x = sign * distance * 0.5;
        shown.x = 0;
        break;
      case "end":
        hidden.x = -sign * distance * 0.5;
        shown.x = 0;
        break;
      case "scale":
        hidden.scale = 0.94;
        shown.scale = 1;
        break;
      case "blur":
        // Named for its look. It uses opacity and a short rise, because animating filters is costly on phones.
        hidden.y = distance * 0.4;
        shown.y = 0;
        break;
    }
  }
  return { hidden, shown };
}

/** Reveal variants for one element, with its own delay and duration. */
export function useRevealVariants(direction: Direction = "up", distance = 28, delay = 0, duration = 0.9): Variants {
  const dir = useDir();
  const reduce = Boolean(useReducedMotion());
  const { hidden, shown } = directional(direction, distance, dir, reduce);
  return {
    hidden,
    show: { ...shown, transition: { duration, delay, ease: EASE } },
  };
}

/** Fades and moves children into view once. Direction gives each section its own motion identity. */
export function Reveal({
  children,
  delay = 0,
  direction = "up",
  distance = 28,
  duration = 0.9,
  className,
}: {
  children: ReactNode;
  delay?: number;
  direction?: Direction;
  distance?: number;
  duration?: number;
  className?: string;
}) {
  const variants = useRevealVariants(direction, distance, delay, duration);
  return (
    <motion.div className={className} variants={variants} initial="hidden" whileInView="show" viewport={{ once: true, margin: "-60px" }}>
      {children}
    </motion.div>
  );
}

/** Parent for staggered children. Children use <StaggerItem />, which inherits this timing. */
export function Stagger({
  children,
  className,
  step = 0.09,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  step?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: step, delayChildren: delay, duration: 0.85, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  direction = "up",
  distance = 24,
}: {
  children: ReactNode;
  className?: string;
  direction?: Direction;
  distance?: number;
}) {
  const dir = useDir();
  const reduce = Boolean(useReducedMotion());
  const { hidden, shown } = directional(direction, distance, dir, reduce);
  // No transition here: the parent Stagger supplies duration, ease and stagger timing.
  return (
    <motion.div className={className} variants={{ hidden, show: shown }}>
      {children}
    </motion.div>
  );
}

/** A surface with a soft light that follows the pointer. */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);
  const background = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(57,139,255,0.16), transparent 70%)`;
  const [hovered, setHovered] = useState(false);

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(event.clientX - rect.left);
    mouseY.set(event.clientY - rect.top);
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cx(
        "surface relative overflow-hidden rounded-2xl transition-[border-color,box-shadow] duration-500",
        hovered && "border-brand-cyan/25 shadow-[0_24px_60px_-30px_rgba(57,139,255,0.35)]",
        className,
      )}
    >
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 transition-opacity duration-500" style={{ background, opacity: hovered ? 1 : 0 }} />
      <div className="relative h-full">{children}</div>
    </div>
  );
}

/** Subtle 3D tilt for mouse users. Disabled for touch and reduced motion. */
export function TiltCard({ children, className }: { children: ReactNode; className?: string }) {
  const reduce = useReducedMotion();
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const rotateX = useSpring(useTransform(py, [0, 1], [4, -4]), { stiffness: 160, damping: 22 });
  const rotateY = useSpring(useTransform(px, [0, 1], [-4, 4]), { stiffness: 160, damping: 22 });

  return (
    <motion.div
      className={className}
      style={reduce ? undefined : { rotateX, rotateY, transformPerspective: 1000 }}
      onPointerMove={(event) => {
        if (event.pointerType !== "mouse") return;
        const rect = event.currentTarget.getBoundingClientRect();
        px.set((event.clientX - rect.left) / rect.width);
        py.set((event.clientY - rect.top) / rect.height);
      }}
      onPointerLeave={() => {
        px.set(0.5);
        py.set(0.5);
      }}
    >
      {children}
    </motion.div>
  );
}

/** Copies text to the clipboard and shows a short confirmation. */
export function CopyButton({
  value,
  labels,
  className,
}: {
  value: string;
  labels: { idle: string; done: string; fail: string };
  className?: string;
}) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState("done");
    } catch {
      setState("fail");
    }
    window.setTimeout(() => setState("idle"), 2200);
  };

  return (
    <button type="button" onClick={copy} className={className} aria-live="polite">
      {state === "idle" ? labels.idle : state === "done" ? labels.done : labels.fail}
    </button>
  );
}
