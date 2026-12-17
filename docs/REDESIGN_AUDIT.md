# ATELIER Redesign Audit

## Scope

Audited against:

- `md/ATELIER_REDESIGN_SPEC.md`
- `md/ATELIER_Creative_House_Growth_Engine_Blueprint.md`
- The current Next.js application, routes, components, content adapter, seed data, and configuration.

This is R0 only. No application code was changed.

## Repository baseline

- Framework: Next.js 16.5.2, React 19.3.1, TypeScript strict, Tailwind CSS 4.3.3.
- App Router with route-grouped public site in `src/app/(site)/`.
- Working local content adapter: `CONTENT_SOURCE=local`; Sanity is not implemented.
- Cache Components is enabled. `/work` and `/contact` are explicitly dynamic with `export const instant = false`.
- Existing production guard refuses `CONTENT_SOURCE=local` under `VERCEL_ENV=production`.
- Motion package is installed and `MotionConfig reducedMotion="user"` is active.
- The current build is functionally complete only through the earlier Phase 1–2 scope.

## Implemented / missing / reusable by blueprint section

### Brand identity and visual foundation

**Implemented**

- Dark/pink foundation exists in `src/app/globals.css`.
- Space Grotesk, Inter, and Playfair Display are configured.
- Semantic theme classes, containers, sections, buttons, cards, fields, and reveal primitives exist.
- `/design-system` exists and is noindex.
- A monogram and placeholder wordmark exist.

**Missing**

- New palette values: Obsidian `#0B0A0D`, Graphite `#151319`, Elevated `#201B22`, Warm White `#F7F3F5`, Muted `#A49BA3`, blush `#FFC0DA`, glass tint, and glass border.
- `charcoal`, `ivory`, and `silver` token migration.
- ATELIER wordmark with an accent period.
- Glass classes, label typography, section shells, atmospheric glow, grid, and pointer-glow primitives.
- The design-system page does not demonstrate the redesign palette or glass surfaces.

**Reusable**

- `src/app/globals.css`
- `src/app/layout.tsx`
- `src/components/ui/*`
- `src/components/brand/*`
- `src/components/motion/*`
- `/design-system`

### Homepage 01 — Hero

**Implemented**

- Cinematic section structure, headline, supporting copy, CTAs, and Motion entrance exist.
- The visual is CSS/SVG-capable and no heavy runtime is required.
- Reduced-motion handling is present.

**Missing**

- 12-column composition with artwork overlapping the headline.
- The focal chrome/glass orb-sculpture and reflection/floor glow.
- `AmbientGlow`, orbital lines, specular highlight, and optional `PointerGlow`.
- Floating featured-project glass metadata populated from `getFeaturedProjects(3)`.
- The current hero does not show real placeholder/fallback metadata; it is text-only.
- The eyebrow `.label` and revised "Discover the studio" copy are missing.

**Reusable**

- `src/components/sections/Hero.tsx`
- `src/lib/motion.ts`
- `src/components/ui/Button.tsx`
- Content API `getFeaturedProjects()`

### Homepage 02 — Studio statement

**Implemented**

- A studio statement and four-pillar list exist.
- Scroll reveal and semantic heading structure are present.

**Missing**

- Oversized typographic composition with italic words.
- Large numbered typographic strategy stack.
- Grid-lines and faint right-edge glow treatment.
- Active-word interaction/scroll state.
- Technical caption detail.

**Reusable**

- `src/app/(site)/page.tsx`
- `src/components/ui/SectionHeading.tsx`
- `src/components/motion/Reveal.tsx`
- `siteConfig.pillars`

### Homepage 03 — Selected Works

**Implemented**

- Featured projects are fetched and rendered.
- Project cards, placeholder labels, category tags, archive filtering, and direct case-study links exist.
- `/work` has server-side category filtering and invalid-category fallback.

**Missing**

- Five-slot 12-column editorial grid.
- `layoutHint` support.
- Aspect-ratio slot behavior and mixed ratios.
- Image hover crop/scale, gradient scrim, and reveal title/category behavior.
- Floating glass project metadata.
- Reduced uniform card layout on both home and `/work`.

**Reusable**

- `src/lib/content/*`
- `src/types/content.ts`
- `src/components/sections/ProjectCard.tsx`
- `src/components/sections/SelectedWorks.tsx`
- `src/app/(site)/work/page.tsx`
- `/work?category=...`

### Homepage 04 — Services

**Implemented**

- Four local services and service detail routes exist.
- A service overview and related-project lookup exist.

**Missing**

- Numbered editorial rows with accordion behavior.
- Desktop/mobile open-by-default behavior.
- Glass detail overlay and distinct row artwork.
- Pink hover sweep and title shift.
- Exact redesign copy for all `provides` bullets.
- `/services` must replace its service-card grid with `ServiceRows`.

**Reusable**

- `src/content/seed/services.ts`
- `src/lib/content/local.ts`
- `src/app/(site)/services/page.tsx`
- `src/app/(site)/services/[slug]/page.tsx`
- `src/components/sections/ServicesGrid.tsx` is replaceable, not reusable as-is.

### Homepage 05 — Labs

**Implemented**

- `/labs` exists behind a boolean feature flag.
- `labs` is absent from the nav and sitemap in the default off state.
- A demo-data reservation exists at `src/demo-data/README.md`.

**Missing**

- Tri-state `off | preview | live`.
- Preview shell with AI Studio, Data Studio, Commerce Lab, and Automation Lab mockups.
- `"Ideas become experiences."` composition and layered glass previews.
- Honest Preview/Demo labels and `/contact` handoff.
- Live route structure for `/labs/[demo]`.

**Reusable**

- `src/app/(site)/labs/page.tsx`
- `src/config/features.ts`
- `src/config/nav.ts`
- `src/demo-data/README.md`

### Homepage 06 — ATELIER Intelligence

**Implemented**

- `/intelligence` exists behind a boolean flag and is absent in the default state.
- The route is deliberately unimplemented and returns `notFound()` when the flag is false.

**Missing**

- Complete Intelligence content and premium glass composition.
- `IntelligenceSection`, `IntelligencePanel`, `AiOrb`, chat log, prompt chips, input bar, and typing indicator.
- `src/types/intelligence.ts`.
- `useConsultant`, preview and live hook seam.
- Preview mode intent mapping and sessionStorage handoff.
- Full route UI for `/intelligence`.

**Reusable**

- `src/app/(site)/intelligence/page.tsx`
- `src/lib/ai/README.md`
- `src/config/features.ts`
- `/contact` route

### Homepage 07 — Studio

**Implemented**

- Agency story, philosophy, principles, and team section exist.
- Team is empty and therefore hidden.
- Basic editorial text compositions exist.

**Missing**

- Asymmetric portrait/story layout.
- Photo / no-photo member variants.
- Editorial hover and pink caption treatment.
- No stock/avatar fallback and no team block while empty.

**Reusable**

- `src/app/(site)/studio/page.tsx`
- `src/content/seed/team.ts`
- `getTeam()`
- `SiteSettings.studio`

### Homepage 08 — Final CTA / inquiry teaser

**Implemented**

- Headline, copy, and Start/Talk actions exist.

**Missing**

- `glow-center` atmosphere.
- Optional glass CTA panel.
- The exact editorial composition specified for the redesign.

**Reusable**

- `src/app/(site)/page.tsx`
- `src/components/ui/Button.tsx`

### Contact / guided discovery

**Implemented**

- Existing Zod inquiry schema.
- Server Action with honeypot, optional Upstash limit, Resend delivery, and development logging.
- Existing `?service=` prefill.
- Dynamic Cache Components route.
- Inline field errors and success state.

**Missing**

- Four-step guided UI.
- Per-step schemas, stepper focus management, review summary, and data preservation.
- `?intent=` prefill and sessionStorage handoff.
- Prompt/intent mapping and service preselection.
- Deterministic inquiry summary copy.
- Glass inquiry shell with solid readable fields.

**Reusable**

- `src/lib/validation/inquiry.ts`
- `src/lib/actions/submit-inquiry.ts`
- `src/components/sections/InquiryForm.tsx` will be replaced in place or split.
- `src/app/(site)/contact/page.tsx`
- Cache Components dynamic configuration

### Inner pages

**Implemented**

- `/work`
- `/work/[slug]`
- `/services`
- `/services/[slug]`
- `/studio`
- `/privacy`
- `/terms`
- styled `404` and `error`
- metadata, robots, sitemap, and generated OG image.

**Missing**

- Editorial work grid and case-study composition.
- Floating case-study metadata and asymmetric gallery.
- Large typographic verified-result figures.
- Editorial service-detail composition.
- Re-skinned supporting pages and Studio people layout.

**Reusable**

- All existing route pages and content API calls.
- Existing metadata and static/dynamic generation structure.

### Data and seed

**Implemented**

- Six active/archive placeholder projects.
- All five categories and all four services represented.
- Team empty.
- Placeholder SVG files in brand colors.
- Every seed file contains a placeholder warning.
- Two archived projects and active empty-state cases.
- Optional `status` is included in `Project`.

**Missing**

- `layoutHint?: "feature" | "standard" | "tall" | "wide"`.
- Mockups across 16:10, 4:5, 3:2, and 21:9 ratios.
- Browser frame, phone frame, poster, dashboard, and social-grid mockup treatment.
- Exact redesign `provides` bullet copy.
- `public/placeholders/*.svg` are only simple gradient shapes, not polished mockups.

**Reusable**

- `src/types/content.ts`
- `src/content/seed/projects.ts`
- `src/content/seed/services.ts`
- `src/content/seed/team.ts`
- `src/content/seed/settings.ts`
- `src/lib/content/local.ts`
- `src/lib/content/index.ts`

## File-by-file change list

### Replace or substantially change

| File                                        | Planned change                                                                                                 |
| ------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `src/app/globals.css`                       | Replace old palette and add new surface, typography, glass, label, grid, and backdrop-fallback tokens/classes. |
| `src/app/layout.tsx`                        | Preserve fonts and `MotionConfig`; verify metadata after brand copy updates.                                   |
| `src/config/features.ts`                    | Replace booleans with tri-state `off \| preview \| live`; preserve `hero3d`.                                   |
| `src/config/site.ts`                        | Add `heroEyebrow`, `statementWords`, `intelligencePrompts`, and `labsPreviews`.                                |
| `src/config/nav.ts`                         | Include Labs and Intelligence only for `mode != off`; add Intelligence nav item and keep tri-state semantics.  |
| `.env.example`                              | Use `preview`, `live`, or `off` for Labs/Intelligence instead of boolean `true/false`.                         |
| `src/components/brand/Wordmark.tsx`         | Update to placeholder `ATELIER.` with the period in accent; retain monochrome support.                         |
| `src/components/layout/Navbar.tsx`          | Rebuild sentinel behavior into a floating glass bar; revise desktop/mobile composition.                        |
| `src/components/layout/Footer.tsx`          | Re-skin dark editorial footer; remove glass and preserve real-contact-only rendering.                          |
| `src/app/(site)/page.tsx`                   | Re-compose the eight homepage sections using the redesign section-shell and tone system.                       |
| `src/components/sections/Hero.tsx`          | Build the 12-column CSS artwork, indicator, ambient glow, and optional pointer enhancement.                    |
| `src/components/sections/SelectedWorks.tsx` | Replace uniform selected-work grid with editorial composition and editorial-grid API.                          |
| `src/components/sections/ProjectCard.tsx`   | Rebuild as an image-led editorial card with glass metadata and hover/focus behavior.                           |
| `src/components/sections/ServicesGrid.tsx`  | Replace or rename as `ServiceRows`; implement accordion and glass detail overlay.                              |
| `src/app/(site)/work/page.tsx`              | Use editorial grid and glass filter chips while preserving dynamic category filtering.                         |
| `src/app/(site)/work/[slug]/page.tsx`       | Re-skin as editorial case study with readable prose and asymmetric gallery/results.                            |
| `src/app/(site)/services/page.tsx`          | Replace service cards with `ServiceRows`.                                                                      |
| `src/app/(site)/services/[slug]/page.tsx`   | Replace repeated blocks with alternating editorial compositions.                                               |
| `src/app/(site)/studio/page.tsx`            | Add asymmetric people/story layout while preserving empty-team behavior.                                       |
| `src/components/sections/InquiryForm.tsx`   | Replace with four-step guided component using derived schemas and existing Server Action.                      |
| `src/app/(site)/contact/page.tsx`           | Read `service`, `intent`, and storage handoff; preserve `instant = false`.                                     |
| `src/app/(site)/labs/page.tsx`              | Replace `null` return with preview shell or live placeholder strategy per flag.                                |
| `src/app/(site)/intelligence/page.tsx`      | Replace `null` return with full Intelligence preview/live interface seam.                                      |
| `src/types/content.ts`                      | Add optional `layoutHint` without changing existing fields.                                                    |
| `src/content/seed/projects.ts`              | Add layout hints and upgrade/extend all placeholder artwork coverage and ratios.                               |
| `src/content/seed/services.ts`              | Replace `provides` entries with the exact redesign bullets.                                                    |
| `src/app/design-system/page.tsx`            | Expand with new palette, label style, glass backdrops, chips, glow/grid, wordmark, and tones.                  |
| `src/app/robots.ts`                         | Preserve disallow rules and verify redesign routes/flags as needed.                                            |
| `src/app/sitemap.ts`                        | Include Labs/Intelligence only for tri-state `!= off`; preserve dynamic project/service URLs.                  |
| `src/app/opengraph-image.tsx`               | Update visual language and remove raw hard-coded hex where practical.                                          |
| `src/app/icon.svg`                          | Keep monogram but align with redesign brand treatment.                                                         |
| `src/app/not-found.tsx`                     | Re-skin with redesigned atmosphere/tokens.                                                                     |
| `src/app/error.tsx`                         | Re-skin with redesigned atmosphere/tokens.                                                                     |
| `src/app/(site)/privacy/page.tsx`           | Re-skin only.                                                                                                  |
| `src/app/(site)/terms/page.tsx`             | Re-skin only.                                                                                                  |
| `docs/DECISIONS.md`                         | Record token migration, contrast verification, deviations, and any missed quality targets.                     |

### Add

| New file                                          | Purpose                                                          |
| ------------------------------------------------- | ---------------------------------------------------------------- |
| `src/components/ui/GlassPanel.tsx`                | Base/strong glass variants, glow and radius.                     |
| `src/components/ui/GlassChip.tsx`                 | Interactive chip with 44px targets and focus.                    |
| `src/components/ui/AmbientGlow.tsx`               | CSS radial ambient treatment.                                    |
| `src/components/ui/GridLines.tsx`                 | Masked fine technical grid.                                      |
| `src/components/ui/Label.tsx`                     | `.label` caption and eyebrow style.                              |
| `src/components/ui/SectionShell.tsx`              | Declarative section tones.                                       |
| `src/components/ui/PointerGlow.tsx`               | RAF CSS-variable pointer enhancement.                            |
| `src/components/sections/EditorialGrid.tsx`       | Five-slot editorial project layout.                              |
| `src/components/sections/ServiceRows.tsx`         | Accessible numbered service accordion.                           |
| `src/components/sections/LabsPreview.tsx`         | Honest layered Labs preview composition.                         |
| `src/components/sections/IntelligenceSection.tsx` | Homepage signature preview/live composition.                     |
| `src/components/sections/IntelligencePanel.tsx`   | Reusable premium glass consultant panel.                         |
| `src/components/sections/AiOrb.tsx`               | CSS-only reduced-motion-safe orb.                                |
| `src/components/sections/InquiryStepper.tsx`      | Four-step project discovery UI, if split from `InquiryForm.tsx`. |
| `src/types/intelligence.ts`                       | Consultant interfaces and source/status types.                   |
| `src/lib/intelligence/use-consultant.ts`          | Preview/live implementation seam.                                |
| `src/lib/intelligence/use-preview-consultant.ts`  | Intent/action preview behavior.                                  |
| `src/lib/intelligence/use-live-consultant.ts`     | Throwing Phase-5 stub only.                                      |

### Preserve without redesign

| File                                | Why it is reusable                                                   |
| ----------------------------------- | -------------------------------------------------------------------- |
| `src/lib/content/index.ts`          | Adapter API and public page contract should remain unchanged.        |
| `src/lib/content/local.ts`          | Local implementation can remain; only seed/layout data may change.   |
| `src/lib/validation/inquiry.ts`     | Existing schema is the required server/client validation base.       |
| `src/lib/actions/submit-inquiry.ts` | Preserve honeypot, Upstash, and Resend behavior.                     |
| `src/lib/env.ts`                    | Preserve environment parsing and Vercel production guard.            |
| `src/app/(site)/layout.tsx`         | Preserve skip link, Navbar, Footer, and `<main id="main">`.          |
| `src/lib/motion.ts`                 | Preserve fade/stagger variants and easing; extend only where needed. |
| `src/components/motion/Reveal.tsx`  | Reuse scroll reveal semantics and reduced-motion behavior.           |
| `src/components/motion/Stagger.tsx` | Reuse if it fits the redesigned entrance.                            |
| `src/components/ui/Container.tsx`   | Reuse with possible max-width/rhythm tuning.                         |
| `src/components/ui/Section.tsx`     | Wrap with `SectionShell` rather than replacing unless needed.        |
| `src/components/ui/Button.tsx`      | Reuse; adjust redesigned hover and pink text contrast.               |
| `src/components/ui/Field.tsx`       | Reuse in the guided flow, with redesign styling and error semantics. |

## Risks and constraints

1. **Visual scope is large.** R1–R6 touches nearly every public route and Chrome component.
2. **Content is placeholder-only.** Real clients, quotes, metrics, team members, and real imagery must remain absent.
3. **Boolean flag migration affects every feature check.** `nav.ts`, page routes, homepage sections, sitemap, and env examples must move together.
4. **Glass budget.** Only listed components may use backdrop blur. Mobile should stay within three simultaneous blurred elements.
5. **Cache Components.** `/work` and `/contact` must remain dynamic. `searchParams`, storage, `Date.now()`, `new Date()`, and `Math.random()` need the existing-safe boundaries.
6. **Next 16 query-string behavior.** The redesign must preserve `instant = false` and dynamic route handling unless a tested `Suspense` alternative is adopted.
7. **Optional 3D is deferred.** It should not be installed or activated until R3a-3D.
8. **Sanity is deferred.** Add `layoutHint` and seed copy now; do not implement CMS work as part of R-groups.
9. **Preview intelligence is not AI.** It must route intents or provide honest handoff; it must not fabricate responses.
10. **Lighthouse risk.** Backdrop blur, oversized art, and Next image behavior can affect mobile LCP/INP. CSS gradients and static artwork should be favored.
11. **Placeholder SVG coverage.** `next/image` already needs SVG configuration to be verified; all six current assets use 16:10 and should not masquerade as actual work.
12. **Accessibility.** Glass, service accordions, the stepper, chat log, and mobile dialog need focused keyboard and contrast testing.
13. **Contrast.** The final Warm White / pink pairing and glass-over-gradient text need measured verification.
14. **Source-doc layout.** The redesign sources are currently in `md/`; the spec expects `docs/ATELIER_…`. The implementation plan should copy or treat these as canonical without changing application code.

## Proposed phased plan

### R1 — Tokens, glass, and atmosphere

- Replace palette and type scale.
- Add semantic glass, glow, grid, label, and section-shell primitives.
- Update `GlassPanel`, `GlassChip`, `AmbientGlow`, `GridLines`, `Label`, `SectionShell`, `PointerGlow`, and the wordmark.
- Upgrade `/design-system`.
- Gate: tokens/build/glass fallbacks/contrast.

### R2 — Chrome and tri-state flags

- Convert feature flags to tri-state.
- Add Labs and Intelligence nav behavior.
- Implement floating glass navbar and mobile dialog; re-skin footer.
- Update env examples and sitemap logic.
- Gate: nav, route, flag, and reduced-motion behavior.

### R3 — Homepage and inner editorial foundation

- Rebuild the hero CSS artwork and featured indicator.
- Recompose the studio statement.
- Implement `EditorialGrid`, editorial cards, and `ServiceRows`.
- Add Labs preview shell.
- Re-skin selected works, services, Studio, and final CTA.
- Add `layoutHint` and exact seed copy/artwork upgrades.
- Leave 3D behind `hero3d` and implement only as R3a-3D if accepted.
- Gate: homepage visual hierarchy, responsive behavior, and no duplicate card layouts.

### R4 — Intelligence

- Add content and intelligence types.
- Implement preview consultant behavior, prompt intents, CSS orb, glass panel, log, chips, input, storage handoff, and full route.
- Add live implementation stub only.
- Gate: honest preview behavior, keyboard, storage, blur budget, and reduced motion.

### R5 — Guided discovery

- Replace the single inquiry form with four steps.
- Preserve Zod/Server Action/honeypot/rate limit/Resend.
- Implement summary, step focus, per-step validation, `intent`, `service`, and sessionStorage prefill.
- Gate: keyboard flow, validation, success state, and preserved Cache Components behavior.

### R6 — Inner pages and quality

- Re-skin work, case studies, services, Studio, privacy, terms, and error pages.
- Complete motion and responsive QA.
- Run contrast, Lighthouse, and 360/768/1280/1920 checks.
- Update decisions and acceptance evidence.
- Gate: R6 acceptance and final verification commands.

## Verification baseline

The current repository does not include a recent R0 test log. R0 evidence should be re-established after approval:

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `npm run dev`
- Verify `VERCEL_ENV=production` with `CONTENT_SOURCE=local` fails.
- Verify `/`, `/work`, `/work/sample-project-01`, `/services`, `/studio`, `/contact`, `/labs`, `/intelligence`, and `/design-system`.

## R0 status

Ready for human review. No application code was changed.

## Gate R1/R2 report

### Implemented

- Replaced the design foundation palette and glass token values.
- Added label/type scale additions, glass classes, backdrop fallbacks, reduced-transparency and high-contrast handling.
- Added `GlassPanel`, `GlassChip`, `AmbientGlow`, `GridLines`, `Label`, `SectionShell`, and `PointerGlow` primitives.
- Updated the placeholder wordmark to `ATELIER.` with the pink full stop.
- Expanded `/design-system` with palette, typography, primitives, glass backdrops, and pointer/grid demonstrations.
- Converted Labs and Intelligence feature flags to `off | preview | live`.
- Updated nav and sitemap tri-state behavior.
- Added preview-route shells for Labs and Intelligence.
- Re-skinned the navbar as a floating glass bar after its sentinel, retained the native mobile dialog, and added a glass mobile sheet.
- Re-skinned the footer with an obsidian background and hairline borders.
- Added draft privacy copy and recorded the redesign decisions.

### Files changed

- `src/app/globals.css`
- `src/app/layout.tsx` (verified; no structural change required)
- `src/app/design-system/page.tsx`
- `src/app/sitemap.ts`
- `src/app/(site)/page.tsx`
- `src/app/(site)/labs/page.tsx`
- `src/app/(site)/intelligence/page.tsx`
- `src/app/(site)/privacy/page.tsx`
- `src/app/opengraph-image.tsx`
- `src/app/icon.svg`
- `src/components/brand/Wordmark.tsx`
- `src/components/layout/Navbar.tsx`
- `src/components/layout/Footer.tsx`
- `src/components/ui/GlassPanel.tsx`
- `src/components/ui/GlassChip.tsx`
- `src/components/ui/AmbientGlow.tsx`
- `src/components/ui/GridLines.tsx`
- `src/components/ui/Label.tsx`
- `src/components/ui/SectionShell.tsx`
- `src/components/ui/PointerGlow.tsx`
- `src/components/ui/Button.tsx`
- `src/components/ui/Chips.tsx`
- `src/components/error.tsx`
- `src/config/features.ts`
- `src/config/nav.ts`
- `src/config/site.ts`
- `.env.example`
- `docs/DECISIONS.md`

New files are the seven glass/atmosphere primitives.

### Incomplete / risks

- `.env.local` was not changed and contains no visible Labs/Intelligence feature entries. Set it to `NEXT_PUBLIC_FEATURE_LABS=preview` and `NEXT_PUBLIC_FEATURE_INTELLIGENCE=preview` for redesign preview mode.
- `/labs` and `/intelligence` currently have minimal preview shells; full R4/R3 Labs compositions remain for later gates.
- PointerGlow has no fallback test evidence in a browser yet.
- Contrast ratios over glass have not been formally measured by a contrast checker.
- The existing `.env.local` and local server should be restarted after changing feature values.
- A Turbopack development-server process crashed after successful route smoke checks because of a stale task-store panic; the production build remains successful.

### How to test

- Run `npm run typecheck`, `npm run lint`, and `npm run build`.
- Set preview flags in `.env.local`, restart the dev server, then open `/`, `/design-system`, `/labs`, and `/intelligence`.
- Confirm the Labs and Intelligence links appear in the nav and sitemap only when each flag is `preview` or `live`.
- Set either flag to `off` and confirm its route returns 404 and its nav/sitemap entry disappears.
- Scroll the navbar on a desktop viewport and confirm it becomes an inset floating glass bar without layout shift.
- Open the mobile menu at 360px, test `Esc`, close, route navigation, and focus return.
- Open `/design-system` and inspect flat, gradient, and grid glass backdrops.
- Toggle reduced motion, reduced transparency, and increased contrast in browser dev tools.

## Gate R3a/R3b/R3c report

### Implemented

- Rebuilt the homepage hero with an oversized 12-column composition, CSS/SVG chrome/glass artwork, ambient glow, grid detail, pointer glow, and reduced-motion-safe float.
- Added the hero floating project indicator populated from the first featured project and added the placeholder/coming-soon fallback.
- Recomposed the studio statement as oversized editorial typography with the numbered strategy, creativity, development, and intelligence words.
- Added the `EditorialGrid` with 12-column five-slot desktop repetition and tablet/mobile fallbacks.
- Rebuilt project cards with editorial imagery, reveal metadata, placeholder labels, hover/focus crop behavior, and keyboard links.
- Applied the editorial grid to `/work` and retained server-side category filtering.
- Added `layoutHint` to the content contract.
- Upgraded all six seeded project records with layout hints and 16:10, 4:5, 3:2, and 21:9 placeholder dimensions.
- Replaced simple project SVG gradients with visibly labelled browser, phone, website, poster, dashboard, and campaign mockups.
- Updated seed service capability copy to the exact R3 redesign bullet language.
- Skipped the optional Three.js hero scene and left the hero CSS/SVG-first.

### Files changed

- `src/components/sections/Hero.tsx`
- `src/components/sections/EditorialGrid.tsx`
- `src/components/sections/ProjectCard.tsx`
- `src/components/sections/SelectedWorks.tsx`
- `src/components/ui/Section.tsx`
- `src/app/(site)/page.tsx`
- `src/app/(site)/work/page.tsx`
- `src/types/content.ts`
- `src/content/seed/projects.ts`
- `src/content/seed/services.ts`
- `src/app/globals.css`
- `public/placeholders/project-01.svg`
- `public/placeholders/project-02.svg`
- `public/placeholders/project-03.svg`
- `public/placeholders/project-04.svg`
- `public/placeholders/project-05.svg`
- `public/placeholders/project-06.svg`
- `docs/DECISIONS.md`

### Incomplete / risks

- The 3D hero scene is intentionally not implemented.
- The repeated grid now has six active seed projects and should be reviewed again after real projects are supplied.
- Formal Lighthouse mobile targets and browser/viewport visual QA remain incomplete.
- Visual contrast over the hero artwork and editorial glass labels should be measured in-browser.
- Case-study routes still need the R6/R9 editorial re-skin.
- R3d, R3e, R3g, R3h, R4, R5, and R6 remain outside this gate.

### How to test

- Run `npm run typecheck`, `npm run lint`, and `npm run build`.
- Open `/` at 360px, 768px, 1280px, and 1920px.
- Confirm the hero artwork is visible, the featured indicator opens a placeholder project, and CSS motion stops under reduced motion.
- Open `/work` and test All, Branding, Social Media, Web Development, Systems, and AI.
- Open `/work/sample-project-05` and confirm the archived project returns 404.
- Inspect `/work/sample-project-01` through `/work/sample-project-08` and confirm each labelled mockup loads through `next/image`.
- Confirm the studio statement remains readable without the pointer interaction.

## Gate R3d/R3e/R3g/R3h report

### Implemented

- Added active placeholder projects `Sample Project 07` and `Sample Project 08`; projects 05 and 06 remain archived.
- Replaced the service-card grid with an accessible numbered `ServiceRows` accordion.
- Desktop opens the first service row by default; mobile starts with all rows closed.
- Added expanded capabilities, glass detail overlays, related placeholder work, and service CTAs.
- Replaced the Labs route and homepage Labs placeholder with a layered, non-interactive CSS/SVG preview composition.
- Re-skinned Studio with editorial story, philosophy, principles, draft working-process, and empty-team-safe behavior.
- Re-skinned the final CTA with `glow-center` atmosphere and a glass button panel.

### Files changed

- `src/content/seed/projects.ts`
- `public/placeholders/project-07.svg`
- `public/placeholders/project-08.svg`
- `src/components/sections/ServiceRows.tsx`
- `src/components/sections/ServicesGrid.tsx`
- `src/components/sections/LabsPreview.tsx`
- `src/app/(site)/page.tsx`
- `src/app/(site)/services/page.tsx`
- `src/app/(site)/labs/page.tsx`
- `src/app/(site)/studio/page.tsx`
- `src/app/globals.css`
- `src/config/features.ts`
- `docs/DECISIONS.md`

### Incomplete / risks

- Labs previews remain non-interactive until Phase 4; live mode has no demo routes implemented.
- Studio people remain hidden because the seed team list is empty.
- Formal Lighthouse and browser viewport/contrast checks remain outstanding.
- The case-study page still uses the earlier layout rather than the R9/R6 redesign.
- The optional 3D hero remains deferred.

### How to test

- Run `npm run typecheck`, `npm run lint`, and `npm run build`.
- Open `/` and confirm six active projects, numbered service rows, Labs preview, Studio teaser, and final CTA.
- Open `/services` and test keyboard accordion behavior.
- Open `/labs` with Labs set to `preview`; confirm all preview mockups are labelled and non-interactive.
- Open `/studio`; confirm no team block is rendered and the process/story/philosophy sections remain visible.
- Confirm `/work/sample-project-05` and `/work/sample-project-06` return HTTP 404.
- Confirm `/work/sample-project-07` and `/work/sample-project-08` return HTTP 200.
