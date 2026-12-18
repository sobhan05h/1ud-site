import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import { groupSkills, skillBadge } from "@/lib/content";
import { SHOW_SKILL_METERS } from "@/lib/features";
import { Stagger, StaggerItem } from "@/components/ui/interactive";
import { SkillMeter } from "@/components/motion/effects";

/**
 * Skills grouped by category. Each category enters as a staggered group.
 * The hairline meter is filled to the stored level. No percentage is shown.
 */
export default function Expertise({ locale }: { locale: Locale }) {
  const groups = groupSkills(siteData.skills, locale);
  const levels = new Map(siteData.skills.map((s) => [s.id, s.level]));
  return (
    <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-white/[0.07] bg-white/[0.07] sm:grid-cols-2 lg:grid-cols-3" step={0.08}>
      {groups.map((group) => (
        <StaggerItem key={group.label} className="group bg-ink-900 p-7 transition-colors duration-500 hover:bg-ink-800/70 md:p-8">
          <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-brand-cyan">{group.label}</h3>
          <ul className="mt-6 space-y-5">
            {group.items.map((skill) => (
              <li key={skill.id}>
                <div className="flex items-start justify-between gap-4">
                  <span className="text-[0.95rem] leading-snug text-fg transition-transform duration-500 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5">{skill.name}</span>
                  <span className="shrink-0 rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-fg-muted transition-colors duration-500 group-hover:border-brand-cyan/25">
                    {skillBadge(skill, locale)}
                  </span>
                </div>
                {SHOW_SKILL_METERS ? <SkillMeter level={levels.get(skill.id) ?? 0} className="mt-3" /> : null}
              </li>
            ))}
          </ul>
        </StaggerItem>
      ))}
    </Stagger>
  );
}
