# ATELIER — Redesign Technical Spec

## Creative House × Growth Engine (delta on the existing build)

> **Design source of truth:** `docs/ATELIER_Creative_House_Growth_Engine_Blueprint.md`
> **This file:** how to _re-skin and re-compose the existing app_ to that design — precise tasks, tokens, components, acceptance criteria.
> **Still valid from `ATELIER_DEV_SPEC.md`:** stack, folder structure, content adapter, env/flags, guardrails, Sanity plan (Group D).
> **Superseded by this file:** the visual parts of Dev Spec §3 (tokens), §4 (components look), §6.1 (homepage), the services-as-cards layout, and the contact form UI.
> **Out of scope:** Phase 4 Labs _functionality_, Phase 5 RAG backend, Phase 6 lead storage. This spec only builds their **design shells** (Section 7 explains how, without fake functionality).

---

## 0. Rules for the agent

1. **This is a redesign of a working app. Do not replace it wholesale.** Preserve routes, the content adapter (`src/lib/content/*`), the `Project/Service/…` types (except the additive changes in §10), the inquiry schema, the production guard, and everything that builds today.
2. **Start with R0 (audit). Write no UI code until the human approves the R0 plan.**
3. After **every** R-group, produce the report in §14 (implemented · files changed · incomplete · how to test), then **stop for review**.
4. Components use **semantic tokens** (`bg-bg`, `bg-surface`, `text-text`, …) — never raw hex in components.
5. **No fake functionality.** Anything not yet real is labelled (`Preview`, `Coming soon`, `Demo`) and must not output invented AI answers, metrics, clients, testimonials or team members.
6. **Glass is a budget, not a theme** (§3.3). Do not put every section in a glass card.
7. **Performance guardrails win over decoration** (§12). If an effect misses a target, simplify it or leave it behind its flag.
8. Keep the Next.js Cache Components fixes already made (build-safe footer year; query-string routes `/work` and `/contact` rendered dynamically). New code must not read `Date.now()`, `new Date()`, `Math.random()` or `searchParams` during prerender outside a dynamic/Suspense boundary. Check installed Next docs when unsure.
9. Log every deviation in `docs/DECISIONS.md`.

---

## 1. What changes vs. what stays

| Area           | Previous direction              | **New direction**                                                                                |
| -------------- | ------------------------------- | ------------------------------------------------------------------------------------------------ |
| Surfaces       | Flat dark + pink buttons        | Layered dark surfaces, atmospheric pink light, glass panels, fine grids                          |
| Palette        | `#101010 / #19171B / #242127 …` | New values (§2.1); `charcoal→elevated`, `ivory→warm-white`, `silver` removed, glass tokens added |
| Hero           | Text + optional 3D              | Strong focal artwork + floating glass project indicator (§6.1)                                   |
| Statement      | Pillars list                    | Oversized typographic composition, not icon cards (§6.2)                                         |
| Selected works | Uniform card grid               | Asymmetric image-led editorial layout (§6.3)                                                     |
| Services       | 4 cards                         | Numbered editorial **rows**, expandable, glass detail overlay (§6.4)                             |
| Labs on home   | Teaser, flagged                 | "Ideas become experiences." layered glass preview composition (§6.5)                             |
| Intelligence   | Flagged, text teaser            | **Signature glass section**, prominent, in _preview mode_ until Phase 5 (§7)                     |
| Studio         | Team grid                       | Editorial portraits, asymmetric (§6.7)                                                           |
| Inquiry        | Single form                     | **Guided multi-step discovery** UI on the same schema (§8)                                       |
| Brand mark     | ATELIER                         | **ATELIER.** with pink full stop                                                                 |
| Flags          | boolean                         | tri-state `off \| preview \| live` (§5.2)                                                        |

**Recommended order of work:** finish this redesign **before** building Sanity (Group D), because new content fields (§10) belong in the schemas.

---

## 2. Design tokens (replace in `src/app/globals.css`)

### 2.1 Palette

```css
@theme {
  --color-obsidian: #0b0a0d; /* main background */
  --color-graphite: #151319; /* secondary background */
  --color-elevated: #201b22; /* cards, panels (was charcoal) */
  --color-pink: #ff4fa3; /* main accent */
  --color-rose: #ff2d7a; /* emphasis, gradient */
  --color-blush: #ffc0da; /* soft highlights */
  --color-warm-white: #f7f3f5; /* primary text (was ivory) */
  --color-muted: #a49ba3; /* secondary text */
  --color-glass: rgb(255 255 255 / 0.055);
  --color-glass-border: rgb(255 255 255 / 0.12);
}

@theme inline {
  --color-bg: var(--color-obsidian);
  --color-surface: var(--color-graphite);
  --color-surface-raised: var(--color-elevated);
  --color-accent: var(--color-pink);
  --color-accent-strong: var(--color-rose);
  --color-text: var(--color-warm-white);
  --color-text-muted: var(--color-muted);
  --color-border: var(--color-glass-border);
}

:root {
  --gradient-brand: linear-gradient(
    135deg,
    #ff2d7a 0%,
    #ff4fa3 55%,
    #ffc0da 100%
  );
  --glass-blur: 24px;
}
@media (max-width: 767px) {
  :root {
    --glass-blur: 14px;
  }
} /* cheaper on phones */
```

**Migration:** grep for `charcoal`, `ivory`, `silver`, `border-border`, and any raw hex; update. Because components already use semantic classes this should be mostly `globals.css`. Record renamed tokens in `DECISIONS.md`.

### 2.2 Colour rules

- Black is the _foundation_; pink is _signature accent_; neither alone makes the design.
- **Text on Electric Pink must be Obsidian** (≈ 6.5:1 contrast). Warm White on pink fails — never use it.
- Muted Grey `#A49BA3` on Obsidian/Graphite passes AA for body text; do not go dimmer for readable copy.
- Pink gradient is for artwork, one accent per section max, and demo/AI highlights.
- Verify final pairs with a contrast checker and note results in `DECISIONS.md`.

### 2.3 Typography

Unchanged fonts (Space Grotesk / Inter / Playfair Display Italic). New scale additions:

```css
@theme {
  --text-mega: clamp(3.5rem, 11vw, 10rem); /* hero, statement */
  --text-label: 0.6875rem; /* 11px caps labels */
  --tracking-label: 0.18em;
}
```

- **Label style** (`.label`): `text-label uppercase tracking-label text-text-muted` — used for eyebrows, captions, floating metadata.
- Italic accent words (Playfair) ≤ 1 per heading.

---

## 3. Atmosphere & glass primitives (Group R1)

### 3.1 Glass classes (`@layer components`)

```css
@layer components {
  .glass {
    background:
      linear-gradient(135deg, rgb(255 255 255 / 0.08), rgb(255 255 255 / 0.03)),
      var(--color-glass);
    -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(140%);
    backdrop-filter: blur(var(--glass-blur)) saturate(140%);
    border: 1px solid var(--color-glass-border);
    border-radius: var(--radius-glass, 1.25rem);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 0.1),
      /* inner highlight */ 0 24px 60px -24px rgb(0 0 0 / 0.65); /* restrained shadow */
  }
  /* Dense text: darker base so contrast holds over any backdrop */
  .glass-strong {
    background: rgb(21 19 25 / 0.74);
    -webkit-backdrop-filter: blur(var(--glass-blur)) saturate(130%);
    backdrop-filter: blur(var(--glass-blur)) saturate(130%);
    border: 1px solid var(--color-glass-border);
    border-radius: var(--radius-glass, 1.25rem);
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 0.08),
      0 24px 60px -24px rgb(0 0 0 / 0.7);
  }
  /* Pink ambient edge for selected/active glass */
  .glass-glow {
    box-shadow:
      inset 0 1px 0 rgb(255 255 255 / 0.12),
      0 0 0 1px rgb(255 79 163 / 0.28),
      0 0 48px -8px rgb(255 79 163 / 0.35);
  }

  @supports not (
    (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))
  ) {
    .glass,
    .glass-strong {
      background: var(--color-elevated);
    }
  }
  @media (prefers-reduced-transparency: reduce) {
    .glass,
    .glass-strong {
      background: var(--color-elevated);
      -webkit-backdrop-filter: none;
      backdrop-filter: none;
    }
  }
  @media (prefers-contrast: more) {
    .glass,
    .glass-strong {
      border-color: rgb(255 255 255 / 0.45);
    }
  }
}
```

### 3.2 New / changed components

| Component              | Spec                                                                                                                                                                                                                                                                              |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `GlassPanel`           | Props: `variant: 'base'\|'strong'`, `glow?: boolean`, `radius?: 'md'\|'lg'`, `as?`, `className`. Applies classes above. Hover (if `interactive`): overlay highlight brightens via `opacity` transition (no blur animation)                                                        |
| `GlassChip`            | Small pill (prompt chips, filters, labels): `glass` + `px-4 py-2 text-sm`, min height 44px when interactive, visible focus ring                                                                                                                                                   |
| `AmbientGlow`          | `aria-hidden`, `pointer-events-none`, absolutely positioned **radial-gradient** (`radial-gradient(closest-side, rgb(255 79 163 / var(--o)), transparent)`), props `size`, `x`, `y`, `opacity` (0.10–0.30). **Never use `filter: blur()` on large elements** — gradient is cheaper |
| `GridLines`            | Fine technical grid: two `linear-gradient`s at 64px, 4–6% white, masked with a radial `mask-image` so it fades out                                                                                                                                                                |
| `Label`                | Implements `.label` caption style                                                                                                                                                                                                                                                 |
| `SectionShell`         | Wraps sections with a `tone` prop: `obsidian \| graphite \| glow-right \| glow-center \| grid` so background variation is declarative (see §3.4)                                                                                                                                  |
| `Wordmark`             | Update to **ATELIER.** — period in `text-accent`; monochrome variant makes it currentColor. Still a placeholder pending logo approval                                                                                                                                             |
| `Monogram`             | Keep placeholder A; favicon unchanged                                                                                                                                                                                                                                             |
| `PointerGlow` (client) | Optional hero/Intelligence enhancement: on `(pointer: fine)` and no reduced motion, updates `--mx/--my` CSS variables on the container via `requestAnimationFrame` (**no React state per move**), used by a radial-gradient layer                                                 |

### 3.3 Glass budget (enforced in review)

Glass is **allowed only** for: Intelligence panel & its bubbles/input/chips · nav + mobile menu surfaces · floating project metadata labels · service detail overlay · Labs preview panels/controls · selected dashboard panels · inquiry panel · small utility chips.
**Not allowed:** wrapping whole sections, body-text blocks, case-study prose, footer, or the Studio statement.
**Mobile:** ≤ 3 `backdrop-filter` elements simultaneously in view; none on full-screen scrolling containers except the mobile-menu dialog.

### 3.4 Section rhythm (avoid one flat black)

| Section         | Tone / background treatment                                                                                                         |
| --------------- | ----------------------------------------------------------------------------------------------------------------------------------- |
| 01 Hero         | Atmospheric: obsidian + large pink radial from behind the artwork + faint vignette                                                  |
| 02 Statement    | Obsidian + `GridLines` + a faint pink glow on the right edge                                                                        |
| 03 Works        | Graphite→obsidian vertical gradient; imagery carries the colour                                                                     |
| 04 Services     | Obsidian; hairline row dividers; hover sweeps pink                                                                                  |
| 05 Labs         | Graphite + `glow-center`; layered glass previews                                                                                    |
| 06 Intelligence | **Deepest atmosphere**: obsidian + large low-opacity pink radial(s) + soft secondary blush glow; the single most glass-forward area |
| 07 Studio       | Graphite; portraits/imagery                                                                                                         |
| 08 Inquiry      | Obsidian + `glow-center`; glass inquiry panel                                                                                       |
| Footer          | Obsidian, hairline top border, pink hover details only                                                                              |

Optional: ultra-subtle noise overlay (inline tiny SVG data-URI, ≤ 4% opacity, `pointer-events-none`) on hero/Intelligence only.

### R1 acceptance

- [ ] Tokens replaced; build passes; no raw hex in components.
- [ ] `/design-system` shows: new palette, label style, `.glass`/`.glass-strong`/`.glass-glow` over three different backdrops (flat, gradient, image), `GlassChip`, `AmbientGlow`, `GridLines`, new wordmark, section tones.
- [ ] Fallbacks verified: toggle `prefers-reduced-transparency` (DevTools rendering panel) → solid surfaces; no-`backdrop-filter` fallback present.
- [ ] Text on `.glass` and `.glass-strong` over the brightest backdrop in the system passes AA.

---

## 4. Chrome (Group R2)

### 4.1 Navbar

- At top: transparent, minimal, understated (small labels, wordmark left).
- After scroll sentinel: becomes a **floating glass bar** — inset from edges (`top-4`, `mx-4`), `rounded-full` or `rounded-2xl`, `glass-strong`, shadow. Use IntersectionObserver, not a scroll listener. Respect safe areas.
- Active link: pink dot/underline. CTA "Start a project": pink, obsidian text.
- Links: Work · Services · Labs _(if flag ≠ off)_ · Studio · Intelligence _(if flag ≠ off)_ · Contact.
- **Mobile menu:** keep native `<dialog>`; surface = `glass-strong` full-height sheet with large editorial links, staggered link entrance, close on route change, `Esc`, focus return to trigger.

### 4.2 Footer

Obsidian, top hairline, large wordmark, brand statement, nav, services, contact + socials (only real ones), legal links. Pink only on hover/focus (small underline or dot). No glass.

### R2 acceptance

- [ ] Nav transitions without layout shift; works at 360px–1920px; keyboard + screen-reader OK.
- [ ] Reduced motion: no entrance stagger.
- [ ] Flagged-off links absent.

---

## 5. Feature flags & shared patterns

### 5.1 Content/config additions

`src/config/site.ts`: add `heroEyebrow: 'INDEPENDENT CREATIVE & TECHNOLOGY STUDIO'`, `statementWords: ['Strategy','Creativity','Development','Intelligence']`, `intelligencePrompts` (§7.2), `labsPreviews` (§6.5).

### 5.2 Tri-state flags (`src/config/features.ts`)

```ts
type Mode = "off" | "preview" | "live";
const mode = (v?: string): Mode =>
  v === "live" || v === "preview" ? v : "off";

export const features = {
  labs: mode(process.env.NEXT_PUBLIC_FEATURE_LABS),
  intelligence: mode(process.env.NEXT_PUBLIC_FEATURE_INTELLIGENCE),
  hero3d: process.env.NEXT_PUBLIC_FEATURE_HERO_3D === "true",
} as const;
```

Migration: `'true'` is **not** accepted any more — update `.env.example` and `.env.local` (`preview` for both during redesign). Routes `/labs` and `/intelligence` render their **preview shells** when `preview`, real features when `live`, `notFound()` when `off`. Sitemap includes them only when ≠ `off`.

> Why `preview`: the redesign requires Intelligence and Labs to be visible, but their backends are Phases 4–5. `preview` mode shows the designed UI honestly labelled, without fake answers.

---

## 6. Homepage sections (Groups R3a–R3e)

All sections: semantic landmarks, one `<h1>` (hero only), `Reveal` scroll-triggered entrances (opacity/transform only), no scroll hijacking.

### 6.1 Hero — "Cinematic Creative House" (R3a)

**Layout (desktop):** 12-col grid. Headline spans cols 1–8, oversized (`--text-mega`), left-aligned, slightly overlapping the artwork. Artwork occupies cols 6–12, vertically centred, bleeding off the right edge. Floating glass panel sits lower-left of artwork. Min-height `min(100svh, 56rem)`.

**Content**

- Eyebrow `.label`: `INDEPENDENT CREATIVE & TECHNOLOGY STUDIO`
- H1: "Ideas, _crafted_ into impact." (one italic Playfair word)
- Copy: "We create brands, digital experiences, and intelligent solutions that move businesses forward."
- CTAs: **Explore our work** (primary → `/work`), **Discover the studio** (secondary → `/studio`)
- Floating glass metadata panel: `Featured · 01/03`, client name, category, link arrow — **populated from `getFeaturedProjects(3)`**; if none, show `.label` "Selected work — coming soon" (no fake data). Placeholder projects must display their placeholder tag.

**`HeroArtwork` (always present, CSS/SVG, no JS required)** — the focal point:

1. Large `AmbientGlow` pink radial behind.
2. A **chrome/glass orb-sculpture** built from layered gradients: base sphere (radial-gradient with off-axis specular highlight), a conic-gradient ring/torus tilted via CSS transform, thin concentric ellipses (orbit lines, 1px, 12% white), small blush highlight arcs.
3. Soft reflection/floor glow beneath.
4. Slow float (`transform` only, 12–16s ease-in-out, infinite) **disabled under reduced motion**.
5. `PointerGlow` shifts the specular highlight subtly on fine pointers.

**`HeroScene3D` (optional, flag `hero3d`, task R3a-3D, do last)**

- `next/dynamic(..., { ssr: false })`, mounted after first paint (`requestIdleCallback`), only if viewport ≥ `md`, no reduced motion, no `saveData`, WebGL present. Else static `HeroArtwork`.
- React Three Fiber; install `three @react-three/fiber @react-three/drei` only at this task.
- Geometry: twisted torus-knot or custom subdivided form; material `MeshPhysicalMaterial` (metalness ~1, low roughness, clearcoat).
- **Reflections without external HDR:** use drei `<Environment>` with procedural `<Lightformer>`s (pink key, blush rim, cool-white fill) so nothing is fetched from a third-party CDN (CSP/offline safe).
- Performance: `dpr={[1, 1.5]}`, pause via IntersectionObserver when off-screen, `PerformanceMonitor` to drop dpr, no post-processing, canvas must not delay LCP. If targets (§12) are missed, leave the flag off.

**Entrance:** headline lines stagger (0.08s), artwork fades/scales in. Content readable immediately; no loading sequence.

### 6.2 Studio statement (R3b)

- Statement (oversized, `--text-h1`/mega): "Great work happens when creative thinking meets intelligent technology." with 1–2 words in italic Playfair.
- Below/beside: the four words **Strategy · Creativity · Development · Intelligence** as a large typographic stack (`--text-h2`), each prefixed by a `.label` index (`01`…`04`) and a thin horizontal rule. On scroll each word transitions from muted to warm-white (opacity), pink index on the active one. Hover/focus highlights.
- Visual detail: `GridLines` + one faint pink glow + small technical captions ("Fig. 01 — Creative thinking × intelligent technology").
- **Explicitly not** four icon cards.
- Words are configurable (`statementWords`) because the blueprint's pillar vocabulary differs from service-department names — see Open Question Q-R2.

### 6.3 Selected works — editorial (R3c)

Component `EditorialGrid` renders projects into slot layouts. Used on home (featured, limit 5) and `/work` (all, filtered).

**12-column pattern, repeating every 5 items (desktop `lg`):**

| Slot | Span      | Aspect  | Offset / notes            |
| ---- | --------- | ------- | ------------------------- |
| 0    | cols 1–8  | 16 / 10 | **Feature**, larger title |
| 1    | cols 9–12 | 4 / 5   | `mt-24` offset down       |
| 2    | cols 1–5  | 4 / 5   |                           |
| 3    | cols 6–12 | 3 / 2   | `-mt-12` overlap rhythm   |
| 4    | cols 3–10 | 21 / 9  | wide, centred             |

- If `project.layoutHint` exists (§10) it overrides the slot's aspect/size within allowed values.
- Tablet: 2 columns, simplified offsets. Mobile: single column, alternating aspects (4/5, 3/2), no negative-margin overlap.
- **Card behavior:** image fills; on hover/focus: image `scale(1.04)` + crop shift (`object-position`/transform), a gradient scrim fades in, **title + category reveal**; always-visible floating **glass label** (`glass`, `.label`) at a corner showing client + year + category (use `glass-strong` over busy imagery). Entire card is one link; accessible name = "Client — Title".
- Touch devices: title/category visible by default (no hover dependency).
- Smooth route transition into case study (CSS view transition optional; must degrade gracefully).
- Filters (`/work`): `GlassChip` Links `?category=`, `aria-current`. Keep server-side filtering.
- Section head: `.label` "Selected work", H2, "View all work →".
- Hide when no projects.

### 6.4 Services — numbered editorial rows (R3d)

Component `ServiceRows` replaces the 4-card grid on `/` and `/services`.

- Each row: huge index (`01`) in `.label`/outline text, department title (`--text-h2`), one-line tagline, chevron/plus control. Hairline dividers (`border-silver`-equivalent: `border-white/10`).
- **Expandable (accordion, one open at a time):** button with `aria-expanded` + `aria-controls`; panel region `role="region"` labelled by the button. Desktop: first row open by default; mobile: all closed.
- Expanded content: capabilities list (blueprint bullets, §10 copy), a **glass detail overlay panel** (`glass-strong`) with "What we do" and CTA → `/services/[slug]`, and a **related project image** (first of `getProjectsByService(slug)`; if none, a labelled placeholder artwork or omit — never fake).
- Hover (collapsed): title shifts 8–12px right, pink hairline sweeps across (transform scaleX), index turns pink.
- Height animation via Motion `layout`/`animate` **or** CSS grid-rows `0fr→1fr` trick; disabled under reduced motion.
- Each row's 4 departments must be visually distinguishable (e.g., different accent artwork/position of the related image) — **not identical cards**.

### 6.5 Labs section — "Ideas become experiences." (R3e)

- Heading: **Ideas become experiences.** Copy: "Explore the intersection of creativity, technology, and intelligent systems."
- Composition: overlapping layered glass mockups on a graphite/glow background, built with **CSS/SVG UI mockups** (no screenshots needed):
  - _AI Studio:_ glass chat panel with two skeleton-style bubbles (no fake text beyond "Demo preview").
  - _Data Studio:_ floating dashboard panel with bar/line sparkline shapes (decorative, labelled "Demo data").
  - _Commerce Lab:_ product tile + cart chip.
  - _Automation Lab:_ three nodes connected by animated dashed lines (stroke-dashoffset; paused under reduced motion).
- Mode `preview`: panels are **non-interactive**, carry a small "Preview · launching soon" label, and the section CTA is "Get notified / Start a project" → `/contact`. Mode `live`: panels link to `/labs/[demo]`.
- Do not render this as a list of tech names.

### 6.6 Intelligence — signature glass section (R3f) → see §7

### 6.7 Studio / People behind the work (R3g)

- Asymmetric layout: large portrait left (cols 1–5, 4/5), story text right offset down; alternate on subsequent members.
- **Variants:** with photo / without photo. No photo → typographic layout, no stock faces, no avatars generated to look like people.
- Hide the people block when `getTeam()` is empty; the agency story/philosophy still renders.
- Subtle hover (image scale 1.03, pink caption line).

### 6.8 Final CTA / Inquiry teaser (R3h)

Headline "Have something in mind? Let's make it happen." + copy + **Start a project** / **Talk to our team** → `/contact`. Background `glow-center`; optional single `glass` panel holding the CTA buttons only (not the headline).

### R3 acceptance

- [ ] Homepage visibly matches §3.4 section rhythm — no two consecutive sections share the same layout.
- [ ] Hero has a clear focal artwork + floating glass indicator; works with JS disabled (artwork is CSS/SVG).
- [ ] Selected works is asymmetric/image-led and degrades cleanly on mobile.
- [ ] Services are rows, expandable, keyboard operable, not identical cards.
- [ ] Labs section shows layered glass previews, labelled preview, **no fake interactivity**.
- [ ] Glass budget respected; Lighthouse targets (§12) hold.

---

## 7. ATELIER Intelligence — glass experience (Group R4)

The blueprint calls this a **main visual signature**. It must not look like a plain chat box and must not be buried or a tiny floating bot.

### 7.1 Composition (`IntelligenceSection` + `IntelligencePanel`)

- Section: deepest atmosphere (§3.4) — large pink `AmbientGlow` behind panel's upper-left, secondary blush glow lower-right, optional faint grid.
- Heading: **Meet ATELIER Intelligence.** Copy: "Your digital creative consultant. Tell us what you're building, and discover what we can create together."
- **Panel:** large `glass-strong glass-glow` container (`rounded-3xl`, max-w ~960px on desktop, full-bleed with padding on mobile), occasionally offset/overlapping a decorative element so it feels art-directed.
- **AI identity:** `AiOrb` — pure CSS: radial base, rotating conic highlight, soft pulse. `aria-hidden`; animation off under reduced motion.
- **Opening state:**
  - Title: **ATELIER Intelligence**; italic Playfair subtitle _Your digital creative consultant._
  - Line: "Tell us about your business. Let's find the right direction."
- **Prompt chips (`GlassChip`)**:
  1. I want to grow my business online.
  2. I need a website or e-commerce platform.
  3. I want to improve my brand identity.
  4. I want to automate business processes.
  5. Show me projects similar to my business.
- **Conversation area:** `role="log" aria-live="polite"`; user and assistant messages as glass bubbles (user bubble slightly pink-tinted; assistant neutral glass); enter transition = fade + 8px rise; typing indicator = 3 dots (transform/opacity).
- **Input bar:** translucent glass bar, visible label (`sr-only` allowed but placeholder alone is not a label), send button (pink, obsidian icon, 44px), `maxLength` 500, Enter to send, Shift+Enter newline.
- Privacy line under the input (small `.label`): "Don't share sensitive information. Messages may be processed to help respond." — final wording from the agency's privacy policy.
- Mobile: panel becomes a near-full-width sheet; input stays inside the panel; blur reduced via `--glass-blur`; chips horizontally scroll with snap.

### 7.2 Consultant interface (so Phase 5 is a swap, not a rewrite)

`src/types/intelligence.ts`

```ts
export type ConsultantSource =
  | { type: "project"; slug: string; title: string }
  | { type: "service"; slug: string; title: string };

export interface ConsultantMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  sources?: ConsultantSource[]; // Phase 5: rendered as glass link chips
  createdAt: number;
}

export type ConsultantStatus = "idle" | "sending" | "streaming" | "error";

export interface Consultant {
  messages: ConsultantMessage[];
  status: ConsultantStatus;
  send: (text: string) => void | Promise<void>;
  reset: () => void;
}
```

`useConsultant()` returns an implementation by `features.intelligence`:

- **`preview`** → `usePreviewConsultant` (below).
- **`live`** → `useLiveConsultant` (Phase 5: `POST /api/intelligence`, streaming, sources). **Do not implement it now**; export a stub that throws "Phase 5".

### 7.3 Preview mode behavior (honest, functional)

No invented AI replies. In `preview`:

- Panel header shows a small `GlassChip` **"Preview · launching soon"**.
- Prompt chips map to **intents** (safe enum, URL-safe):

| Chip                 | Intent              | Action                                                        |
| -------------------- | ------------------- | ------------------------------------------------------------- |
| grow online          | `grow-online`       | → `/contact?intent=grow-online` (preselects _Digital Growth_) |
| website / e-commerce | `website-ecommerce` | → `/contact?intent=website-ecommerce` (_Digital Development_) |
| brand identity       | `brand-identity`    | → `/contact?intent=brand-identity` (_Creative Direction_)     |
| automate             | `automate`          | → `/contact?intent=automate` (_AI & Intelligence_)            |
| similar projects     | `similar-projects`  | → `/work`                                                     |

- Typing free text and sending: render the user bubble, then a **`system`-role** bubble (visually distinct, labelled): "ATELIER Intelligence is launching soon. We've kept your message so you can send it to the team — continue to the project inquiry." with a button **Continue to inquiry**.
- Handoff of free text uses `sessionStorage` key `atelier:intent` = `{ message: string (≤500), ts }` — **never in the URL** (avoids PII in history/logs). `/contact` reads it on mount, prefills the "project description" field, then **clears it**. Wrap storage access in try/catch.
- Nothing is sent to any server in preview mode.

`/intelligence` route: full-width version of the same panel, same modes. When `off` → `notFound()`.

### R4 acceptance

- [ ] Section is visually the most glass-forward on the page: visible blur, fine border, pink edge glow, orb, glass bubbles, glass input, glass chips.
- [ ] Usable on 360px wide; no horizontal scroll; chips scroll/snap.
- [ ] Keyboard: chips, input, send all reachable; `log` announces new messages.
- [ ] Reduced motion: orb static, no typing animation loops beyond a static indicator.
- [ ] `preview` mode: no fabricated replies; handoff to `/contact` works for each chip and free text; storage is cleared after use.
- [ ] `useConsultant` interface in place so Phase 5 only adds the live hook.
- [ ] Backdrop-filter count within mobile budget.

---

## 8. Guided project discovery UI (Group R5)

Replace the single-form UI at `/contact` with a **guided multi-step experience** using the **existing** `inquirySchema` and `submitInquiry` Server Action. No AI generation yet (Phase 6).

### 8.1 Steps

| Step | Title                                          | Fields                                                                                                                                         |
| ---- | ---------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| 1    | What are you building, improving or imagining? | `services` (large selectable `GlassChip` cards, multi-select), `message` (project description)                                                 |
| 2    | Tell us about you                              | `name`, `email`, `company`, `businessType`                                                                                                     |
| 3    | Shape & timing                                 | `budget` (optional, free text/select), `timeline`, `links`                                                                                     |
| 4    | Review & send                                  | Read-only **inquiry summary** (deterministic, formatted from the form — labelled "Your inquiry summary", _not_ AI), `consent` checkbox, submit |

### 8.2 Implementation

- Client state in one component; **per-step validation** with `inquirySchema.pick({...})` (or per-step schemas derived from it); full `inquirySchema` re-validated on the server.
- Progress indicator: numbered stepper (`aria-current="step"`), step title as `h2` that **receives focus on step change**, `aria-live="polite"` status ("Step 2 of 4").
- Back / Next buttons; data preserved when going back; Enter advances (does not submit until step 4).
- Honeypot field retained; rate limit and Resend email unchanged; email body includes the formatted summary.
- Inputs sit **on solid-ish fields** (`bg-obsidian/60`, visible border, 44px min height) inside a `glass-strong` panel — controls stay readable, errors in text + icon (not colour alone).
- Prefill: `?service=` (existing), `?intent=` (§7.3), and `sessionStorage` handoff. Unknown values ignored.
- Success state replaces the panel: confirmation message, expectation-setting copy, link home. AI suggestions are never presented as quotations.
- Preserve Cache Components handling (dynamic route as already fixed).

### R5 acceptance

- [ ] Complete flow works with keyboard only; focus moves to each step heading.
- [ ] Invalid step blocks Next with inline errors; server still validates.
- [ ] Valid submit emails (or logs in dev); honeypot swallowed; rate limit intact.
- [ ] `?intent=` / `?service=` / sessionStorage prefill correct and cleared.
- [ ] 360px layout comfortable; no content hidden behind glass.

---

## 9. Inner pages (Group R4b — can run with R3)

| Page                                 | Changes                                                                                                                                                                                                                                                                                                                     |
| ------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/work`                              | `EditorialGrid` + glass filter chips; keep server-side `?category=`                                                                                                                                                                                                                                                         |
| `/work/[slug]`                       | Editorial case study: oversized title, full-bleed cover, floating glass meta (client · year · services), prose in readable column (**no glass on prose**), asymmetric gallery (mixed ratios), verified results as large typographic figures (only when present), related projects via editorial cards, CTA with `?service=` |
| `/services`                          | `ServiceRows` (all expanded content visible on larger screens optional)                                                                                                                                                                                                                                                     |
| `/services/[slug]`                   | Editorial hero with the department number, problem/provides/deliverables/process as alternating compositions (not identical blocks), related case studies, CTA                                                                                                                                                              |
| `/studio`                            | §6.7 + story/philosophy/principles/process as editorial text compositions                                                                                                                                                                                                                                                   |
| `/privacy`, `/terms`, `404`, `error` | Re-skin only (tokens, atmosphere)                                                                                                                                                                                                                                                                                           |

---

## 10. Additive data/type changes

```ts
// src/types/content.ts — additive only
export interface Project {
  /* …existing… */
  layoutHint?: "feature" | "standard" | "tall" | "wide"; // optional editor control for editorial grid
}
```

- Update seed projects: 6 samples must cover **all aspect ratios** used by the grid (16:10, 4:5, 3:2, 21:9) so the editorial layout can be reviewed.
- Update seed `Service.provides` to the new blueprint bullets exactly:
  - **01 Creative Direction:** Brand identity and visual systems · Graphic design and creative direction · Content design and visual storytelling
  - **02 Digital Growth:** Social media management · Content strategy and campaign management · Digital marketing and performance reporting
  - **03 Digital Development:** Websites and e-commerce · Web applications · Custom business systems, dashboards, and integrations
  - **04 AI & Intelligence:** AI assistants and RAG experiences · Workflow automation · Business integrations and intelligent applications
- **Placeholder artwork upgrade:** extend the placeholder generator so SVGs look like _mockups_ (browser frame, phone frame, poster, dashboard, social grid) in brand colours across the needed ratios, each visibly labelled **"PLACEHOLDER"**. Ensure SVGs render correctly through `next/image` in this project's config. They must never be mistaken for real client work.
- **Delta for Group D (Sanity, later):** add `layoutHint` (list field), keep everything else in the Dev Spec; services `provides` use the bullets above; no schema change needed for intelligence/labs.

---

## 11. Motion rules (all groups)

- Allowed: hero stagger + slow float; scroll-triggered editorial reveals (`once`); image crop/scale hover; expandable service rows; glass hover brighten (opacity overlay); subtle pointer glow; AI message/typing transitions; animated workflow lines (Labs preview).
- Animate `transform` and `opacity` only. Never animate `backdrop-filter`/blur radius.
- **Forbidden:** custom cursors, constant particles, scroll hijacking, long loaders, animation that blocks content.
- `MotionConfig reducedMotion="user"` + CSS `prefers-reduced-motion` block stay. Verify every new animation has a reduced-motion state that preserves content.

---

## 12. Quality gates

**Performance (mobile profile; targets, document any miss in `DECISIONS.md`):**

- Home LCP < 2.5s, CLS < 0.1, INP < 200ms; Lighthouse Perf ≥ 90 (≥ 85 acceptable only if the hero 3D flag is on — and then justify).
- Only the hero visual/image uses `priority`; all other imagery lazy with correct `sizes` per slot.
- No 3D, chart or heavy JS in the initial bundle; `HeroScene3D` is a separate lazy chunk.
- Glass: ≤ 3 simultaneous blurred layers in a mobile viewport; check with DevTools FPS meter while scrolling on a throttled CPU (4× slowdown) — stays visually smooth.
- Large gradients/glows are CSS gradients, not blurred elements.

**Accessibility:** AA contrast on all text including over glass; focus ring visible on glass (pink 2px + offset); accordion/stepper/chat semantics as specified; decorative layers `aria-hidden`; `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast` handled; one `h1` per page.

**Responsive:** verify 360 / 768 / 1280 / 1920. Mobile = concise content, reduced 3D (none), reduced blur, touch targets ≥ 44px.

**Honesty:** every placeholder labelled; Preview/Demo labels present; no invented clients, quotes, results, people or AI output.

---

## 13. Execution checklist (agent order)

### R0 — Audit (no code changes)

- [ ] Inspect repo: routes, components, styles, seed, assets, flags, Cache Components workarounds.
- [ ] Write `docs/REDESIGN_AUDIT.md`: **implemented / missing / reusable / to-change** per blueprint section; file-by-file change list; risks.
- [ ] Propose the phased plan (confirm or adjust R1–R6).
- [ ] **STOP — wait for human approval.**

### R1 — Tokens, glass, atmosphere

- [ ] §2 tokens + migration · §3 glass classes · `GlassPanel`, `GlassChip`, `AmbientGlow`, `GridLines`, `Label`, `SectionShell`, `PointerGlow` · new `Wordmark` · update `/design-system` · **Gate R1**

### R2 — Chrome

- [ ] Floating glass navbar + glass mobile menu · footer re-skin · tri-state flags (§5.2) · **Gate R2**

### R3 — Homepage

- [ ] R3a Hero (+ `HeroArtwork`; `HeroScene3D` last, optional) · R3b Statement · R3c Selected works + `EditorialGrid` · R3d `ServiceRows` · R3e Labs preview composition · R3g Studio · R3h Final CTA · seed/placeholder upgrades (§10) · **Gate R3**

### R4 — Intelligence

- [ ] Types + `useConsultant` + preview hook · `AiOrb` · `IntelligencePanel` · homepage section + `/intelligence` · sessionStorage handoff · **Gate R4**

### R5 — Guided discovery

- [ ] Stepper UI on existing schema/action · prefill sources · summary · success state · **Gate R5**

### R6 — Inner pages, polish, QA

- [ ] §9 pages · full-site motion/reduced-motion audit · performance + a11y pass · update `DECISIONS.md` · run commands in §15 · **Gate R6**

---

## 14. Report template (after every gate)

```
## Gate R_ report
Implemented:        (bullets, by blueprint section)
Files changed:      (list; new files marked)
Incomplete / risks: (honest list, incl. any target missed)
How to test:        (URLs, flags/env, devices, a11y toggles to try)
Deviations:         (also logged in docs/DECISIONS.md)
```

---

## 15. Verification commands

```powershell
npm run typecheck
npm run lint
npm run build
$env:CONTENT_SOURCE='local'; npm run dev      # visual review at http://localhost:3000
```

`VERCEL_ENV=production` with `CONTENT_SOURCE=local` must still **fail** the build.
Env for review: `NEXT_PUBLIC_FEATURE_LABS=preview`, `NEXT_PUBLIC_FEATURE_INTELLIGENCE=preview`, `NEXT_PUBLIC_FEATURE_HERO_3D=false` (turn on only when testing R3a-3D).

---

## 16. Blueprint §14 checklist → how to verify

| Blueprint criterion                             | Verified by                                                            |
| ----------------------------------------------- | ---------------------------------------------------------------------- |
| Premium creative studio, not SaaS template      | Human review of home at 1280px; section rhythm §3.4                    |
| Creative House identity visible                 | Oversized type, asymmetric works, editorial studio                     |
| Growth Engine represented                       | Labs preview composition + Intelligence + guided inquiry               |
| Pink = accent only                              | Visual audit; ≤ ~20% of viewport                                       |
| Layered surfaces, lighting, depth               | Hero, statement, Intelligence backdrops                                |
| Glass visible in Intelligence + selected UI     | R4 acceptance                                                          |
| Intelligence is a premium glass interface       | R4 acceptance                                                          |
| Works uses strong imagery/editorial composition | R3c acceptance                                                         |
| Services not four identical cards               | R3d acceptance                                                         |
| Labs has functional demos                       | **Phase 4** — here only labelled previews (known, intentional gap)     |
| Responsive desktop/mobile                       | §12                                                                    |
| Motion purposeful/accessible                    | §11                                                                    |
| Real client work and verified info              | **Content task for the agency** — placeholders labelled until supplied |
| Performance and readability preserved           | §12                                                                    |

---

## 17. Open questions (human decides)

| #    | Question                                                                                                                                                                               | Assumption until answered                                                                                                                                                                                                      |
| ---- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Q-R1 | Is the hero artwork CSS/SVG-first with 3D optional later, or do you want 3D from the start?                                                                                            | CSS/SVG first. Build the cinematic hero using layered CSS, SVG, gradients, lighting, and motion. Keep 3D optional behind a feature flag for future enhancement.                                                                |
| Q-R2 | Statement words (Strategy/Creativity/Development/Intelligence) vs department names (Creative Direction/Digital Growth/Digital Development/AI & Intelligence) — keep both vocabularies? | Keep both vocabularies. Use Strategy, Creativity, Development, and Intelligence for the studio statement. Use Creative Direction, Digital Growth, Digital Development, and AI & Intelligence for service and department names. |
| Q-R3 | Should Intelligence/Labs be visible on the live site before Phases 4–5 ship (as labelled `preview`), or hidden (`off`) at launch?                                                      | `preview` during redesign. Display them with clear Preview labels while development continues. Decide whether to enable or hide them before public launch.                                                                     |
| Q-R4 | Real imagery available soon (project screenshots, campaign assets, portraits)?                                                                                                         | Use labelled placeholder mockups. Make placeholders visually polished but clearly identifiable as placeholders. Replace them with real project screenshots, campaign assets, and portraits when available.                     |
| Q-R5 | Final privacy-line wording for the AI panel                                                                                                                                            | Use the following draft beneath the ATELIER Intelligence interface: “Your conversation is used to respond to your request. Please avoid sharing passwords, payment details, or other sensitive information.”                   |
| Q-R6 | Is the pink full stop in **ATELIER.** part of the official wordmark?                                                                                                                   | Use the pink full stop in the UI wordmark. Treat ATELIER. as the preferred visual identity, pending final logo approval.                                                                                                       |

---
