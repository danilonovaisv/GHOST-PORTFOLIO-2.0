# 02 — VISUAL BASELINE (CURRENT vs. GHOST DESIGN SYSTEM 2.0)

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Reference Sources:** Live inspection (`https://portfoliodanilo.com`), [`.context/DESIGN-SYSTEM.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/DESIGN-SYSTEM.md), [`.context/Ghost-Design-System/`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.context/Ghost-Design-System)

---

## 1. Visual Screenshots Archive (`VERIFIED`)

Captured via Playwright in Read-Only mode during Phase 01:

- **Home (`/`):**
  - Desktop (`1440×900`): [`.playwright-mcp/home-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/home-1440.png)
  - Tablet (`768×1024`): [`.playwright-mcp/home-768.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/home-768.png)
  - Mobile (`390×844`): [`.playwright-mcp/home-390.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/home-390.png)
- **Sobre (`/sobre`):**
  - Desktop (`1440×900`): [`.playwright-mcp/sobre-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/sobre-1440.png)
  - Mobile (`390×844`): [`.playwright-mcp/sobre-390.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/sobre-390.png)
- **Portfolio (`/portfolio`):**
  - Desktop (`1440×900`): [`.playwright-mcp/portfolio-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/portfolio-1440.png)
- **Project Case (`/projects/mercado-pago-ai-video`):**
  - Desktop (`1440×900`): [`.playwright-mcp/case-mp-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/case-mp-1440.png)
- **Contato (`/contato`):**
  - Desktop (`1440×900`): [`.playwright-mcp/contato-1440.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/.playwright-mcp/contato-1440.png)

---

## 2. Color Palette Baseline & Continuity (`VERIFIED` + `DOCUMENTED`)

| Token Role | Current Live Value (`VERIFIED`) | Owner Continuity Decision | Target 2.0 Application |
| :--- | :--- | :--- | :--- |
| **Primary Canvas (Void Black)** | `#040013` (`rgb(4, 0, 19)`) | **PRESERVE (`100%`)** | Global dark atmosphere across Home, Sobre, Portfolio, Case Studies, Footer, **and now Contact (`#040013`)**. |
| **Brand Electric Blue** | `#0048FF` (`rgb(0, 72, 255)`) | **PRESERVE (Scoped)** | Primary interactive accent, Ghost core glow, **and exclusive full-bleed background for the Brand Strip (*"marcas com as quais já trabalhei"*)**. |
| **Ghost Spectral Cyan** | `#4FE6FF` | **PRESERVE** | 3D Ghost shader rim light, reactive scroll glow between `about-origin` and `o-que-eu-faco`, subtle telemetry highlights. |
| **Legacy Contact Light Grey** | `rgb(240, 240, 240)` (`#F0F0F0`) | **REMOVE / MIGRATE** | Replaced by Ghost Dark Atmosphere (`#040013`) per Owner Block A2 decision. |

---

## 3. Typography Baseline (`VERIFIED` + `DOCUMENTED`)

- **Primary Display & UI Font:** `Manrope` (`VERIFIED` on live site; **PRESERVE** per Owner Block A1).
  - *Note on Historical Docs:* Some legacy rules mention `'TT Norms Pro'`, while `.context/DESIGN-SYSTEM.md` and live production use `Manrope` + `PP Supply Mono`. Owner explicitly confirmed in Block A1: **"tipografia Manrope... Tudo isso é alma da marca, não toca."**
- **Technical / Metadata Monospace:** `PP Supply Mono` / monospace stack (`VERIFIED`, `DOCUMENTED`) — used for project tags, years, filter counters, and architectural indexes.
- **Fluid Sizing:** `clamp()` fluid typographic scale across mobile (`390px`), tablet (`768px`), and desktop (`1440px+`) (`DOCUMENTED` in `.context/DESIGN-SYSTEM.md`).

---

## 4. Layout, Grid & Atmospheric Signatures (`VERIFIED`)

1. **Grid Container (`.std-grid`):**
   - 4 columns on Mobile (`390px`), 8 columns on Tablet (`768px`), 12 columns on Desktop (`1440px+`), max container width `1680px` (`DOCUMENTED`).
2. **Hero 3D Ghost Composition (`/`):**
   - Full-viewport dark stage (`#040013`).
   - Headline *"Você não vê o design."* centered in display typography, with *"Mas ele vê você."* and CTA button below (`VERIFIED`).
   - The 3D luminescent Ghost sits **centered directly over the middle of the phrase *"Você não vê o design."*** and moves reactively to mouse cursor and mobile/tablet touch, revealing the occluded text (`VERIFIED` & confirmed by Owner Block B1).
3. **Sobre (`/sobre`) Visual Evolution:**
   - **Current (`VERIFIED`):** Static portrait in hoodie + text columns + 7 identical saturated blue cards + static project grid.
   - **Target 2.0 (Owner Confirmed):**
     - Atmospheric Ghost-lit editorial portrait (`REDESIGN`).
     - 3D Ghost / luminescent glow reacting to scroll to visually connect `about-origin` (*"de onde vim"*) and `o-que-eu-faco` (*"o que faço"*) (`ADD`).
     - Redesigned visual hierarchy for the 7 competency pillars so primary strengths stand out from complementary skills (`REDESIGN`).
     - Immersive, cinematographic Portfolio Showcase animation replacing the static grid (`REDESIGN`).
