"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { siteData as shipped } from "@/data/site-data";
import type { Project, ProjectKind, SiteData } from "@/data/types";
import { BiInput, Button, Field, ImageField, ItemCard, TextArea, TextInput, inputClass } from "./fields";
import {
  download,
  extensionFor,
  fileToImageBlob,
  moveItem,
  newId,
  serializeSiteData,
  slugify,
  validateSiteData,
} from "./tools";

type Tab = "brand" | "hero" | "about" | "services" | "skills" | "projects" | "experience" | "universe" | "contact" | "export";

const tabs: { id: Tab; label: string }[] = [
  { id: "brand", label: "Brand" },
  { id: "hero", label: "Hero & founder" },
  { id: "about", label: "About & principles" },
  { id: "services", label: "Services" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "universe", label: "Universe nodes" },
  { id: "contact", label: "Contact" },
  { id: "export", label: "Checks & export" },
];

const kindOptions: { id: ProjectKind; label: string }[] = [
  { id: "web", label: "Web applications" },
  { id: "data", label: "Data & analytics" },
  { id: "vision", label: "Computer vision" },
];

const DEPLOY_NOTES = `1UD content package
====================

1. Extract this ZIP at the root of your project. It overwrites:
   - src/data/site-data.ts
   - public/images/... (only the images you uploaded in this session)
2. Review the change:   git diff --stat
3. Test locally:        npm run dev   (set NEXT_PUBLIC_ADMIN_ENABLED=true in .env.local only on your machine)
4. Commit and push:     git add -A && git commit -m "Update content" && git push
5. Netlify rebuilds and publishes automatically.

The /admin studio is disabled on the public site. Never set NEXT_PUBLIC_ADMIN_ENABLED=true in Netlify.
`;

function Pane({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-fg">{title}</h2>
        {description ? <p className="mt-2 max-w-2xl text-sm leading-relaxed text-fg-muted">{description}</p> : null}
      </div>
      {children}
    </div>
  );
}

function AddButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <Button tone="ghost" onClick={onClick}>
      + {children}
    </Button>
  );
}

export default function AdminStudio() {
  const [data, setData] = useState<SiteData>(() => structuredClone(shipped));
  const [tab, setTab] = useState<Tab>("hero");
  const [pending, setPending] = useState<Record<string, Blob>>({});
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const previewsRef = useRef<Record<string, string>>({});

  const checks = useMemo(() => validateSiteData(data), [data]);
  const errorCount = checks.filter((c) => c.level === "error").length;

  const update = useCallback((mutate: (draft: SiteData) => void) => {
    setData((prev) => {
      const next = structuredClone(prev);
      mutate(next);
      return next;
    });
    setDirty(true);
  }, []);

  useEffect(() => {
    const warn = (event: BeforeUnloadEvent) => {
      if (!dirty) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  useEffect(() => {
    const urls = previewsRef;
    return () => Object.values(urls.current).forEach((url) => URL.revokeObjectURL(url));
  }, []);

  const srcOf = (path: string) => previews[path] ?? path;

  const handleImage = async (file: File, prefix: string, apply: (path: string) => void) => {
    setBusy(true);
    setNotice(null);
    try {
      const blob = await fileToImageBlob(file);
      const path = `/images/${prefix}-${Date.now().toString(36)}.${extensionFor(blob)}`;
      const url = URL.createObjectURL(blob);
      previewsRef.current[path] = url;
      setPending((p) => ({ ...p, [path]: blob }));
      setPreviews((p) => ({ ...p, [path]: url }));
      apply(path);
      setDirty(true);
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Image could not be processed.");
    } finally {
      setBusy(false);
    }
  };

  const exportZip = async () => {
    setBusy(true);
    try {
      const JSZip = (await import("jszip")).default;
      const zip = new JSZip();
      zip.file("src/data/site-data.ts", serializeSiteData(data));
      const json = JSON.stringify(data);
      Object.entries(pending).forEach(([path, blob]) => {
        if (json.includes(path)) zip.file(`public${path}`, blob);
      });
      zip.file("UPDATE-INSTRUCTIONS.txt", DEPLOY_NOTES);
      const out = await zip.generateAsync({ type: "blob" });
      download(out, `1ud-content-${new Date().toISOString().slice(0, 10)}.zip`);
      setDirty(false);
      setNotice("ZIP exported. Extract it at the project root, review with git diff, then commit and push.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Export failed.");
    } finally {
      setBusy(false);
    }
  };

  const exportTs = () => {
    download(new Blob([serializeSiteData(data)], { type: "text/plain;charset=utf-8" }), "site-data.ts");
    setNotice("site-data.ts downloaded. Images are not included; use the ZIP export if you uploaded any.");
  };

  const exportJson = () => {
    download(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), "1ud-backup.json");
  };

  const importJson = async (file: File) => {
    try {
      const parsed = JSON.parse(await file.text()) as SiteData;
      if (!parsed.hero || !parsed.projects || !parsed.contact || !parsed.brand) {
        throw new Error("This file does not look like a 1UD content backup.");
      }
      setData(parsed);
      setDirty(true);
      setNotice("Backup loaded. Review the fields, then export.");
    } catch (error) {
      setNotice(error instanceof Error ? error.message : "Import failed.");
    }
  };

  const resetAll = () => {
    if (!window.confirm("Discard all edits and go back to the content shipped in src/data/site-data.ts?")) return;
    setData(structuredClone(shipped));
    setPending({});
    setPreviews({});
    previewsRef.current = {};
    setDirty(false);
    setNotice("Reset to shipped content.");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-ink-900/95 backdrop-blur">
        <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 md:px-8">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-brand-cyan">1UD Content Studio</p>
            <p className="text-xs text-fg-muted">
              {dirty ? "Unsaved edits: export to keep them" : "No edits since last load"} ·{" "}
              {errorCount > 0 ? `${errorCount} error(s) to fix` : `${checks.length} warning(s)`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link href="/fa" target="_blank" className="rounded-full border border-white/15 px-4 py-2 text-sm text-fg-muted hover:text-fg">
              View site (fa)
            </Link>
            <Link href="/en" target="_blank" className="rounded-full border border-white/15 px-4 py-2 text-sm text-fg-muted hover:text-fg">
              View site (en)
            </Link>
            <Button onClick={exportZip} disabled={busy || errorCount > 0}>
              Export ZIP
            </Button>
          </div>
        </div>
      </header>

      <div className="grid flex-1 gap-0 lg:grid-cols-[240px_1fr]">
        <nav className="border-b border-white/10 lg:border-b-0 lg:border-e lg:border-white/10" aria-label="Admin sections">
          <ul className="flex gap-1 overflow-x-auto p-3 lg:flex-col lg:overflow-visible">
            {tabs.map((item) => (
              <li key={item.id} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setTab(item.id)}
                  aria-current={tab === item.id ? "page" : undefined}
                  className={`w-full whitespace-nowrap rounded-lg px-3 py-2.5 text-start text-sm transition-colors ${
                    tab === item.id ? "bg-brand-blue/20 text-fg" : "text-fg-muted hover:bg-white/[0.04] hover:text-fg"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <main className="min-w-0 px-5 py-10 md:px-10">
          {notice ? (
            <p role="status" className="mb-8 rounded-xl border border-brand-cyan/30 bg-brand-blue/10 px-4 py-3 text-sm text-fg">
              {notice}
            </p>
          ) : null}
          {busy ? <p className="mb-6 text-sm text-fg-muted">Working…</p> : null}

          {tab === "brand" ? (
            <Pane title="Brand" description="The studio identity. 1UD is the brand; the founder is shown separately.">
              <div className="grid gap-5 md:grid-cols-2">
                <TextInput label="Brand name" value={data.brand.name} onChange={(v) => update((d) => (d.brand.name = v))} />
                <TextInput label="Short name" value={data.brand.shortName} onChange={(v) => update((d) => (d.brand.shortName = v))} />
                <TextInput label="Domain" ltr value={data.brand.domain} onChange={(v) => update((d) => (d.brand.domain = v))} />
                <TextInput label="Canonical URL" ltr value={data.brand.url} onChange={(v) => update((d) => (d.brand.url = v))} hint="Used for canonical links, sitemap and structured data." />
              </div>
              <BiInput label="Tagline" value={data.brand.tagline} onChange={(v) => update((d) => (d.brand.tagline = v))} />
              <BiInput label="Positioning" value={data.brand.positioning} onChange={(v) => update((d) => (d.brand.positioning = v))} />
            </Pane>
          ) : null}

          {tab === "hero" ? (
            <Pane title="Hero & founder" description="The first screen, and the founder card next to the brand.">
              <BiInput label="Status badge" value={data.hero.badge} onChange={(v) => update((d) => (d.hero.badge = v))} />
              <BiInput label="Headline" value={data.hero.headline} onChange={(v) => update((d) => (d.hero.headline = v))} />
              <BiInput label="Supporting line" value={data.hero.supporting} onChange={(v) => update((d) => (d.hero.supporting = v))} />
              <BiInput multiline label="Introduction" value={data.hero.intro} onChange={(v) => update((d) => (d.hero.intro = v))} />
              <div className="grid gap-5 md:grid-cols-2">
                <BiInput label="Founder label" value={data.hero.founderLabel} onChange={(v) => update((d) => (d.hero.founderLabel = v))} />
                <BiInput label="Founder name" value={data.hero.founderName} onChange={(v) => update((d) => (d.hero.founderName = v))} />
              </div>
              <BiInput label="Founder role" value={data.hero.founderRole} onChange={(v) => update((d) => (d.hero.founderRole = v))} />
              <BiInput multiline label="Founder bio" value={data.hero.founderBio} onChange={(v) => update((d) => (d.hero.founderBio = v))} />
              <ImageField
                label="Founder photo (optional)"
                src={srcOf(data.hero.founderAvatar)}
                busy={busy}
                onFile={(file) => handleImage(file, "brand/founder", (path) => update((d) => (d.hero.founderAvatar = path)))}
              />
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-fg">Statistics</h3>
                  <AddButton onClick={() => update((d) => d.hero.stats.push({ id: newId("st"), value: { fa: "", en: "" }, label: { fa: "", en: "" } }))}>Add statistic</AddButton>
                </div>
                {data.hero.stats.map((stat, i) => (
                  <ItemCard
                    key={stat.id}
                    index={i}
                    total={data.hero.stats.length}
                    title={stat.label.en}
                    onUp={() => update((d) => moveItem(d.hero.stats, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.hero.stats, i, i + 1))}
                    onRemove={() => update((d) => d.hero.stats.splice(i, 1))}
                  >
                    <BiInput label="Value" value={stat.value} onChange={(v) => update((d) => (d.hero.stats[i].value = v))} />
                    <BiInput label="Label" value={stat.label} onChange={(v) => update((d) => (d.hero.stats[i].label = v))} />
                  </ItemCard>
                ))}
              </div>
            </Pane>
          ) : null}

          {tab === "about" ? (
            <Pane title="About & principles" description="Editorial introduction and the five working principles.">
              <BiInput label="Section title" value={data.about.title} onChange={(v) => update((d) => (d.about.title = v))} />
              <BiInput label="Section subtitle" value={data.about.subtitle} onChange={(v) => update((d) => (d.about.subtitle = v))} />
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-fg">Paragraphs</h3>
                  <AddButton onClick={() => update((d) => d.about.paragraphs.push({ fa: "", en: "" }))}>Add paragraph</AddButton>
                </div>
                {data.about.paragraphs.map((p, i) => (
                  <ItemCard
                    key={i}
                    index={i}
                    total={data.about.paragraphs.length}
                    title={p.en.slice(0, 48)}
                    onUp={() => update((d) => moveItem(d.about.paragraphs, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.about.paragraphs, i, i + 1))}
                    onRemove={() => update((d) => d.about.paragraphs.splice(i, 1))}
                  >
                    <BiInput multiline label="Paragraph" value={p} onChange={(v) => update((d) => (d.about.paragraphs[i] = v))} rows={4} />
                  </ItemCard>
                ))}
              </div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-fg">Principles</h3>
                  <AddButton onClick={() => update((d) => d.about.principles.push({ id: newId("p"), title: "", text: { fa: "", en: "" } }))}>Add principle</AddButton>
                </div>
                {data.about.principles.map((p, i) => (
                  <ItemCard
                    key={p.id}
                    index={i}
                    total={data.about.principles.length}
                    title={p.title}
                    onUp={() => update((d) => moveItem(d.about.principles, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.about.principles, i, i + 1))}
                    onRemove={() => update((d) => d.about.principles.splice(i, 1))}
                  >
                    <TextInput label="Title (English)" ltr value={p.title} onChange={(v) => update((d) => (d.about.principles[i].title = v))} />
                    <BiInput label="Description" value={p.text} onChange={(v) => update((d) => (d.about.principles[i].text = v))} />
                  </ItemCard>
                ))}
              </div>
            </Pane>
          ) : null}

          {tab === "services" ? (
            <Pane title="Services" description="Four service areas. Keep the slug stable: it is used in anchor links.">
              <div className="space-y-4">
                {data.services.map((s, i) => (
                  <ItemCard
                    key={s.id}
                    index={i}
                    total={data.services.length}
                    title={s.title.en}
                    onUp={() => update((d) => moveItem(d.services, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.services, i, i + 1))}
                    onRemove={() => update((d) => d.services.splice(i, 1))}
                  >
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextInput label="Slug" ltr value={s.slug} onChange={(v) => update((d) => (d.services[i].slug = slugify(v, s.id)))} />
                      <TextInput
                        label="Technologies (comma separated)"
                        ltr
                        value={s.tags.join(", ")}
                        onChange={(v) => update((d) => (d.services[i].tags = v.split(",").map((t) => t.trim()).filter(Boolean)))}
                      />
                    </div>
                    <BiInput label="Title" value={s.title} onChange={(v) => update((d) => (d.services[i].title = v))} />
                    <BiInput multiline label="Description" value={s.description} onChange={(v) => update((d) => (d.services[i].description = v))} rows={4} />
                  </ItemCard>
                ))}
              </div>
            </Pane>
          ) : null}

          {tab === "skills" ? (
            <Pane
              title="Skills"
              description="Skills are grouped by category on the site. The numeric level is stored for your reference and is not displayed as a percentage."
            >
              <div className="space-y-4">
                <AddButton onClick={() => update((d) => d.skills.push({ id: newId("sk"), name: "", category: { fa: "", en: "" }, level: 85, badge: { fa: "", en: "" } }))}>Add skill</AddButton>
                {data.skills.map((sk, i) => (
                  <ItemCard
                    key={sk.id}
                    index={i}
                    total={data.skills.length}
                    title={sk.name}
                    onUp={() => update((d) => moveItem(d.skills, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.skills, i, i + 1))}
                    onRemove={() => update((d) => d.skills.splice(i, 1))}
                  >
                    <TextInput label="Name" ltr value={sk.name} onChange={(v) => update((d) => (d.skills[i].name = v))} />
                    <div className="grid gap-5 md:grid-cols-2">
                      <BiInput label="Category" value={sk.category} onChange={(v) => update((d) => (d.skills[i].category = v))} />
                      <BiInput label="Badge" value={sk.badge} onChange={(v) => update((d) => (d.skills[i].badge = v))} />
                    </div>
                    <Field label="Level (0–100, stored only)">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        className={`${inputClass} max-w-[140px]`}
                        value={sk.level}
                        onChange={(e) => update((d) => (d.skills[i].level = Math.min(100, Math.max(0, Number(e.target.value) || 0))))}
                      />
                    </Field>
                  </ItemCard>
                ))}
              </div>
            </Pane>
          ) : null}

          {tab === "projects" ? (
            <Pane title="Projects" description="Each project gets its own detail page at /fa/projects/<slug> and /en/projects/<slug>. Upload a screenshot to replace the image.">
              <AddButton
                onClick={() =>
                  update((d) => {
                    const n = d.projects.length + 1;
                    const project: Project = {
                      id: newId("pr"),
                      slug: `project-${n}`,
                      title: { fa: "", en: "" },
                      category: { fa: "", en: "" },
                      description: { fa: "", en: "" },
                      tags: [],
                      kinds: ["web"],
                      year: String(new Date().getFullYear() - 621),
                      image: "",
                      liveUrl: "",
                      repoUrl: "",
                    };
                    d.projects.push(project);
                  })
                }
              >
                Add project
              </AddButton>
              <div className="space-y-4">
                {data.projects.map((p, i) => (
                  <ItemCard
                    key={p.id}
                    index={i}
                    total={data.projects.length}
                    title={p.title.en || p.slug}
                    onUp={() => update((d) => moveItem(d.projects, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.projects, i, i + 1))}
                    onRemove={() => update((d) => d.projects.splice(i, 1))}
                  >
                    <div className="grid gap-5 md:grid-cols-3">
                      <TextInput label="Slug" ltr value={p.slug} onChange={(v) => update((d) => (d.projects[i].slug = slugify(v, p.id)))} hint="Lowercase letters, digits, hyphens." />
                      <TextInput label="Year (Solar Hijri)" ltr value={p.year} onChange={(v) => update((d) => (d.projects[i].year = v))} />
                      <TextInput label="Technologies (comma separated)" ltr value={p.tags.join(", ")} onChange={(v) => update((d) => (d.projects[i].tags = v.split(",").map((t) => t.trim()).filter(Boolean)))} />
                    </div>
                    <BiInput label="Title" value={p.title} onChange={(v) => update((d) => (d.projects[i].title = v))} />
                    <BiInput label="Category" value={p.category} onChange={(v) => update((d) => (d.projects[i].category = v))} />
                    <BiInput multiline label="Description" value={p.description} onChange={(v) => update((d) => (d.projects[i].description = v))} rows={3} />
                    <div className="space-y-2">
                      <span className="text-xs font-medium uppercase tracking-wider text-fg-muted">Filters</span>
                      <div className="flex flex-wrap gap-3">
                        {kindOptions.map((k) => (
                          <label key={k.id} className="inline-flex items-center gap-2 text-sm text-fg-muted">
                            <input
                              type="checkbox"
                              checked={p.kinds.includes(k.id)}
                              onChange={(e) =>
                                update((d) => {
                                  const set = new Set(d.projects[i].kinds);
                                  if (e.target.checked) set.add(k.id);
                                  else set.delete(k.id);
                                  d.projects[i].kinds = Array.from(set);
                                })
                              }
                            />
                            {k.label}
                          </label>
                        ))}
                      </div>
                    </div>
                    <ImageField
                      label="Screenshot"
                      src={srcOf(p.image)}
                      busy={busy}
                      onFile={(file) => handleImage(file, `projects/${p.slug}`, (path) => update((d) => (d.projects[i].image = path)))}
                    />
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextInput label="Live URL" ltr value={p.liveUrl} onChange={(v) => update((d) => (d.projects[i].liveUrl = v))} />
                      <TextInput label="Source URL (GitHub repository)" ltr value={p.repoUrl} onChange={(v) => update((d) => (d.projects[i].repoUrl = v))} hint="Only github.com/owner/repo links show a Source button." />
                    </div>
                  </ItemCard>
                ))}
              </div>
            </Pane>
          ) : null}

          {tab === "experience" ? (
            <Pane title="Experience" description="Timeline entries. Years use the Solar Hijri calendar. Set 'to' to present for ongoing roles.">
              <AddButton onClick={() => update((d) => d.experiences.push({ id: newId("ex"), role: { fa: "", en: "" }, company: { fa: "", en: "" }, description: { fa: "", en: "" }, from: "1405", to: "present" }))}>
                Add experience
              </AddButton>
              <div className="space-y-4">
                {data.experiences.map((ex, i) => (
                  <ItemCard
                    key={ex.id}
                    index={i}
                    total={data.experiences.length}
                    title={ex.role.en}
                    onUp={() => update((d) => moveItem(d.experiences, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.experiences, i, i + 1))}
                    onRemove={() => update((d) => d.experiences.splice(i, 1))}
                  >
                    <div className="grid gap-5 md:grid-cols-2">
                      <TextInput label="From (year)" ltr value={ex.from} onChange={(v) => update((d) => (d.experiences[i].from = v))} />
                      <TextInput label="To (year or 'present')" ltr value={ex.to} onChange={(v) => update((d) => (d.experiences[i].to = v))} />
                    </div>
                    <BiInput label="Role" value={ex.role} onChange={(v) => update((d) => (d.experiences[i].role = v))} />
                    <BiInput label="Organization" value={ex.company} onChange={(v) => update((d) => (d.experiences[i].company = v))} />
                    <BiInput multiline label="Description" value={ex.description} onChange={(v) => update((d) => (d.experiences[i].description = v))} />
                  </ItemCard>
                ))}
              </div>
            </Pane>
          ) : null}

          {tab === "universe" ? (
            <Pane title="Universe nodes" description="The six fields in the interactive section. Keep each description to one or two sentences.">
              <div className="space-y-4">
                {data.universe.map((n, i) => (
                  <ItemCard
                    key={n.id}
                    index={i}
                    total={data.universe.length}
                    title={n.label.en}
                    onUp={() => update((d) => moveItem(d.universe, i, i - 1))}
                    onDown={() => update((d) => moveItem(d.universe, i, i + 1))}
                    onRemove={() => update((d) => d.universe.splice(i, 1))}
                  >
                    <BiInput label="Label" value={n.label} onChange={(v) => update((d) => (d.universe[i].label = v))} />
                    <BiInput multiline label="Explanation" value={n.text} onChange={(v) => update((d) => (d.universe[i].text = v))} />
                  </ItemCard>
                ))}
              </div>
            </Pane>
          ) : null}

          {tab === "contact" ? (
            <Pane title="Contact" description="Public contact details only. Do not add private numbers or addresses here.">
              <div className="grid gap-5 md:grid-cols-2">
                <TextInput label="Email" ltr value={data.contact.email} onChange={(v) => update((d) => (d.contact.email = v))} />
                <TextInput label="Phone (national format)" ltr value={data.contact.phone} onChange={(v) => update((d) => (d.contact.phone = v))} />
                <TextInput label="Telegram URL" ltr value={data.contact.telegram} onChange={(v) => update((d) => (d.contact.telegram = v))} />
                <TextInput label="GitHub URL" ltr value={data.contact.github} onChange={(v) => update((d) => (d.contact.github = v))} />
                <TextInput label="LinkedIn URL" ltr value={data.contact.linkedin} onChange={(v) => update((d) => (d.contact.linkedin = v))} />
              </div>
              <BiInput label="Location" value={data.contact.location} onChange={(v) => update((d) => (d.contact.location = v))} />
              <BiInput label="Footer note" value={data.contact.footerNote} onChange={(v) => update((d) => (d.contact.footerNote = v))} />
            </Pane>
          ) : null}

          {tab === "export" ? (
            <Pane title="Checks & export" description="Fix all errors before exporting. Warnings are shown to you here and do not block the export.">
              <div className="space-y-3">
                {checks.length === 0 ? (
                  <p className="rounded-xl border border-emerald-400/30 bg-emerald-400/5 px-4 py-3 text-sm text-emerald-200">All checks passed.</p>
                ) : null}
                {checks.map((c, i) => (
                  <p
                    key={i}
                    className={`rounded-xl border px-4 py-3 text-sm ${
                      c.level === "error" ? "border-red-400/40 bg-red-500/5 text-red-200" : "border-amber-300/30 bg-amber-300/5 text-amber-100"
                    }`}
                  >
                    <span className="me-2 font-semibold uppercase text-[11px]">{c.level}</span>
                    {c.message}
                  </p>
                ))}
              </div>

              <div className="rounded-2xl border border-white/10 bg-ink-800/60 p-6">
                <h3 className="text-sm font-semibold text-fg">Publish the changes</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                  The ZIP contains <code className="font-mono text-brand-cyan">src/data/site-data.ts</code> and any new images under <code className="font-mono text-brand-cyan">public/images</code>.
                  Extract it at your project root, commit, and push. Netlify rebuilds the site automatically.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Button onClick={exportZip} disabled={busy || errorCount > 0}>
                    Download ZIP (content + images)
                  </Button>
                  <Button tone="ghost" onClick={exportTs} disabled={busy || errorCount > 0}>
                    Download site-data.ts only
                  </Button>
                  <Button tone="ghost" onClick={exportJson}>
                    JSON backup
                  </Button>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="block rounded-2xl border border-white/10 bg-ink-800/60 p-6">
                  <span className="text-sm font-semibold text-fg">Load a JSON backup</span>
                  <span className="mt-2 block text-sm text-fg-muted">Replaces the current edits with a previously exported backup.</span>
                  <input
                    type="file"
                    accept="application/json,.json"
                    className="mt-4 block text-xs text-fg-muted file:me-3 file:rounded-full file:border-0 file:bg-white/10 file:px-4 file:py-2 file:text-xs file:text-fg"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) importJson(file);
                      e.target.value = "";
                    }}
                  />
                </label>
                <div className="rounded-2xl border border-red-400/20 bg-red-500/[0.03] p-6">
                  <span className="text-sm font-semibold text-fg">Discard all edits</span>
                  <span className="mt-2 block text-sm text-fg-muted">Restores the content shipped in the repository.</span>
                  <div className="mt-4">
                    <Button tone="danger" onClick={resetAll}>
                      Reset to shipped content
                    </Button>
                  </div>
                </div>
              </div>
            </Pane>
          ) : null}
        </main>
      </div>
    </div>
  );
}
