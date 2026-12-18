"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { cx } from "@/lib/utils";

export interface RailItem {
  id: string;
  label: string;
}

/** Fixed section index on wide screens. The active section is found with IntersectionObserver, not scroll listeners. */
export default function SectionRail({ items, label }: { items: RailItem[]; label: string }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    items.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(id);
        },
        { rootMargin: "-45% 0px -50% 0px" },
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [items]);

  return (
    <nav aria-label={label} className="fixed end-6 top-1/2 z-30 hidden -translate-y-1/2 2xl:block">
      <ul className="flex flex-col items-end gap-3">
        {items.map((item) => {
          const isActive = item.id === active;
          return (
            <li key={item.id}>
              <a href={`#${item.id}`} aria-label={item.label} aria-current={isActive ? "true" : undefined} className="group flex items-center gap-3 py-1">
                <span
                  className={cx(
                    "pointer-events-none whitespace-nowrap text-xs opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100",
                    isActive ? "text-fg" : "text-fg-muted",
                  )}
                >
                  {item.label}
                </span>
                <motion.span
                  aria-hidden="true"
                  className={cx("block h-px", isActive ? "bg-brand-cyan" : "bg-white/25 group-hover:bg-white/50")}
                  animate={{ width: isActive ? 30 : 12 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
