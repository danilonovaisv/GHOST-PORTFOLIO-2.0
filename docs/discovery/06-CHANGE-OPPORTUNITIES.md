# 06 — CHANGE OPPORTUNITIES & PRIORITIZATION MATRIX

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Scope:** Prioritized Roadmap of Owner-Approved Evolutions (Impact, Complexity, Risk & Priority)

---

## 1. Change Opportunities Matrix

| ID | Opportunity | Route / Scope | UX & Brand Impact | Technical Complexity | Risk Level | Priority |
| :--- | :--- | :--- | :--- | :--- | :--- | :---: |
| `OPP-01` | **Migrate Contact Section from Light Grey (`rgb(240,240,240)`) to Dark Ghost Atmosphere (`#040013`)** | Global (`/`, `/sobre`, `/projects/[slug]`, `/contato`) | **Very High** — Eliminates the jarring visual rupture at the end of every page and preserves dark atmospheric immersion. | Low (CSS / Token alignment + contrast check on inputs/Turnstile) | Low | **P0** |
| `OPP-02` | **Unify Canonical Public Email (`danilo@portfoliodanilo.com`) & Add Fast WhatsApp CTA + CV Download** | Global Footer, `/sobre`, `/contato` | **Very High** — Removes conversion ambiguity (`dannovaisv@gmail.com`) and unlocks direct C-level/recruiter contact + instant CV access. | Low | Low | **P0** |
| `OPP-03` | **100% PT-BR Primary Language + PT/EN Header Language Switcher** | Global Chrome & All Public Routes | **Very High** — Fixes mixed-language drift (`step inside`, `ALL CASES`) while serving both Brazilian and international markets cleanly. | Medium (i18n dictionary / route or cookie locale + bilingual DB fields) | Medium | **P0** |
| `OPP-04` | **New 6-Filter Portfolio Taxonomy & Fix Category Badge Bug on All 15 Cards** | `/portfolio` & `/admin/tags`, `/admin/trabalhos` | **Very High** — Highlights Danilo's true multidisciplinary reach (`CAMPANHAS`, `BRANDING & PACKINGS`, `VIDEOS & MOTIONS`, `INTELIGÊNCIA ARTIFICIAL`, `WEBSITES & TECH`). | Low–Medium (Data migration for 15 projects + filter bar update) | Low | **P0** |
| `OPP-05` | **Admin-Driven 3–5 Featured Projects with Randomized Order + Semantic `<a>` Cards & Mobile Footer Tags** | `/`, `/portfolio`, `/admin/trabalhos` | **High** — Creates clear flagship hierarchy, fresh discovery on each visit, native `Cmd+Click` SEO links, and mobile scannability. | Medium (SSR/CSR hydration-safe shuffle + card markup refactor) | Low | **P1** |
| `OPP-06` | **Guided Editorial Case Study Narrative + Disable Multi-Iframe Autoplay + "Próximo Case" Navigation** | `/projects/[slug]` & `/admin/landing-pages` | **Very High** — Transforms short media dumps into executive case studies (*Desafio → Papel → Execução → Entrega*), stops audio collision, and prevents dead-end exits. | Medium (ALPA V3 preset refinement + iframe guard + next-case resolver) | Low | **P1** |
| `OPP-07` | **Add 2nd Visual Impact Video on Home (Post-Bento Grid, Coexisting with Final Shader)** | `/` (Home) | **High** — Sustains visual momentum in the second half of the Homepage before the Blue Brand Strip. | Low–Medium (Viewport-gated HTML5 video with R2 asset + poster) | Low | **P1** |
| `OPP-08` | **Scroll-Reactive 3D Ghost/Glow Connecting `about-origin` ↔ `o-que-eu-faco` on `/sobre`** | `/sobre` | **High** — Creates a signature narrative bridge between *"de onde vim"* and *"o que faço"*. | High (R3F / GSAP ScrollTrigger choreography + mobile GPU fallback) | Medium (GPU budget) | **P1** |
| `OPP-09` | **Cinematographic Portfolio Showcase on `/sobre`** | `/sobre` | **High** — Replaces static grid with an immersive visual navigation showcase. | Medium–High (GSAP / Lenis / WebGL or smooth motion carousel) | Medium | **P1** |
| `OPP-10` | **Editorial Biography Rewrite, Atmospheric Ghost Portrait & 7-Pillar Visual Hierarchy on `/sobre`** | `/sobre` | **High** — Elevates executive positioning from a technical list to an authorial leadership narrative and solves cognitive overload across the 7 pillars. | Low (Code) / Medium (Editorial copy + external photo shoot asset) | Low | **P1** |

---

## 2. Guardrails & Risk Mitigation

1. **Hydration Safety for Randomized Featured Cards (`OPP-05`):**
   - Randomizing the 3–5 featured projects must either happen in a dynamic Server Component request or inside a deterministic post-hydration/seed pass so React 19 does not throw hydration mismatch warnings.
2. **GPU & Mobile Performance Budget (`OPP-07`, `OPP-08`, `OPP-09`):**
   - Home already hosts 3 `<canvas>` instances (`VERIFIED`). Adding the 2nd Visual Impact Video on Home and the scroll-reactive 3D Ghost on `/sobre` requires strict `IntersectionObserver` viewport gating (`play()` only in viewport, `pause()` when offscreen) and `prefers-reduced-motion` compliance.
3. **Bilingual Content Fallback (`OPP-03`):**
   - Until all 15 database project records have complete English translations populated in the Admin CMS, the EN locale switcher must gracefully fall back to `pt-BR` fields for untranslated body blocks rather than rendering empty sections.
