import type { Metadata } from "next";
import { siteData } from "@/data/site-data";
import { getDictionary } from "@/i18n/dictionaries";
import { resolveLocale } from "@/lib/route";
import { buildMetadata } from "@/lib/seo";
import Hero from "@/components/home/Hero";
import About from "@/components/home/About";
import Services from "@/components/home/Services";
import Expertise from "@/components/home/Expertise";
import UniverseSection from "@/components/home/UniverseSection";
import ProjectsGrid from "@/components/projects/ProjectsGrid";
import Timeline from "@/components/experience/Timeline";
import ContactChannels from "@/components/contact/ContactChannels";
import ContactForm from "@/components/contact/ContactForm";
import CtaBand from "@/components/layout/CtaBand";
import { SectionHeading } from "@/components/ui";
import { Reveal } from "@/components/ui/interactive";
import SectionRail, { type RailItem } from "@/components/layout/SectionRail";
import { SectionDivider } from "@/components/motion/effects";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return buildMetadata(locale, "home", "");
}

const sectionClass = "relative mx-auto max-w-7xl scroll-mt-24 px-5 py-24 md:px-8 md:py-32";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const locale = await resolveLocale(params);
  const dict = getDictionary(locale);

  const rail: RailItem[] = [
    { id: "about", label: dict.home.aboutTag },
    { id: "services", label: dict.home.servicesTag },
    { id: "projects", label: dict.home.projectsTag },
    { id: "expertise", label: dict.home.expertiseTag },
    { id: "universe", label: dict.home.universeTag },
    { id: "experience", label: dict.home.experienceTag },
    { id: "contact", label: dict.home.contactTag },
  ];

  return (
    <>
      <SectionRail items={rail} label={dict.home.sectionNav} />
      <Hero locale={locale} dict={dict} />
      <SectionDivider />

      <section id="about" className={sectionClass}>
        <About locale={locale} dict={dict} />
      </section>

      <SectionDivider />
      <section id="services" className={sectionClass}>
        <SectionHeading tag={dict.home.servicesTag} title={dict.home.servicesTitle} />
        <div className="mt-14">
          <Services locale={locale} dict={dict} />
        </div>
      </section>

      <SectionDivider />
      <section id="projects" className={sectionClass}>
        <SectionHeading tag={dict.home.projectsTag} title={dict.home.projectsTitle} />
        <div className="mt-14">
          <ProjectsGrid projects={siteData.projects} locale={locale} dict={dict} />
        </div>
      </section>

      <SectionDivider />
      <section id="expertise" className={sectionClass}>
        <SectionHeading tag={dict.home.expertiseTag} title={dict.home.expertiseTitle} />
        <div className="mt-14">
          <Expertise locale={locale} />
        </div>
      </section>

      <SectionDivider />
      <section id="universe" className={sectionClass}>
        <SectionHeading tag={dict.home.universeTag} title={dict.home.universeTitle} lead={dict.home.universeHint} />
        <div className="mt-14">
          <UniverseSection nodes={siteData.universe} locale={locale} dict={dict} />
        </div>
      </section>

      <SectionDivider />
      <section id="experience" className={sectionClass}>
        <SectionHeading tag={dict.home.experienceTag} title={dict.home.experienceTitle} />
        <div className="mt-16">
          <Timeline locale={locale} dict={dict} />
        </div>
      </section>

      <SectionDivider />
      <section id="contact" className={sectionClass}>
        <SectionHeading tag={dict.home.contactTag} title={dict.home.contactTitle} lead={dict.home.contactLead} />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:gap-12">
          <ContactChannels locale={locale} dict={dict} />
          <Reveal>
            <ContactForm locale={locale} dict={dict} />
          </Reveal>
        </div>
      </section>
    </>
  );
}
