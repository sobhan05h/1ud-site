import Link from "next/link";
import type { ReactNode } from "react";
import { cx } from "@/lib/utils";
import { SplitWords } from "@/components/motion/effects";
import { Magnetic } from "@/components/motion/effects";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        "inline-flex items-center gap-2 text-[0.72rem] font-medium uppercase tracking-[0.22em] text-brand-cyan",
        className,
      )}
    >
      <span className="h-px w-6 bg-brand-cyan/60" aria-hidden="true" />
      {children}
    </span>
  );
}

/** Section heading. The title reveals word by word as it enters the viewport. */
export function SectionHeading({
  tag,
  title,
  lead,
  align = "start",
}: {
  tag: string;
  title: string;
  lead?: string;
  align?: "start" | "center";
}) {
  return (
    <div className={cx("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <Eyebrow>{tag}</Eyebrow>
      <h2 className="mt-5 text-balance text-3xl font-semibold leading-[1.15] tracking-editorial text-fg md:text-5xl">
        <SplitWords as="span" className="block" text={title} step={0.05} />
      </h2>
      {lead ? <p className="mt-5 text-pretty text-base leading-relaxed text-fg-muted md:text-lg">{lead}</p> : null}
    </div>
  );
}

type ButtonVariant = "primary" | "outline" | "ghost";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand-blue text-white shadow-[0_8px_30px_-12px_rgba(36,107,206,0.8)] hover:bg-brand-electric hover:shadow-[0_14px_40px_-12px_rgba(57,139,255,0.8)]",
  outline: "border border-white/15 text-fg hover:border-brand-cyan/60 hover:bg-white/[0.03]",
  ghost: "text-fg-muted hover:text-fg",
};

export function buttonClass(variant: ButtonVariant = "primary", extra?: string) {
  return cx(
    "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-all duration-300 focus-visible:outline-offset-4 active:scale-[0.98]",
    variants[variant],
    extra,
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass(variant, className)}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={buttonClass(variant, className)}>
      {children}
    </Link>
  );
}

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      dir="auto"
      className={cx(
        "inline-flex items-center rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-fg-muted transition-colors duration-300 group-hover:border-white/15",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Divider() {
  return <div className="reveal-line" aria-hidden="true" />;
}

export { Magnetic };
