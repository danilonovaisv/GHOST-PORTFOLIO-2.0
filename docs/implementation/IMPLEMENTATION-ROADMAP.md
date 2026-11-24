# IMPLEMENTATION ROADMAP — GHOST PORTFOLIO 2.0

**Mission:** 09 — Architecture Reconciliation  
**Execution Governance:** PREVC (`PLANNING → REVIEW → EXECUTION → VALIDATION → CONFIRMATION`)  
**Quality Mandate:** [`.context/QUALITY-GATES.md`](../../.context/QUALITY-GATES.md) (`QG-01` through `QG-15`)  
**Blocking Pre-Condition:** Explicit `HUMAN_CONFIRMATION` on [`docs/implementation/PHASE-09-REVIEW.md`](./PHASE-09-REVIEW.md) and [`docs/architecture/ARCHITECTURE-DECISIONS.md`](../architecture/ARCHITECTURE-DECISIONS.md).

---

## Roadmap Overview & Dependency Flow

```mermaid
flowchart LR
    G09["Gate 09: HUMAN_CONFIRMATION\n(Mission 09 Sign-Off)"] --> S0["Stage 0: Hygiene & Security\n(Secrets, Fonts, Cleanup)"]
    S0 --> S1["Stage 1: Core Foundation\n(Tooling, DS 2.0, Zod, Layout)"]
    S1 --> S2["Stage 2: Read-Only ETL\n(Assets Audit & Content Snapshots)"]
    S2 --> S3["Stage 3: Visual Prototypes\n(Home, Portfolio, 1 Case + Gate)"]
    S3 --> S4["Stage 4: Full Ecosystem\n(Case Engine, 10 Routes, WebGL, A11y)"]
    S4 --> S5["Stage 5: QG-01..QG-15 & Staging\n(Release Dossier + Gate 14-B)"]
```

---

## Stage 0 — Pre-Implementation Security & Hygiene Remediation

- **Participating Agents:** `AG-00` (Orchestrator), `AG-15` (Security Auditor), `AG-11` (Media Pipeline Engineer)
- **Prerequisite:** Gate 09 approved.
- **Tasks:**
  1. **Rotate & Scrub Exposed Legacy Credentials (`SEC-01`):** Human owner rotates legacy master admin passwords referenced in `.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/auth-login.md:140`; redact plaintext passwords from legacy archive docs.
  2. **Self-Host Canonical Fonts (`AUD-REF-04` / `T-01`):** Place verified `Manrope-VariableFont_wght.woff2` and `PPSupplyMono-Variable.woff2` into `public/fonts/`, eliminating external `assets.codepen.io` dependency.
  3. **Copy Brand SVG Assets (`ASSET-MIGRATION-MAP`):** Copy `LogoDark.svg`, `LogoLight.svg`, `favicon_dark.svg`, and `favicon_light.svg` from `.context/Ghost-Design-System/assets/` into `public/icons/`.
  4. **Workspace Hygiene (`AUD-REF-05`):** Remove macOS Finder binary alias files (`.agents/skills/design-system alias`, `.agents/skills/ui-design-system alias`) and standardize relative link fixes if legacy docs are kept for reference.
- **Exit Gate:** Zero plaintext credentials in repo; `public/fonts/` and `public/icons/` populated.

---

## Stage 1 — Engineering Foundation, Tooling & Ghost DS 2.0 (`Workflows 04, 06, 07`)

- **Participating Agents:** `AG-06` (Frontend Architect), `AG-04` (Design System Architect), `AG-10` (Backend Engineer), `AG-08` (Motion Engineer)
- **Skills Loaded:** `nextjs-architecture`, `ghost-design-system`, `component-engineering`, `motion-engineering`
- **Deliverables:**
  1. **Package & Config Scaffold:** Initialize `package.json` (`pnpm` 10+/12+, Next.js 16.4.x, React 19.3.x, Tailwind CSS v4.3.x, Zod 4, Motion 14, GSAP 3, Lenis, Three.js/R3F, Playwright, Vitest), `tsconfig.json` (`strict: true`, `noUncheckedIndexedAccess: true`), `eslint.config.*` (custom rules banning `z-[nnn]`, `console.log`, and raw `#` hexes in UI), and `next.config.ts` (CSP headers, R2 `images` config, `308` legacy redirects).
  2. **Ghost Design System 2.0 Engine:** Author `src/styles/globals.css` with Tailwind v4 `@theme` tokens (`#040013`, `#0B0D3A`, `#0048FF`, `#4FE6FF`, `#E2E6F0`, `#B4B8C5`, `--z-layer-*` 19-layer scale, `.std-grid`, `.text-hero-manifesto`, `.text-body-editorial`, `.text-micro-mono`) and `src/config/motion.ts` (`GHOST_EASE`, critically-damped gesture spring presets).
  3. **Validation & Data Core:** Author `src/lib/validation/env.ts` and `src/lib/validation/content-schema.ts` (Zod 4 contracts for `Project`, `ProjectSection`, `Experience`, `Profile`, `LabExperiment`, `ClientBrand`), plus `server-only` guards.
  4. **Base Primitives:** `<StandardGrid />`, `<Section />`, `<Container />`, `<AntigravityCTA />`, `<CompoundPillCTA />`, `<Header />`, `<MobileMenuCurtain />`, `<Footer />`, `<SmartImage />`, `<AdaptiveVideo />`, and `<WebGLBoundary />`.
- **Verification (`QG-01`, `QG-02`, `QG-03`, `QG-14`):** `pnpm typecheck`, `pnpm lint`, Zod unit tests pass with `0` errors.

---

## Stage 2 — Read-Only Content & Asset Migration (`Workflow 09`)

- **Participating Agents:** `AG-10` (Backend Engineer), `AG-05` (Content Strategist), `AG-11` (Media Pipeline Engineer)
- **Skills Loaded:** `case-study-builder`, `media-optimization`, `creative-strategy`
- **Deliverables:**
  1. **Asset Verification Script (`scripts/audit-assets.ts`):** Executes read-only HTTP `HEAD` checks against all R2 URLs in `assets-site.json` and legacy page docs, resolving path discrepancies (`.webp` vs `.png`, `origin2/` vs `about.origin_image.*`), verifying video posters, and updating `.context/ASSET-MANIFEST.md`.
  2. **Content ETL Script (`scripts/migrate-content.ts`):** Reads legacy `PORTFOLIO-DANILO-FINAL` exports/Supabase read-only views, maps `V3_ALPA` / `V2` / `V1` / `Modal` projects into unified `Project` objects (`flagship` 8-stage vs `showcase` 5-stage), and outputs `src/lib/data/snapshots/projects.snapshot.json`.
  3. **Editorial Content Curation:** Author factual TS/JSON datasets in `src/lib/data/content/` (`profile.ts`, `territories.ts`, `clients.ts`, `experiences.ts`, `lab.ts`) strictly verified by Danilo Novais (`Law #4` — including confirmed career tenure `10` vs `12+` years).
- **Verification (`QG-03`, `QG-10`, `QG-11`):** `pnpm validate:content` (`100%` Zod pass); `100%` of referenced asset URLs return HTTP `200 OK` with explicit `width`/`height`/`poster`.

---

## Stage 3 — Core Visual Prototyping & Mandatory Human Gate (`Workflow 05`)

- **Participating Agents:** `AG-03` (Art Director), `AG-07` (UI Engineer), `AG-08` (Motion Engineer), `AG-17` (Visual QA Agent)
- **Skills Loaded:** `art-direction`, `ghost-design-system`, `visual-regression`, `impeccable`
- **Deliverables:**
  1. Build live Next.js App Router implementations of **Home (`/`)**, **Portfolio (`/portfolio`)**, and **1 Flagship Case Study (`/projetos/[slug]`)** wired to verified snapshot data and R2 media.
  2. Run multi-viewport visual capture (`375px`, `768px`, `1024px`, `1440px`, `1920px`) via Playwright.
- **Mandatory Blocking Gate:** **Human Visual Sign-Off (`Workflow 05`)** by Danilo Novais before scaling engineering across the remaining 7 routes.

---

## Stage 4 — Full Ecosystem Route & Experience Implementation (`Workflows 06, 08`)

- **Participating Agents:** `AG-06`, `AG-07`, `AG-08`, `AG-09` (Creative Tech), `AG-10`, `AG-12` (SEO Engineer)
- **Skills Loaded:** `nextjs-architecture`, `case-study-builder`, `threejs-experience`, `motion-engineering`, `seo-optimization`
- **Deliverables:**
  1. **Modular Case Engine (`<CaseBlockRenderer />`):** Implement all 7 block types (`SplitEditorialBlock`, `FullBleedMediaBlock`, `MediaGridBlock`, `QuoteBandBlock`, `VideoShowcaseBlock`, `MetricsHighlightBlock`, `InteractiveStageBlock` with sandboxed iframes) across all 15 cases.
  2. **Institutional, Executive & Tech Routes:** Implement `/sobre` (preserving `#o-que-me-move` anchor & GSAP ScrollTrigger origin narrative), `/expertise`, `/creative-technology`, `/lab`, `/curriculo` (printable/exportable CV), `/contato` (Server Action + spam guard), and `/privacidade`.
  3. **WebGL Islands & Error Boundaries:** Implement `HeroAtmosphereCanvas`, `GrainientStage`, and `SpectralFieldStage` behind `--z-layer-content: 20` inside `<WebGLBoundary />`; create `error.tsx` on every route segment + `/api/telemetry/error` + `/api/revalidate`.
  4. **SEO Infrastructure:** Implement `generateMetadata`, `JsonLd` (`Person`, `CreativeWork`, `ContactPage`, `BreadcrumbList`), `src/app/sitemap.ts`, `src/app/robots.ts`, and `308` redirects in `next.config.ts`.
- **Verification:** `QG-01`–`QG-08`, `QG-12`, `QG-13`.

---

## Stage 5 — Quality Gates Audit, Pre-Release & Staged Cutover (`Workflows 10, 11, 12, 13, 14`)

- **Participating Agents:** `AG-13` (A11y), `AG-14` (Perf), `AG-15` (Security), `AG-16` (QA), `AG-17` (Visual QA), `AG-18` (Release Manager)
- **Verification Pipeline (Evidence-First `PASS` Mandatory):**
  - `QG-01` TypeScript Strictness (`pnpm typecheck`)
  - `QG-02` ESLint & Token Hygiene (`pnpm lint`)
  - `QG-03` & `QG-04` Unit, Zod Content & Integration Suites (`pnpm test`)
  - `QG-05` & `QG-06` Playwright E2E across all 10 routes + `308` redirects (`375px–1920px`)
  - `QG-07` & `QG-13` Axe-core WCAG 2.2 AA & `reducedMotion: 'reduce'` verification
  - `QG-08` Technical SEO & JSON-LD validation
  - `QG-09` Lighthouse CI (`Performance ≥ 90`, `LCP < 2.5s`, `INP < 200ms`, `CLS < 0.1`)
  - `QG-10`–`QG-12` Media, Adaptive Video (`preload="none"`), and WebGL 60fps / Fallback audit
  - `QG-14` Security Scan (`pnpm audit`, secret scan, `server-only`, CSP/HSTS headers)
  - `QG-15` Production Build (`pnpm build`, First Load JS `< 180KB` editorial routes)
- **Deliverables:** `docs/audits/SECURITY-AUDIT.md`, `docs/release/RELEASE-DOSSIER.md`, live Staging deployment (`Gate 14-A`).
- **Final Blocking Gate:** **Gate 14-B (`HUMAN_CONFIRMATION`)** — Explicit sign-off after inspecting live Staging URL before DNS cutover of `portfoliodanilo.com`.

---

## Phase 2 (Post-Launch Roadmap — Isolated Admin CMS)

Executed strictly **after** Phase 1 public site stability and human approval:
1. Create isolated `ghost_v2` schema in Supabase Postgres (`projects`, `experiences`, `lab_experiments`, `media_assets`) with strict RLS (`is_admin()` checks using `app_metadata.role` — zero `USING (true)` policies).
2. Configure `@supabase/ssr` v0.12.7 middleware session management + MFA/OAuth login (zero hardcoded passwords).
3. Build isolated Admin CMS (`trabalhos`, `case-block-editor`, `midia`, `experiences`) triggering `/api/revalidate` webhooks on save.
