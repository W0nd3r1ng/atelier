# ATELIER — Technical Development Spec (Phases 1–3)

> **Audience:** you + the AI coding agent in VS Code (Claude Code / Copilot / etc.).
> **Source of truth for brand, copy and design intent:** `docs/ATELIER_Brand_and_Website_Blueprint.md`.
> **This file:** _what to build, in what order, with what acceptance criteria._
> **Out of scope here:** Phases 4–7. Phase 4 is in `docs/PHASE4_LABS_STUDY.md` (study/brainstorm only — do **not** implement it from this file).

---

## 0. Rules for the agent (read first)

1. Work **task by task** in the order of Section 9. After each task group run `npm run typecheck && npm run lint`; after each phase also run `npm run build`. Fix failures before moving on.
2. **Do not add dependencies** that are not listed in Section 2 without stating why and asking first.
3. **Never invent content.** No fake clients, metrics, testimonials, team members, prices or credentials. Placeholder content must be obviously fake (`Sample Project 01`) and flagged `isPlaceholder: true` (see 4.1).
4. **No secrets in client code.** Anything using a secret lives in server code and imports `server-only`.
5. **Accessibility and performance are acceptance criteria, not polish.** Every component must work with keyboard, visible focus, and `prefers-reduced-motion`.
6. When a library API is version-sensitive (Next.js, Tailwind, Sanity/next-sanity, Motion), **check the installed version's current docs** before coding from memory.
7. Stop at the **Phase 3 gate** (Section 8). Do not start Labs, AI/RAG, or lead management.
8. If something in this spec conflicts with the blueprint, follow the blueprint for _content/design intent_ and this spec for _technical decisions_, and list the conflict in `docs/DECISIONS.md`.

---

## 1. Locked technical decisions

| Area               | Decision                                                                       | Notes                                                                         |
| ------------------ | ------------------------------------------------------------------------------ | ----------------------------------------------------------------------------- |
| Framework          | **Next.js (latest stable), App Router, TypeScript `strict`**                   | Server Components by default; `'use client'` only where needed                |
| Styling            | **Tailwind CSS v4** (CSS-first `@theme` tokens)                                | If scaffold gives v3, convert tokens to `tailwind.config.ts` — same values    |
| Animation          | **Motion** (formerly Framer Motion)                                            | Install `motion`, import from `motion/react`. Fallback: `framer-motion`       |
| Advanced scroll/3D | **Not in Phases 1–3** except an _optional, flagged_ lazy hero scene (task C12) | GSAP deferred to when a scroll sequence truly needs it                        |
| CMS                | **Sanity**, embedded Studio at **`/cms`**                                      | ⚠️ NOT `/studio` — that route is the public About page                        |
| Content access     | **Adapter pattern** (`CONTENT_SOURCE=local \| sanity`)                         | Phase 2 builds on local seed; Phase 3 swaps adapter, pages don't change       |
| Forms              | **Zod** validation + Server Action + **Resend** email                          | Same schema reused by Phase 6                                                 |
| Rate limiting      | **Upstash Ratelimit** if env present, otherwise skip in dev                    | In-memory limiting is unreliable on serverless                                |
| Database           | **Not used in Phases 1–3**                                                     | Supabase/Postgres + pgvector arrive Phase 5–6. Leads/PII never go into Sanity |
| Hosting            | Vercel (assumed)                                                               | Preview deploy per branch                                                     |
| Package manager    | **npm**                                                                        | Fewest surprises on Windows/VS Code                                           |
| Node               | Current LTS                                                                    | Add `"engines"` + `.nvmrc`                                                    |
| Lint/format        | ESLint (Next config) + Prettier                                                |                                                                               |

---

## 2. Project setup

### 2.1 Scaffold

If the workspace is empty, scaffold in place; otherwise in `./atelier`.

```bash
npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm
```

### 2.2 Dependencies

```bash
# runtime
npm i motion zod resend server-only clsx tailwind-merge
npm i @upstash/ratelimit @upstash/redis          # rate limiting (optional at runtime)
# Phase 3
npm i sanity next-sanity @sanity/vision @sanity/image-url
# dev
npm i -D prettier prettier-plugin-tailwindcss
```

> Optional hero 3D (task C12 only): `npm i three @react-three/fiber @react-three/drei` — install **only** when you reach C12.

### 2.3 `package.json` scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "typecheck": "tsc --noEmit",
    "format": "prettier --write ."
  }
}
```

(If `next lint` is removed in the installed Next version, use `eslint .` instead.)

### 2.4 Folder structure

```
atelier/
├─ docs/
│  ├─ ATELIER_Brand_and_Website_Blueprint.md
│  ├─ ATELIER_DEV_SPEC.md            ← this file
│  ├─ PHASE4_LABS_STUDY.md
│  └─ DECISIONS.md                   ← agent logs deviations/assumptions here
├─ public/
├─ sanity/                           ← Phase 3
│  ├─ schemaTypes/ (project, service, teamMember, siteSettings, objects)
│  ├─ structure.ts
│  └─ lib/ (client.ts, image.ts, queries.ts)
├─ scripts/
│  └─ seed-sanity-dev.ts             ← dev dataset only
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                  ← <html>, fonts, MotionConfig, metadata base
│  │  ├─ globals.css                 ← Tailwind + @theme tokens
│  │  ├─ (site)/
│  │  │  ├─ layout.tsx               ← Nav + Footer + skip link
│  │  │  ├─ page.tsx                 ← Home
│  │  │  ├─ work/page.tsx
│  │  │  ├─ work/[slug]/page.tsx
│  │  │  ├─ services/page.tsx
│  │  │  ├─ services/[slug]/page.tsx
│  │  │  ├─ studio/page.tsx
│  │  │  ├─ contact/page.tsx
│  │  │  ├─ privacy/page.tsx
│  │  │  ├─ terms/page.tsx
│  │  │  ├─ labs/page.tsx            ← stub: notFound() while flag off
│  │  │  ├─ intelligence/page.tsx    ← stub: notFound() while flag off
│  │  │  └─ design-system/page.tsx   ← dev-only, noindex
│  │  ├─ (cms)/cms/[[...tool]]/page.tsx   ← Sanity Studio, no site chrome
│  │  ├─ api/revalidate/route.ts     ← Phase 3
│  │  ├─ api/draft-mode/{enable,disable}/route.ts  ← Phase 3
│  │  ├─ not-found.tsx · error.tsx · robots.ts · sitemap.ts
│  │  ├─ icon.svg · opengraph-image.tsx
│  ├─ components/
│  │  ├─ ui/        Button, Card, Container, Section, Tag, FilterChip, Field (Input/Textarea/Select/Label/Error)
│  │  ├─ brand/     Wordmark, Monogram
│  │  ├─ layout/    Navbar, MobileMenu, Footer, SkipLink
│  │  ├─ motion/    Reveal, Stagger
│  │  └─ sections/  Hero, StudioStatement, SelectedWorks, ServicesGrid, StudioTeaser, FinalCta
│  ├─ config/       site.ts, nav.ts, features.ts
│  ├─ content/seed/ projects.ts, services.ts, team.ts, settings.ts   ← PLACEHOLDER data
│  ├─ demo-data/    ← reserved for Phase 4 (keep empty, README only)
│  ├─ lib/
│  │  ├─ content/   index.ts (public API), local.ts, sanity.ts, mappers.ts
│  │  ├─ validation/ inquiry.ts
│  │  ├─ actions/   submit-inquiry.ts
│  │  ├─ env.ts · utils.ts (cn) · motion.ts (variants/easings)
│  └─ types/content.ts
├─ sanity.config.ts · sanity.cli.ts
├─ .env.example · .env.local (git-ignored)
└─ .nvmrc · .prettierrc
```

### 2.5 Environment variables (`.env.example`)

```bash
# --- Site ---
NEXT_PUBLIC_SITE_URL=http://localhost:3000
CONTENT_SOURCE=local                 # local | sanity   (production MUST be sanity)

# --- Contact form ---
RESEND_API_KEY=
INQUIRY_FROM_EMAIL=                  # verified sender on your Resend domain
INQUIRY_TO_EMAIL=                    # where inquiries arrive

# --- Rate limiting (optional in dev) ---
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# --- Sanity (Phase 3) ---
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=development   # production uses "production"
SANITY_API_READ_TOKEN=               # server only; for draft mode/preview
SANITY_REVALIDATE_SECRET=            # webhook signature secret

# --- Feature flags ---
NEXT_PUBLIC_FEATURE_LABS=false
NEXT_PUBLIC_FEATURE_INTELLIGENCE=false
NEXT_PUBLIC_FEATURE_HERO_3D=false
```

`src/lib/env.ts`: parse env with Zod at startup; throw a readable error listing missing **required** vars for the current `CONTENT_SOURCE`. Server-only vars must not be importable from client components (`import 'server-only'`).

### 2.6 Feature flags (`src/config/features.ts`)

```ts
export const features = {
  labs: process.env.NEXT_PUBLIC_FEATURE_LABS === "true",
  intelligence: process.env.NEXT_PUBLIC_FEATURE_INTELLIGENCE === "true",
  hero3d: process.env.NEXT_PUBLIC_FEATURE_HERO_3D === "true",
} as const;
```

When a flag is off: its nav link, homepage section, sitemap entry and route are all absent (route calls `notFound()`).

---

# PHASE 1 — Brand & Design Foundation (in code)

**Goal:** a coded, reviewable design system. Deliverable = tokens + primitives + `/design-system` showcase page + approved homepage visual reference (built in Phase 2 using these primitives).

## 3. Design tokens

### 3.1 `src/app/globals.css`

```css
@import "tailwindcss";

@theme {
  /* Palette — from blueprint §3.1 */
  --color-obsidian: #101010; /* page background */
  --color-graphite: #19171b; /* cards, secondary surfaces */
  --color-charcoal: #242127; /* elevated panels, borders */
  --color-pink: #ff4fa3; /* primary accent */
  --color-rose: #ff2d7a; /* small emphasis, gradients, hover */
  --color-blush: #ffb6d5; /* subtle highlights */
  --color-ivory: #f5f1f2; /* primary text */
  --color-muted: #969096; /* secondary text */
  --color-silver: #d5cfd3; /* dividers, restrained details */

  /* Fonts (CSS vars are injected by next/font in layout.tsx) */
  --font-display:
    var(--font-space-grotesk), ui-sans-serif, system-ui, sans-serif;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-serif: var(--font-playfair), Georgia, serif;

  /* Fluid type scale */
  --text-display: clamp(3rem, 8vw, 7.5rem);
  --text-h1: clamp(2.5rem, 5.5vw, 5rem);
  --text-h2: clamp(2rem, 4vw, 3.5rem);
  --text-h3: clamp(1.5rem, 2.4vw, 2rem);

  /* Radius, shadow, motion */
  --radius-card: 1.25rem;
  --radius-pill: 999px;
  --shadow-glow: 0 0 40px -10px rgb(255 79 163 / 0.45);
  --ease-out-expo: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out-soft: cubic-bezier(0.65, 0, 0.35, 1);
}

/* Semantic aliases — components use THESE, not raw palette names */
@theme inline {
  --color-bg: var(--color-obsidian);
  --color-surface: var(--color-graphite);
  --color-surface-raised: var(--color-charcoal);
  --color-accent: var(--color-pink);
  --color-accent-strong: var(--color-rose);
  --color-text: var(--color-ivory);
  --color-text-muted: var(--color-muted);
  --color-border: var(--color-charcoal);
}

:root {
  --gradient-brand: linear-gradient(
    135deg,
    #ff2d7a 0%,
    #ff4fa3 55%,
    #ffb6d5 100%
  );
  color-scheme: dark;
}

html {
  background: var(--color-bg);
  color: var(--color-text);
}
body {
  font-family: var(--font-sans);
  -webkit-font-smoothing: antialiased;
}
h1,
h2,
h3 {
  font-family: var(--font-display);
  letter-spacing: -0.02em;
}

/* Focus: visible on every interactive element */
:where(a, button, input, textarea, select, summary, [tabindex]):focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 3px;
  border-radius: 4px;
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

### 3.2 Colour rules (enforced in components)

- **Pink budget:** ≤ ~15–25% of any viewport. Pink is for primary CTA, active nav, focus ring, key highlights, hero lighting. Not for every heading/border/icon.
- **Button text on pink must be Obsidian**, not Ivory. Approx. contrast: Obsidian on Electric Pink ≈ 6:1 (passes AA); Ivory on Electric Pink ≈ 2.7:1 (**fails**). Verify the final values with a contrast checker.
- Muted Grey on Obsidian/Graphite is ≈ 5.5–6:1 — OK for body-size text. Do not use anything dimmer for readable text.
- Gradients (`--gradient-brand`) only for hero artwork, one accent per section at most, and demo highlights.
- Borders: `border-border` (Charcoal). Dividers: `border-silver/10`.

### 3.3 Fonts (`src/app/layout.tsx`)

```ts
import { Space_Grotesk, Inter, Playfair_Display } from "next/font/google";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});
const body = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const accent = Playfair_Display({
  subsets: ["latin"],
  style: ["italic"],
  variable: "--font-playfair",
  display: "swap",
});
// <html className={`${display.variable} ${body.variable} ${accent.variable}`}>
```

Wrap the app in `<MotionConfig reducedMotion="user">`.
Playfair Italic is for **occasional** expressive words only (e.g., "_impact_" in the hero) via a `.font-accent` helper (`font-serif italic`).

### 3.4 Motion tokens (`src/lib/motion.ts`)

- Durations: `fast 0.2s · base 0.5s · slow 0.9s`. Easing: `[0.16, 1, 0.3, 1]`.
- Variants: `fadeUp` (y: 24→0, opacity 0→1), `stagger` (children delay 0.08s), `fade`.
- `Reveal` component: `whileInView`, `viewport={{ once: true, margin: '-10%' }}`; renders children **visible** if JS is unavailable or reduced-motion is on.
- Rule: animate `transform` and `opacity` only. No layout-property animation. No infinite animation except the (optional) hero scene.

## 4. Phase 1 components

Build in `src/components/`. Each is typed, server-compatible unless noted, and appears in `/design-system`.

| Component               | Spec                                                                                                                                                                                                                      |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `Container`             | max-w ~1280px, responsive horizontal padding                                                                                                                                                                              |
| `Section`               | vertical rhythm (`py-24 md:py-32`), optional `id`, `aria-labelledby`                                                                                                                                                      |
| `SectionHeading`        | eyebrow (small caps, muted/pink) + title + optional accent word in `font-serif italic`                                                                                                                                    |
| `Button`                | variants `primary` (pink bg, obsidian text), `secondary` (border), `ghost`; sizes `sm/md/lg`; renders `<a>`/`next/link` when `href` given; min touch target 44px; hover = subtle glow (`shadow-glow`), never layout shift |
| `Card`                  | `bg-surface`, `border-border`, `rounded-card`; hover lift via transform                                                                                                                                                   |
| `Tag` / `FilterChip`    | pill; `FilterChip` has `aria-pressed`/`aria-current`, pink when active                                                                                                                                                    |
| `Field` set             | `Label`, `Input`, `Textarea`, `Select`, `FieldError`; label always visible, error linked via `aria-describedby`, `aria-invalid`                                                                                           |
| `Wordmark`, `Monogram`  | SVG/text components. **Placeholder until logo approval** (comment `// PLACEHOLDER — pending logo approval`). Must work in monochrome and at 16px                                                                          |
| `Navbar` + `MobileMenu` | See 5.2                                                                                                                                                                                                                   |
| `Footer`                | See 5.2                                                                                                                                                                                                                   |
| `Reveal`, `Stagger`     | client components in `components/motion/`                                                                                                                                                                                 |

**Favicon:** `src/app/icon.svg` = monogram.

### 4.1 `/design-system` page

Dev/review page showing: palette swatches with hex + usage, type scale, buttons (all variants/states, incl. focus + disabled), cards, chips, form fields (incl. error state), wordmark/monogram, motion demo (`Reveal`), gradient sample.

- `robots: { index: false }`, excluded from sitemap.
- In production return `notFound()` unless `process.env.NEXT_PUBLIC_SHOW_DESIGN_SYSTEM === 'true'`.

### Phase 1 acceptance criteria

- [ ] All tokens exist in CSS; no raw hex values in components (only semantic classes).
- [ ] `/design-system` renders every primitive in every state.
- [ ] Tab through the page: every control has a visible pink focus ring.
- [ ] With OS "reduce motion" on, nothing animates.
- [ ] Layout holds at 360px, 768px, 1280px, 1920px.

---

# PHASE 2 — Core Website

## 5. Architecture for pages

### 5.1 Content contract (`src/types/content.ts`)

This is the **single contract** between pages, the local seed and the Sanity adapter. Pages never import seed data or Sanity directly.

```ts
export type ServiceSlug =
  | "creative-direction"
  | "digital-growth"
  | "digital-development"
  | "ai-intelligence";

export type ProjectCategory =
  "branding" | "social-media" | "web-development" | "systems" | "ai";

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
  blurDataURL?: string;
}

export interface VerifiedResult {
  label: string;
  value: string;
  note?: string;
}

export interface Project {
  id: string;
  slug: string;
  clientName: string;
  title: string;
  summary: string; // card blurb
  categories: ProjectCategory[];
  services: ServiceSlug[];
  coverImage: ImageAsset;
  gallery: (ImageAsset & { caption?: string })[];
  featured: boolean;
  order: number;
  publishedAt: string; // ISO
  caseStudy: {
    overview: string; // paragraphs separated by blank line
    challenge: string;
    objectives: string[];
    approach: string;
    deliverables: string[];
    results: VerifiedResult[]; // ONLY verified results; empty array hides the block
  };
  testimonial?: { quote: string; author: string; role?: string };
  relatedSlugs?: string[];
  isPlaceholder?: boolean;
}

export interface Service {
  slug: ServiceSlug;
  number: string; // '01'..'04'
  title: string;
  tagline: string;
  problem: string; // business problem addressed
  provides: string[]; // what ATELIER provides
  deliverables: string[];
  process: { title: string; description: string }[];
  order: number;
  visible: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  photo?: ImageAsset;
  order: number;
}

export interface SiteSettings {
  agencyName: string;
  tagline: string;
  description: string;
  contactEmail: string;
  phone?: string;
  address?: string;
  socials: { platform: string; url: string }[];
  studio: { story: string; philosophy: string; principles: string[] };
}
```

### 5.2 Content API (`src/lib/content/index.ts`)

```ts
getSiteSettings(): Promise<SiteSettings>
getServices(): Promise<Service[]>
getService(slug: string): Promise<Service | null>
getProjects(opts?: { category?: ProjectCategory }): Promise<Project[]>
getFeaturedProjects(limit?: number): Promise<Project[]>
getProject(slug: string): Promise<Project | null>
getRelatedProjects(project: Project, limit?: number): Promise<Project[]>
getProjectsByService(slug: ServiceSlug): Promise<Project[]>
getTeam(): Promise<TeamMember[]>
getAllSlugs(): Promise<{ projects: string[]; services: string[] }>
```

- Implementation selected by `CONTENT_SOURCE`. **Throw at startup** if `CONTENT_SOURCE=local` and `VERCEL_ENV=production` (placeholder data must never ship).
- Every list function returns only published, non-archived items, sorted by `order`.
- All pages must **hide any section whose data is empty** (no empty headings, no fake fillers).

### 5.3 Site config

`src/config/site.ts`: name, tagline (`Ideas. Crafted into impact.`), description, url, `pillars` array (see Open Questions Q4), social links (empty until provided).
`src/config/nav.ts`: Work · Services · Labs _(flag)_ · Studio · Contact + persistent CTA "Start a project" → `/contact`.

### 5.4 Layout chrome

**Navbar**

- Sticky, transparent over hero → solid `bg-bg/80 backdrop-blur` after scroll (IntersectionObserver sentinel, not scroll listener).
- Wordmark left, links center/right, pink CTA button right. Active link = pink underline via `usePathname`.
- Mobile (<`md`): button opens `MobileMenu` using native `<dialog>` + `showModal()` (built-in focus trap, `Esc` to close). Large links, ≥44px targets, closes on navigation.
- `SkipLink` ("Skip to content") as first focusable element; `<main id="main">`.

**Footer** (blueprint §5): wordmark, short brand statement, nav links, services list, contact + socials (render only provided ones), © year, Privacy + Terms links.

## 6. Pages

### 6.1 Home `/` (blueprint §5, in this order)

| #   | Section              | Technical notes                                                                                                                                                                                                                                                                                                                                                                                           |
| --- | -------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 01  | **Hero**             | H1 "Ideas, crafted into impact." (accent word in Playfair italic). Supporting copy + CTAs **Explore our work** (→ `/work`) and **Discover our studio** (→ `/studio`). Staggered entrance (Motion); content is in the HTML and readable immediately — **no blocking intro**. `HeroVisual` = CSS/SVG fallback (radial pink glow + layered gradient shapes + subtle parallax-free float). Optional 3D in C12 |
| 02  | **Studio statement** | "We believe great work happens when creative thinking meets intelligent technology." + pillars from `config.pillars`. Editorial layout, `Reveal`                                                                                                                                                                                                                                                          |
| 03  | **Selected works**   | `getFeaturedProjects(6)` → `ProjectCard` grid (large/small alternating layout on `lg`). Link "View all work" → `/work`. Hidden if empty                                                                                                                                                                                                                                                                   |
| 04  | **Services**         | 4 `ServiceCard`s (number, title, 1-line tagline) → `/services/[slug]`                                                                                                                                                                                                                                                                                                                                     |
| 05  | Labs teaser          | **Only if `features.labs`** — otherwise not rendered                                                                                                                                                                                                                                                                                                                                                      |
| 06  | Intelligence teaser  | **Only if `features.intelligence`**                                                                                                                                                                                                                                                                                                                                                                       |
| 07  | **Studio teaser**    | Short philosophy + link to `/studio`                                                                                                                                                                                                                                                                                                                                                                      |
| 08  | **Final CTA**        | "Have something in mind? Let's make it happen." + copy + **Start a project** / **Talk to our team** (→ `/contact`)                                                                                                                                                                                                                                                                                        |

### 6.2 `/work`

- Server component reads `searchParams.category`; validates against `ProjectCategory`; invalid → treat as `all`.
- Filter chips: All · Branding · Social Media · Web Development · Systems · AI. Chips are `<Link>`s to `?category=...` (shareable, no client state needed) with `aria-current`.
- `ProjectCard`: cover image (`next/image`, correct `sizes`), client name, category tags, services delivered, optional verified result.
- Empty state for a category with no projects.

### 6.3 `/work/[slug]` (case study)

- `generateStaticParams` from `getAllSlugs()`; `generateMetadata` (title, description, OG image = cover); unknown slug → `notFound()`.
- Sections in blueprint order: 1 overview · 2 challenge · 3 objectives · 4 approach · 5 services & deliverables · 6 gallery · 7 verified results _(hidden if empty)_ · 8 related projects + inquiry CTA (`/contact?service=<slug>`).
- Testimonial block only if present.
- Gallery: responsive grid, images lazy, alt required.

### 6.4 `/services` and `/services/[slug]`

- Overview: 4 departments, each with its bullet capabilities (blueprint §5, Section 04).
- Detail page: problem addressed · what ATELIER provides · deliverables · process (steps) · relevant case studies (`getProjectsByService`) · CTA → `/contact?service=<slug>`.
- Seed copy for the problem/process is **DRAFT** and must carry `// DRAFT COPY — agency to approve`.

### 6.5 `/studio` (About)

Agency story, philosophy, principles, team grid (**hidden when `getTeam()` is empty**), working process. No fabricated profiles.

### 6.6 `/contact`

Basic inquiry form now; the full guided discovery flow is Phase 6 and reuses the same schema.

**Schema (`src/lib/validation/inquiry.ts`)**

```ts
import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(150).optional(),
  businessType: z.string().trim().max(100).optional(),
  services: z
    .array(
      z.enum([
        "creative-direction",
        "digital-growth",
        "digital-development",
        "ai-intelligence",
      ]),
    )
    .max(4)
    .default([]),
  message: z.string().trim().min(20).max(4000),
  budget: z.string().trim().max(100).optional(),
  timeline: z.string().trim().max(100).optional(),
  links: z.string().trim().max(500).optional(),
  consent: z.literal(true, {
    errorMap: () => ({ message: "Please accept the privacy policy." }),
  }),
  website: z.string().max(0).optional(), // honeypot — must be empty
});
export type InquiryInput = z.infer<typeof inquirySchema>;
```

**Server Action (`src/lib/actions/submit-inquiry.ts`, `'use server'`)**

1. Parse `FormData` with `inquirySchema`; on failure return `{ ok:false, fieldErrors }`.
2. If honeypot filled → return `{ ok:true }` silently (don't tip off bots).
3. Rate limit by IP (e.g., 5 per hour) when Upstash env exists; on limit return a friendly error.
4. Send email via Resend to `INQUIRY_TO_EMAIL` (plain, escaped content; no HTML injection). If `RESEND_API_KEY` is missing in dev, `console.log` the payload instead.
5. Return typed `{ ok:true }` / `{ ok:false, message }`. Never leak internals.

**UI:** `useActionState` (or `useFormState` per installed React), inline field errors, `aria-live="polite"` status region, disabled submit while pending, success state replaces the form. `?service=` query param preselects the service checkbox. **No file uploads in this phase.**

### 6.7 Supporting pages & metadata

- `/privacy`, `/terms`: structured stubs with `TODO(legal)` headings — the agency supplies legal text. Footer links must work.
- `not-found.tsx` and `error.tsx` styled to the brand with a way home.
- `app/layout.tsx` metadata: `metadataBase`, title template `%s — ATELIER`, description, OG/Twitter defaults.
- `robots.ts`: allow all; **disallow `/cms`, `/api/`, `/design-system`**.
- `sitemap.ts`: static routes + dynamic projects/services; omit flagged-off routes.
- `opengraph-image.tsx`: generated brand card.
- JSON-LD `Organization` on the homepage (only with real data).
- `labs/page.tsx` and `intelligence/page.tsx`: `if (!features.x) notFound()` plus `// Phase 4/5` comment.

## 7. Phase 2 quality criteria

**Accessibility:** one `<h1>` per page, ordered headings, landmarks (`header/nav/main/footer`), skip link, labelled form controls, alt text on all content images (decorative = `alt=""`), no color-only state, keyboard-operable menu and filters.
**Performance (targets, measured on mobile profile):**

- Home LCP < 2.5s; CLS < 0.1; INP < 200ms.
- Hero image/visual is the only `priority` image.
- No 3D/heavy JS in the initial bundle.
- Images via `next/image` (AVIF/WebP), explicit `sizes`, blur placeholders where available.
  **Responsive:** desktop editorial layouts; tablet simplified grids; mobile concise content and no heavy effects.

### C12 (optional, do last) — Hero 3D scene

- Component `HeroScene` loaded with `next/dynamic(() => import(...), { ssr: false })`.
- Render only when **all** hold: `features.hero3d`, viewport ≥ `md`, no `prefers-reduced-motion`, not `navigator.connection.saveData`, WebGL available.
- Otherwise render the static `HeroVisual` fallback. Must not delay LCP: mount after first paint (`requestIdleCallback`).
- Subtle: slow rotation/pointer parallax, pink lighting on dark metallic form; cap `dpr` at 1.5; pause when off-screen.
- If it cannot hit performance targets, **leave the flag off** and ship the fallback.

### Phase 2 acceptance criteria

- [ ] All routes in 2.4 render with local seed data; flagged routes 404.
- [ ] `/work?category=ai` filters server-side; invalid category falls back to all.
- [ ] Case study page shows all 8 blueprint blocks, hiding empty ones.
- [ ] Contact form: invalid input shows field errors; honeypot swallowed; valid submit emails (or logs in dev).
- [ ] `npm run build` passes; Lighthouse (mobile, home): Perf ≥ 90, A11y ≥ 95, SEO ≥ 95.
- [ ] With reduced motion on, content is fully visible and static.
- [ ] Seed content is visibly marked as placeholder; production build with `CONTENT_SOURCE=local` is refused.

---

# PHASE 3 — CMS & Portfolio Management

## 8. Sanity integration

### 8.1 Setup

1. Create a Sanity project; datasets: `development` (dev/seed) and `production`.
2. Add `sanity.config.ts` / `sanity.cli.ts`; embed Studio at **`/cms`** (`basePath: '/cms'`) in `src/app/(cms)/cms/[[...tool]]/page.tsx` following the installed `next-sanity` README. This route group has **no** site Navbar/Footer.
3. In Sanity project settings add CORS origins (localhost + production domain, with credentials).
4. `/cms` gets `noindex`, and is disallowed in `robots.ts`.
5. Auth is handled by Sanity. Use Sanity's built-in roles (Administrator/Editor); **fine-grained custom roles may require a paid plan — verify before promising granular RBAC.**

### 8.2 Schemas (`sanity/schemaTypes/`)

**`project`**

| Field                                           | Type                                                                         | Rules                                                                                                                                                   |
| ----------------------------------------------- | ---------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `title`                                         | string                                                                       | required                                                                                                                                                |
| `slug`                                          | slug (from title)                                                            | required, unique                                                                                                                                        |
| `clientName`                                    | string                                                                       | required                                                                                                                                                |
| `summary`                                       | text (≤ 220 chars)                                                           | required                                                                                                                                                |
| `categories`                                    | array of string (list: branding, social-media, web-development, systems, ai) | min 1                                                                                                                                                   |
| `services`                                      | array of references → `service`                                              | min 1                                                                                                                                                   |
| `coverImage`                                    | image (hotspot) + required `alt`                                             | required                                                                                                                                                |
| `gallery`                                       | array of image + `alt` (required) + `caption`                                |                                                                                                                                                         |
| `caseStudy.overview` / `challenge` / `approach` | text                                                                         | overview required                                                                                                                                       |
| `caseStudy.objectives` / `deliverables`         | array of string                                                              |                                                                                                                                                         |
| `results`                                       | array of `{label, value, source}`                                            | **`source` required** (where the number was verified)                                                                                                   |
| `testimonial`                                   | `{quote, author, role}`                                                      | optional; all-or-nothing                                                                                                                                |
| `relatedProjects`                               | array of references → `project`                                              | max 3                                                                                                                                                   |
| `featured`                                      | boolean                                                                      | default false                                                                                                                                           |
| `order`                                         | number                                                                       | default 100                                                                                                                                             |
| `publishedAt`                                   | datetime                                                                     | default now                                                                                                                                             |
| `status`                                        | string: `active` \| `archived`                                               | default `active` (**archive** = soft-hide)                                                                                                              |
| `clientPermissionConfirmed`                     | boolean                                                                      | **Validation: must be `true` to publish** (errors block publish). Description: "Client has approved public display of name, materials and any results." |

**`service`**: `title`, `slug` (constrained to the 4 `ServiceSlug`s via list/`options.list`), `number`, `tagline`, `problem`, `provides[]`, `deliverables[]`, `process[{title,description}]`, `order`, `visible`.
**`teamMember`**: `name`, `role`, `bio`, `photo` (+alt), `order`, `visible`.
**`siteSettings`** (singleton — hide from "create new" in `structure.ts`): agency name, tagline, description, contact email/phone/address, socials[], studio story/philosophy/principles[].

Studio desk structure: Site Settings (singleton) · Projects (grouped: Active / Archived) · Services · Team.

### 8.3 Data layer

- `sanity/lib/queries.ts`: GROQ with **explicit projections** (no `...`), filtering `status != "archived" && clientPermissionConfirmed == true`.
- `src/lib/content/mappers.ts`: map Sanity documents → the types in 5.1. **Pages remain untouched.**
- Images: `@sanity/image-url` builder → produce `ImageAsset` with width/height from asset metadata; add `cdn.sanity.io` to `images.remotePatterns` in `next.config`.
- Results are mapped only if `source` is present.

### 8.4 Freshness & preview

- **Preferred:** follow the installed `next-sanity` docs for live content + Draft Mode (`defineLive` / `sanityFetch`).
- **Fallback:** tag-based caching + webhook `POST /api/revalidate` that verifies the Sanity signature using `SANITY_REVALIDATE_SECRET` (`parseBody` from `next-sanity/webhook`) and revalidates tags (`project`, `service`, `team`, `settings`). Use the `revalidateTag` signature of the installed Next.js version.
- Draft Mode routes `/api/draft-mode/enable|disable` guarded by a secret/validated token. Preview uses `SANITY_API_READ_TOKEN` server-side only.

### 8.5 Seed (dev only)

`scripts/seed-sanity-dev.ts` may import the local placeholder content into the **`development`** dataset for UI testing. It must refuse to run against `production`.

### 8.6 Explicitly NOT in Sanity

Leads/inquiries, visitor data, AI knowledge-base embeddings. Those go to Postgres (Phase 5–6) so PII and vectors stay out of the CMS.

### Phase 3 acceptance criteria

- [ ] A non-developer editor can: create a project, upload cover + gallery, fill case study, tick permission, publish → it appears on `/work` and `/work/[slug]` within seconds.
- [ ] Unticked permission → **cannot publish**.
- [ ] Archive → disappears from `/work`, home, sitemap, related lists, and service pages; direct URL → 404.
- [ ] Unpublish/delete behaves the same.
- [ ] Services, team and settings edits reflect on the site; empty team hides the section.
- [ ] Reordering via `order` and `featured` changes home/work ordering.
- [ ] Draft preview works; published site never shows drafts.
- [ ] Image upload without `alt` is rejected in the Studio.
- [ ] `CONTENT_SOURCE=sanity npm run build` passes; production env uses `production` dataset.
- [ ] No Sanity token or revalidate secret appears in the client bundle (search `.next/static` for them).

---

## 9. Execution checklist (agent order)

### Group A — Setup

- [ ] A1 Scaffold (2.1), install deps (2.2), scripts, `.nvmrc`, Prettier
- [ ] A2 Folder structure (2.4), `.env.example`, `env.ts`, feature flags
- [ ] A3 Create `docs/DECISIONS.md`
- [ ] A4 Copy blueprint + this spec + Phase 4 study into `docs/`

### Group B — Phase 1

- [ ] B1 `globals.css` tokens, fonts, `MotionConfig`
- [ ] B2 `lib/motion.ts`, `Reveal`, `Stagger`
- [ ] B3 `Container`, `Section`, `SectionHeading`, `Button`, `Card`, `Tag`, `FilterChip`
- [ ] B4 Form field set
- [ ] B5 `Wordmark`, `Monogram`, `icon.svg` (placeholders)
- [ ] B6 `Navbar`, `MobileMenu`, `Footer`, `SkipLink`, `(site)/layout.tsx`
- [ ] B7 `/design-system` page
- [ ] **Gate B:** Phase 1 acceptance criteria ✅

### Group C — Phase 2

- [ ] C1 `types/content.ts`
- [ ] C2 Local seed (clearly placeholder) + `lib/content/local.ts` + `index.ts` adapter switch + prod guard
- [ ] C3 `config/site.ts`, `nav.ts`
- [ ] C4 Home sections 01–04, 07, 08 (+ flagged 05/06)
- [ ] C5 `/work` + `ProjectCard` + filters
- [ ] C6 `/work/[slug]`
- [ ] C7 `/services`, `/services/[slug]`
- [ ] C8 `/studio`
- [ ] C9 Inquiry schema + Server Action + `/contact` form
- [ ] C10 `/privacy`, `/terms`, `not-found`, `error`
- [ ] C11 Metadata, `robots`, `sitemap`, OG image, JSON-LD
- [ ] C12 _(optional)_ Hero 3D behind flag
- [ ] **Gate C:** Phase 2 acceptance criteria ✅

### Group D — Phase 3

- [ ] D1 Sanity project, config, embedded `/cms`
- [ ] D2 Schemas + validations (8.2) + desk structure
- [ ] D3 Queries, client, image helper, mappers, `lib/content/sanity.ts`
- [ ] D4 Freshness/preview (8.4)
- [ ] D5 Dev seed script (8.5)
- [ ] D6 Run Phase 3 acceptance tests manually, record results in `docs/DECISIONS.md`
- [ ] **Gate D:** Phase 3 acceptance criteria ✅

### Stop-and-ask triggers

Ask the human before: adding unlisted dependencies · changing the route map · writing any real client/team/metric content · enabling a feature flag · touching anything in Phases 4–7.

---

## 10. Final pre-handoff command list

```bash
npm run typecheck
npm run lint
npm run build
CONTENT_SOURCE=sanity npm run build     # PowerShell: $env:CONTENT_SOURCE="sanity"; npm run build
```

---

## 11. Guardrails that keep Phases 4–7 unblocked

- `src/demo-data/` exists and stays separate from content (blueprint: demo data ≠ production data).
- All AI code will live under `src/lib/ai/` and use `server-only` — reserve the folder with a README.
- `/labs/*` and `/intelligence` are already routed behind flags.
- The `inquirySchema` and `?service=` prefill are the seam Phase 6 extends.
- Tags/slugs in `ServiceSlug` are the shared vocabulary for case studies, recommendations and the future RAG knowledge base — don't rename them casually.

---

## 12. Open questions & assumptions (human decides)

| #   | Question                                                                                                                                                                                                                                                                                                   | Assumption used until answered                                                                                                              |
| --- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Q1  | Is **ATELIER** the final, cleared agency name and is the logo approved?                                                                                                                                                                                                                                    | logo placeholder                                                                                                                            |
| Q2  | Do you have real client projects you have permission to show publicly?                                                                                                                                                                                                                                     | No. Use clearly fake sample content for local dev and previews; production is blocked from using it until real content is entered in Sanity |
| Q3  | Domain, email provider and sender address?                                                                                                                                                                                                                                                                 | Resend + verified domain later                                                                                                              |
| Q4  | Naming mismatch in blueprint: studio pillars are _Strategy · Creativity · Development · Intelligence_, services are _Creative Direction · Digital Growth · Digital Development · AI & Intelligence_, positioning says _Creativity · Growth · Technology · Intelligence_. Which set is the public language? | Pillars in `config.pillars`, easy to change                                                                                                 |
| Q5  | Hero tagline punctuation: "Ideas. Crafted into impact." (brand tagline) vs "Ideas, crafted into impact." (hero H1)                                                                                                                                                                                         | Tagline in footer/meta, hero H1 with comma                                                                                                  |
| Q6  | Publish pricing/budget ranges?                                                                                                                                                                                                                                                                             | No pricing shown; budget is free text                                                                                                       |
| Q7  | Who needs CMS access and at what permission level?                                                                                                                                                                                                                                                         | Editors via Sanity built-in roles                                                                                                           |
| Q8  | Analytics tool (privacy-friendly) and cookie policy?                                                                                                                                                                                                                                                       | Deferred to Phase 7                                                                                                                         |
