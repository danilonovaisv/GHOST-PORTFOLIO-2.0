# 08 — GHOST PORTFOLIO 2.0 REQUIREMENTS SPECIFICATION

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Authority:** Derived exclusively from Owner-Confirmed Interview Decisions (`04-OWNER-INTERVIEW.md`) and Live Baseline Verification (`01-CURRENT-PORTFOLIO-AUDIT.md`).

---

## 1. Visual & Brand Identity Requirements (`REQ-VIS`)

- **`REQ-VIS-01` (Palette Intact):** Maintain `#040013` (Void Black) as the primary dark atmosphere, `#0048FF` (Brand Electric Blue) as primary accent, and `#4FE6FF` (Spectral Cyan) for 3D/glow highlights.
- **`REQ-VIS-02` (Exclusive Blue Strip):** Only the Brand Strip (*"marcas com as quais já trabalhei"*) uses `#0048FF` as a full-bleed section background.
- **`REQ-VIS-03` (Dark Contact Migration):** Eliminate the light-grey (`rgb(240, 240, 240)`) contact background across the entire site (`/`, `/sobre`, `/projects/[slug]`, `/contato`) and migrate all contact sections to the dark Ghost atmosphere (`#040013`).
- **`REQ-VIS-04` (Typography):** Preserve `Manrope` as the primary brand and UI font family (paired with technical monospace for tags/indexes) with fluid `clamp()` sizing.
- **`REQ-VIS-05` (Editorial Portrait on `/sobre`):** Replace the casual hoodie photo on `/sobre` with an atmospheric, Ghost-lit editorial photograph that conveys executive Creative Direction authority.

---

## 2. Language & Localization Requirements (`REQ-I18N`)

- **`REQ-I18N-01` (100% PT-BR Default):** The entire public site must render 100% in Brazilian Portuguese (`pt-BR`) by default — including the Hero CTA (translating `step inside`), portfolio filter tabs, case study labels, and navigation.
- **`REQ-I18N-02` (Hero Tagline Preservation):** Preserve the canonical Portuguese tagline on the Hero: *"Você não vê o design. Mas ele vê você."*
- **`REQ-I18N-03` (PT/EN Language Switcher):** Add a clean `PT | EN` language switcher in the header navigation allowing international visitors to switch the experience to English (`en`).

---

## 3. Global Navigation, Footer & Conversion Requirements (`REQ-CONV`)

- **`REQ-CONV-01` (Lean Header):** Keep the top navigation bar lean (4–5 links: Home, Sobre, Portfolio, Contato + PT/EN switcher). Do not add standalone `/lab` or secondary menu clutter.
- **`REQ-CONV-02` (Global Footer):** Preserve the current dark footer color (`#040013`) and all three current social networks (**Instagram, LinkedIn, Twitter/X**), and **add a direct Curriculum (CV) download link**.
- **`REQ-CONV-03` (Dual CV Download Placement):** Provide the Curriculum (CV) download link in two locations:
  1. Global Footer (all pages).
  2. Page `/sobre` — positioned at the end of the 7 competency pillars.
- **`REQ-CONV-04` (Canonical Public Email):** Display only **`danilo@portfoliodanilo.com`** across `/contato` and contact blocks. Remove `dannovaisv@gmail.com` from public interfaces.
- **`REQ-CONV-05` (Fast WhatsApp Action):** Add a direct WhatsApp quick-contact button alongside the existing contact form (Cloudflare Turnstile protected) and social links.

---

## 4. Homepage (`/`) Functional & Storytelling Requirements (`REQ-HOME`)

- **`REQ-HOME-01` (3D Ghost Hero Occlusion & Reveal):** The luminescent 3D Ghost must remain centered directly over the middle of the phrase *"Você não vê o design."* and move reactively with the mouse cursor (desktop) or screen touch (mobile/tablet) to reveal the remaining text beneath it.
- **`REQ-HOME-02` (Immediate Narrative Clarity):** Refine the Hero and immediate opening scroll so the visitor understands Danilo's positioning and multidisciplinary breadth from the first second without having to read long blocks of text.
- **`REQ-HOME-03` (Preserve Core Home Sections):** Keep the existing Home section sequence intact: Hero 3D Ghost → Video Manifesto → Portfolio Showcase / Featured Projects (Bento Grid) → Interactive Shader Section → Blue Brand Strip → Dark Contact Section.
- **`REQ-HOME-04` (Admin-Driven Randomized Featured Projects):** The Featured Projects (Bento Grid) on the Home must display 3–5 flagship projects selected in the Admin (`home_featured.enabled`), with their card display order **randomized** across visits.
- **`REQ-HOME-05` (2nd Visual Impact Video):** Insert a **second high-impact visual video section** immediately after Featured Projects (Bento Grid), coexisting above the final Interactive Shader section.

---

## 5. Page SOBRE (`/sobre`) Requirements (`REQ-ABOUT`)

- **`REQ-ABOUT-01` (Personal Editorial Narrative):** Rewrite the `/sobre` biography from a technical list into a personal, authorial, editorial narrative.
- **`REQ-ABOUT-02` (Canonical Career Tenure):** Communicate career tenure consistently as **`"mais de 12 anos de estrada"`** (`12+ anos`).
- **`REQ-ABOUT-03` (Scroll-Reactive 3D Ghost Bridge):** Add a scroll-reactive 3D Ghost / luminescent glow animation that follows user scroll movement between `about-origin` (*"de onde vim"*) and `o-que-eu-faco` (*"o que faço"*), creating a visual narrative link between origin and practice.
- **`REQ-ABOUT-04` (7 Competency Pillars with Visual Hierarchy):** Retain all 7 competency pillars in `o-que-eu-faco`, but redesign their visual hierarchy to differentiate core executive strengths from complementary capabilities (eliminating flat cognitive overload). Place the CV download CTA at the end of this section.
- **`REQ-ABOUT-05` (Cinematographic Portfolio Showcase):** Rebuild the `/sobre` Portfolio Showcase section with an immersive, cinematographic visual navigation animation replacing the static grid.

---

## 6. Page PORTFOLIO (`/portfolio`) Requirements (`REQ-PORT`)

- **`REQ-PORT-01` (6-Category Filter Taxonomy):** Implement the following 6 filter tabs in PT-BR (with EN translations when switched):
  1. `TODOS OS CASES`
  2. `CAMPANHAS`
  3. `BRANDING & PACKINGS`
  4. `VIDEOS & MOTIONS`
  5. `INTELIGÊNCIA ARTIFICIAL`
  6. `WEBSITES & TECH`
- **`REQ-PORT-02` (Fix Per-Card Category Tag Bug):** Ensure every project card renders its true category badge instead of defaulting all 15 cards to `BRAND & CAMPAIGNS`.
- **`REQ-PORT-03` (Visual Highlight for 3–5 Admin-Selected Projects with Random Order):** Create visual emphasis for 3–5 featured projects flagged in the Admin (`featured_on_portfolio`), randomizing the order of the highlighted cards.
- **`REQ-PORT-04` (Card Metadata Visibility — Desktop vs. Mobile):**
  - **Desktop:** Display full card metadata only on **hover**.
  - **Mobile / Touch:** Display a **compact summary tag in the footer of the card** so mobile users always have scannable context.
- **`REQ-PORT-05` (Semantic Anchor Links):** Render all project cards as native `<a href="/projects/[slug]">` elements (supporting `Cmd+Click`, middle-click, and SEO crawling).

---

## 7. Project Case Studies (`/projects/[slug]`) Requirements (`REQ-CASE`)

- **`REQ-CASE-01` (Guided Editorial Narrative Structure):** Evolve project case pages from short freeform descriptions into a guided, flexible editorial flow (*Contexto/Desafio → Papel & Direção → Criação/Execução → Entrega/Impacto*) built on ALPA V3 blocks.
- **`REQ-CASE-02` (No Simultaneous Video Autoplay):** Prevent multiple YouTube/video iframes on the same case page from autoplaying simultaneously (`autoplay=1` collision fix).
- **`REQ-CASE-03` (Next Case / Related Projects Navigation):** Add a **"Próximo Case / Projetos Relacionados"** navigation block at the bottom of every case study page before the dark Contact section.

---

## 8. Admin CMS (`/admin/*`) Requirements (`REQ-ADMIN`)

- **`REQ-ADMIN-01` (Canonical `04-ADMIN` Adherence):** Follow the 10-module architecture documented in [`.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN) (`auth-login`, `protected-layout`, `dashboard`, `trabalhos`, `tags`, `midia`, `landing-pages` ALPA V3, `settings-config`, `copy-agent`, `scene-generator`).
- **`REQ-ADMIN-02` (Featured Toggles & 6 Categories):** Ensure `/admin/trabalhos` and `/admin/tags` manage the 6 canonical categories and the `featured_on_home` / `featured_on_portfolio` toggles that feed the 3–5 randomized highlights.
- **`REQ-ADMIN-03` (Credential Hygiene):** Never commit plaintext master passwords to source or `wrangler.toml`; manage all admin secrets strictly via environment variables and encrypted `admin_tokens`.
