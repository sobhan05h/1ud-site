import type { Metadata } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/lib/route";
import { buildMetadata } from "@/lib/seo";
import PageHero from "@/components/layout/PageHero";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactForm from "@/components/contact/ContactForm";
import { Reveal } from "@/components/ui/interactive";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "contact", "/contact");
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);
  return (
    <>
      <PageHero tag={dict.contact.pageTag} title={dict.contact.pageTitle} lead={dict.contact.pageLead} />
      <section className="mx-auto max-w-7xl px-5 pb-32 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.2em] text-fg-muted">{dict.contact.channels}</p>
            <ContactChannels locale={locale} dict={dict} />
          </div>
          <Reveal>
            <ContactForm locale={locale} dict={dict} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
