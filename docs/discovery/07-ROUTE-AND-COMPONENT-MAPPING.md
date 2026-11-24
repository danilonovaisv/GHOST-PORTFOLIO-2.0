# 07 — ROUTE AND COMPONENT MAPPING (CURRENT → GHOST PORTFOLIO 2.0)

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Scope:** Traceable mapping between live routes/components (`https://portfoliodanilo.com`), legacy blueprints (`.context/OLD-DOCS-PORTFOLIO-PAGES/`), and the approved `GHOST-PORTFOLIO-2.0` target architecture.

---

## 1. Public Route Mapping

| Current Live Route (`VERIFIED`) | Legacy Blueprint Reference (`DOCUMENTED`) | Target 2.0 Route | Continuity Action | Key Evolution in 2.0 |
| :--- | :--- | :--- | :---: | :--- |
| `/` | `01-HOME/` | `/` | `PRESERVE + OPTIMIZE + ADD` | Keep 3D Ghost Hero (occlusion/reveal) + translate CTA to PT-BR; keep Video Manifesto; randomize 3–5 Admin-flagged Featured Projects; **add 2nd Visual Impact Video after Bento Grid**; keep 3rd Canvas Shader; keep `#0048FF` Brand Strip; migrate Contact block to `#040013`. |
| `/sobre` | `02-SOBRE/` | `/sobre` | `REDESIGN + ADD` | Editorial biography (`"mais de 12 anos de estrada"`); atmospheric Ghost portrait; **add scroll-reactive 3D Ghost/glow between `about-origin` and `o-que-eu-faco`**; redesign visual hierarchy of the 7 competency pillars + **add CV download CTA at the end of pillars**; **rebuild Portfolio Showcase as cinematographic animation**; dark `#040013` Contact block. |
| `/portfolio` | `03-PORTFOLIO/` | `/portfolio` | `REDESIGN + OPTIMIZE` | Expand to **6 filters** (`TODOS OS CASES`, `CAMPANHAS`, `BRANDING & PACKINGS`, `VIDEOS & MOTIONS`, `INTELIGÊNCIA ARTIFICIAL`, `WEBSITES & TECH`); fix category tag binding on all 15 cards; **highlight 3–5 Admin-featured projects in randomized order**; semantic `<a href>` cards; hover metadata on desktop + compact footer tag on mobile. |
| `/projects/[slug]` | `04-ADMIN/landing-pages.md` (ALPA V3) | `/projects/[slug]` *(with `/projetos/[slug]` alias/redirect support)* | `REDESIGN + OPTIMIZE + ADD` | Evolve to **guided editorial case structure** (*Desafio → Papel & Direção → Criação/Execução → Entrega*); disable simultaneous `autoplay=1` on multiple video embeds; **add "Próximo Case / Projetos Relacionados" bottom navigation**; dark `#040013` Contact block. |
| `/contato` | `05-CONTATO/` | `/contato` | `REDESIGN + ADD` | Migrate from light grey (`rgb(240,240,240)`) to **dark Ghost atmosphere (`#040013`)**; unify canonical email to **`danilo@portfoliodanilo.com`**; keep form + Turnstile; **add fast WhatsApp button** + CV download link. |
| `/privacidade` | `05-CONTATO/` / Legal | `/privacidade` | `PRESERVE + OPTIMIZE` | Preserve PT-BR privacy policy (`© 2026 DANILO NOVAIS VILELA`) + provide EN toggle support via language switcher. |
| *(None — proposed in early docs)* | `.context/INFORMATION-ARCHITECTURE.md` (`/lab`) | *(Not created as standalone route)* | `DISCARD ROUTE` | Owner decided in Block I1 to **keep navigation lean** and house AI/Creative Tech work under the new `INTELIGÊNCIA ARTIFICIAL` and `WEBSITES & TECH` filters in `/portfolio`. |

---

## 2. Admin CMS Route Mapping (`04-ADMIN` Canonical Specification)

Per Owner Block I2 (*"Seguir o que ja existe descrito no `.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN`"*), all 10 Admin modules are preserved in structure and adapted to support the new 2.0 features:

| Module Order | Admin Route (`DOCUMENTED`) | Blueprint File | Target 2.0 Role & Required Enhancements |
| :---: | :--- | :--- | :--- |
| **1** | `/admin/login`, `/admin/reset-password`, `/auth/callback` | `04-ADMIN/auth-login.md` | Edge-native session + Supabase Auth fallback + Cloudflare Turnstile. **Security Fix:** Remove hardcoded passwords (`Ghost2026Admin!`, `DaniloNovaisAdmin2026`) from repo/docs and use env/secret store. |
| **2** | `/admin/(protected)/*` | `04-ADMIN/protected-layout.md` | `AdminShellNoSSR` + `AdminShell` (Desktop Sidebar + Mobile Sheet), `noindex, nofollow`. |
| **3** | `/admin` | `04-ADMIN/dashboard.md` | 4 `StatCard` metrics (Total Projects, Total Tags, Featured on Home, Featured on Portfolio) + quick filter links. |
| **4** | `/admin/trabalhos`, `/new`, `/[id]` | `04-ADMIN/trabalhos.md` | `ProjectsTable` + `ProjectForm` with `toggleFeaturedOnHome` and `toggleFeaturedOnPortfolio` (driving the 3–5 randomized highlights), 6 updated primary categories, R2 `AssetPicker`, and bilingual PT/EN fields. |
| **5** | `/admin/tags` | `04-ADMIN/tags.md` | CRUD for `category`, `discipline`, `industry` tags, seeded with the 6 new canonical portfolio categories. |
| **6** | `/admin/midia` | `04-ADMIN/midia.md` | `AssetGallery` + `AssetForm` (`site-assets`, `portfolio-media` R2 buckets), including management of the **2nd Home Visual Impact Video**, **Atmospheric `/sobre` Portrait**, and **Curriculum (CV) PDF asset**. |
| **7** | `/admin/landing-pages`, `/new`, `/[id]` | `04-ADMIN/landing-pages.md` | `BlockEditorV3` (ALPA V3 10 block types) upgraded with **Guided Editorial Case Study presets** (*Desafio → Papel & Direção → Execução → Entrega*) and single-autoplay video validation. |
| **8** | `/admin/settings` (`/admin/config`) | `04-ADMIN/settings-config.md` | Health checks (Supabase, OpenAI, R2, D1), `admin_tokens` CRUD, `admin_users` role sync. |
| **9** | `/admin/copy-agent` | `04-ADMIN/copy-agent.md` | OpenAI `gpt-4o` copy generator updated to assist with the Guided Editorial Case Study structure in PT-BR and EN. |
| **10** | `/admin/scene-generator` | `04-ADMIN/scene-generator.md` | OpenAI DALL-E 3 multi-ratio visual variation generator saving directly to R2. |

---

## 3. Component-Level Transformation Map

| Component Area | Current Live Implementation | Target 2.0 Component Contract |
| :--- | :--- | :--- |
| **Header & Switcher** | `FloatingHeader` (4 links, no i18n) | `FloatingHeader` (4–5 lean links + `LocaleSwitcher` `PT` / `EN`) |
| **Hero 3D Canvas** | `HeroGhostCanvas` + *"Você não vê o design."* + `step inside` | `HeroGhostCanvas` (preserved cursor/touch occlusion over *"Você não vê o design."*) + localized PT/EN CTA |
| **Home Post-Bento Video** | *(Non-existent)* | `HomeImpactVideoSection` (2nd full-bleed viewport-gated R2 video placed between `FeaturedProjectsBento` and `InteractiveShaderSection`) |
| **Sobre Origin → Pillars Bridge** | Static vertical section boundary | `AboutScrollReactiveGhost` (3D Ghost/glow following user scroll from `about-origin` to `o-que-eu-faco`) |
| **Sobre 7 Competency Pillars** | 7 equal-weight `#0048FF` cards | `CompetencyHierarchyGrid` (7 pillars with tiered visual weight: flagship vs. complementary + bottom `CurriculumDownloadCTA`) |
| **Sobre Portfolio Showcase** | Static project grid | `CinematicPortfolioShowcase` (immersive motion-driven visual showcase) |
| **Portfolio Filter & Grid** | 4 English tabs + `<button>` cards with broken badge | `PortfolioFilterBar` (6 localized filters) + `FeaturedRandomizedRow` (3–5 Admin highlights) + `ProjectCardLink` (`<a href>`, hover metadata on desktop, compact footer tag on mobile) |
| **Case Study Page** | Freeform text + multi-autoplay iframes | `GuidedCaseStudyLayout` (ALPA V3 editorial stages + single-active media controller + `NextCaseNavigation`) |
| **Contact Section & Footer** | Light grey `rgb(240,240,240)` + 2 emails | `DarkGhostContactSection` (`#040013`, `danilo@portfoliodanilo.com`, form + Turnstile, `WhatsAppQuickButton`, `CurriculumDownloadCTA`) |
