import { Eyebrow } from "@/components/ui";
import { Reveal } from "@/components/ui/interactive";
import { AmbientGlow, Parallax, SplitWords } from "@/components/motion/effects";

export default function PageHero({ tag, title, lead }: { tag: string; title: string; lead?: string }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-36 md:pb-20 md:pt-44">
      <Parallax distance={36} className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid h-full w-full opacity-60" />
      </Parallax>
      <AmbientGlow className="-end-32 -top-10 h-[420px] w-[420px]" distance={110} />
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal direction="start">
          <Eyebrow>{tag}</Eyebrow>
        </Reveal>
        <h1 className="mt-6 max-w-4xl text-balance text-4xl font-semibold leading-[1.05] tracking-editorial text-fg sm:text-6xl lg:text-7xl">
          <SplitWords as="span" className="block" text={title} delay={0.1} step={0.06} />
        </h1>
        {lead ? (
          <Reveal direction="blur" delay={0.45}>
            <p className="mt-7 max-w-2xl text-pretty text-lg leading-relaxed text-fg-muted">{lead}</p>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}
