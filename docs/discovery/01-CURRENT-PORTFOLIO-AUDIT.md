# 01 — CURRENT PORTFOLIO AUDIT (LIVE BASELINE & SKILL CRITIQUE)

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Target Inspected:** `https://portfoliodanilo.com` (Live Production — Strict Read-Only)  
> **Historical Blueprints:** [`.context/OLD-DOCS-PORTFOLIO-PAGES/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/OLD-DOCS-PORTFOLIO-PAGES)  
> **Audit Frameworks:** `/impeccable` (`init`, `document`, `critique`, `audit`) + `/design-taste-frontend` (Review-Only Mode)  
> **Evidence Tagging:** `VERIFIED` (observed live via Playwright), `DOCUMENTED` (found in repo docs), `INFERRED` (reasoned conclusion), `UNKNOWN` (unconfirmed)

---

## 1. Executive Summary of the Live Portfolio

- **Production URL:** `https://portfoliodanilo.com/` (`VERIFIED`)
- **Runtime & CDN:** Next.js App Router (React Server Components) deployed behind Cloudflare CDN, Cloudflare R2 (`https://assets.portfoliodanilo.com`), and Cloudflare Turnstile (`VERIFIED`, `DOCUMENTED`).
- **Core Aesthetic:** "Ghost Design System" — atmospheric Void Black (`#040013`), Electric Blue (`#0048FF`), Cyan Glow (`#4FE6FF`), geometric sans-serif (`Manrope`) + technical monospace (`PP Supply Mono` / `IBM Plex Mono`), and a central interactive 3D luminescent Ghost canvas on the Hero (`VERIFIED`).
- **Overall Assessment:** The current portfolio possesses an iconic, memorable visual signature and 15 real enterprise case studies (Mercado Pago, Nubank, Motorola, Razer, Nike, Santander, etc.). However, it suffers from **mixed EN/PT-BR language fragmentation**, **an abrupt light-grey (`rgb(240, 240, 240)`) contact section that breaks the dark atmosphere across all routes**, **broken category tags on `/portfolio` (all 15 cards display `BRAND & CAMPAIGNS`)**, **simultaneous YouTube autoplay on case pages**, and **a flat bio/competency hierarchy on `/sobre`** (`VERIFIED`).

---

## 2. Live Route & Viewport Inspection Matrix (`VERIFIED`)

All 6 public routes were inspected live via Playwright across Desktop (`1440×900`), Tablet (`768×1024`), and Mobile (`390×844`). Visual captures are archived in [`.playwright-mcp/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp):

| Route | HTTP Status | Captured Viewports | Key Observed State (`VERIFIED`) |
| :--- | :--- | :--- | :--- |
| `/` (Home) | `200 OK` | [`home-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/home-1440.png), [`home-768.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/home-768.png), [`home-390.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/home-390.png) | 3 `<canvas>` elements (`1440×900` Hero 3D Ghost, `1718×77` marquee, `1425×650` shader); Ghost occludes *"Você não vê o design."* and moves with cursor/touch to reveal text; English CTA `step inside`; Video Manifesto; Bento Featured Projects; Blue Brand Strip (`#0048FF`); Light-grey Contact section (`rgb(240, 240, 240)`). |
| `/sobre` (About) | `200 OK` | [`sobre-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/sobre-1440.png), [`sobre-390.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/sobre-390.png) | Headline *"Hoje sou Diretor de Criação, com mais de 12 anos de estrada."* (`12+ ANOS` appears 3 times); hoodie portrait photo; `about-origin` section; `o-que-eu-faco` with 7 equal-weight blue competency blocks; static `portfolio-showcase` grid; 46 CSP report-only violations logged in console. |
| `/portfolio` | `200 OK` | [`portfolio-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/portfolio-1440.png) | 4 English filter tabs (`ALL CASES`, `BRAND & CAMPAIGNS`, `VIDEOS & MOTIONS`, `WEBSITES & TECH`); 15 real project cards; **bug:** every single card renders the badge `BRAND & CAMPAIGNS` regardless of actual discipline; cards are `<button>` wrappers rather than semantic `<a href>` links, preventing `Cmd+Click` / open-in-new-tab. |
| `/projects/[slug]` | `200 OK` | [`case-mp-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/case-mp-1440.png) | Inspected `/projects/mercado-pago-ai-video`: dedicated route (not modal); client logo, H1, subtitle, tags, `voltar` button, short prose, **3 YouTube iframes all configured with `autoplay=1` firing simultaneously**, no "Next Project" navigation at the end, 1 RSC prefetch `503` console error. |
| `/contato` | `200 OK` | [`contato-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/contato-1440.png) | Light-grey background (`rgb(240, 240, 240)`); displays **two competing email addresses** (`danilo@portfoliodanilo.com` and `dannovaisv@gmail.com`); form fields (`name`, `email`, `phone`, `message`, honeypot `_honey`) + Cloudflare Turnstile widget. |
| `/privacidade` | `200 OK` | Live DOM verified | Privacy policy text in PT-BR; footer copyright `© 2026 DANILO NOVAIS VILELA`. |

---

## 3. Impeccable Critique & Taste-Skill Evaluation

### 3.1 Nielsen's 10 Usability Heuristics Scorecard (`12/28` — Needs Executive Refinement)

| Heuristic | Score | Finding (`VERIFIED` / `INFERRED`) |
| :--- | :---: | :--- |
| 1. Visibility of System Status | 2/3 | Filter states and scroll progress work, but `<button>` project cards hide link destination URLs (`VERIFIED`). |
| 2. Match Between System & Real World | 1/3 | Unresolved bilingual mix (`step inside`, `ALL CASES`, `BRAND & CAMPAIGNS` vs PT-BR prose) confuses linguistic framing (`VERIFIED`). |
| 3. User Control & Freedom | 1/3 | Case studies lack bottom "Next Project" navigation; users must scroll back or hit top `voltar`; cards block `Cmd+Click` (`VERIFIED`). |
| 4. Consistency & Standards | 1/3 | All 15 portfolio cards show `BRAND & CAMPAIGNS`; two different emails on `/contato`; abrupt shift to light-grey contact section (`VERIFIED`). |
| 5. Error Prevention | 2/3 | Contact form uses honeypot + Turnstile, but multiple autoplaying YouTube iframes on case pages create audio/CPU collisions (`VERIFIED`). |
| 6. Recognition Rather Than Recall | 1/3 | Project card metadata relies heavily on hover interaction, reducing scannability on touch devices (`VERIFIED`). |
| 7. Flexibility & Efficiency of Use | 1/3 | No direct CV download link in footer or `/sobre`; no fast WhatsApp executive trigger; no PT/EN language switcher (`VERIFIED`). |
| 8. Aesthetic & Minimalist Design | 2/3 | Ghost dark atmosphere (`#040013` + `#0048FF`) is high-craft, but the 7 equal-weight blue blocks on `/sobre` create cognitive overload (`VERIFIED`). |
| 9. Help Users Recognize/Recover from Errors | 1/3 | RSC prefetch `503` observed on case route; CSP is in report-only mode with 46 console violations on `/sobre` (`VERIFIED`). |
| 10. Help & Documentation | — | N/A for portfolio, though executive credentials/CV download are missing (`VERIFIED`). |

### 3.2 Three Highest-Impact Experience Bottlenecks (`/design-taste-frontend`)

1. **P0 — Narrative & Atmospheric Rupture in Closing & Case Flow (`VERIFIED`):**
   - The light-grey (`rgb(240, 240, 240)`) Contact section breaks the immersive `#040013` Ghost universe on every page.
   - Case studies (`/projects/[slug]`) launch multiple YouTube videos with `autoplay=1` simultaneously, lack a guided executive narrative (*Challenge → Role & Direction → Execution → Outcome*), and end in a dead-end without "Next Case" navigation.
2. **P1 — Taxonomy Bug & Flat Curation in `/portfolio` (`VERIFIED`):**
   - Every single card in `/portfolio` displays `BRAND & CAMPAIGNS`, masking Danilo's actual multidisciplinary breadth (Campaigns, Branding & Packaging, Videos & Motion, Generative AI, Websites & Tech).
   - Cards use `<button>` instead of `<a href>` and lack mobile footer tags and flagship visual weighting.
3. **P1 — Visual & Editorial Positioning on `/sobre` (`VERIFIED`):**
   - The biography reads like a vertical technical curriculum rather than an editorial narrative.
   - All 7 competency pillars share identical visual weight in saturated blue, causing cognitive overload.
   - The casual hoodie portrait under-communicates C-level Creative Direction authority compared to an atmospheric Ghost editorial portrait.

---

## 4. Elements That Already Work & Must Be Preserved (`VERIFIED`)

1. **Ghost Visual Identity & Color Soul:** Void Black (`#040013`), Brand Blue (`#0048FF`), Cyan Accent (`#4FE6FF`), and `Manrope` typography create an unmistakable creative-tech aesthetic.
2. **Interactive 3D Luminescent Ghost Hero:** Positioned over the center of *"Você não vê o design."*, reacting smoothly to cursor and touch movement to reveal the underlying typography (*"Você não vê o design. Mas ele vê você."*).
3. **Blue Brand Strip (`#0048FF`):** High-contrast trust bar showcasing major brands (*"marcas com as quais já trabalhei"*).
4. **Lean Floating Header & Dark Footer Structure:** Clean navigation footprint and dark footer housing social links.
5. **Real Asset Integrity & Video Preload Pattern:** 15 authentic projects served from Cloudflare R2 CDN with `preload="metadata"` and clean SVG gradient posters.
