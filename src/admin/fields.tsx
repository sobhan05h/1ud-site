"use client";

import type { ReactNode } from "react";
import { ArrowDown, ArrowUp, Trash2 } from "lucide-react";
import type { Localized } from "@/data/types";

export const inputClass =
  "w-full rounded-lg border border-white/10 bg-ink-900 px-3 py-2.5 text-sm text-fg outline-none transition-colors placeholder:text-fg-muted/40 focus:border-brand-cyan/60";

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium uppercase tracking-wider text-fg-muted">{label}</span>
      {children}
      {hint ? <span className="block text-xs text-fg-muted/70">{hint}</span> : null}
    </label>
  );
}

export function TextInput({
  value,
  onChange,
  ltr,
  placeholder,
  label,
  hint,
}: {
  value: string;
  onChange: (value: string) => void;
  ltr?: boolean;
  placeholder?: string;
  label: string;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <input
        className={inputClass}
        value={value}
        dir={ltr ? "ltr" : undefined}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </Field>
  );
}

export function TextArea({
  value,
  onChange,
  label,
  rows = 4,
  hint,
}: {
  value: string;
  onChange: (value: string) => void;
  label: string;
  rows?: number;
  hint?: string;
}) {
  return (
    <Field label={label} hint={hint}>
      <textarea className={`${inputClass} resize-y leading-relaxed`} rows={rows} value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

/** Persian and English inputs side by side. Each uses its own text direction. */
export function BiInput({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: Localized;
  onChange: (value: Localized) => void;
  multiline?: boolean;
  rows?: number;
}) {
  const control = (lang: "fa" | "en") => {
    const dir = lang === "fa" ? "rtl" : "ltr";
    const current = value[lang];
    if (multiline) {
      return (
        <textarea
          aria-label={`${label} · ${lang === "fa" ? "Persian" : "English"}`}
          className={`${inputClass} resize-y leading-relaxed`}
          rows={rows}
          dir={dir}
          value={current}
          onChange={(e) => onChange({ ...value, [lang]: e.target.value })}
        />
      );
    }
    return (
      <input
        aria-label={`${label} · ${lang === "fa" ? "Persian" : "English"}`}
        className={inputClass}
        dir={dir}
        value={current}
        onChange={(e) => onChange({ ...value, [lang]: e.target.value })}
      />
    );
  };
  return (
    <div className="space-y-2">
      <span className="text-xs font-medium uppercase tracking-wider text-fg-muted">{label}</span>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="space-y-1">
          <span className="text-[11px] text-brand-cyan">Persian (fa)</span>
          {control("fa")}
        </div>
        <div className="space-y-1">
          <span className="text-[11px] text-brand-cyan">English (en)</span>
          {control("en")}
        </div>
      </div>
    </div>
  );
}

export function ImageField({
  label,
  src,
  onFile,
  busy,
}: {
  label: string;
  src: string;
  onFile: (file: File) => void;
  busy?: boolean;
}) {
  return (
    <div className="space-y-2">
      <span className="text-xs font-medium uppercase tracking-wider text-fg-muted">{label}</span>
      <div className="flex flex-wrap items-center gap-4 rounded-xl border border-white/10 bg-ink-900/60 p-4">
        {src ? (
          <img src={src} alt="" className="h-24 w-20 rounded-lg object-cover" />
        ) : (
          <div className="flex h-24 w-20 items-center justify-center rounded-lg border border-dashed border-white/15 text-xs text-fg-muted">
            none
          </div>
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <p className="truncate font-mono text-xs text-fg-muted">{src || "—"}</p>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp"
            disabled={busy}
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onFile(file);
              e.target.value = "";
            }}
            className="block text-xs text-fg-muted file:me-3 file:rounded-full file:border-0 file:bg-brand-blue file:px-4 file:py-2 file:text-xs file:text-white hover:file:bg-brand-electric"
          />
          <p className="text-[11px] text-fg-muted/70">
            {busy ? "Processing image…" : "Resized and converted to WebP. Written to public/ when you export the ZIP."}
          </p>
        </div>
      </div>
    </div>
  );
}

export function ItemCard({
  index,
  total,
  title,
  onUp,
  onDown,
  onRemove,
  children,
}: {
  index: number;
  total: number;
  title: string;
  onUp: () => void;
  onDown: () => void;
  onRemove: () => void;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-ink-800/60 p-5 md:p-6">
      <header className="mb-5 flex items-center justify-between gap-3">
        <h4 className="truncate text-sm font-semibold text-fg">
          <span className="me-2 font-mono text-brand-cyan">{String(index + 1).padStart(2, "0")}</span>
          {title || "Untitled"}
        </h4>
        <div className="flex shrink-0 items-center gap-1">
          <IconButton label="Move up" onClick={onUp} disabled={index === 0}>
            <ArrowUp size={14} />
          </IconButton>
          <IconButton label="Move down" onClick={onDown} disabled={index === total - 1}>
            <ArrowDown size={14} />
          </IconButton>
          <IconButton label="Remove" onClick={onRemove} danger>
            <Trash2 size={14} />
          </IconButton>
        </div>
      </header>
      <div className="space-y-5">{children}</div>
    </section>
  );
}

export function IconButton({
  label,
  onClick,
  disabled,
  danger,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-fg-muted transition-colors disabled:opacity-30 ${
        danger ? "hover:border-red-400/50 hover:text-red-300" : "hover:border-white/25 hover:text-fg"
      }`}
    >
      {children}
    </button>
  );
}

export function Button({
  onClick,
  children,
  tone = "primary",
  type = "button",
  disabled,
}: {
  onClick?: () => void;
  children: ReactNode;
  tone?: "primary" | "ghost" | "danger";
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const tones = {
    primary: "bg-brand-blue text-white hover:bg-brand-electric",
    ghost: "border border-white/15 text-fg hover:border-brand-cyan/50",
    danger: "border border-red-400/40 text-red-300 hover:bg-red-500/10",
  } as const;
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors disabled:opacity-40 ${tones[tone]}`}
    >
      {children}
    </button>
  );
}
