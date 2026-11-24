# 03 — UX AND FUNCTIONAL BASELINE

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Scope:** Navigation, Section Flows, Interactive Mechanics, Media Handling, Conversion & Admin CMS Baseline

---

## 1. Navigation & Global Chrome (`VERIFIED`)

| Component | Current Live Behavior (`VERIFIED`) | Target 2.0 UX Baseline (Owner Confirmed) |
| :--- | :--- | :--- |
| **Header Navigation** | Floating lean pill bar with links to Home, Sobre, Portfolio, Contato. No language switcher. | **OPTIMIZE:** Keep lean bar (4–5 essential links, no `/lab` bloat) + **add PT/EN language switcher** (default `pt-BR`). |
| **Footer** | Dark Ghost background (`#040013`), social links (Instagram, LinkedIn, Twitter/X), copyright `© 2026 DANILO NOVAIS VILELA`. | **OPTIMIZE:** Preserve current dark color and all 3 social networks (Instagram, LinkedIn, Twitter) + **add direct Curriculum (CV) PDF download link**. |
| **Language System** | Hybrid unswitched mix (English CTAs/filters like `step inside`, `ALL CASES`, `BRAND & CAMPAIGNS` mixed with PT-BR headers and body copy). | **REDESIGN:** 100% Portuguese (`pt-BR`) by default across all UI, CTAs, and filters, with an explicit toggle to switch the page to English (`en`). |

---

## 2. Page-by-Page Functional Baseline

### 2.1 Home (`/`)
- **Current Section Flow (`VERIFIED`):**
  1. **Hero 3D Ghost:** Interactive WebGL canvas (`1440×900`) occluding/revealing *"Você não vê o design. Mas ele vê você."* + CTA `step inside`.
  2. **Video Manifesto:** HTML5 video with `preload="metadata"` and SVG gradient poster.
  3. **Portfolio Showcase / Marquee:** Canvas marquee (`1718×77`) + showcase framing.
  4. **Featured Projects (Bento Grid):** Highlighted project cards linking to `/projects/[slug]`.
  5. **Interactive Shader Section:** Third WebGL `<canvas>` (`1425×650`).
  6. **Brand Strip:** Blue (`#0048FF`) marquee/grid of client logos (*"marcas com as quais já trabalhei"*).
  7. **Contact Closing Section:** Currently light grey (`rgb(240, 240, 240)`).
- **Approved 2.0 Functional Evolutions:**
  - Translate Hero CTA `step inside` to Portuguese while keeping the Ghost 3D occlusion/reveal mechanics intact.
  - Featured Projects dynamically driven by Admin selection (3–5 flagship projects) with **randomized card order** on load.
  - **Insert a 2nd Visual Impact Video** immediately after Featured Projects (Bento Grid), coexisting with the final Shader section before the Blue Brand Strip.
  - Migrate the closing Contact section to the dark Ghost atmosphere (`#040013`).

### 2.2 Sobre (`/sobre`)
- **Current Functional Flow (`VERIFIED`):**
  1. Hero Intro + Portrait (`"mais de 12 anos de estrada"`).
  2. `about-origin` (trajectory prose).
  3. `o-que-eu-faco` (7 blue competency pillars).
  4. `portfolio-showcase` (static project grid).
  5. Contact section (light grey).
- **Approved 2.0 Functional Evolutions:**
  - Rewrite biography into a **personal, editorial reading experience**.
  - Upgrade portrait to an **atmospheric editorial photograph** aligned with the Ghost aesthetic.
  - Add **scroll-reactive 3D Ghost/glow animation** bridging `about-origin` and `o-que-eu-faco`.
  - Keep all **7 competencies** but redesign their visual hierarchy (primary vs. complementary weight).
  - Add **Curriculum (CV) download link** at the end of the competency pillars.
  - Rebuild `portfolio-showcase` into an **immersive, cinematographic visual navigation experience**.

### 2.3 Portfolio (`/portfolio`)
- **Current Functional Flow (`VERIFIED`):**
  - 4 filter buttons (`ALL CASES`, `BRAND & CAMPAIGNS`, `VIDEOS & MOTIONS`, `WEBSITES & TECH`).
  - 15 project cards rendered as `<button>` elements, all erroneously displaying `BRAND & CAMPAIGNS`.
- **Approved 2.0 Functional Evolutions:**
  - Expand to **6 PT-BR filters** (with EN equivalents):
    `TODOS OS CASES` · `CAMPANHAS` · `BRANDING & PACKINGS` · `VIDEOS & MOTIONS` · `INTELIGÊNCIA ARTIFICIAL` · `WEBSITES & TECH`.
  - Fix per-project category bindings so each card displays its true category.
  - Highlight **3–5 featured projects** (configured via Admin) with **randomized order**.
  - Render cards as semantic `<a href="/projects/[slug]">` links.
  - Metadata visibility: full details on **hover (desktop)** + **compact category/title tag in the card footer on mobile**.

### 2.4 Project Case Studies (`/projects/[slug]`)
- **Current Functional Flow (`VERIFIED`):**
  - Dedicated route per project (e.g., `/projects/mercado-pago-ai-video`).
  - Header (client logo, title, subtitle, tags, `voltar` button) + freeform text + media/YouTube embeds (`autoplay=1` firing simultaneously) + light-grey contact footer.
- **Approved 2.0 Functional Evolutions:**
  - Evolve to a **guided editorial case structure** (*Desafio → Papel & Direção → Criação/Execução → Entrega/Impacto*) powered by ALPA V3 blocks.
  - Disable simultaneous `autoplay=1` across multiple video iframes.
  - Add **"Próximo Case / Projetos Relacionados"** navigation at the bottom of every case study.

### 2.5 Contato (`/contato` & Global Contact Block)
- **Current Functional Flow (`VERIFIED`):**
  - Light-grey background (`rgb(240, 240, 240)`), two competing emails (`danilo@portfoliodanilo.com` and `dannovaisv@gmail.com`), form (`name`, `email`, `phone`, `message`, `_honey` honeypot, Cloudflare Turnstile).
- **Approved 2.0 Functional Evolutions:**
  - Dark Ghost atmosphere (`#040013`).
  - Single canonical public email: **`danilo@portfoliodanilo.com`**.
  - Keep full form + social links (Instagram, LinkedIn, Twitter) + CV download + **add fast WhatsApp action button**.

### 2.6 Admin CMS (`/admin/*`) (`DOCUMENTED` in `.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/`)
- **Confirmed Baseline to Preserve/Follow (Owner Block I2):**
  - 10 canonical modules: Auth/Login (`/admin/login`), Protected Layout (`/admin/(protected)/*`), Dashboard (`/admin`), Trabalhos CRUD (`/admin/trabalhos*`), Tags (`/admin/tags`), Mídia & Layout (`/admin/midia`), Landing Pages ALPA V3 (`/admin/landing-pages*`), Settings/Config (`/admin/settings`), Copy Agent (`/admin/copy-agent`), Scene Generator (`/admin/scene-generator`).
  - Toggles for `featured_on_home` and `featured_on_portfolio` driving the 3–5 randomized highlights on Home and `/portfolio`.
