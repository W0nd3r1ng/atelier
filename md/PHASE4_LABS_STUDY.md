# ATELIER LABS — Phase 4 Study & Brainstorm Guide

> **Status:** 🧠 Study / decision document — **not yet an implementation spec.**
> **For the AI agent:** do **not** implement anything from this file until the human has filled in Section 9 (Decision Log) and says "Phase 4 is approved to build."
> **Prerequisite:** Phases 1–3 done (see `ATELIER_DEV_SPEC.md`). The `labs` feature flag, `/labs` stub route, and `src/demo-data/` folder already exist.

---

## 1. What Labs is really for

From the blueprint: _"Interactive features should demonstrate actual capabilities"_ and _"a few complete, polished experiences are better than many unfinished prototypes."_

So each demo is **sales proof**, not a toy. For every demo ask: _"What would a prospective client think after using this?"_

| Demo                                                                           | The client should think…                          | Service it sells    |
| ------------------------------------------------------------------------------ | ------------------------------------------------- | ------------------- |
| AI Studio                                                                      | "They can build an assistant for my business."    | AI & Intelligence   |
| Data Studio                                                                    | "They can build the dashboard my team needs."     | Digital Development |
| Commerce Lab                                                                   | "They can build my online store."                 | Digital Development |
| Automation Lab                                                                 | "They can remove manual work from my operations." | AI & Intelligence   |
| Creative Preview _(optional 5th, in blueprint §5 but not in the Phase 4 list)_ | "They have taste and can direct a brand."         | Creative Direction  |

**Recommendation:** treat the blueprint's four Phase 4 demos as the scope, and treat Creative Preview as a cheap bonus if time allows. Ship each demo independently behind its own flag.

---

## 2. The shared Labs framework (build this first — it's small)

Every demo plugs into the same shell so they feel like one product and are easy to add later.

### 2.1 Structure

```
src/app/(site)/labs/
├─ page.tsx                  ← index: cards for each enabled demo
├─ [demo]/page.tsx           ← resolves demo from registry, renders LabShell
src/labs/
├─ registry.ts               ← list of demos: slug, title, summary, service, flag, status
├─ shell/LabShell.tsx        ← header, DemoBadge, "What this demonstrates", "How it's built", CTA
├─ ai-studio/ data-studio/ commerce-lab/ automation-lab/ creative-preview/
src/demo-data/               ← ALL fictional data lives here, never mixed with CMS content
```

### 2.2 `LabShell` requirements

- **`DemoBadge`:** always visible — "Demo · fictional data". Satisfies the blueprint's _clear demo labels_.
- **"What this demonstrates"** (1–2 sentences, business language, no jargon).
- **"How it's built"** panel (stack chips + 3 bullets). This doubles as credibility for technical buyers.
- **CTA:** "Want something like this?" → `/contact?service=<slug>` (reuses Phase 2 prefill).
- Per-demo **error boundary** and **loading skeleton**; heavy demos loaded with `next/dynamic` so `/labs` stays light.
- Mobile: each demo needs a defined mobile behaviour (simplified, not just squeezed).
- Reduced-motion and keyboard support apply inside demos too.

### 2.3 Registry shape (sketch)

```ts
export interface LabDemo {
  slug:
    | "ai-studio"
    | "data-studio"
    | "commerce-lab"
    | "automation-lab"
    | "creative-preview";
  title: string;
  summary: string;
  service: ServiceSlug; // links demo ↔ service page ↔ case studies
  enabled: boolean; // per-demo flag
  complexity: "S" | "M" | "L";
}
```

**Study topics for the framework:** Next.js dynamic routes & `generateStaticParams`, `next/dynamic` + Suspense, React error boundaries, feature-flag patterns.

---

## 3. Demo deep-dives

Each demo has: **Goal → Options → Recommendation → Build outline → What to study → Risks → "Polished" checklist.**

---

### 3.1 Data Studio (sample dashboard) — complexity **M**

**Goal:** a believable business dashboard for a _fictional_ company.

**Options**

|     | Approach                            | Pros                              | Cons                              |
| --- | ----------------------------------- | --------------------------------- | --------------------------------- |
| A   | Hand-built charts in SVG            | Total control, great learning     | Slow to build                     |
| B   | **Recharts** (or similar chart lib) | Fast, React-native, good defaults | Look needs theming to match brand |
| C   | Dashboard kit (e.g., Tremor)        | Fastest                           | Looks generic, less "ours"        |

**Recommendation:** **B**, themed with brand tokens (pink for the one highlighted series, greys for the rest — respects the "pink budget").

**Build outline**

1. Fictional company (e.g., "Sample Café Co.") defined in `demo-data/`.
2. **Deterministic** synthetic data generator (seeded random) → same data every load; no network.
3. KPI cards (revenue, orders, avg. order value, repeat rate) with delta vs. previous period.
4. Charts: revenue over time (line/area), sales by category (bar), channel split.
5. Interactions: date-range presets (7d/30d/90d), category filter, hover tooltips, sortable table, **Export CSV**.
6. URL state for filters (`?range=30d`) so views are shareable.

**Study:** data aggregation with `reduce`/`groupBy`, seeded PRNGs, chart library docs, TanStack Table basics, number/currency/date formatting with `Intl`, URL search-param state.

**Risks:** unrealistic-looking data (study how real dashboards show seasonality and weekday patterns); performance with many points; mobile chart legibility.

**Polished =** realistic patterns · empty/loading states · responsive layout that stacks cleanly · keyboard-reachable filters · every number formatted · demo badge visible.

---

### 3.2 Commerce Lab (mini-store) — complexity **M**

**Goal:** product discovery → cart → sample checkout. **No real payments** (blueprint rule).

**Options for checkout**

|     | Approach                                                                             | Notes                                                                                 |
| --- | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| A   | **Fake checkout form** ending in a clear "This was a demo — no payment taken" screen | Safest; recommended                                                                   |
| B   | Stripe _test mode_                                                                   | More "real", but adds keys, webhooks, and risk of confusion. Good later study project |

**Recommendation:** **A** now. Consider B as a stretch _after_ launch.

**Build outline**

1. ~12 fictional products in `demo-data/` with placeholder imagery (generate/own assets only).
2. Product grid: search, category filter, sort, quick-view.
3. Cart: add/remove/quantity, subtotal, tax/shipping _simulation_, persists on reload.
4. Checkout steps: details → shipping → review → demo confirmation.
5. Order summary screen with a clear demo disclaimer.

**State management options**

- `useReducer` + Context + `localStorage` sync (fewest deps, great fundamentals) **← recommended for learning**
- Zustand with `persist` (less boilerplate, small dependency)

**Study:** reducer pattern, derived state (totals), `localStorage` hydration pitfalls in Next.js (SSR mismatch — render cart after mount), form validation with Zod (reuse from Phase 2), accessible modals/drawers (cart drawer), currency math (use integers/minor units, avoid float errors).

**Risks:** hydration mismatches; someone mistaking it for a real shop (badge + disclaimer on every step); inventing brand names that exist in real life (check).

**Polished =** drawer cart with focus trap · optimistic quantity updates · totals always correct · back button works between steps · zero real payment fields (use obviously fake placeholders and say so).

---

### 3.3 AI Studio (conversational demo) — complexity **M–L**

**Goal:** show a _client-style_ AI assistant working well.

> ⚠️ **Overlap to resolve first:** Phase 5 builds _ATELIER Intelligence_ (the agency's own RAG consultant). If AI Studio is the same thing, you build it twice. Decide the relationship (Decision D1).

**Options**

|     | Approach                                                                                     | Learns you…                                  | Honest take                                                                                                      |
| --- | -------------------------------------------------------------------------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| A   | Scripted/mocked replies                                                                      | little                                       | ❌ Conflicts with "demonstrate actual capabilities." Use only as a _fallback_ when the daily budget is exhausted |
| B   | **Real LLM + small fixed knowledge base in the prompt** (fictional business, e.g., café FAQ) | streaming, prompts, guardrails, cost control | ✅ Best Phase 4 scope. No vectors needed                                                                         |
| C   | Mini-RAG with pgvector over the fictional KB                                                 | embeddings, chunking, retrieval              | Excellent, but it's Phase 5 material — doing it now makes Phase 5 faster                                         |

**Recommendation:** **B in Phase 4, designed so Phase 5 can swap the "context" step for retrieval.** The demo persona is a _fictional client's_ assistant ("Ask Sample Café"), which proves the service you sell. ATELIER Intelligence (Phase 5) remains the agency's own consultant.

**Build outline**

1. `POST /api/labs/ai` route handler (server only).
2. System prompt + small KB live **server-side**; never sent to the browser.
3. Streaming responses to the UI (Vercel AI SDK `ai` + provider package is the common path — check current docs — or the provider's streaming API directly).
4. Suggested-question chips, typing indicator, "Sources used" list (even in B, cite which FAQ entries informed the answer — builds the habit for RAG).
5. Safety layer: input length cap, max output tokens, refusal when out of scope ("I only know about Sample Café"), basic abuse filtering/moderation.
6. **Cost control** (non-negotiable for a public demo): per-IP rate limit (Upstash), global daily token/request budget with a kill switch → graceful fallback message; pick a small, inexpensive model; log usage.

**Study:** how chat APIs work (roles, messages, tokens, context window), prompt design (system vs user, grounding instructions, "say you don't know"), streaming with Server-Sent Events/ReadableStream, prompt-injection basics, rate limiting, secrets management, what RAG adds over prompt-stuffing.

**Risks:** surprise API bill; prompt injection exposing the system prompt; the demo saying something false about a fictional business (keep KB small and tested); latency on mobile.

**Polished =** first token appears fast · stop/regenerate controls · handles off-topic gracefully · never reveals prompt · budget kill switch tested · works with keyboard and screen reader (live region for streamed text).

---

### 3.4 Automation Lab (workflow demo) — complexity **M–L**

**Goal:** make "workflow automation" tangible: _an event happens → steps run → outcomes appear._

**Options**

|     | Approach                                                           | Notes                                                                                  |
| --- | ------------------------------------------------------------------ | -------------------------------------------------------------------------------------- |
| A   | Animated diagram (SVG + Motion) of a fixed flow                    | Pretty, not interactive                                                                |
| B   | **Interactive node canvas (React Flow) with a _simulated_ engine** | Visitor clicks "New customer inquiry" and watches steps execute with realistic outputs |
| C   | Real automation backend (n8n/webhooks/queues)                      | Real, but heavy, risky, expensive to host safely                                       |

**Recommendation:** **B.** The "engine" is a small deterministic state machine in the browser; the _visuals and logic model_ are real, the side-effects are simulated and labelled as such.

**Example scenario:** "New inquiry → classify (AI) → create lead → notify Slack/email → add to follow-up list → auto-reply drafted." Visitor can toggle a step off or change a rule and see the flow change.

**Build outline**

1. Define a workflow as data: `nodes[]` + `edges[]` + per-node `run(input) → output` (pure functions).
2. Runner: executes nodes in order with delays, emits events (`started`, `succeeded`, `skipped`).
3. UI: canvas, run button, step inspector (shows input/output JSON), event log.
4. 2–3 preset scenarios (inquiry handling, order fulfilment, content approval).
5. Mobile fallback: vertical stepper instead of a free canvas.

**Study:** graph data structures, event-driven thinking, finite-state machines (XState is the classic learning path — optional), React Flow docs (custom nodes/edges), queues & webhooks concepts (so you can _explain_ the real version to clients).

**Risks:** canvas UX on touch devices; scope creep into a full builder (don't — presets only); looking fake (show real-looking JSON payloads).

**Polished =** smooth run animation · pause/reset · readable on mobile · plain-language step descriptions · "how this works in production" explainer.

---

### 3.5 Creative Preview (optional) — complexity **S–M**

**Goal:** show creative direction, not just engineering.

**Ideas**

- **Brand-kit playground:** visitor switches palette/type pairing/mood on a fictional brand and the mock-up (logo, social post, landing hero) updates live.
- **Scrollytelling brand story:** scroll-driven presentation of a fictional campaign.

**Recommendation:** brand-kit playground (smaller, more interactive, uses CSS variables + state — good practice with design tokens).

**Study:** CSS custom properties as runtime theming, Motion scroll/gesture APIs, (later) GSAP ScrollTrigger for scrollytelling, image optimisation.

---

## 4. Suggested build order (ascending risk & complexity)

| Step | Work                                           | Why here                                                           |
| ---- | ---------------------------------------------- | ------------------------------------------------------------------ |
| 1    | Labs framework (shell, registry, index, flags) | Everything depends on it; small                                    |
| 2    | _(optional)_ Creative Preview                  | Quick win; proves the shell; low risk                              |
| 3    | Data Studio                                    | Pure front-end; learn data + charts                                |
| 4    | Commerce Lab                                   | State management and forms                                         |
| 5    | AI Studio                                      | Server, secrets, streaming, security — also the on-ramp to Phase 5 |
| 6    | Automation Lab                                 | Most design-heavy; benefits from everything learned                |

Ship per-demo behind flags; the `/labs` index only lists enabled ones. **Minimum credible Labs launch = 2–3 finished demos**, not all four.

---

## 5. Cross-cutting engineering decisions

| Topic               | Recommendation                                                                                                                                       |
| ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| Data                | Fictional, seeded, in `src/demo-data/`; no network calls for non-AI demos                                                                            |
| Secrets             | Only AI Studio needs them; server-only route + `server-only` import                                                                                  |
| Bundle              | Each demo code-split; `/labs` index imports **no** demo code                                                                                         |
| Tests               | Unit-test pure logic (cart totals, aggregations, workflow runner, rate-limit helper). Light Playwright smoke per demo                                |
| Analytics (Phase 7) | Track "demo started/completed/CTA clicked" events only; no personal data                                                                             |
| Legal/ethics        | Demo badge everywhere; no real brand names/logos; no real payment fields; disclose AI use and that conversations may be processed by the AI provider |
| Accessibility       | Charts need text alternatives (data table toggle); streamed AI text in `aria-live`; canvas has a keyboard-operable alternative                       |

---

## 6. Learning plan (suggested study before/during each demo)

Search these exact topics in the official docs of each tool.

1. **Next.js:** route handlers, server vs client components, dynamic imports, `searchParams`.
2. **React:** `useReducer`, context, effects & hydration, error boundaries, accessibility of dialogs/drawers.
3. **Data viz:** choosing chart types, aggregation, `Intl.NumberFormat/DateTimeFormat`, Recharts theming.
4. **LLM apps:** chat message roles, tokens & cost, system prompts, grounding, streaming, prompt injection, rate limits.
5. **Workflows:** events, queues, webhooks, state machines, idempotency (conceptual), React Flow.
6. **Testing:** Vitest for pure functions, Playwright for flows.

A good rhythm per demo: **(1) read the docs for its core library → (2) build the logic with no styling → (3) wire the UI → (4) polish + accessibility → (5) write the "How it's built" panel.** Writing the explanation is itself the best test of whether you understood it.

---

## 7. Brainstorm prompts (answer these yourself)

1. Which **services do you most want to sell**? Build demos for those first.
2. Which demo would you be _proudest to show a client in a meeting_?
3. Will AI Studio be a **fictional client's assistant** or the **agency's consultant**? (Decision D1)
4. What is your **monthly budget** for the public AI demo? (Decision D3)
5. Do you want visitors to be able to **see the code/architecture** ("How it's built") — and how deep?
6. Is there a **real client scenario** (with permission) that could inspire a demo instead of a fictional business?
7. What should a visitor do **after** a demo? (Contact? Book a call? Subscribe?)
8. What is the **smallest** Labs release you would be happy to launch?

---

## 8. Definition of done (per demo)

- [ ] Works on mobile, tablet, desktop with a defined mobile behaviour
- [ ] Demo badge + fictional-data disclosure visible
- [ ] Keyboard + screen-reader pass; reduced-motion respected
- [ ] Loads lazily; doesn't affect the performance of other pages
- [ ] Error + empty + loading states handled
- [ ] "What this demonstrates" and "How it's built" written
- [ ] CTA → `/contact?service=...` works
- [ ] Pure logic unit-tested
- [ ] No secrets client-side; rate limits/budget guards in place (AI)
- [ ] Per-demo flag tested on/off

---

## 9. Decision log (fill in before building)

| ID  | Decision                        | Options                                                | My recommendation                                       | **Your decision** | Date |
| --- | ------------------------------- | ------------------------------------------------------ | ------------------------------------------------------- | ----------------- | ---- |
| D1  | AI Studio persona               | Fictional client assistant · Agency consultant · Both  | Fictional client assistant now; Intelligence in Phase 5 |                   |      |
| D2  | AI approach in Phase 4          | Mock · Prompt-stuffed KB · Mini-RAG                    | Prompt-stuffed KB, retrieval-ready                      |                   |      |
| D3  | AI monthly budget & kill switch | $ amount / requests per day                            | Small hard cap + per-IP limit                           |                   |      |
| D4  | Chart library                   | Hand SVG · Recharts · Tremor                           | Recharts, themed                                        |                   |      |
| D5  | Cart state                      | useReducer · Zustand                                   | useReducer (learning)                                   |                   |      |
| D6  | Checkout realism                | Fake form · Stripe test mode                           | Fake form                                               |                   |      |
| D7  | Automation approach             | Animated diagram · React Flow simulated · Real backend | React Flow simulated                                    |                   |      |
| D8  | Include Creative Preview?       | Yes · No · Later                                       | Yes if time, brand-kit playground                       |                   |      |
| D9  | Minimum Labs launch set         | Which demos                                            | 3 demos                                                 |                   |      |
| D10 | Fictional brands/names          | Names to use                                           | Invented, checked for real-world conflicts              |                   |      |

---

## 10. Handoff: converting this into a build spec

When D1–D10 are decided, ask the agent:

> "Read `docs/PHASE4_LABS_STUDY.md` with my filled Decision Log. Produce `docs/PHASE4_LABS_SPEC.md` in the same format as `ATELIER_DEV_SPEC.md` — typed interfaces, folder tree, task checklist with acceptance criteria — for the demos I selected, in the build order of Section 4. Do not write code yet."

Review that spec, then approve building.
