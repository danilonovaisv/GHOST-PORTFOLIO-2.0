# 10 — DISCOVERY SIGNOFF & HUMAN APPROVAL GATE

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Gate Status:** `APPROVED_FOR_IMPLEMENTATION` (Approved by Owner Danilo Novais on 2026-11-24)  
> **Governance Guarantee:** Zero production resources (`https://portfoliodanilo.com`), zero legacy repo files (`PORTFOLIO-DANILO-FINAL`), and zero runtime source files (`src/`, `package.json`) were modified during this discovery mission.

---

## 1. Executive Summary of the Discovery & Continuity Mission

Through a live multi-viewport Playwright audit (`1440px`, `768px`, `390px`), an `/impeccable` + `/design-taste-frontend` review-only critique, and a 9-block strategic interview with portfolio owner **Danilo Novais**, the exact boundary between **brand continuity** and **2.0 evolution** has been established:

1. **What Remains Untouchable (The Soul of the Brand):**
   - Ghost Design palette (`#040013` Void Black, `#0048FF` Electric Blue, `#4FE6FF` Cyan glow), `Manrope` typography, dark atmospheric immersion, and the **3D luminescent Ghost centered on the Hero over *"Você não vê o design."*** that moves with mouse cursor or screen touch to reveal *"Você não vê o design. Mas ele vê você."*
   - Existing Home section cadence (Hero → Video Manifesto → Portfolio Showcase / Featured Bento Grid → Interactive Shader → `#0048FF` Brand Strip).
   - Lean top navigation bar, dark footer with Instagram/LinkedIn/Twitter, and the 10-module Admin CMS architecture defined in [`.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN).

2. **What Evolves in `GHOST-PORTFOLIO-2.0`:**
   - **Language & Global Cohesion:** 100% Portuguese (`pt-BR`) default across all CTAs (translating `step inside`) and filters, with a **PT/EN language switcher** in the header.
   - **Atmospheric Closure & Conversion:** Migrate all Contact sections from light grey (`rgb(240, 240, 240)`) to the dark Ghost atmosphere (`#040013`), leaving only the Brand Strip in blue (`#0048FF`). Unify public email to **`danilo@portfoliodanilo.com`**, add a **fast WhatsApp action button**, and add **Curriculum (CV) download links** in the global footer and at the end of the 7 competency pillars on `/sobre`.
   - **Home (`/`):** Add a **2nd Visual Impact Video** immediately after Featured Projects (Bento Grid), coexisting with the final Shader section. Featured projects (3–5 selected in Admin) display in **randomized order**.
   - **Sobre (`/sobre`):** Evolve biography into a **personal editorial narrative** (`"mais de 12 anos de estrada"`); upgrade portrait to an **atmospheric Ghost editorial photograph**; add a **scroll-reactive 3D Ghost/glow animation** connecting `about-origin` (*"de onde vim"*) and `o-que-eu-faco` (*"o que faço"*); redesign the visual hierarchy of the **7 competency pillars**; rebuild the **Portfolio Showcase** with a cinematographic, immersive animation.
   - **Portfolio (`/portfolio`):** Expand to **6 filters** (`TODOS OS CASES`, `CAMPANHAS`, `BRANDING & PACKINGS`, `VIDEOS & MOTIONS`, `INTELIGÊNCIA ARTIFICIAL`, `WEBSITES & TECH`); fix the category badge bug on all 15 cards; visually highlight **3–5 Admin-selected featured projects in randomized order**; use semantic `<a href>` links with desktop hover metadata and a **compact summary tag in the card footer on mobile**.
   - **Case Studies (`/projects/[slug]`):** Evolve to a **guided editorial narrative structure** (*Desafio → Papel & Direção → Criação/Execução → Entrega/Impacto*); remove simultaneous `autoplay=1` across multiple videos; add **"Próximo Case / Projetos Relacionados"** navigation at the bottom.

---

## 2. Consolidated Continuity Matrix (Quick Reference)

| Action | Elements |
| :--- | :--- |
| **`PRESERVE`** | `#040013` / `#0048FF` / `#4FE6FF` palette; `Manrope` typography; Hero 3D Ghost cursor/touch occlusion over *"Você não vê o design."*; tagline *"Você não vê o design. Mas ele vê você."*; Video Manifesto; 3rd Canvas Shader; `#0048FF` Brand Strip; `"mais de 12 anos de estrada"`; dark footer + IG/LinkedIn/Twitter. |
| **`OPTIMIZE`** | Lean header + PT/EN switcher; translate Hero CTA (`step inside`) to PT-BR; fix category tag bug on all 15 portfolio cards; semantic `<a href>` project cards; desktop hover metadata + mobile compact footer tag; disable simultaneous multi-video autoplay on case pages; unify public email to `danilo@portfoliodanilo.com`. |
| **`REDESIGN`** | 100% PT-BR primary language with EN toggle; Contact section migrated from light grey to dark Ghost `#040013`; `/sobre` editorial biography; `/sobre` atmospheric Ghost portrait; `/sobre` 7 competency pillars visual hierarchy; `/sobre` cinematographic Portfolio Showcase; `/portfolio` 6-category filter bar; `/projects/[slug]` guided editorial case structure. |
| **`REBUILD`** | 10-module `/admin` CMS per `.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/` with rotated secrets, 6 categories, bilingual fields, and featured toggles. |
| **`ADD`** | PT/EN header switcher; CV download link (Footer + `/sobre` after 7 pillars); fast WhatsApp button in Contact; 2nd Visual Impact Video on Home (after Bento Grid); scroll-reactive 3D Ghost/glow between `about-origin` and `o-que-eu-faco` on `/sobre`; 3–5 Admin-selected randomized featured highlights on Home and `/portfolio`; "Próximo Case / Projetos Relacionados" on `/projects/[slug]`. |
| **`REMOVE`** | Light-grey (`rgb(240, 240, 240)`) contact background; secondary email `dannovaisv@gmail.com` from public UI; simultaneous multi-iframe `autoplay=1`; unapproved `/lab` top-level nav item. |

---

## 3. Complete Deliverables Index (`docs/discovery/`)

1. [`01-CURRENT-PORTFOLIO-AUDIT.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/01-CURRENT-PORTFOLIO-AUDIT.md)
2. [`02-VISUAL-BASELINE.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/02-VISUAL-BASELINE.md)
3. [`03-UX-AND-FUNCTIONAL-BASELINE.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/03-UX-AND-FUNCTIONAL-BASELINE.md)
4. [`04-OWNER-INTERVIEW.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/04-OWNER-INTERVIEW.md)
5. [`05-CONTINUITY-DECISIONS.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/05-CONTINUITY-DECISIONS.md)
6. [`06-CHANGE-OPPORTUNITIES.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/06-CHANGE-OPPORTUNITIES.md)
7. [`07-ROUTE-AND-COMPONENT-MAPPING.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/07-ROUTE-AND-COMPONENT-MAPPING.md)
8. [`08-PORTFOLIO-2.0-REQUIREMENTS.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/08-PORTFOLIO-2.0-REQUIREMENTS.md)
9. [`09-OPEN-QUESTIONS.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/09-OPEN-QUESTIONS.md)
10. [`10-DISCOVERY-SIGNOFF.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/docs/discovery/10-DISCOVERY-SIGNOFF.md)

---

## 4. Explicit Owner Approval Gate (`APPROVED_FOR_IMPLEMENTATION`)

Owner signoff recorded on **2026-11-24**:

- [x] **Approve Discovery & Continuity Baseline (`01`–`10` in `docs/discovery/`)** (`APPROVED_FOR_IMPLEMENTATION` — Confirmed by Danilo Novais)
