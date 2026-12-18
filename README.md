# 1UD Website

Premium bilingual (Persian / English) website for **1UD**, a digital technology and software engineering studio.
Built with Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion, and React Three Fiber.
It is a **static site**: no database, no backend, no runtime API. It deploys to Netlify from GitHub.

## Requirements

- Node.js 20.9 or newer (Netlify uses Node 22 via `netlify.toml`)
- npm

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000  (redirects to /fa)
npm run build      # static export to ./out
npm run typecheck  # TypeScript check only
```

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Redirects to `/fa` (or `/en` if the visitor chose English before) |
| `/fa`, `/en` | Home: hero, about, services, projects, expertise, universe, experience, contact |
| `/{locale}/about` | Brand (1UD) and founder (Sobhan) |
| `/{locale}/services` | Four services with technologies |
| `/{locale}/projects` | Portfolio with filters |
| `/{locale}/projects/{slug}` | One detail page per project |
| `/{locale}/experience` | Timeline and expertise |
| `/{locale}/contact` | Channels, copy-email, call, mailto form |
| `/admin` | Content studio. **Only available when `NEXT_PUBLIC_ADMIN_ENABLED=true`** (see below) |

Switching language keeps the same page (`/fa/projects/class-insight` becomes `/en/projects/class-insight`) and remembers the choice.

## Where content lives

| File | What it contains |
| --- | --- |
| `src/data/site-data.ts` | **All site content.** Every text is `{ fa, en }`. Persian is the original source text. |
| `src/data/types.ts` | Types for the content model |
| `src/i18n/dictionaries.ts` | UI labels (buttons, headings, form messages, page metadata) in both languages |
| `src/i18n/config.ts` | Locales, direction, digit conversion, locale-aware paths |
| `public/images/` | Brand logo and project screenshots (WebP) |
| `CONTENT_REVIEW.md` | Items that need your confirmation before launch |

Do not put content in components. Change `site-data.ts` or the dictionaries instead.

## Editing content with the admin studio

The studio is a local tool. It has **no login and no server writes**.
Keep it off on the public site.

1. Copy `.env.example` to `.env.local` and set:
   ```
   NEXT_PUBLIC_ADMIN_ENABLED=true
   ```
2. Run `npm run dev` and open `http://localhost:3000/admin`.
3. Edit any section. Persian and English fields sit side by side.
4. Open **Checks & export**, fix every error, then click **Download ZIP**.
5. Extract the ZIP at the project root. It replaces `src/data/site-data.ts` and adds any new images to `public/images/`.
6. Review with `git diff`, then commit and push:
   ```bash
   git add -A && git commit -m "Update content" && git push
   ```
7. Netlify rebuilds and publishes automatically.

Never set `NEXT_PUBLIC_ADMIN_ENABLED=true` in Netlify. Without it, `/admin` returns 404 in the built site.

Other export options in the studio: `site-data.ts` alone, a JSON backup, and loading a JSON backup.

## Deploy to Netlify

1. Push this repository to GitHub.
2. In Netlify, choose **Add new site → Import an existing project** and select the repository.
3. The settings from `netlify.toml` are used automatically:
   - Build command: `npm run build`
   - Publish directory: `out`
   - Node version: 22
4. Set the custom domain to `1ud.ir`.
5. Leave `NEXT_PUBLIC_ADMIN_ENABLED` unset.

`public/_redirects` sends `/` to `/fa`. `public/_headers` sets basic security headers and long cache times for static assets.

## 3D and performance

- The hero object and the Universe network use React Three Fiber. Both are loaded only in the browser, after the page renders.
- Without WebGL, the hero shows a CSS fallback, and the Universe section shows a 2D card grid.
- On phones, the hero scene uses fewer particles and no network lines.
- Visitors with `prefers-reduced-motion` get static 3D and no scroll reveals.
- Images are pre-optimized WebP files. `next/image` runs with `unoptimized` because the output is static.

## Contact form

The form does not send data to any server. It opens the visitor's email app with the message filled in, addressed to the email in `site-data.ts`. Nothing is stored by this website.

## SEO

Each page has its own title, description, canonical URL, `hreflang` alternates (`fa`, `en`, `x-default`), Open Graph, and Twitter card. The site also includes JSON-LD (Organization, Person, WebSite), `sitemap.xml`, `robots.txt` (blocks `/admin`), and a web manifest.

## Motion system

Motion is built on Framer Motion and React Three Fiber. There is no extra animation library.

| Piece | File | Use |
| --- | --- | --- |
| `Reveal` | `src/components/ui/interactive.tsx` | Single element entrance. Directions: `up`, `down`, `start`, `end`, `scale`, `blur` |
| `Stagger` / `StaggerItem` | same | Groups that enter in sequence |
| `SplitWords` | `src/components/motion/effects.tsx` | Headings revealed word by word. Accent on the last word for the hero |
| `ClipReveal` | same | Images and panels revealed through a rounded clipping mask |
| `Parallax`, `AmbientGlow` | same | Depth between layers, scroll-linked, no re-renders |
| `CountUp` | same | Statistics count to their exact stored value |
| `Magnetic` | same | Desktop pointer pull on primary buttons |
| `ProgressLine`, `SectionDivider` | same | Hairlines drawn on entry |
| `SectionRail` | `src/components/layout/SectionRail.tsx` | Home page section index. Uses IntersectionObserver |
| `BackToTop` | `src/components/layout/BackToTop.tsx` | Appears after about one screen of scrolling |
| `template.tsx` | `src/app/[locale]/template.tsx` | Soft fade between routes |

Notes:

- `start` and `end` are logical. In Persian (RTL) pages, content from the start side enters from the right.
- `MotionRoot` sets `reducedMotion="user"`. Transforms are removed for visitors who ask for less motion.
- The 3D hero reads scroll progress through a ref, so scrolling does not re-render React. The render loop pauses when the scene is off screen.
- Skill meters are shown only when `SHOW_SKILL_METERS` in `src/lib/features.ts` is `true`. They are drawn from the stored levels and display no percentage text.

## Testing on a phone

Use the production build, not `npm run dev`. Development mode loads more code, shows the Next.js overlay in the corner, and renders slower.

```bash
npm run build
npx serve out     # or any static file server
```
