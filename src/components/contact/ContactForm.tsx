"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { Send } from "lucide-react";
import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { cx } from "@/lib/utils";
import { Magnetic } from "@/components/motion/effects";

const inputClass =
  "w-full rounded-xl border border-white/10 bg-ink-900/70 px-4 py-3.5 text-fg placeholder:text-fg-muted/50 transition-[border-color,box-shadow] duration-300 focus:border-brand-cyan/60 focus:outline-none focus:shadow-[0_0_0_4px_rgba(85,214,255,0.10)]";

/**
 * Frontend-only form. It opens the visitor's own email app with the message filled in,
 * so nothing is sent to or stored by this website.
 */
export default function ContactForm({ dict }: { locale: Locale; dict: Dictionary }) {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [opening, setOpening] = useState(false);

  useEffect(() => {
    if (!opening) return;
    const timer = window.setTimeout(() => setOpening(false), 2400);
    return () => window.clearTimeout(timer);
  }, [opening]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = { name: name.trim(), email: email.trim(), message: message.trim() };
    if (!trimmed.name || !trimmed.email || !trimmed.message) {
      setError(dict.contact.errorRequired);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed.email)) {
      setError(dict.contact.errorEmail);
      return;
    }
    setError(null);
    const subject = dict.contact.subject.replace("{name}", trimmed.name);
    const body = `${dict.contact.name}: ${trimmed.name}\n${dict.contact.email}: ${trimmed.email}\n\n${trimmed.message}`;
    setOpening(true);
    window.location.href = `mailto:${siteData.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form onSubmit={onSubmit} noValidate className="surface space-y-5 rounded-3xl p-7 md:p-9">
      <div>
        <h3 className="text-xl font-semibold text-fg">{dict.contact.formTitle}</h3>
        <p className="mt-2 text-sm leading-relaxed text-fg-muted">{dict.contact.formNote}</p>
      </div>

      <div>
        <label htmlFor={`${id}-name`} className="mb-2 block text-sm text-fg-muted">{dict.contact.name}</label>
        <input id={`${id}-name`} name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} placeholder={dict.contact.namePlaceholder} className={inputClass} />
      </div>
      <div>
        <label htmlFor={`${id}-email`} className="mb-2 block text-sm text-fg-muted">{dict.contact.email}</label>
        <input id={`${id}-email`} name="email" type="email" autoComplete="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={dict.contact.emailPlaceholder} className={cx(inputClass, "text-start")} />
      </div>
      <div>
        <label htmlFor={`${id}-message`} className="mb-2 block text-sm text-fg-muted">{dict.contact.message}</label>
        <textarea id={`${id}-message`} name="message" rows={5} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={dict.contact.messagePlaceholder} className={cx(inputClass, "resize-y")} />
      </div>

      {error ? (
        <p role="alert" className="text-sm text-red-300">{error}</p>
      ) : null}

      <Magnetic className="w-full">
        <button
          type="submit"
          aria-live="polite"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-blue px-6 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-brand-electric hover:shadow-[0_14px_40px_-12px_rgba(57,139,255,0.8)] active:scale-[0.99]"
        >
          <Send size={16} aria-hidden="true" className={opening ? "animate-pulse" : ""} />
          {opening ? dict.contact.opening : dict.contact.send}
        </button>
      </Magnetic>
    </form>
  );
}
