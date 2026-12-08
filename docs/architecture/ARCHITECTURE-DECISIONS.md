# ARCHITECTURE DECISIONS — GHOST PORTFOLIO 2.0

**Mission:** 09 — Architecture Reconciliation & Decision Lock  
**Governance:** PREVC (`HUMAN_CONFIRMATION` required before Stage 1 runtime implementation)  
**Framework Validation (Context7):** Validated against `/vercel/next.js/v16.4.5`, `/tailwindlabs/tailwindcss.com` (v4), and `/supabase/ssr/v0.12.7`.

> [!IMPORTANT]
> None of the 10 architectural decisions below are silently auto-locked. Each ADR documents the conflict found in the repository, evaluates concrete alternatives, states trade-offs, operational costs, and risks, and presents an explicit recommendation requiring **Danilo Novais's approval**.

---

## Summary Matrix of Unresolved Decisions

| Decision ID | Architectural Domain | Recommended Option | Owner / Gate |
| :--- | :--- | :--- | :--- |
| **ADR-09-01** | Hosting Provider & Runtime | **Vercel** (Next.js 16 Native Node/Edge) | Danilo Novais + `AG-06` / `AG-18` |
| **ADR-09-02** | Database Source of Truth | **Phase 1: Validated Local Snapshots synced from Read-Only Supabase Postgres; Phase 2: Isolated `ghost_v2` Schema** | Danilo Novais + `AG-10` |
| **ADR-09-03** | Media Storage & CDN | **Cloudflare R2 (`assets.portfoliodanilo.com`) Read-Only + Local `public/fonts` & `public/icons`** | Danilo Novais + `AG-11` |
| **ADR-09-04** | Public Application Architecture | **Next.js 16 App Router (RSC-first), 9 Core Routes + `/privacidade` + `308` Redirects + Server Action Contact** | Danilo Novais + `AG-02` / `AG-06` |
| **ADR-09-05** | Admin Application Isolation | **Strict Phase 1 Decoupling (`ADR-002`) — No `/admin` in Phase 1; isolated CMS in Phase 2** | Danilo Novais + `AG-00` / `AG-15` |
| **ADR-09-06** | Authentication Strategy | **Phase 1: Zero Public Auth Middleware; Immediate Rotation of Exposed Legacy Credentials; Phase 2: Supabase Auth + OAuth/MFA (`app_metadata.role`)** | Danilo Novais + `AG-15` |
| **ADR-09-07** | Cache & Revalidation Strategy | **SSG (`generateStaticParams`) + Next.js 16 `use cache` / `cacheTag` / `cacheLife` + On-Demand `/api/revalidate`** | `AG-06` / `AG-10` (Context7 Verified) |
| **ADR-09-08** | Motion & WebGL Loading Strategy | **`next/dynamic` (`ssr: false`) + `<WebGLBoundary>` (`--z-layer-3d: 15` < content `20`) + `GHOST_EASE` + Non-Bouncy Springs for Gestures Only** | `AG-08` / `AG-09` / `AG-04` |
| **ADR-09-09** | Content Migration Strategy | **Deterministic Read-Only ETL (`scripts/migrate-content.ts`) -> Zod 4 8/5-Stage `<CaseBlockRenderer />` (Retire `PortfolioModal`)** | Danilo Novais + `AG-05` / `AG-10` |
| **ADR-09-10** | Deployment & Rollback Strategy | **2-Gate Staged Rollout (Staging Preview + 15 QGs `PASS` -> Manual DNS Cutover of `portfoliodanilo.com`)** | Danilo Novais + `AG-18` |

---

## Detailed Architectural Decision Records (ADRs)

### ADR-09-01: Hosting Provider & Runtime
- **Conflict:** Legacy blueprints run on Cloudflare Workers (`@opennextjs/cloudflare` 1.20.17) and older audit reports target Firebase App Hosting (`firebase.json`), while `TECHNICAL-ARCHITECTURE.md` evaluates Vercel vs. Cloudflare Workers.
- **Recommendation:** **Deploy `GHOST-PORTFOLIO-2.0` to Vercel (Next.js 16 Native Runtime)** in an isolated staging project first.
- **Alternatives Considered:**
  1. *Cloudflare Workers (`@opennextjs/cloudflare`):* Zero bandwidth egress on edge workers, but adds `workerd` compatibility friction (e.g., documented `[unenv] fs.readFile` crashes in `trabalhos.md` L155, Node API edge-cases, and extra adapter maintenance).
  2. *Firebase App Hosting (`firebase.json`):* Legacy config requires custom Supabase image loaders (`/render/image/public`) because native Next.js Image optimization and Next.js 16 `'use cache'` semantics lag behind first-party Vercel support.
- **Trade-Offs, Costs & Risks:**
  - *Operational Cost:* Vercel Hobby (`$0/mo` personal) or Pro (`$20/mo` commercial/team), predictable previews per PR; Cloudflare Workers has `$5/mo` paid base + zero egress.
  - *Risk:* Vercel image optimization quotas if unoptimized images hit `/_next/image` — mitigated by serving pre-optimized AVIF/WebP directly from Cloudflare R2 CDN (`STORAGE-R2`).
- **Approval Gate:** Explicit owner sign-off required (`Vercel` vs. `Cloudflare Workers`).

---

### ADR-09-02: Database Source of Truth
- **Conflict:** Legacy v4.0/v4.1 uses Cloudflare D1 (`portfolio-db`) + Supabase Realtime, while target `DATABASE-SCHEMA.md` uses Supabase Postgres (`ghost_v2`) + Local Snapshots.
- **Recommendation:** **Phase 1: Local Validated TypeScript/JSON Snapshots (`src/lib/data/snapshots/`) as zero-latency build-time source of truth**, seeded once via read-only export from live Supabase/D1; **Phase 2: Isolated `ghost_v2` schema in Supabase Postgres** with snapshot fallback.
- **Alternatives Considered:**
  1. *Cloudflare D1 Primary:* Ties the architecture to `wrangler`/Cloudflare Workers bindings (`env.DB`), breaking host portability and duplicating data from Supabase.
  2. *Direct Live Queries to Legacy `public.*` Tables:* Violates Constitutional Law #1/#2 (couples new UI to fragmented `portfolio_projects`, `landing_pages`, and `projects` schemas and inherits Security Advisor RLS issues).
- **Trade-Offs, Costs & Risks:**
  - *Operational Cost:* `$0` extra database cost (reuses existing Supabase project in Phase 2; zero DB queries on public page loads in Phase 1).
  - *Trade-Off:* Content edits in Phase 1 require a snapshot sync commit (`pnpm content:sync`) or `/api/revalidate` trigger until Phase 2 Admin UI is built.
- **Approval Gate:** Explicit owner sign-off on retiring Cloudflare D1 dependency in `GHOST-PORTFOLIO-2.0`.

---

### ADR-09-03: Media Storage & CDN
- **Conflict:** `assets-site.json` & legacy blueprints serve media via Cloudflare R2 (`https://assets.portfoliodanilo.com`), whereas `MEDIA-ARCHITECTURE.md` & `audit_report_final.md` also cite Supabase Storage buckets and a custom Supabase `/render/image/public` loader.
- **Recommendation:** **Standardize on Cloudflare R2 CDN (`https://assets.portfoliodanilo.com`) in Read-Only mode for all portfolio media (`site-assets/*`, `portfolio-media/*`) + local `public/fonts/` & `public/icons/` for critical fonts and brand SVGs.**
- **Alternatives Considered:**
  1. *Supabase Storage Primary:* Incurs egress bandwidth costs (`$0.09/GB` beyond free tier) for high-bitrate portfolio videos (`video.manifesto.*.mp4`, `about.hero.*.mp4`).
  2. *Duplicate All Media to New Bucket:* Unnecessary storage duplication and migration risk during Phase 1.
- **Trade-Offs, Costs & Risks:**
  - *Operational Cost:* Cloudflare R2 zero-egress pricing keeps video-heavy portfolio traffic near `$0`.
  - *Risk:* Path inconsistencies between legacy docs and `assets-site.json` (`.webp` vs `.png`, `origin2/` vs `about.origin_image.*`). Mitigated by automated `HEAD` audit (`scripts/audit-assets.ts`).
- **Approval Gate:** Owner confirmation that `assets.portfoliodanilo.com` R2 bucket remains read-accessible indefinitely and is safe to reference read-only.

---

### ADR-09-04: Public Application Architecture & Route Map
- **Conflict:** `INFORMATION-ARCHITECTURE.md` specifies 9 routes (`/`, `/sobre`, `/portfolio`, `/projetos/[slug]`, `/expertise`, `/creative-technology`, `/lab`, `/curriculo`, `/contato`), omitting `/privacidade` and showing 3 conflicting contact delivery strategies (`formsubmit.co`, `/api/contact` + Resend, and Server Action + `CONTACT_WEBHOOK_URL`).
- **Recommendation:** **Next.js 16 App Router RSC-first architecture with the 9 target routes PLUS `/privacidade` (10 public routes total), permanent `308` redirects for legacy paths (`/projects/*`, `/portfolio/:slug`, `/o-que-me-move`), and a Zod-validated Next.js 16 Server Action for `/contato` backed by Resend / `CONTACT_WEBHOOK_URL`.**
- **Alternatives Considered:**
  1. *Omit `/privacidade`:* Creates LGPD non-compliance and breaks footer legal link continuity.
  2. *Keep `formsubmit.co`:* Sends leads through an unauthenticated third-party HTML form endpoint with weaker deliverability and spam control.
- **Trade-Offs, Costs & Risks:**
  - *Operational Cost:* Resend free tier (`3,000 emails/month`) or existing webhook (`$0`).
  - *Risk:* Expanding from 6 to 10 public routes requires authentic editorial copy for `/expertise`, `/creative-technology`, `/lab`, and `/curriculo` without violating Law #4 (zero fabricated claims).
- **Approval Gate:** Owner approval to include `/privacidade`, retire `/qr-scanner`, and standardize contact submission on Server Action + Resend/Webhook.

---

### ADR-09-05: Admin Application Isolation
- **Conflict:** Legacy repo tightly couples `/admin` (10 modules, OpenAI SDK, AWS S3 SDK, `react-hook-form`, `pg`) inside the public portfolio runtime.
- **Recommendation:** **Strictly enforce `ADR-002`: Zero `/admin` code or CMS dependencies in Phase 1 `GHOST-PORTFOLIO-2.0`.** Implement Admin CMS only in Phase 2 as either an isolated application/subdomain (`admin.portfoliodanilo.com`) or a strictly isolated Next.js route group with zero shared client bundles.
- **Alternatives Considered:**
  1. *Rebuild `/admin` concurrently in Phase 1:* Doubles implementation surface area, delays public launch, and re-couples heavy dependencies before `ghost_v2` content models stabilize.
- **Trade-Offs, Costs & Risks:**
  - *Trade-Off:* During Phase 1, project additions/updates are managed via typed TS/JSON files + git PRs (assisted by `.agents/`).
  - *Risk:* Existing live production `/admin` on `PORTFOLIO-DANILO-FINAL` continues serving `portfoliodanilo.com` untouched until Phase 2 cutover.
- **Approval Gate:** Confirm Phase 1 exclusion of `/admin` and Phase 2 isolation boundary.

---

### ADR-09-06: Authentication & Credential Security Strategy
- **Conflict:** Legacy `/admin` used dual auth (`getAdminSession()` with hardcoded `ADMIN_PASSWORD` / master keys in `auth-login.md:140` + Supabase Auth fallback) and stored `OPENAI_API_KEY` inside a database table (`admin_tokens`).
- **Recommendation:**
  1. **Phase 1:** Zero user authentication middleware on public routes (reducing TTFB and eliminating cookie/session overhead). Protect `/api/revalidate` via constant-time HMAC/Bearer check against `REVALIDATION_SECRET`.
  2. **Immediate Remediation:** Rotate exposed legacy credentials documented in `auth-login.md` and scrub plaintext secrets from legacy markdown.
  3. **Phase 2:** Authenticate Admin exclusively via **Supabase Auth (`@supabase/ssr` v0.12.7)** using the Context7-verified `middleware.ts` `getAll`/`setAll` session refresh pattern + OAuth/MFA + strict `app_metadata.role` RBAC (zero static master passwords).
- **Trade-Offs, Costs & Risks:** Eliminates credential leakage blast radius (`SEC-01`/`SEC-02`) and keeps public pages 100% cacheable at CDN edge.
- **Approval Gate:** Owner acknowledgment of legacy password rotation and Phase 2 auth policy.

---

### ADR-09-07: Cache & Revalidation Strategy (Context7 Next.js 16 Validated)
- **Conflict:** `TECHNICAL-ARCHITECTURE.md` specifies `unstable_cache` + `revalidateTag`, while Context7 documentation for Next.js `v16.4.5` confirms `'use cache'`, `cacheTag()`, and `cacheLife()` are now stable (removing the `unstable_` prefix when `cacheComponents` is enabled) alongside `unstable_cache` backward compatibility.
- **Recommendation:** **Use build-time `generateStaticParams()` for all `/projetos/[slug]` routes, paired with Next.js 16 `use cache` + `cacheTag()` + `cacheLife()` (or `unstable_cache` if `cacheComponents` flag is disabled) and on-demand invalidation via `revalidateTag()` in `/api/revalidate`.**
- **Alternatives Considered:**
  1. *`force-dynamic` / `no-store` (legacy `/admin` & dynamic queries):* Causes cold-start latency on every public visit and fails static edge caching.
  2. *Pure `output: 'export'` Static HTML:* Disables Server Actions (`/contato`) and on-demand ISR (`/api/revalidate`).
- **Trade-Offs, Costs & Risks:**
  - *Risk:* Calling `cookies()` inside a public layout/page forces dynamic rendering and defeats `'use cache'`. Enforcing zero Supabase Auth cookie reads on public `(website)` routes keeps 100% of public pages statically cached.
- **Approval Gate:** Owner / `AG-06` confirmation of Next.js 16 `'use cache'` (`cacheComponents: true`) vs. classic `unstable_cache` + `revalidate`.

---

### ADR-09-08: Motion & WebGL Loading Strategy
- **Conflict:**
  - *Z-Index Layering:* Legacy `GHOST-DESIGN-SYSTEM.md` places `--z-3d: 30` above `--z-content: 20`, whereas `CREATIVE-DIRECTION.md` & `.agents/rules/design-rules.md` mandate WebGL stays behind `--z-layer-content: 20`.
  - *Motion Physics:* `artifacts/ghost_ds_audit.md` demands `type: 'spring'` everywhere, whereas `DESIGN-SYSTEM.md` §5.3 bans *"Bouncy springs"* and mandates `GHOST_EASE` (`[0.22, 1, 0.36, 1]`).
- **Recommendation:**
  1. **WebGL Layering & Loading:** Always render WebGL canvases at `--z-layer-3d: 15` (strictly below `--z-layer-content: 20`), load via `next/dynamic(..., { ssr: false })` inside `<WebGLBoundary fallback={<AtmosphericCSSFallback />}>`, cap `dpr`, pause via `IntersectionObserver`, and dispose GPU resources on unmount.
  2. **Reconciled Motion Policy:** Use `GHOST_EASE` (`[0.22, 1, 0.36, 1]`) for all editorial scroll reveals (`y <= 18px`, `blur <= 8px`), and allow **critically-damped springs (`bounce: 0` / `dampingRatio >= 1`)** *strictly* on interruptible UI gestures (mobile menu curtain drag, `<AntigravityCTA />` hover/tap) so zero bounce/overshoot ever occurs.
- **Trade-Offs, Costs & Risks:** Preserves 60 FPS mobile Web Vitals (`LCP < 2.5s`, `INP < 200ms`), WCAG `4.5:1+` headline legibility, and `QG-13` `prefers-reduced-motion` compliance.
- **Approval Gate:** Owner / `AG-03` & `AG-08` sign-off on `--z-layer-3d: 15` and critically-damped gesture springs.

---

### ADR-09-09: Content Migration Strategy (15 Projects + Case Normalization)
- **Conflict:** Legacy projects split between `portfolio_projects` + `landing_pages` (5 template versions) and `PortfolioModal` (for projects lacking full landing pages).
- **Recommendation:** **Build a deterministic read-only ETL script (`scripts/migrate-content.ts`) that extracts existing records, maps all 5 legacy template shapes into the 7 discriminated-union `ProjectSection` types, classifies projects into Tier 1 (`flagship` 8-stage) vs. Tier 2 (`showcase` 5-stage), and validates 100% of records against Zod 4 schemas into `src/lib/data/snapshots/`.** Retire `PortfolioModal` so all 15 cases have indexable `/projetos/[slug]` pages.
- **Alternatives Considered:**
  1. *Keep `PortfolioModal` + 5 Legacy Renderers:* Perpetuates template sprawl, duplicate code, and thin SEO for modal-only projects.
- **Trade-Offs, Costs & Risks:**
  - *Risk (`RISK-02`):* Legacy modal-only projects may lack rich *Challenge* or *Strategy* copy. Mitigated by Tier 2 `showcase` 5-stage structure (`01. Hero` → `02. Overview` → `05. Experience` → `07. Credits` → `08. Next Project`) and human editorial review (`Law #4`: zero invented metrics).
- **Approval Gate:** Owner review of Tier 1 vs. Tier 2 project classification and canonical career tenure (`10` vs `12+` years).

---

### ADR-09-10: Deployment, Staging & Rollback Strategy
- **Conflict:** Legacy deployment scripts span both Firebase (`firebase.json`) and Cloudflare (`wrangler.toml`, `open-next.config.ts`) and previously deployed directly to production.
- **Recommendation:** **Enforce Workflow 14's 2-Gate Staged Rollout:**
  1. Deploy `GHOST-PORTFOLIO-2.0` strictly to an **isolated Staging URL** (e.g., `staging.portfoliodanilo.com` or `*.vercel.app`) with `noindex` headers during QA.
  2. Execute all 15 Quality Gates (`QG-01`–`QG-15`) and visual regression checks (`375px`–`1920px`) on Staging.
  3. Require **Gate 14-B (`HUMAN_CONFIRMATION`)** before switching DNS for `portfoliodanilo.com`.
  4. **Rollback Plan:** Keep `PORTFOLIO-DANILO-FINAL` production deployment untouched during transition; DNS or Vercel instant-promote rollback restores the prior production build in `< 30 seconds` with zero database downtime.
- **Approval Gate:** Owner approval of staging domain/environment before Stage 1 infrastructure setup.

---

## Adição de tooling — 2026-12-08

### ADR-09-11: Orquestração de mudanças por skill canônica

- **Status:** `PROPOSED — implementação de tooling entregue em branch para revisão`.
- **Contexto:** O projeto já tem 19 perfis, PREVC e skills de domínio, mas precisa de
  um contrato único para entendimento, plano aprovado, delegação, execução,
  verificação e atualização de conhecimento. Comandos/contagens de alguns documentos
  divergem do estado material; repetir essas suposições produziria falsos gates.
- **Decisão proposta:** Usar `.agents/skills/project-2-0-orchestration/` como fonte
  editável, com núcleo conciso, referências por demanda, mapa verificável de agentes,
  templates e helpers Python. Reusar os perfis atuais em vez de criar um segundo
  conjunto. Normalizar o nome solicitado com ponto para o kebab-case válido.
- **Alternativas consideradas:**
  1. Três cópias completas: simples de copiar, mas sujeitas a divergência e duplicação.
  2. Apenas prompt longo: não oferece descoberta contextual, templates e validação.
  3. Um framework externo novo: acrescenta dependências e substitui contratos já existentes.
- **Consequências:** A skill exige plano aprovado para execução e evidências por gate;
  não certifica ferramentas inexistentes nem transforma leitura de perfil em subagente.
  Gates de runtime são aplicados conforme impacto, sem certificar o site por testes de tooling.
- **Compatibilidade:** Claude Code usa symlink da skill; `.codex/skills` usa symlink
  da pasta canônica. O arquivo MacOS Alias original foi preservado sem alterações em
  `.codex/skills.finder-alias`. O Codex atual também descobre `.agents/skills` nativamente.
- **Segurança:** Helpers não leem credenciais, não fazem instalação global e recusam
  colisões; adaptadores têm dry-run por padrão. Publicação, destruição e custo externo
  continuam dependentes de autorização específica.
- **Blueprint:** `docs/implementation/PROJECT-2-0-ORCHESTRATION.md`.
- **Validação:** `references/acceptance-tests.md` dentro da skill define comandos,
  fixtures e cenários funcionais; relatório desta entrega registra resultados reais.
- **Reversão:** Reverter a alteração revisada preservando diffs posteriores. A cópia
  do alias mantém a possibilidade de restaurar os bytes originais sem reconstrução.
- **Approval Gate:** A criação/materialização da skill foi solicitada pelo usuário;
  merge, publicação e alteração das decisões anteriores de runtime não estão incluídos.

### ADR-09-12: Reduced motion na Home e em Sobre

- **Status:** `ACCEPTED`, conforme o plano GHOST-RM-01, revisão 1, aprovado em 08/12/2026.
- **Contexto:** A regra CSS já desativava a rolagem suave sob `reduce`. O Ghost e o vídeo de Sobre ainda reagiam ao ponteiro e à rolagem. Na Home, ambos os vídeos mantinham a fonte e o autoplay desde a primeira renderização.
- **Decisão:** Compartilhar a leitura de `prefers-reduced-motion` por `useSyncExternalStore`, renderizando a versão estática durante a hidratação. Em `reduce`, preservar o Ghost e os seis momentos de Sobre em fluxo de leitura. Anexar fontes de vídeo somente após ação explícita. Em `no-preference`, manter a interação da Home e restaurar a abertura fixa de Sobre com os três arquivos versionados existentes.
- **Alternativas consideradas:** Uma media query sozinha não cancela loops em JavaScript nem adia a fonte dos vídeos. Montar os dois modos simultaneamente duplicaria a narrativa e complicaria a ordem de foco. A decisão permite as duas apresentações com uma única fonte de dados editoriais.
- **Consequências:** A experiência normal se ativa após a hidratação. A troca da preferência reaplica o layout de Sobre e preserva a posição editorial. O recorte horizontal por `clip` é restrito à página com a abertura de Sobre.
- **Blueprint:** [Política de movimento](../../.context/DESIGN-SYSTEM.md#53-motion-constraints--reduced-motion-mandate), [carregamento de mídia](../../.context/MEDIA-ARCHITECTURE.md#3-adaptive-video-pipeline-adaptivevideo) e [abertura de Sobre](../../public/sobre-images/sobre_scrollytelling_blueprint.md#comportamento-no-site).
- **Reversão:** Reverter os commits da revisão na branch, preservando os arquivos de mídia versionados.
