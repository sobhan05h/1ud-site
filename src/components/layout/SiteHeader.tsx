"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { Locale } from "@/data/types";
import { siteData } from "@/data/site-data";
import type { Dictionary } from "@/i18n/dictionaries";
import { localeName, localePath, localeStorageKey, switchLocalePath } from "@/i18n/config";
import { buttonClass } from "@/components/ui";
import { EASE } from "@/components/ui/interactive";
import { Magnetic } from "@/components/motion/effects";
import { useDir } from "@/components/motion/context";
import { cx } from "@/lib/utils";

const navItems = [
  { href: "", key: "home" },
  { href: "/about", key: "about" },
  { href: "/services", key: "services" },
  { href: "/projects", key: "projects" },
  { href: "/experience", key: "experience" },
  { href: "/contact", key: "contact" },
] as const;

function LanguageSwitch({ locale, className }: { locale: Locale; className?: string }) {
  const pathname = usePathname();
  const remember = (to: Locale) => {
    try {
      window.localStorage.setItem(localeStorageKey, to);
    } catch {
      /* storage can be unavailable in private modes; switching still works */
    }
  };

  return (
    <nav aria-label="Language" className={cx("inline-flex items-center rounded-full border border-white/10 bg-ink-800/80 p-1 text-xs", className)}>
      {(["fa", "en"] as const).map((lang) => {
        const active = lang === locale;
        return (
          <a
            key={lang}
            href={active ? undefined : switchLocalePath(pathname, lang)}
            hrefLang={lang}
            aria-current={active ? "true" : undefined}
            onClick={() => remember(lang)}
            className={cx(
              "rounded-full px-3 py-1.5 font-medium transition-colors duration-300",
              active ? "bg-brand-blue text-white" : "text-fg-muted hover:text-fg",
            )}
          >
            {lang === "fa" ? localeName.fa : localeName.en}
          </a>
        );
      })}
    </nav>
  );
}

export default function SiteHeader({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const pathname = usePathname();
  const dir = useDir();
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();

  // The header morphs with scroll through motion values, so scrolling does not re-render React.
  const height = useTransform(scrollY, [0, 140], [72, 60]);
  const background = useTransform(scrollY, [0, 140], ["rgba(7,11,19,0)", "rgba(7,11,19,0.9)"]);
  const borderColor = useTransform(scrollY, [0, 140], ["rgba(143,166,199,0)", "rgba(143,166,199,0.14)"]);
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isActive = (href: string) => {
    const target = localePath(locale, href);
    if (href === "") return pathname === target || pathname === `${target}/`;
    return pathname === target || pathname.startsWith(`${target}/`);
  };

  return (
    <>
      <motion.header
        style={{ height, backgroundColor: background, borderBottomColor: borderColor }}
        className="fixed inset-x-0 top-0 z-50 border-b border-transparent md:backdrop-blur-md"
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-5 md:px-8">
          <Link href={localePath(locale)} className="flex items-center gap-3" aria-label={siteData.brand.name}>
            <Image src={siteData.brand.logo} alt="" width={34} height={34} className="h-[34px] w-[34px] rounded-full" priority />
            <span className="flex flex-col leading-none">
              <span className="text-[0.95rem] font-semibold tracking-wide text-fg">{siteData.brand.shortName}</span>
              <span className="mt-1 hidden text-[0.68rem] text-fg-muted min-[380px]:block" dir="ltr">{siteData.brand.domain}</span>
            </span>
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.key}>
                <Link
                  href={localePath(locale, item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cx(
                    "relative rounded-full px-3.5 py-2 text-sm transition-colors duration-300",
                    isActive(item.href) ? "text-fg" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {dict.nav[item.key]}
                  {isActive(item.href) ? (
                    <motion.span
                      layoutId="nav-underline"
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-cyan to-transparent"
                      transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    />
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-white/10 px-3 py-1.5 text-xs text-fg-muted xl:inline-flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-cyan opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-cyan" />
              </span>
              {dict.common.available}
            </span>
            <LanguageSwitch locale={locale} className="scale-90 sm:scale-100" />
            <div className="hidden md:inline-flex">
              <Magnetic>
                <Link href={localePath(locale, "/contact")} className={buttonClass("primary", "px-5 py-2.5")}>
                  {dict.common.collaborate}
                </Link>
              </Magnetic>
            </div>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? dict.common.menuClose : dict.common.menuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-fg transition-colors hover:border-brand-cyan/40 lg:hidden"
            >
              {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <motion.span
          aria-hidden="true"
          className="absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-brand-blue via-brand-cyan to-brand-electric"
          style={{ scaleX: progress, transformOrigin: dir === "rtl" ? "right" : "left" }}
        />
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink-900 px-6 pb-10 pt-28 lg:hidden"
          >
            <motion.ul
              className="flex flex-col gap-1"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } } }}
            >
              {navItems.map((item) => (
                <motion.li
                  key={item.key}
                  variants={{ hidden: { opacity: 0, y: 18 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
                >
                  <Link
                    href={localePath(locale, item.href)}
                    className={cx(
                      "flex items-center justify-between border-b border-white/[0.06] py-4 text-2xl font-medium tracking-editorial transition-colors",
                      isActive(item.href) ? "text-brand-cyan" : "text-fg",
                    )}
                  >
                    {dict.nav[item.key]}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-8 flex flex-col gap-4">
              <LanguageSwitch locale={locale} />
              <Link href={localePath(locale, "/contact")} className={buttonClass("primary", "w-full")}>
                {dict.common.collaborate}
              </Link>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
