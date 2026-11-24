# ASSET MIGRATION MAP — GHOST PORTFOLIO 2.0

**Mission:** 09 — Architecture Reconciliation  
**Reference Specs:** [`.context/ASSET-MANIFEST.md`](../../.context/ASSET-MANIFEST.md), [`.context/MEDIA-ARCHITECTURE.md`](../../.context/MEDIA-ARCHITECTURE.md)  
**Legacy Inventory Sources:** [`.context/OLD-DOCS-PORTFOLIO-PAGES/ARCHIVE/2026-03-legacy-json/assets-site.json`](../../.context/OLD-DOCS-PORTFOLIO-PAGES/ARCHIVE/2026-03-legacy-json/assets-site.json), `.context/Ghost-Design-System/`

---

## 1. Storage Origins & Governance Posture

| Storage ID | Origin / Endpoint | Role in `GHOST-PORTFOLIO-2.0` | Governance Constraint |
| :--- | :--- | :--- | :--- |
| **`STORAGE-LOCAL`** | `public/fonts/`, `public/icons/` | Self-hosted fonts (`Manrope` Variable, `PPSupplyMono` Variable), brand logos, favicons | Must eliminate external `assets.codepen.io` CDN dependency (`T-01` / `L-01` audit). |
| **`STORAGE-R2`** | `https://assets.portfoliodanilo.com` (Cloudflare R2 CDN) | **Primary Read-Only Production Media Origin** for existing videos, project galleries, thumbnails, and client brand SVGs (`site-assets/*`, `portfolio-media/*`) | **Law #1:** Strictly Read-Only (`GET` / `HEAD`) during Phase 1. Zero deletions or bucket mutations. |
| **`STORAGE-SB`** | `https://umkmwbkwvulxtdodzmzf.supabase.co/storage/v1/object/public/` | Historical mirror referenced in legacy configs (`site-assets`, `portfolio-media`) | Read-only fallback reference; normalize URLs to `STORAGE-R2` (`NEXT_PUBLIC_ASSETS_CDN_URL`) to eliminate egress fees. |

---

## 2. Typography & Brand Identity Assets (Local Repository → `public/`)

| Asset | Current Location in `GHOST-PORTFOLIO-2.0` | Target Location (`public/`) | Action Required Before Stage 1 Build |
| :--- | :--- | :--- | :--- |
| `Manrope` Static Weights (`Light`, `Regular`, `Medium`, `Bold`, `ExtraBold`) | `.context/Ghost-Design-System/fonts/Manrope-*.ttf` (duplicated in `uploads/`) | `public/fonts/Manrope-VariableFont_wght.woff2` (or self-hosted subsetted WOFF2s) | Convert/source canonical `Manrope-VariableFont_wght.woff2` as declared in `colors_and_type.css` (`T-01` & `token-migration-map.md`). |
| `PPSupplyMono` Variable | *(Missing locally; legacy pointed to `https://assets.codepen.io/7558/PPSupplyMono-Variable.woff2`)* | `public/fonts/PPSupplyMono-Variable.woff2` | Download/verify licensed WOFF2 into `public/fonts/` and add `<link rel="preload">` to eliminate FOUT (`L-01`). |
| `LogoDark.svg` / `LogoLight.svg` | `.context/Ghost-Design-System/assets/LogoDark.svg`, `LogoLight.svg` | `public/icons/logo-dark.svg`, `public/icons/logo-light.svg` | Copy verified SVGs; also mirrored on R2 (`site-assets/global/logos/global.logo_header_dark.svg`, `global.logo_header_light.svg`). |
| `favicon_dark.svg` / `favicon_light.svg` | `.context/Ghost-Design-System/assets/favicon_dark.svg`, `favicon_light.svg` | `public/icons/favicon-dark.svg`, `public/icons/favicon-light.svg` | Copy verified favicons; also mirrored on R2 (`site-assets/global/logos/global.favicon_*.svg`). |
| `noise.svg` & `404.webp` | R2 (`assets-site.json`: `global/noise.svg`, `global/404.webp`) | R2 CDN / `public/images/` (optional local fallback) | Verify via `HEAD` check in `scripts/audit-assets.ts`. |

---

## 3. Client Brand Roster (12 Verified Emblems)

Legacy `site-closure.md` and `assets-site.json` verify 12 SVG client emblems under `https://assets.portfoliodanilo.com/site-assets/clients/clients.strip.{1..12}.svg`:
- **Verified Brand Roster (`CONTENT-MODEL.md`):** Swift, Nestlé, Nivea, Ambev, Zé Delivery, Pernod Ricard, Algar Telecom, Mapfre, AON, O Boticário, Grupo Iguatemi, Unilever.
- **Migration Action:** Map each `clients.strip.{1..12}.svg` index to its explicit brand name (`alt="Logo [Brand Name]"`) in `src/lib/data/content/clients.ts` instead of generic index labels.

---

## 4. Page-Level & Atmospheric Media Mapping

| Page / Section | Legacy Reference Path(s) | Conflict / Discrepancy Found in Audit | Target Normalized Binding |
| :--- | :--- | :--- | :--- |
| **Home Hero (`video.manifesto`)** | `site-assets/home/video.manifesto.desk.mp4` + `video.manifesto.mobile.mp4` + `.poster.webp` (`01-HOME/hero.md`) | Verify `.poster.webp` files exist on R2 (doc notes *"quando disponível"*) | `<AdaptiveVideo />` with mandatory WebP `poster` (generate poster frame if R2 `HEAD` returns 404). |
| **Home Showcase (`showcase`)** | `01-HOME/portfolio-showcase.md` lists `.webp` (`Branding-Project.webp`, `Key-Visual.webp`, `webdesigner-2.gif`); `assets-site.json` lists `.png` (`Branding-Project.png`, `Key-Visual.png`) | **Extension mismatch** between markdown docs (`.webp`) and `assets-site.json` (`.png`) | `scripts/audit-assets.ts` must `HEAD`-check both and update showcase/territory thumbnails to verified `200 OK` WebP/AVIF URLs. |
| **Home Featured Fallbacks** | `site-assets/home/featured/{grainient,ghost,aurora}-fallback.webp` (`01-HOME/featured-projects.md`) | Referenced in doc; not explicitly listed in `assets-site.json` | Verify existence on R2 via `HEAD`; if missing, bundle static atmospheric fallback or generate CSS gradient fallback. |
| **Sobre Hero (`about.hero`)** | `site-assets/about/hero/about.hero.desktop_video.mp4` & `about.hero.mobile_video.mp4` (`02-SOBRE/hero-manifesto.md`) | Missing explicit `poster` URL in doc | Generate/bind explicit WebP poster for `preload="none"` compliance (`QG-11`). |
| **Sobre Origin (`about.origin`)** | `02-SOBRE/origem-criativa.md` cites `site-assets/about/origin/origin2/cena-01..04.webp`; `assets-site.json` lists `site-assets/about/origin/about.origin_image.2..4.webp` | **Path naming drift** (`origin2/cena-0*` vs `about.origin_image.*`) | Run `HEAD` audit on both path families; lock canonical URLs in `src/lib/data/content/profile.ts`. |
| **Sobre Method (`about.method`)** | `site-assets/about/method/about.method.desktop_video.mp4` (`02-SOBRE/como-eu-trabalho.md`) | Missing mobile poster; single desktop video used on mobile | Verify bitrate and create poster frame for `<AdaptiveVideo />`. |
| **Portfolio Hero (`portfolio.hero`)** | `assets-site.json` keys `portfolio.portfolio.hero_desktop_video` & `_mobile_video` (`site-assets/portfolio/portfolio.hero_*_video.mp4`) vs `03-PORTFOLIO/hero.md` (`site-assets/portfolio/hero/portfolio.hero_*_video.mp4`) | **Folder depth mismatch** (`portfolio/` vs `portfolio/hero/`) | `assets-site.json` confirms `site-assets/portfolio/portfolio.hero_desktop_video.mp4` (and `_mobile_video.mp4`). Verify via `HEAD` before wiring. |
| **Ghost 3D / Hero MP4** | `.context/OLD-DOCS-PORTFOLIO-PAGES/ARCHIVE/2026-11-old-structure/01-HOME/02-HERO-HOME/ghost.mp4` | Local legacy MP4 inside `ARCHIVE/` | Inspect usefulness as fallback poster/texture or discard in favor of procedural GLSL `HeroAtmosphereCanvas`. |
| **CV Document (`CURRICULUM-2026.html`)** | `assets-site.json`: `site-assets/global/CV/CURRICULUM-2026.html` & `global/CV/Faivcon.svg` | Legacy `AboutClosing` links to `/cv-danilo-novais.pdf` | Replace broken `/cv-danilo-novais.pdf` link with dedicated `/curriculo` Next.js route + verified printable PDF/HTML export. |
| **Visual Reference Mockups** | `.context/Ghost-Design-System/uploads/{HOME,PORTFOLIO,SOBRE}-*.jpg` | Duplicated in `ARCHIVE/2026-11-old-structure/` | Keep strictly as visual QA reference baselines (`AG-17`), never bundle into `public/`. |

---

## 5. Project Portfolio & Case Study Assets (Read-Only Migration Scope)

Based on `assets-site.json` and legacy case docs, existing project media resides across two bucket hierarchies on `https://assets.portfoliodanilo.com`:
1. **`site-assets/landing-pages/<slug>/`** — Observed folders in `assets-site.json`: `glad`, `key-vision`, `swift`, `ai-video`, `animale` (`master-v3-hero-*`, `master-v3-logo-*`, `master-v3-grid-block-*`, `master-v3-block-image-*`).
2. **`site-assets/projects/<category>/`** — Observed folders: `campaign/` (`cover.webp`, `section-3..12.webp`) and `key-visual/` (`cover.webp`, `section-1..12.webp`).
3. **`portfolio-media/<client>/<project>/`** — Observed folders in `assets-site.json`: `tcotton/tcotton/`, `hellmann-s/hellmanns-parcerias/`, `swift/swift-week/`, `down-qu-mica/video-manifesto/` (`.webm` & `.webp`), `mercado-livre/ai-video-mp/`.

### Migration & Cleanup Rules (`scripts/audit-assets.ts`)
1. **Strip Noise Keys:** Ignore Supabase folder placeholder objects (`*.emptyFolderPlaceholder`) present in `assets-site.json`.
2. **Dimension & Aspect Ratio Extraction:** Every `MediaAsset` migrated into `src/lib/data/snapshots/projects.snapshot.json` must record explicit `width`, `height`, `aspectRatio`, and `alt` (`QG-10` CLS=0).
3. **Video Poster Guarantee:** Every `.mp4` / `.webm` entry must pair with a valid `.webp` / `.jpg` `poster` (`QG-11`).
4. **CSP Domain Allowlist:** Ensure 100% of external media URLs resolve under `https://assets.portfoliodanilo.com`, `*.supabase.co`, or `www.youtube-nocookie.com` (`SECURITY-ARCHITECTURE.md`).
