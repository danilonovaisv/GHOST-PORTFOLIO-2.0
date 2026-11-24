# 09 — OPEN QUESTIONS & CONTENT / ASSET DEPENDENCIES

> **Mission:** Portfolio Continuity & Evolution Discovery — `GHOST-PORTFOLIO-2.0`  
> **Status:** All strategic, UX, visual, and functional discovery questions (Blocks A–I) have been **ANSWERED** by the owner. The remaining items below are **operational asset/content deliverables** needed during implementation and content population.

---

## 1. Resolved Strategic Questions (Closed in Discovery)

| Question ID | Topic | Resolution (`VERIFIED` by Owner) |
| :--- | :--- | :--- |
| `RES-01` | Career Tenure (`10 anos` vs `12+ anos`) | **Resolved:** `"mais de 12 anos de estrada"` is canonical (Block C3). |
| `RES-02` | Public Email (`danilo@portfoliodanilo.com` vs `dannovaisv@gmail.com`) | **Resolved:** `danilo@portfoliodanilo.com` is the sole canonical public email (Block GH1). |
| `RES-03` | Contact Section Background (Light Grey vs Dark Ghost) | **Resolved:** Migrate all contact sections to dark Ghost `#040013`; keep only Brand Strip in `#0048FF` blue (Block A2). |
| `RES-04` | Language Strategy (Hybrid EN/PT vs Switcher) | **Resolved:** 100% PT-BR default + PT/EN header switcher (Block A2, B2). |
| `RES-05` | Portfolio Filter Categories | **Resolved:** 6 filters — `TODOS OS CASES`, `CAMPANHAS`, `BRANDING & PACKINGS`, `VIDEOS & MOTIONS`, `INTELIGÊNCIA ARTIFICIAL`, `WEBSITES & TECH` (Block D1). |
| `RES-06` | Standalone `/lab` Route | **Resolved:** Do not create `/lab`; keep navigation lean and categorize AI/Tech under `/portfolio` filters (Block I1). |
| `RES-07` | 2nd Home Visual Impact Video vs 3rd Canvas Shader | **Resolved:** Insert 2nd video right after Featured Projects (Bento Grid), coexisting with the final Shader section (Block F1, GH1). |
| `RES-08` | Admin Architecture Scope | **Resolved:** Follow `.context/OLD-DOCS-PORTFOLIO-PAGES/04-ADMIN/` specifications (Block I2). |

---

## 2. Operational Content & Asset Dependencies (For Implementation Phase)

These items do not block architectural approval, but will be supplied or configured via `/admin/midia` and `/admin/trabalhos` during implementation:

| ID | Asset / Content Item | Target Location | Owner / Source | Fallback Until Uploaded |
| :--- | :--- | :--- | :--- | :--- |
| `DEP-01` | **New Atmospheric Editorial Portrait Photo** | `/sobre` Hero / Bio (`REQ-VIS-05`) | Danilo Novais (External Photo Asset → Upload via `/admin/midia`) | Existing R2 portrait with Ghost atmospheric color grading filter until final photo is uploaded. |
| `DEP-02` | **2nd Home Visual Impact Video File (`.mp4` / `.webm` + poster)** | `/` post-Bento Grid (`REQ-HOME-05`) | Danilo Novais (Upload via `/admin/midia` role `hero` / `custom`) | Configurable video slot in `/admin/midia` using R2 asset key `home/video.impact-02.desk.mp4`. |
| `DEP-03` | **Curriculum (CV) PDF File (PT-BR & EN)** | Global Footer + `/sobre` end of pillars (`REQ-CONV-03`) | Danilo Novais (Upload via `/admin/midia` asset type `file`) | R2 asset key `global/docs/curriculo-danilo-novais-pt.pdf` (and `-en.pdf`). |
| `DEP-04` | **WhatsApp Target Number & Pre-filled Greeting** | `/contato` & Global Contact Block (`REQ-CONV-05`) | Danilo Novais (Configured via env / `site_settings`) | Configurable `NEXT_PUBLIC_WHATSAPP_URL` (`https://wa.me/...`). |
| `DEP-05` | **Category Re-assignment for the 15 Live Projects** | `/admin/trabalhos` → `/portfolio` (`REQ-PORT-02`) | Danilo Novais via Admin CMS (or seed migration mapping each of the 15 slugs to the 5 non-All categories) | Seed mapping prepared during database migration review. |
| `DEP-06` | **English Label for `BRANDING & PACKINGS`** | `/portfolio` filter bar (`REQ-I18N-03`, `REQ-PORT-01`) | Confirm during i18n dictionary setup whether PT-BR label stays `"BRANDING & PACKINGS"` verbatim and EN label uses `"BRANDING & PACKAGING"` or `"BRANDING & PACKINGS"`. | Default to exact owner string `"BRANDING & PACKINGS"` in PT-BR dictionary. |
