import { Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatDigits, t } from "@/i18n/config";
import { telHref } from "@/lib/utils";
import { CopyButton, Stagger, StaggerItem } from "@/components/ui/interactive";

const rowClass =
  "group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-ink-800/50 p-4 transition-[border-color,background-color,transform] duration-500 hover:border-brand-cyan/30 hover:bg-ink-800/80";
const iconClass =
  "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-blue/15 text-brand-cyan transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3";

export default function ContactChannels({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = siteData.contact;
  const copy = { idle: dict.common.copyEmail, done: dict.common.copied, fail: dict.contact.copyFailed };
  return (
    <Stagger className="space-y-3" step={0.08}>
      <StaggerItem>
        <div className={rowClass}>
          <span className={iconClass}><Mail size={18} aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-fg-muted">{dict.contact.emailLabel}</p>
            <a href={`mailto:${c.email}`} className="block truncate font-medium text-fg hover:text-brand-cyan" dir="ltr">{c.email}</a>
          </div>
          <CopyButton value={c.email} labels={copy} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-brand-cyan/40 hover:text-fg" />
        </div>
      </StaggerItem>

      <StaggerItem>
        <div className={rowClass}>
          <span className={iconClass}><Phone size={18} aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-fg-muted">{dict.contact.phoneLabel}</p>
            <p className="font-medium text-fg" dir="ltr">{formatDigits(c.phone, locale)}</p>
          </div>
          <a href={telHref(c.phone)} className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-fg-muted transition-colors hover:border-brand-cyan/40 hover:text-fg">
            {dict.common.call}
          </a>
        </div>
      </StaggerItem>

      <StaggerItem>
        <a href={c.telegram} target="_blank" rel="noopener noreferrer" className={rowClass}>
          <span className={iconClass}><Send size={18} aria-hidden="true" /></span>
          <div className="min-w-0 flex-1">
            <p className="text-xs text-fg-muted">{dict.contact.telegramLabel}</p>
            <p className="font-medium text-fg" dir="ltr">{c.telegram.replace("https://", "")}</p>
          </div>
        </a>
      </StaggerItem>

      <StaggerItem>
        <div className="grid gap-3 sm:grid-cols-2">
          <a href={c.github} target="_blank" rel="noopener noreferrer" className={rowClass}>
            <Github size={18} aria-hidden="true" className="text-brand-cyan transition-transform duration-500 group-hover:scale-110" />
            <span className="font-medium text-fg">{dict.contact.githubLabel}</span>
          </a>
          <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className={rowClass}>
            <Linkedin size={18} aria-hidden="true" className="text-brand-cyan transition-transform duration-500 group-hover:scale-110" />
            <span className="font-medium text-fg">{dict.contact.linkedinLabel}</span>
          </a>
        </div>
      </StaggerItem>

      <StaggerItem>
        <div className={rowClass}>
          <span className={iconClass}><MapPin size={18} aria-hidden="true" /></span>
          <div>
            <p className="text-xs text-fg-muted">{dict.contact.locationLabel}</p>
            <p className="font-medium text-fg">{t(c.location, locale)}</p>
          </div>
        </div>
      </StaggerItem>
    </Stagger>
  );
}
