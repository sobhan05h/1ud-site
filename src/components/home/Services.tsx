import Link from "next/link";
import { BarChart3, Brain, Code2, Database, ArrowUpRight } from "lucide-react";
import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, t } from "@/i18n/config";
import { Spotlight, Stagger, StaggerItem, TiltCard } from "@/components/ui/interactive";
import { Tag } from "@/components/ui";

const icons = {
  "data-science-machine-learning": Brain,
  "python-development": Code2,
  "data-analytics": BarChart3,
  "database-design-management": Database,
} as const;

/** Four service cards that enter in sequence. Each card has its own depth tilt, border light, and icon motion. */
export default function Services({ locale, dict, compact = false }: { locale: Locale; dict: Dictionary; compact?: boolean }) {
  return (
    <Stagger className="grid gap-5 md:grid-cols-2" step={0.1}>
      {siteData.services.map((service) => {
        const Icon = icons[service.slug as keyof typeof icons] ?? Code2;
        return (
          <StaggerItem key={service.id} className="h-full">
            <TiltCard className="h-full">
              <Spotlight className="group h-full">
                <Link href={`${localePath(locale, "/services")}#${service.slug}`} className="flex h-full flex-col p-7 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-brand-cyan/20 bg-brand-blue/10 text-brand-cyan transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={18} aria-hidden="true" className="text-fg-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-cyan rtl:-scale-x-100" />
                  </div>
                  <h3 className="mt-7 text-xl font-semibold tracking-editorial text-fg md:text-2xl">{t(service.title, locale)}</h3>
                  {!compact ? <p className="mt-4 text-sm leading-relaxed text-fg-muted">{t(service.description, locale)}</p> : null}
                  <div className="mt-6 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                  <span className="link-underline mt-auto pt-7 text-xs font-medium text-brand-cyan">{dict.common.learnMore}</span>
                </Link>
              </Spotlight>
            </TiltCard>
          </StaggerItem>
        );
      })}
    </Stagger>
  );
}
