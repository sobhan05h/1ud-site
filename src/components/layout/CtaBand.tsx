import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath } from "@/i18n/config";
import { ButtonLink } from "@/components/ui";
import { Reveal } from "@/components/ui/interactive";
import { Magnetic, ProgressLine, SplitWords } from "@/components/motion/effects";

export default function CtaBand({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  return (
    <section className="mx-auto max-w-7xl px-5 pb-28 md:px-8 md:pb-36">
      <Reveal direction="scale" duration={1.1}>
        <div className="surface relative overflow-hidden rounded-[2rem] px-8 py-14 text-center md:px-16 md:py-20">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" aria-hidden="true" />
          <div className="pointer-events-none absolute left-1/2 top-0 w-2/3 -translate-x-1/2">
            <ProgressLine className="reveal-line" delay={0.3} />
          </div>
          <h2 className="relative mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-editorial text-fg md:text-5xl">
            <SplitWords as="span" className="block" text={dict.home.contactTitle} step={0.05} />
          </h2>
          <p className="relative mx-auto mt-5 max-w-xl text-pretty text-fg-muted">{dict.home.contactLead}</p>
          <div className="relative mt-9 flex flex-wrap justify-center gap-4">
            <Magnetic>
              <ButtonLink href={localePath(locale, "/contact")}>{dict.common.collaborate}</ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href={`mailto:${siteData.contact.email}`} variant="outline">
                {siteData.contact.email}
              </ButtonLink>
            </Magnetic>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
