# 05 — CONTINUITY DECISIONS MATRIX

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Classification Taxonomy:**
> - `PRESERVE`: Keep exactly as-is in identity, behavior, and purpose.
> - `OPTIMIZE`: Keep the component/concept, improving technical quality, copy, or UX polish.
> - `REDESIGN`: Keep the functional slot, but transform its visual, narrative, or interaction design.
> - `REBUILD`: Re-implement cleanly under the new architecture while preserving the validated specification.
> - `REMOVE`: Eliminate from the public interface or codebase.
> - `ADD`: Introduce as a net-new capability or section requested by the owner.
> - `PENDING`: Open detail requiring minor verification during implementation planning.

---

## 1. Global Brand, Design System & Chrome

| ID | Element / Area | Current State (`VERIFIED`) | Classification | Approved Owner Decision & Rationale | Source |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `CD-01` | **Ghost Color Palette (`#040013`, `#0048FF`, `#4FE6FF`)** | Void Black canvas + Electric Blue + Cyan glow | `PRESERVE` | Untouchable core brand soul. Only `#0048FF` full-bleed strip is the Brand Strip; all other sections live in `#040013` dark atmosphere. | Block A1, A2 |
| `CD-02` | **Typography (`Manrope` + Monospace)** | `Manrope` display/body + technical monospace | `PRESERVE` | Keep `Manrope` as primary brand typography with fluid `clamp()` scaling. | Block A1 |
| `CD-03` | **Primary Language & Bilingual Support** | Mixed PT-BR prose with English CTAs/filters | `REDESIGN` | Default 100% to **Portuguese (`pt-BR`)** across all UI/CTAs/filters + **add PT/EN language switcher** in header. | Block A2, B2 |
| `CD-04` | **Floating Header Navigation** | Lean top pill bar | `OPTIMIZE` | Keep lean navigation (Home, Sobre, Portfolio, Contato — no `/lab` link) + integrate PT/EN switcher. | Block B1, I1 |
| `CD-05` | **Global Footer** | Dark `#040013`, Instagram, LinkedIn, Twitter, copyright | `OPTIMIZE` | Keep current dark background and all 3 social networks (Instagram, LinkedIn, Twitter) + **add Curriculum (CV) download link**. | Block B2 |
| `CD-06` | **Global Contact Section (Closing Block & `/contato`)** | Light grey `rgb(240, 240, 240)` with 2 competing emails | `REDESIGN` | Migrate to **Ghost dark atmosphere (`#040013`)**, unify email to `danilo@portfoliodanilo.com`, keep form/Turnstile, **add fast WhatsApp button** + CV download. | Block A2, GH1 |

---

## 2. Homepage (`/`)

| ID | Element / Area | Current State (`VERIFIED`) | Classification | Approved Owner Decision & Rationale | Source |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `CD-07` | **Hero 3D Luminescent Ghost** | Centered over *"Você não vê o design."*, moves with cursor/touch to reveal text | `PRESERVE` | Preserve exact centered placement and cursor/touch occlusion-reveal mechanics. Preserve phrase *"Você não vê o design. Mas ele vê você."* | Block A1, B1 |
| `CD-08` | **Hero CTA (`step inside`) & Opening Narrative** | English CTA `step inside` | `OPTIMIZE` | Translate CTA to Portuguese (`pt-BR` default, `en` via switcher) and refine immediate visual storytelling so visitors grasp who Danilo is from second one. | Block A1, B2 |
| `CD-09` | **Video Manifesto Section** | Full-bleed HTML5 video below Hero | `PRESERVE` | Keep existing section and placement. | Block F1 |
| `CD-10` | **Featured Projects (Bento Grid)** | Static order featured cards | `OPTIMIZE` | Driven by 3–5 projects flagged in Admin (`home_featured.enabled`), displayed in **randomized order** on load. | Block D2, F1 |
| `CD-11` | **2nd Visual Impact Video (Post-Bento)** | Does not exist | `ADD` | Add a **second high-impact visual video section** immediately after Featured Projects (Bento Grid), coexisting with the final Shader section. | Block F1, GH1 |
| `CD-12` | **Interactive Shader Section (3rd Canvas)** | `1425×650` WebGL shader before Brand Strip | `PRESERVE` | Keep existing section; coexists below the new 2nd Visual Impact Video. | Block F1, GH1 |
| `CD-13` | **Blue Brand Strip (*"marcas com as quais já trabalhei"*)** | `#0048FF` full-bleed strip with client logos | `PRESERVE` | Keep as the **only** section with `#0048FF` blue background. | Block A2 |

---

## 3. Sobre (`/sobre`)

| ID | Element / Area | Current State (`VERIFIED`) | Classification | Approved Owner Decision & Rationale | Source |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `CD-14` | **Biography & Editorial Copy** | Technical vertical curriculum style | `REDESIGN` | Evolve into a **personal, editorial narrative** with strong authorial voice. | Block A1, C1 |
| `CD-15` | **Career Tenure Fact (`FACT-01`)** | Live site says `12+ anos`; legacy docs say `10 anos` | `PRESERVE` | Canonical phrase confirmed: **`"mais de 12 anos de estrada"`**. Discard `10 anos` from legacy docs. | Block C3 |
| `CD-16` | **Owner Portrait Photography** | Casual hoodie portrait | `REDESIGN` | Evolve to an **atmospheric editorial photograph** aligned with the dark Ghost aesthetic (external photographic asset). | Block C2 |
| `CD-17` | **Scroll-Reactive 3D Ghost (`about-origin` ↔ `o-que-eu-faco`)** | Static transition between origin prose and pillars | `ADD` | Add **3D Ghost/luminescent glow reactive to scroll** connecting *"de onde vim"* (`about-origin`) and *"o que faço"* (`o-que-eu-faco`). | Block A1 |
| `CD-18` | **7 Competency Pillars (`o-que-eu-faco`)** | 7 equal-weight blue cards | `REDESIGN` | Keep all 7 pillars, but **redesign visual hierarchy** to establish clear primary vs. complementary emphasis. | Block C4 |
| `CD-19` | **Curriculum (CV) Download on `/sobre`** | Missing | `ADD` | Add CV download CTA at the end of the 7 competency pillars (in addition to global footer). | Block C5 |
| `CD-20` | **Portfolio Showcase on `/sobre`** | Static project grid | `REDESIGN` | Recreate with a **cinematographic, immersive visual navigation animation** rather than a static grid. | Block A1 |

---

## 4. Portfolio (`/portfolio`) & Project Cases (`/projects/[slug]`)

| ID | Element / Area | Current State (`VERIFIED`) | Classification | Approved Owner Decision & Rationale | Source |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `CD-21` | **Category Filter Bar (`/portfolio`)** | 4 English tabs (`ALL CASES`, `BRAND & CAMPAIGNS`, `VIDEOS & MOTIONS`, `WEBSITES & TECH`) | `REDESIGN` | Replace with **6 PT-BR filters** (+ EN translations): `TODOS OS CASES` · `CAMPANHAS` · `BRANDING & PACKINGS` · `VIDEOS & MOTIONS` · `INTELIGÊNCIA ARTIFICIAL` · `WEBSITES & TECH`. | Block D1 |
| `CD-22` | **Card Category Badge Binding** | All 15 cards display `BRAND & CAMPAIGNS` | `OPTIMIZE` | Fix data mapping so each of the 15 projects displays its true category tag. | Block D1 |
| `CD-23` | **Portfolio Featured Highlights & Ordering** | Flat 15-card grid | `ADD / OPTIMIZE` | Highlight **3–5 featured projects** selected in Admin (`featured_on_portfolio`) with **randomized card ordering**. | Block D2 |
| `CD-24` | **Card Semantics & Metadata Visibility** | `<button>` cards; hover-only metadata | `OPTIMIZE` | Use semantic `<a href="/projects/[slug]">` links. Show full metadata on **hover (desktop)** and add a **compact summary tag in the card footer on mobile**. | Block D2 |
| `CD-25` | **Case Study Narrative Architecture (`/projects/[slug]`)** | Short freeform text + media embeds | `REDESIGN` | Evolve to a **guided editorial structure** (*Desafio → Papel & Direção → Criação/Execução → Entrega*) using ALPA V3 blocks. | Block E1 |
| `CD-26` | **Case Study Video Autoplay Behavior** | 3 YouTube iframes with simultaneous `autoplay=1` | `OPTIMIZE` | Disable simultaneous autoplay across multiple video embeds on the same case page. | Block E1 |
| `CD-27` | **Case Study Footer Navigation** | Dead-end before contact section | `ADD` | Add **"Próximo Case / Projetos Relacionados"** navigation block at the bottom of every case study. | Block E1 |
| `CD-28` | **Secondary Email (`dannovaisv@gmail.com`)** | Displayed alongside `danilo@portfoliodanilo.com` on `/contato` | `REMOVE` | Remove from public UI; keep only **`danilo@portfoliodanilo.com`**. | Block GH1 |

---

## 5. Admin CMS (`/admin/*`)

| ID | Element / Area | Current State (`DOCUMENTED`) | Classification | Approved Owner Decision & Rationale | Source |
| :--- | :--- | :--- | :---: | :--- | :--- |
| `CD-29` | **10-Module Admin CMS Architecture** | Documented in `.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/` | `REBUILD / ADAPT` | Follow the existing 10-module specification (`login`, `protected-layout`, `dashboard`, `trabalhos`, `tags`, `midia`, `landing-pages` ALPA V3, `settings`, `copy-agent`, `scene-generator`), updated for the 6 categories, randomized featured flags, bilingual fields, and rotated credentials. | Block D2, E1, I2 |
