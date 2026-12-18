import Image from "next/image";
import Link from "next/link";
import { Mail, Send, Phone } from "lucide-react";
import type { Locale } from "@/data/types";
import { siteData } from "@/data/site-data";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatDigits, localePath, t } from "@/i18n/config";
import { telHref } from "@/lib/utils";
import { Reveal } from "@/components/ui/interactive";
import { ProgressLine } from "@/components/motion/effects";

const footerLinks = [
  { href: "", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/projects", key: "projects" },
  { href: "/experience", key: "experience" },
  { href: "/contact", key: "contact" },
] as const;

export default function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = siteData.contact;
  return (
    <footer className="relative mt-32 bg-ink-800/40">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <ProgressLine className="reveal-line" />
      </div>
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:px-8">
        <Reveal>
        <div>
          <div className="flex items-center gap-3">
            <Image src={siteData.brand.logo} alt="" width={40} height={40} className="h-10 w-10 rounded-full" />
            <div>
              <p className="text-lg font-semibold tracking-wide">{siteData.brand.name}</p>
              <p className="text-xs text-fg-muted">{t(siteData.brand.positioning, locale)}</p>
            </div>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-fg-muted">{t(siteData.brand.tagline, locale)}</p>
          <p className="mt-6 text-xs text-fg-muted/80">{t(c.footerNote, locale)}</p>
        </div>
        </Reveal>

        <Reveal delay={0.1}>
        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-brand-cyan">{dict.footer.navigate}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
            {footerLinks.map((item) => (
              <li key={item.key}>
                <Link href={localePath(locale, item.href)} className="text-fg-muted transition-colors hover:text-fg">
                  {dict.nav[item.key]}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        </Reveal>

        <Reveal delay={0.2}>
        <div>
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-brand-cyan">{dict.footer.connect}</h3>
          <ul className="mt-5 flex flex-col gap-3 text-sm">
            <li>
              <a href={`mailto:${c.email}`} className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg" dir="ltr">
                <Mail size={15} aria-hidden="true" /> {c.email}
              </a>
            </li>
            <li>
              <a href={telHref(c.phone)} className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg" dir="ltr">
                <Phone size={15} aria-hidden="true" /> {formatDigits(c.phone, locale)}
              </a>
            </li>
            <li>
              <a href={c.telegram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-fg-muted transition-colors hover:text-fg">
                <Send size={15} aria-hidden="true" /> {dict.contact.telegramLabel}
              </a>
            </li>
            <li>
              <a href={c.github} target="_blank" rel="noopener noreferrer" className="text-fg-muted transition-colors hover:text-fg">
                {dict.contact.githubLabel}
              </a>
            </li>
            <li>
              <a href={c.linkedin} target="_blank" rel="noopener noreferrer" className="text-fg-muted transition-colors hover:text-fg">
                {dict.contact.linkedinLabel}
              </a>
            </li>
          </ul>
        </div>
        </Reveal>
      </div>
    </footer>
  );
}
