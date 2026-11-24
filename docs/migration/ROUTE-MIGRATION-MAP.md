# ROUTE MIGRATION MAP — GHOST PORTFOLIO 2.0

**Mission:** 09 — Architecture Reconciliation  
**Reference Specs:** [`.context/INFORMATION-ARCHITECTURE.md`](../../.context/INFORMATION-ARCHITECTURE.md), [`.context/OLD-DOCS-PORTFOLIO-PAGES/RULES-PORTFOLIO-STRUCTURE.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/RULES-PORTFOLIO-STRUCTURE.md)  
**Target Framework:** Next.js 16 App Router (`src/app/`)

---

## 1. Complete Route Reconciliation Matrix

| Target Route (`GHOST-PORTFOLIO-2.0`) | Legacy Route (`PORTFOLIO-DANILO-FINAL`) | Status | Rendering Strategy (Next.js 16) | Error Boundary Required | Data Source & Validation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `/` | `/` | **ADAPT** | Static / Tagged ISR (`cacheTag('home', 'projects')`) | `src/app/(website)/error.tsx` | `Profile`, `SelectedWorks`, `Territories`, `Clients`, `Experiences` (Zod validated + snapshot fallback) |
| `/sobre` | `/sobre` + `/o-que-me-move` | **ADAPT** | Static / Tagged ISR | `src/app/(website)/sobre/error.tsx` | `Profile`, Origin chapters, Method, Beliefs (`#o-que-me-move` anchor), Proof |
| `/portfolio` | `/portfolio` | **REBUILD** | Dynamic `searchParams` (`await searchParams` for `?territory=` / `?view=`) or Static shell + Client filter | `src/app/(website)/portfolio/error.tsx` | All published `Project[]` across 5 Strategic Territories |
| `/projetos/[slug]` | `/projects/[slug]` (and `/portfolio/[slug]`) | **REBUILD** | `generateStaticParams()` + Tagged ISR (`cacheTag('projects', 'project:${slug}')`) | `src/app/(website)/projetos/[slug]/error.tsx` | Single `Project` normalized to 8-stage / 5-stage `<CaseBlockRenderer />` |
| `/expertise` | *(Extracted & expanded from `/sobre` `AboutWhatIDo` & `AboutMethod`)* | **NEW** | Static RSC | `src/app/(website)/expertise/error.tsx` | Creative Direction, Brand Strategy, Creative Ops, Design Systems spec |
| `/creative-technology` | *(Extracted & expanded from Home `ShaderSection`)* | **NEW** | Static RSC + Lazy WebGL Islands | `src/app/(website)/creative-technology/error.tsx` | Generative AI workflows, WebGL/R3F systems, Agentic engineering showcase |
| `/lab` | *(New R&D Sandbox)* | **NEW** | Static RSC + Lazy `<WebGLBoundary />` Islands | `src/app/(website)/lab/error.tsx` | `LabExperiment[]` (shaders, interactive prototypes, motion studies) |
| `/curriculo` | *(Previously PDF link `/cv-danilo-novais.pdf` in `AboutClosing`)* | **NEW** | Static / Tagged ISR + Print CSS | `src/app/(website)/curriculo/error.tsx` | `Experience[]`, `Profile`, `Clients`, Education & Leadership credentials |
| `/contato` | `/contato` | **REBUILD** | Static RSC + Next.js 16 Server Action | `src/app/(website)/contato/error.tsx` | `Profile` coordinates + validated contact form Server Action |
| `/privacidade` *(Gap Fix)* | `/privacidade` | **KEEP / ADAPT** | Static RSC | Inherits `(website)/error.tsx` | LGPD disclosure for contact form & error telemetry (`06-PRIVACIDADE.md`) |
| `/api/revalidate` | *(Implicit revalidation in admin actions)* | **NEW** | Route Handler (`POST`, `REVALIDATION_SECRET` auth) | JSON error contract | Calls `revalidateTag('projects')` / `revalidateTag('content')` |
| `/api/telemetry/error` | `reportarErroWeb` / `client_errors` | **ADAPT** | Route Handler (`POST`, rate-limited, Zod validated) | JSON error contract | Captures client-side & WebGL boundary failures without leaking PII |
| `/sitemap.xml` & `/robots.txt` | `sitemap.ts` / `robots.ts` | **ADAPT** | Metadata Route Handlers (`src/app/sitemap.ts`, `robots.ts`) | N/A | Dynamic project slugs + canonical 10 public routes |

---

## 2. Permanent Redirects (`next.config.ts`) & SEO Continuity

To preserve 100% of external links, bookmarks, and search equity from `PORTFOLIO-DANILO-FINAL`, configure `redirects()` in `next.config.ts`:

| Legacy Path | Target Destination | HTTP Code | Rationale |
| :--- | :--- | :--- | :--- |
| `/projects/:slug` | `/projetos/:slug` | `308` (Permanent) | Translates legacy English case URLs (`03-PORTFOLIO/project-slug.md`) to canonical PT-BR `/projetos/[slug]`. |
| `/projects` | `/portfolio` | `308` (Permanent) | Prevents 404 if visitors truncate `/projects/[slug]`. |
| `/portfolio/:slug` | `/projetos/:slug` | `308` (Permanent) | Covers legacy references documented in `RULES-PORTFOLIO-STRUCTURE.md` (L392) and `10-ANALISE-GLOBAL-DA-PORTFOLIO.md` (L79). |
| `/o-que-me-move` | `/sobre#o-que-me-move` | `308` (Permanent) | Preserves direct campaign redirect documented in `01-HOME/o-que-me-move.md`. |

> **Query Parameter SEO Rule:** In `/projetos/[slug]` (when accessed with `?from=portfolio&originCard=...`) and `/portfolio` (when filtered), preserve canonical `<link rel="canonical">` without tracking parameters to avoid duplicate indexing, matching legacy SEO fix in `10-ANALISE-GLOBAL-DA-PORTFOLIO.md`.

---

## 3. Retired, Deferred & Out-of-Scope Routes

| Legacy Route | Source Document | Decision | Phase / Disposition |
| :--- | :--- | :--- | :--- |
| `/qr-scanner` | [`01-HOME/qr-scanner.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/qr-scanner.md) | **DISCARD** | Retired from public executive portfolio (`html5-qrcode` excluded by `TECHNICAL-ARCHITECTURE.md`). |
| `/admin`, `/admin/login`, `/admin/reset-password`, `/admin/(protected)/*` | [`04-ADMIN/ADMIN-PROTOTIPO-INTERATIVO.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/ADMIN-PROTOTIPO-INTERATIVO.md) | **DEFER TO PHASE 2** | Decoupled from Phase 1 public application per `ADR-002`. |
| `/admin/config` | [`04-ADMIN/settings-config.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/settings-config.md) | **DISCARD** | Legacy redirect inside decoupled admin module. |
| `/auth/callback` | [`04-ADMIN/auth-login.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/auth-login.md) | **DEFER TO PHASE 2** | Only required when Supabase Auth for Admin CMS is introduced in Phase 2. |
| `/admin/copy-agent`, `/admin/scene-generator` | [`04-ADMIN/copy-agent.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/copy-agent.md), [`scene-generator.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/scene-generator.md) | **DISCARD** | Replaced by offline/IDE agentic workflows (`.agents/`). |
| `/api/site-assets`, `/api/contact` (legacy endpoint) | [`04-ADMIN/trabalhos.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/trabalhos.md), [`05-CONTATO/05-CONTATO.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/05-CONTATO/05-CONTATO.md) | **DISCARD / REPLACE** | `/api/site-assets` was an Admin `AssetPicker` proxy; `/api/contact` is replaced by a validated Next.js 16 Server Action (`src/features/contact/`). |

---

## 4. Segment Resilience & Layout Grouping Contract

Every public page resides under `src/app/(website)/` so global navigation chrome (`<Header />`, `<Footer />`, `<LenisProvider />`) wraps public experiences cleanly without leaking into API routes or future Phase 2 isolated shells:
- `src/app/layout.tsx` — Root HTML shell (`lang="pt-BR"`), self-hosted font CSS variables (`Manrope`, `PPSupplyMono`), global metadata, and `global-error.tsx`.
- `src/app/(website)/layout.tsx` — Public shell (`<Header />`, `<main id="main-content">`, `<Footer />`, `<LenisProvider />`).
- **Error Boundary Compliance:** Every route directory under `src/app/(website)/` implements an `error.tsx` Client Component with a `reset()` recovery action and error reporting hook to `/api/telemetry/error`.
