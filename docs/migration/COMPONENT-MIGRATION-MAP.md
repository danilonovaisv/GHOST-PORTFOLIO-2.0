# COMPONENT MIGRATION MAP — GHOST PORTFOLIO 2.0

**Mission:** 09 — Architecture Reconciliation  
**Target Taxonomy:** [`.context/COMPONENT-ARCHITECTURE.md`](../../.context/COMPONENT-ARCHITECTURE.md)  
**Design System Contract:** [`.context/DESIGN-SYSTEM.md`](../../.context/DESIGN-SYSTEM.md)

---

## 1. Global, UI, Layout & Navigation Components

| Legacy Component / Prototype | Legacy Source | Decision | Target Component (`src/components/`) | Boundary | Notes & Refactoring Directives |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `StandardGrid` (`.std-grid`) | `GHOST-DESIGN-SYSTEM.md` | **KEEP** | `src/components/layout/StandardGrid.tsx` | **RSC** | Enforce `4 / 8 / 12` cols, `16px / 24px / 32px` gutters, `max-w-[1680px]`, zero JS. |
| `Section`, `Container`, `PageShell` | `Ghost-Design-System/ui_kits/portfolio/Shared.jsx` | **ADAPT** | `src/components/layout/Section.tsx`, `Container.tsx`, `PageShell.tsx` | **RSC** | Replace inline JS styles from UI kit prototype with Tailwind v4 `@theme` classes (`py-16 md:py-24 lg:py-32`). |
| `SiteHeader` / `DesktopFluidHeader` | [`01-HOME/header.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/header.md) & `Header.jsx` | **ADAPT** | `src/components/navigation/Header.tsx` | **Client** | Fix MAT-01 double glass blur; remove heavy `HeaderGlassCanvas` R3F dependency; expand links to new 9-route IA; use `MotionLink` (`motion.create(Link)`) and active `scaleX` indicator. |
| `MobileStaggeredMenu` / `MobileMenuPanel` | [`01-HOME/header.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/header.md) | **REBUILD** | `src/components/navigation/MobileMenuCurtain.tsx` | **Client** | Replace GSAP `useMobileMenuAnimation.ts` with interruptible Motion `AnimatePresence`, `bg-background/95 backdrop-blur-xl` (fixing U-03), `48x48px` trigger, focus trap, and `Escape` close. |
| `SiteFooter` | [`01-HOME/site-closure.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/site-closure.md) & `Footer.jsx` | **REBUILD** | `src/components/navigation/Footer.tsx` | **RSC** (+ small clock leaf) | Remove `position: fixed; bottom: 0` occlusion; include full 9-route sitemap + `/privacidade`, São Paulo clock (`PPSupplyMono`), and verified coordinates. |
| `SiteClosure` | [`01-HOME/site-closure.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/site-closure.md) | **DISCARD** | *(Split into `BrandWall`, `ContactCTA`, `Footer`)* | — | Eliminates footer double-rendering bug seen in `03-PORTFOLIO/site-closure.md`. |
| `AntigravityCTA` & `IconCircle` | `GHOST-DESIGN-SYSTEM.md` & `Shared.jsx` | **ADAPT** | `src/components/motion/AntigravityCTA.tsx` | **Client** | Preserve `#0048FF` pill + `48px` `#8705F2` hover circle + `8px` shift; wrap `next/link`; ensure `min-h-[48px]`, `focus-visible:ring-[#4FE6FF]`, and critically-damped non-bouncy spring or `GHOST_EASE`. |
| `CompoundPillCTA` | `GHOST-DESIGN-SYSTEM.md` | **ADAPT** | `src/components/ui/CompoundPillCTA.tsx` | **Client** | Retain `direction="back"` variant for case study headers (`voltar ao portfólio`). |
| `GhostText`, `DisplayHeading`, `SectionHeader`, `MonoMeta` | `GHOST-DESIGN-SYSTEM.md` & `Shared.jsx` | **ADAPT** | `src/components/typography/*` | **RSC** (+ `<GhostReveal>` leaf) | Implement `.text-hero-manifesto`, `.text-body-editorial` (`60ch–72ch`), `.text-micro-mono` (`0.08em` uppercase), and `font-optical-sizing: auto`. |
| `ScrollText` (Marquee) | `Ghost-Design-System/src/components/ui/scroll-text.tsx` | **ADAPT** | `src/components/motion/ScrollText.tsx` | **Client** | Replace hardcoded `#a1a3a3` with `--color-text-secondary` token; preserve `useReducedMotion()` static fallback. |
| `JsonLd` | [`03-PORTFOLIO/project-slug.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/03-PORTFOLIO/project-slug.md) | **ADAPT** | `src/lib/seo/JsonLd.tsx` | **RSC** | Emit Schema.org `Person`, `Organization` (with absolute string `logo` URL), `CreativeWork`, `ContactPage`, and `BreadcrumbList`. |

---

## 2. Motion, Media & WebGL Primitives

| Legacy Component | Legacy Source | Decision | Target Component (`src/components/`) | Boundary | Notes & Refactoring Directives |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `LenisProvider` / `useLERPScroll` | [`03-PORTFOLIO/gallery.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/03-PORTFOLIO/gallery.md) | **ADAPT / DISCARD `useLERPScroll`** | `src/components/motion/LenisProvider.tsx` | **Client** | Keep Lenis synced with `gsap.ticker` and `useMotionGate` (`prefers-reduced-motion`). Retire `useLERPScroll` custom grid track transform. |
| `GhostFadeUp` / `useHeroAnimation` | `GHOST-DESIGN-SYSTEM.md` & `HeroCopy.tsx` | **REBUILD** | `src/components/motion/GhostReveal.tsx`, `ParallaxFrame.tsx` | **Client** | Use declarative Motion variants (`y ≤ 18px`, `blur ≤ 8px`, `GHOST_EASE`) instead of imperative `useAnimate` (fixing M-03). |
| `MediaCard` (`next/image` + `<video>` + `<iframe>`) | [`03-PORTFOLIO/project-card.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/03-PORTFOLIO/project-card.md) | **REBUILD (Split)** | `src/components/media/SmartImage.tsx`, `AdaptiveVideo.tsx`, `InteractiveEmbed.tsx`, `Lightbox.tsx` | **RSC / Client** | `<SmartImage />`: `AVIF`/`WebP`, grid-aware `sizes`, `priority` only on hero LCP. `<AdaptiveVideo />`: strict `preload="none"`, `rootMargin: "200px"`, WebP `poster`, pause offscreen, `prefers-reduced-motion` guard. `<InteractiveEmbed />`: strict `<iframe sandbox="allow-scripts" referrerpolicy="no-referrer">`. |
| `GhostSceneWrapper` + `GhostScene` | [`01-HOME/hero.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/hero.md) | **REBUILD** | `src/components/three/WebGLBoundary.tsx`, `HeroAtmosphereCanvas.tsx` | **Client Island** (`ssr: false`) | Wrap every `<Canvas>` in `<WebGLBoundary fallback={<AtmosphericCSSFallback />}>`; move behind `--z-layer-content: 20`; cap `dpr` (`[1, 1.5]` mobile, `[1, 2]` desktop); pause when offscreen; dispose GPU resources on unmount. |
| `Grainient`, `GhostCursor`, `Aurora` | [`01-HOME/featured-projects.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/featured-projects.md) | **ADAPT** | `src/components/three/GrainientStage.tsx`, `ShaderRegistry.ts` | **Client Island** (`ssr: false`) | Lazy load inside `<WebGLBoundary />`; enforce WebP static fallback (`grainient-fallback.webp`, etc.) on low-power devices or `reduced-motion`. |
| `ShaderSection` / `shader-lines.tsx` | [`01-HOME/shader-section.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/01-HOME/shader-section.md) | **ADAPT** | `src/components/three/SpectralFieldStage.tsx` | **Client Island** (`ssr: false`) | Strip hardcoded `#040013`; mount on `/creative-technology` and `/lab` (and light teaser on Home). |

---

## 3. Page & Feature Section Components

| Area | Legacy Component | Decision | Target Component (`src/components/`) | Notes & Refactoring Directives |
| :--- | :--- | :--- | :--- | :--- |
| **Home** | `HomeHero` + `HeroCopy` | **ADAPT** | `src/components/home/HeroManifesto.tsx` | 3 executive pillars (Strategy, Leadership, Creative Tech & AI) clearly legible above the fold (`< 10s` clarity goal). |
| **Home** | *(New Section)* | **NEW** | `src/components/home/ExecutiveThesis.tsx` | Section 02: bridges business strategy, creative leadership, and tech. |
| **Home** | `FeaturedProjectsSection` + `FeaturedProjectsRealtime` | **ADAPT** | `src/components/home/SelectedWorks.tsx` | Section 03: 4–5 flagship cases in Bento Grid with hover video preview; static/ISR + snapshot fallback (no Realtime socket). |
| **Home** | `PortfolioShowcase` + `CategoryStripe` | **ADAPT** | `src/components/home/TerritoriesGrid.tsx` | Section 04: 5 Strategic Territories (`branding`, `campaign`, `motion`, `web`, `creative-technology`) replacing 3 legacy stripes; zero `rotate`. |
| **Home** | *(New Section — distilled from `/sobre`)* | **NEW** | `src/components/home/CreativeLeadership.tsx` | Section 05: Creative Operations, design systems, and multidisciplinary leadership teaser. |
| **Home** | `ShaderSection` | **ADAPT** | `src/components/home/CreativeTechHighlight.tsx` | Section 06: Generative AI & WebGL teaser linking to `/creative-technology`. |
| **Home** | `ClientsBrandsSection` | **KEEP / ADAPT** | `src/components/home/BrandWall.tsx` | Section 07: 12 monochrome brand SVGs (`Swift`, `Nestlé`, `Nivea`, `Ambev`, `Zé Delivery`, `Pernod Ricard`, `Algar Telecom`, `Mapfre`, `AON`, `O Boticário`, `Grupo Iguatemi`, `Unilever`). |
| **Home** | *(New Section)* | **NEW** | `src/components/home/TrajectorySnapshot.tsx` | Section 08: Career synthesis linking to `/sobre` & `/curriculo`. |
| **Home** | `ContactSection` (via `SiteClosure`) | **REBUILD** | `src/components/home/ExecutiveContactCTA.tsx` | Section 09: High-contrast executive closing CTA linking to `/contato`. |
| **About** | `AboutHero`, `AboutOrigin`, `AboutWhatIDo`, `AboutMethod`, `ManifestoScrollSection`, `AboutProof`, `AboutClosing` | **ADAPT** | `src/components/sobre/*` (or `src/features/profile/`) | Preserve authorial voice and scroll storytelling; unify tokens (`#B4B8C5`, `#E2E6F0`, `--color-glass-surface`), remove raw `z-[9999]`, validate `10` vs `12+` years copy. |
| **About** | `StickyContactCTA` | **DISCARD** | *(Removed)* | Replaced by non-occluding section CTAs. |
| **Portfolio** | `PortfolioHeroNew` + `ProjectsGallery` | **REBUILD** | `src/components/portfolio/TerritoryFilterBar.tsx`, `ProjectIndexRow.tsx` | Instant zero-CLS filter bar (`All`, 5 territories), Grid + Index List views, live `PPSupplyMono` counts. |
| **Portfolio** | `ProjectCard` | **REBUILD** | `src/components/portfolio/ProjectCard.tsx` | Fix U-01 mobile border/bg; remove MAT-02 resting shadows; route all clicks to `/projetos/[slug]`. |
| **Portfolio** | `PortfolioModal` | **DISCARD** | *(Replaced by `/projetos/[slug]` + `<Lightbox />`)* | Eliminates modal-only trap for non-landing projects. |
| **Contact** | `ContactSection` + `ContactForm` | **REBUILD** | `src/features/contact/ContactForm.tsx` | Native Server Action + Zod 4 validation + spam protection + accessible per-field errors. |
| **Admin** | All 10 `/admin` modules | **DEFER / REBUILD** | *(Phase 2 — Isolated CMS)* | Deferred per `ADR-002`; omitted from Phase 1 `src/`. |

---

## 4. Legacy Case Template → Unified `<CaseBlockRenderer />` Mapping (`ADR-003`)

Legacy `ProjectRenderer.tsx` maintained 5 schemas (`MASTER_PROJECT_TEMPLATE_V3`, `V3_HERO`, `V2`, `V1`, `Legacy`) plus `PortfolioModal` (Tipo A/B). `GHOST-PORTFOLIO-2.0` unifies all 15 projects into the 8-stage case monograph backed by **7 discriminated-union block components**:

| Legacy ALPA V3 / V2 / Modal Construct | Source Document | Target `<CaseBlockRenderer />` Block (`src/components/projects/blocks/`) | Target Case Stage (`CONTENT-STRATEGY.md`) |
| :--- | :--- | :--- | :--- |
| `AlpaHeroLayout` (`hero` block) + `PortfolioModal` hero | [`03-PORTFOLIO/project-slug.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/03-PORTFOLIO/project-slug.md) | `CaseHero.tsx` (Mandatory header stage) | `01. HERO` |
| Project intro metadata / Challenge & Context markdown | [`03-PORTFOLIO/project-slug.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/03-PORTFOLIO/project-slug.md) | `CaseOverview.tsx` (Mandatory overview stage) | `02. PROJECT OVERVIEW` |
| `AlpaBlockTextFull` (`text`), `AlpaBlockTitle` (`title`), `AlpaBlockMediaText` (`media-text`) | [`04-ADMIN/landing-pages.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/landing-pages.md) | `CaseStrategyBlock.tsx` / `CaseCreativeBlock.tsx` / `SplitEditorialBlock.tsx` (`narrative-split`) | `03. STRATEGIC THINKING` / `04. CREATIVE DEVELOPMENT` / `05. EXPERIENCE` |
| `AlpaBlockImageFull` (`image-full`) | [`04-ADMIN/landing-pages.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/landing-pages.md) | `FullBleedMediaBlock.tsx` (`fullbleed-media`) | `05. EXPERIENCE & MEDIA SHOWCASE` |
| `AlpaBlockGrid2Col` (`grid-2col`) + Modal `gallery[]` | [`04-ADMIN/landing-pages.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/landing-pages.md) | `MediaGridBlock.tsx` (`media-grid` — 1, 2, or 3 cols) | `05. EXPERIENCE & MEDIA SHOWCASE` |
| `AlpaBlockQuote` (`quote`) | [`04-ADMIN/landing-pages.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/landing-pages.md) | `QuoteBandBlock.tsx` (`quote-band`) | `05. EXPERIENCE & MEDIA SHOWCASE` |
| `AlpaBlockVideoFull` (`video-full`) + YouTube embed | [`04-ADMIN/landing-pages.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/landing-pages.md) | `VideoShowcaseBlock.tsx` (`video-showcase` using `<AdaptiveVideo />`) | `05. EXPERIENCE & MEDIA SHOWCASE` |
| `AlpaBlockSpacer` (`spacer`) | [`04-ADMIN/landing-pages.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/landing-pages.md) | *(Removed — replaced by governed vertical rhythm `gap-16 md:gap-24 lg:gap-32`)* | — |
| Deliverables / Impact / `AlpaBlockCTA` | [`CONTENT-STRATEGY.md`](../../.context/CONTENT-STRATEGY.md) | `MetricsHighlightBlock.tsx` (`metrics-deliverables`) | `06. DELIVERABLES & VERIFIED IMPACT` |
| HTML `thumbnailHtml` / Three.js WebGL interactive demos | [`trabalhos.md`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/trabalhos.md) | `InteractiveStageBlock.tsx` (`interactive-embed` with sandbox iframe / `<WebGLBoundary />`) | `05. EXPERIENCE & MEDIA SHOWCASE` |
| Credits + Next Project navigation | [`CONTENT-STRATEGY.md`](../../.context/CONTENT-STRATEGY.md) | `CaseCredits.tsx` + `NextProjectBanner.tsx` | `07. CREDITS` & `08. NEXT PROJECT` |
