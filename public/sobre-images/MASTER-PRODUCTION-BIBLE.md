# `/public/sobre-images` — Master Production Bible (Single-Take `/sobre`)

> **Project:** GHOST-PORTFOLIO-2.0 (`[PRODUCT NAME]: portfoliodanilo.com/sobre`)  
> **Scope:** Strictly `/public/sobre-images` — Audit, Directory Architecture, Frame Analysis, Scene Prompts, Storyboard Prompts, Sequential Video Prompts & Optimization Guide  
> **Target Variables (customize if reused across campaigns):**  
>
> - `[PRODUCT NAME]`: `GHOST-PORTFOLIO-2.0 (/sobre)`  
> - `[BRAND VOICE]`: `Ghost Design — editorial minimalism, executive precision, zero hype, silent authority`  
> - `[TONE]`: `Calm, cinematic, deliberate, tactile, high-contrast`  
> - `[AUDIENCE]`: `C-level executives, CMOs, founders, creative leadership recruiters, design directors`  
> **Skills Applied:** `orchestrate`, `scripting-and-storyboarding`, `video-storyboard`, `video-prompting-guide`, `google-flow-scripting`, `gpt-image-2-style-library`

---

## 0. Master Cross-Reference Index (`Frames → Scene Prompts → Storyboards → Videos`)

> **Production Render JSON (6-Pillar Validated · `veo-3.1-generate-001`):** [`FLOW-OPTIMIZED-PRODUCTION-PROMPTS.json`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/FLOW-OPTIMIZED-PRODUCTION-PROMPTS.json) · [`VEO-3.1-AUDIT-REPORT.md`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/VEO-3.1-AUDIT-REPORT.md)

| Clip | Scroll % | Editorial Moment | Start → End Frames | Scene Prompts | Storyboard Status & Asset | Video Prompt |
| :---: | :---: | :--- | :--- | :---: | :--- | :---: |
| **`clip-01`** | `0%–16%` | **01 · Presença** (*Sou Danilo Novais.*) | [`KF-00.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-01/KF-00.png) → [`KF-01.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-01/KF-01.png) | [KF-00](#kf-00-prompt) / [KF-01](#kf-01-prompt) | 🟢 **Direct Start→End** (95% overlap; cropped sheet archived) | [VID-01](#vid-01) |
| **`clip-02`** | `16%–33%` | **02 · Manifesto Ghost** (*Você não vê tudo...*) | [`KF-01.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-02/KF-01.png) → [`KF-02.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-02/KF-02.png) | [KF-02](#kf-02-prompt) | ✅ **Approved (`2172×724`)** — [`storyboard-clip-02-3x1.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/04-storyboards/storyboard-clip-02-3x1.png) | [VID-02](#vid-02) |
| **`clip-03`** | `33%–50%` | **03 · O Olhar** (*Antes da técnica, o olhar.*) | [`KF-02.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-03/KF-02.png) → [`KF-03.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-03/KF-03.png) | [KF-03](#kf-03-prompt) | ✅ **Approved (`2172×724`)** — [`storyboard-clip-03-3x1.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/04-storyboards/storyboard-clip-03-3x1.png) | [VID-03](#vid-03) |
| **`clip-04`** | `50%–67%` | **04 · Do Traço à Direção** (*Do rabisco...*) | [`KF-03.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-04/KF-03.png) → [`KF-04.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-04/KF-04.png) | [KF-04](#kf-04-prompt) | ✅ **Approved (`2172×724`)** — [`storyboard-clip-04-3x1.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/04-storyboards/storyboard-clip-04-3x1.png) *(End Frame soberano)* | [VID-04](#vid-04) |
| **`clip-05`** | `67%–84%` | **05 · O Invisível** (*Design não enfeita. Conduz.*) | [`KF-04.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-05/KF-04.png) → [`KF-05.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-05/KF-05.png) | [KF-05](#kf-05-prompt) | ✅ **Approved (`2172×724`)** — [`storyboard-clip-05-3x1.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/04-storyboards/storyboard-clip-05-3x1.png) | [VID-05](#vid-05) |
| **`clip-06`** | `84%–100%` | **06 · Expansão** (*Tecnologia amplifica método.*) | [`KF-05.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-06/KF-05.png) → [`KF-06.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/03-clips/clip-06/KF-06.png) | [KF-06](#kf-06-prompt) | ✅ **Approved (`2172×724`)** — [`storyboard-clip-06-3x1.png`](file:///Users/danilonovais/GHOST-PORTFOLIO-2.0/public/sobre-images/04-storyboards/storyboard-clip-06-3x1.png) | [VID-06](#vid-06) |

---

## 1. Project Audit Report

### 1.1 Pre-Organization State

- **Total files audited:** 47 active files + 7 macOS `.DS_Store` files across 10 ad-hoc folders (`clip-01`..`clip-06`, `DAN-CHARACTER`, `REFS`, `_old`, and root).
- **Codebase impact check:** `grep -rn "sobre-images" src/ next.config.*` returned **0 references** — safe to reorganize without breaking any Next.js route.
- **Key defects discovered & fixed:**
  1. **`KF-03` Camera Orientation Continuity Break:** `clip-03/KF-03.png` (10:12 AM) correctly preserves the vintage camera's **back-three-quarter orientation** (viewfinder facing viewer, lens barrel pointing right, matching `KF-00/01/02/06`). However, `clip-03/KF-03.2.PNG` and `clip-04/KF-03.PNG` still used an older **180°-flipped camera** (front lens facing viewer), which also contaminated `storyboard-clip-03.1.png` and `storyboard-clip-03.2.png`. **Fix:** `02-keyframes/KF-03.png`, `03-clips/clip-03/KF-03.png`, and `03-clips/clip-04/KF-03.png` are now SHA-256 identical to the corrected `KF-03.png`; flipped assets are preserved in `99-archive/`.
  2. **Fragmented Documentation:** 8 overlapping `.md` files (~284 KB) existed in root with conflicting file paths and unsanitized prompts. **Fix:** Unified into this single `MASTER-PRODUCTION-BIBLE.md`; originals preserved untouched in `99-archive/legacy-docs/`.
  3. **Missing Storyboards:** `clip-01` and `clip-04` lacked storyboard sheets, and `clip-03` needs regeneration with the corrected `KF-03.png`.
  4. **Mixed Extensions & Permissions:** `.PNG`/`.png` casing inconsistency and `600` (`-rw-------`) permissions normalized to lowercase `.png` and `644`.

### 1.2 Organized Directory Architecture

```text
public/sobre-images/
├── MASTER-PRODUCTION-BIBLE.md          # Single source of truth (all prompts, analysis, guides)
├── README.md                           # Quick Getting Started & directory map
├── 01-references/
│   ├── character-raw/                  # 10 raw portrait photos (formerly DAN-CHARACTER/)
│   ├── character-sheets/               # 5 character sheets (formerly REFS/danilo-character-sheet*)
│   └── mascot/                         # GhostMascot.png (formerly REFS/GhostMascot.png)
├── 02-keyframes/                       # 7 canonical single-source keyframes (KF-00.png..KF-06.png)
├── 03-clips/                           # 6 ready-to-upload Start/End pairs for Google Flow
│   ├── clip-01/                        # KF-00.png + KF-01.png
│   ├── clip-02/                        # KF-01.png + KF-02.png
│   ├── clip-03/                        # KF-02.png + KF-03.png (synced!)
│   ├── clip-04/                        # KF-03.png (synced!) + KF-04.png
│   ├── clip-05/                        # KF-04.png + KF-05.png
│   └── clip-06/                        # KF-05.png + KF-06.png
├── 04-storyboards/                     # 3 approved 3x1 contact sheets (clips 02, 05, 06)
└── 99-archive/                         # Non-destructive preservation of all legacy files
    ├── legacy-docs/                    # Original 8 .md files
    ├── legacy-keyframes/               # Flipped KF-03s, _old/, stray REFS/KF-02*
    ├── legacy-storyboards/             # Flipped clip-03 sheets & wide-start clip-05 3x3
    └── _legacy-dirs/                   # Empty original folders (non-destructive)
```

---

## 2. Visual Bible & Canonical Handles (Policy-Safe)

> **Google Flow Safety Rule:** Never use real full names, biometric phrases (`exact facial identity`), trademarked names (`Apple MacBook`, `Bearbrick`), hex codes (`#...`), or em dashes in Google Flow / Veo 3.1 video or storyboard prompts. Use canonical `@PascalCase` handles below.

| Handle | Role | Locked Visual Attributes |
| :--- | :--- | :--- |
| **`@person_generation`** | Seated protagonist | Adult man (~44, lean build), wavy dark-brown textured mullet hair, light stubble with mustache and goatee, transparent acetate eyeglasses with royal-blue temples, structured dark navy blazer, white crew-neck t-shirt, thin silver chain, metallic wristwatch on right wrist, sacred geometry forearm/wrist tattoos. |
| **`@GhostMascot`** | Floating brand mascot | Translucent white woven-fabric ghost with soft natural cloth folds, two vertical matte-black oval eyes, matte-black over-ear headphones with continuous glowing neon magenta earcup ring, warm golden-amber underglow beneath its wavy hem. Never turn orange; never remove headphones; no limbs or mouth. |
| **`@GhostStudio`** | Fixed dark studio set | Glossy black reflective desk, open silver laptop at center, void-black shadows, electric blue and ghost cyan neon/LED practical lights, warm amber hanging pendant lamp. Left: blue geometric neon, palm plant, dark wall panel (`DESIGN, NÃO É SÓ ESTÉTICA.` + `ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS`), vintage black SLR analog camera (back/viewfinder facing viewer, lens pointing right) on stacked hardcover books (`BRAND` over `CREATIVE DIRECTION`). Right foreground: matte-black mug (`IDEAS / PEOPLE / IMPACT`), flat black smartphone, brushed-metal pen holder with pens. Right rear: photo moodboard with `GOOD IDEAS BETTER RESULTS`, warm amber pendant, glowing blue widescreen monitor with cyan linear art, chrome bear figurine. |

---

## 3. Frame-by-Frame Visual Analysis (Step 3)

| Frame | Resolution | Framing & Lens | `@person_generation` State | `@GhostMascot` Position & Action | Key Foreground / Background Props | Lighting & Safe Area (Web UI Copy) |
| :---: | :---: | :--- | :--- | :--- | :--- | :--- |
| **`KF-00`** | `1672×941` | Wide-medium frontal (`35mm T2.0`) | Centered, looking down at open silver laptop, both wrists near keyboard | Left midground at shoulder height, upright idle hover, facing slightly right | Full desk visible: camera (back facing viewer) + `BRAND`/`CREATIVE DIRECTION` books (L); `IDEAS PEOPLE IMPACT` mug + pen holder (R); manifesto wall + moodboard + rear blue monitor | Deep void-black shadows, electric blue left/rear practicals, warm amber pendant + Ghost hem glow. **Safe Area:** Bottom-left/lower desk. |
| **`KF-01`** | `1679×937` | Medium frontal (~6% closer, `35mm`) | Slightly turned ~5°, blue screen reflection on glasses, right hand on keyboard | Left midground, slightly closer, subtle cloth ripple, calm gaze toward laptop | Same full set with mild forward parallax; desktop reflections crisp | Identical lighting balance; warm amber reflection on glossy desk. **Safe Area:** Bottom-left (`Cols 1–5`). |
| **`KF-02`** | `1672×941` | Medium-close (`35–45mm`, shifted left-center) | Right-center, deeply focused on laptop screen | Glided rightward toward `@person_generation`'s right shoulder, tilted ~25° forward peeking at laptop without blocking wall text | Left manifesto wall (`DESIGN, NÃO É SÓ ESTÉTICA.`) clearly legible; camera & books in soft lower-left bokeh | Cool blue monitor/laptop light on face; magenta ring & amber hem crisp. **Safe Area:** Right third (`Cols 7–12`). |
| **`KF-03`** | `1672×941` | Low-angle close-up (`50–65mm T1.5`) | Soft bokeh in right background behind laptop | Descended low behind vintage camera, upright/slightly tilted observing camera | **CRITICAL LOCK:** Vintage black SLR camera seen from **back-three-quarter** (viewfinder facing viewer, lens barrel pointing right) atop `BRAND` + `CREATIVE DIRECTION` books, razor-sharp | Warm amber underglow kissing top of camera & book spines; blue neon bokeh left. **Safe Area:** Upper-right (`Cols 7–12`). |
| **`KF-04`** | `1672×941` | Low-angle tabletop close-up (`50mm T1.8`) | Soft bokeh on left behind open laptop | Hovering right-midground behind brushed-metal pen holder, tilted slightly forward | Razor-sharp matte-black `IDEAS / PEOPLE / IMPACT` mug, flat smartphone, brushed-metal pen holder with blue/black pens | Mixed warm amber pendant reflections + cool blue desk rim highlights. **Safe Area:** Left third (`Cols 1–5`). |
| **`KF-05`** | `1672×941` | Medium shot angled slightly up (`50mm T2.0`) | Out of frame left (clean dark edge) | Center-left midground, turned right in 3/4 profile facing rear blue monitor | Crisp rear widescreen blue monitor with cyan art, chrome bear figurine reflecting amber/blue, warm pendant lamp, `GOOD IDEAS BETTER RESULTS` poster, left manifesto wall in soft depth | Electric blue LED strip + cyan monitor glow + warm amber pendant & Ghost hem. **Safe Area:** Left half (`Cols 1–6`). |
| **`KF-06`** | `1672×941` | Wide establishing pull-back (`30–35mm T2.4`) | Centered, calm posture at open silver laptop | **Right midground** beside `@person_generation` (in front of rear monitor/moodboard), upright serene hover | Complete studio restored in balanced deep focus: camera (back facing viewer) + books (L), mug + pen holder (R), manifesto wall + moodboard + chrome bear | Full atmospheric equilibrium (void-black, electric blue, cyan, amber, magenta). **Safe Area:** Lower-left (`Cols 1–6`). |

---

## 4. Unified Scene Image Prompts (`KF-00`–`KF-06`) (Step 4)

> **Style Library Template (`gpt-image-2-style-library`):** *Editorial Live-Action 35mm Cinema Still + Photorealistic CGI Mascot Integration*.  
> **Multi-Tool Compatibility:** Copy the main prompt block directly into **GPT-Image 2** (with 4 reference images: `01-references/character-sheets/danilo-character-sheet.jpg`, previous approved keyframe, `02-keyframes/KF-00.png`, `01-references/mascot/GhostMascot.png`), **Midjourney v6** (append `--ar 16:9 --style raw --v 6.1`), **DALL-E 3**, or **SDXL/Flux**.

### Global Scene Continuity & Negative Block (Apply to All Keyframes)

- **Visual Style & Mood:** `[TONE]` live-action 35mm cinema still for `[PRODUCT NAME]` (`[BRAND VOICE]`, aimed at `[AUDIENCE]`). Authentic unretouched human skin (visible pores where resolved, natural stubble, realistic diffuse response), deep void-black shadows (`#040013`), electric blue (`#0048ff`) and ghost cyan (`#4fe6ff`) practical lights, warm amber pendant light, continuous neon magenta (`#f501d3`) headphone ring on white woven-fabric Ghost.
- **Global Negative Prompt:** `plastic skin, waxy skin, airbrushed skin, CGI human, cartoon compositing, altered facial structure, wrong glasses, missing tattoos, ghost turning orange, missing headphones, extra ghosts, moved or rotated props, front camera lens facing viewer on KF-03, scrambled text, added watermarks, borders, subtitles, HDR halos, oversaturated neon`.

#### <a id="kf-00-prompt"></a>`KF-00` — Master Establishing Frame (`0%`)

```text
Photorealistic 35mm cinema still (T2.0, 16:9 landscape), eye-level wide-medium frontal shot inside a dark minimalist creative director's studio. At center behind a glossy black reflective desk sits a lean 44-year-old man with wavy dark-brown textured mullet hair, light stubble and goatee, transparent acetate glasses with royal-blue temples, structured navy blazer over white crew-neck t-shirt, thin silver chain, metal wristwatch, and forearm tattoos, quietly focused on an open silver laptop. Floating on the left midground at shoulder height is one translucent white woven-fabric Ghost mascot with two vertical matte-black oval eyes, matte-black over-ear headphones with a glowing neon magenta earcup ring, and warm golden-amber underglow beneath its wavy hem. Fixed studio props: blue geometric neon and tropical palm on far left; dark wall panel reading "DESIGN, NÃO É SÓ ESTÉTICA." above "ESTRATÉGIA / IDEIAS / PESSOAS / TECNOLOGIA / RESULTADOS"; vintage black SLR analog camera seen from back-three-quarter (viewfinder facing viewer, lens barrel pointing right) atop stacked hardcover books reading "BRAND" and "CREATIVE DIRECTION" on left desk; matte-black mug reading "IDEAS / PEOPLE / IMPACT", flat smartphone, and brushed-metal pen holder on right desk; rear moodboard with "GOOD IDEAS BETTER RESULTS", warm amber hanging pendant lamp, glowing blue widescreen monitor with cyan linear art, and chrome bear figurine in right background. Deep void-black shadows, electric blue and cyan practical lighting, warm amber reflections on glossy desk, natural film grain.
```

#### <a id="kf-01-prompt"></a>`KF-01` — Subtle Axial Dolly-In (`16%`)

```text
Seamless photorealistic 35mm cinema still (T2.0, 16:9) continuing directly from KF-00: virtual camera moved straight forward 6-8% along the central axis with a gentle 5-degree shift. The same lean man in navy blazer, white t-shirt, and royal-blue-temple transparent acetate glasses sits focused on the open silver laptop, cool blue screen light reflecting subtly in his lenses, right hand resting naturally near the keyboard. On the left midground, the exact same translucent white woven-fabric Ghost with glowing neon magenta headphone ring and warm amber underglow hovers calmly at shoulder height with natural cloth folds. All studio props, vintage camera back-three-quarter orientation, wall typography, moodboard, rear blue monitor, and deep void-black/electric-blue/warm-amber lighting remain locked with natural forward parallax.
```

#### <a id="kf-02-prompt"></a>`KF-02` — Manifesto & Screen Complicity (`33%`)

```text
Seamless photorealistic 35mm-45mm cinema still (T1.8, 16:9) continuing from KF-01: camera orbited gently rightward and pushed closer into a medium-close framing. The same man in navy blazer and transparent acetate glasses sits right-of-center focused on his open silver laptop. The exact same white woven-fabric Ghost with black oval eyes, glowing neon magenta headphone ring, and warm amber underglow has glided smoothly rightward from the left midground toward the man's right shoulder, tilting 25 degrees forward to peek curiously at the laptop screen without blocking the legible left wall panel ("DESIGN, NÃO É SÓ ESTÉTICA." and vertical list). Left foreground vintage camera (back-three-quarter view) and "BRAND / CREATIVE DIRECTION" books soften naturally in shallow depth of field; deep void-black, electric blue, cyan, and warm amber lighting stays strictly consistent.
```

#### <a id="kf-03-prompt"></a>`KF-03` — The Eye Before Technique (`50%` — **Camera Orientation Locked**)

```text
Seamless photorealistic 65mm cinema still (T1.5, 16:9, shallow depth of field) continuing from KF-02: low-angle close-up pushed into the left foreground of the glossy black reflective desk. Razor-sharp focus on the vintage black SLR analog camera resting atop the stacked hardcover books ("BRAND" on top, "CREATIVE DIRECTION" underneath). CRITICAL ORIENTATION LOCK: the vintage camera is seen from its exact original back-three-quarter angle (black textured leatherette rear back door, optical viewfinder eyepiece, top dials, and side profile of the lens barrel pointing away to the right — NEVER rotated with the front lens facing the viewer). Just behind the camera in soft midground focus hovers the exact same white woven-fabric Ghost with glowing neon magenta headphone ring and warm amber underglow kissing the top of the camera and book spines. In the right background, the seated man at his silver laptop and the right-side studio props melt into smooth optical bokeh, preserving dark negative space in the upper-right quadrant.
```

- **Additional Negative Prompt for `KF-03`:** `camera facing viewer, front lens glass visible, rotated camera body, reversed camera angle, mirror-flipped props`.

#### <a id="kf-04-prompt"></a>`KF-04` — From Sketch to Direction (`67%`)

```text
Seamless photorealistic 50mm cinema still (T1.8, 16:9) continuing from KF-03: low-angle tabletop tracking framing on the right foreground of the glossy black reflective desk. Razor-sharp focus on the matte-black ceramic mug reading "IDEAS / PEOPLE / IMPACT" (three lines), the flat black smartphone resting beside it, and the brushed-metal cylindrical pen holder filled with dark/blue pens and markers, catching warm amber pendant reflections and electric-blue desk highlights. Just behind the pen holder in soft midground focus hovers the exact same white woven-fabric Ghost with glowing neon magenta headphone ring and warm amber underglow. On the left half, the open silver laptop and the seated man in navy blazer and glasses dissolve into soft dark bokeh, creating clean dark negative space on the left third.
```

#### <a id="kf-05-prompt"></a>`KF-05` — Architecture of the Invisible (`84%`)

```text
Seamless photorealistic 50mm cinema still (T2.0, 16:9) continuing from KF-04: medium shot elevated and angled toward the right rear workstation and moodboard wall. Sharp focus on the glowing blue widescreen rear monitor displaying abstract electric-blue and cyan linear artwork, the horizontal blue LED desk strip, the chrome bear figurine catching amber, blue, and magenta reflections, the warm amber hanging pendant lamp above, and the upper moodboard wall featuring "GOOD IDEAS BETTER RESULTS". Floating center-left in crisp focus is the exact same white woven-fabric Ghost with glowing neon magenta headphone ring and warm amber underglow, turned in three-quarter profile facing right toward the rear monitor like a silent curator. The dark left manifesto wall remains softly legible on the far left; the seated man is naturally outside the frame.
```

#### <a id="kf-06-prompt"></a>`KF-06` — Full Convergence Pull-Back (`100%`)

```text
Seamless photorealistic 32mm cinema still (T2.4, 16:9) continuing from KF-05: wide architectural establishing shot pulled back to center, restoring the entire dark minimalist creative director's studio in balanced deep focus. The same lean man in navy blazer, white t-shirt, and royal-blue-temple transparent acetate glasses sits calmly at center working on his open silver laptop. Hovering serenely on the RIGHT midground beside him (in front of the rear blue monitor and chrome bear figurine) is the exact same white woven-fabric Ghost with glowing neon magenta headphone ring and warm amber underglow. Every studio prop sits in its exact original world position and orientation: vintage camera (back-three-quarter view) atop "BRAND" and "CREATIVE DIRECTION" books on the left desk, "IDEAS / PEOPLE / IMPACT" mug and brushed-metal pen holder on the right desk, palm and blue neon on far left, manifesto wall, moodboard, and warm amber pendant lamp. Balanced void-black, electric blue, cyan, and amber illumination with clean dark foreground reflection on the lower-left desk.
```

---

## 5. Unified Storyboard Image Prompts (`clip-01`–`clip-06`) (Step 5)

> **Dual Standard Support:**
>
> - **Primary (`google-flow-scripting` 3×1 Contact Sheet — Recommended for Google Flow Veo 3.1):** 3 horizontal `16:9` panels (`Panel A = 0s Start Frame`, `Panel B = 4s Midpoint`, `Panel C = 8s End Frame`) with thin solid black borders and NO text labels drawn on the image. Save approved sheets to `04-storyboards/storyboard-clip-0X-3x1.png`.
> - **Optional (`video-storyboard` 3×3 Grid — For fine beat-by-beat pacing):** 9 panels (`1s × 8` + `0.5s` or `1s × 8` for 8s clip), top-left panel number, top-right duration.

### <a id="sb-01"></a>Storyboard 01 (`clip-01`: `KF-00.png` → `KF-01.png`) — ⚠️ **Needs Generation**

- **Operator Attachments:** `03-clips/clip-01/KF-00.png` (Panel A) + `03-clips/clip-01/KF-01.png` (Panel C) + `01-references/mascot/GhostMascot.png`.
- **Save Output To:** `04-storyboards/storyboard-clip-01-3x1.png`.

```text
GENERATE THE STORYBOARD IMAGE NOW.

INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached reference images; do not render any new words, labels, panel numbers, captions, or watermarks.

Generate ONE finished horizontal 3x1 storyboard contact sheet containing exactly three 16:9 widescreen panels arranged left to right (Panel A, Panel B, Panel C) separated by thin solid black borders, depicting three static instants from an 8-second continuous shot inside @GhostStudio.

REFERENCE HANDLES: @person_generation (adult man seated at center wearing dark navy blazer, white crew-neck t-shirt, transparent acetate eyeglasses with royal-blue temples, wavy dark-brown hair, light stubble, wristwatch, forearm tattoos), @GhostMascot (floating translucent white woven-fabric ghost with two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, warm golden-amber underglow beneath its wavy hem), @GhostStudio (dark minimalist studio with glossy black reflective desk, open silver laptop, void-black shadows, electric blue and ghost cyan neon lighting, warm amber pendant lamp, dark left wall panel, vintage black analog camera seen from behind with viewfinder facing viewer atop stacked hardcover books, matte-black mug, brushed-metal pen holder, rear moodboard, blue widescreen rear monitor, and chrome bear figurine).

CAMERA PLAN FOR THE SEGMENT: subtle motorized axial dolly-in with a 5-degree shift from KF-00.png to KF-01.png.

PANEL A FRAMING (0s opening): static wide-medium frontal composition matching KF-00.png exactly, with @person_generation centered looking down at the open silver laptop and @GhostMascot floating calmly on the left midground at shoulder height.
PANEL B FRAMING (4s midpoint): static medium composition roughly 4 percent closer than Panel A along the same axial line, with @person_generation subtly tilted toward the laptop screen and @GhostMascot hovering calmly on the left with gentle fabric fold variation and warm amber reflection on the desk.
PANEL C FRAMING (8s final): static medium composition matching KF-01.png exactly, slightly closer with @person_generation angled gently toward the silver laptop and @GhostMascot steady on the left midground.

CONTINUITY RULES: identical room layout, identical vintage camera back-facing orientation, identical wardrobe, glasses, and lighting direction across all three panels; @GhostMascot must remain translucent white woven fabric with glowing neon magenta headphones and warm amber underglow in every panel.
FORBIDDEN: no written plan, no scene breakdown, no asset list, no follow-up questions, no extra panels, no invented characters, no invented hand gestures, no extra props, no panel letters or timecodes drawn on the image.

Return ONLY the completed 3x1 storyboard contact-sheet image.
```

### <a id="sb-02"></a>Storyboard 02 (`clip-02`: `KF-01.png` → `KF-02.png`) — ✅ **Approved Asset Exists** (`04-storyboards/storyboard-clip-02-3x1.png`)

- **Operator Attachments (if regenerating):** `03-clips/clip-02/KF-01.png` + `03-clips/clip-02/KF-02.png` + `01-references/mascot/GhostMascot.png`.

```text
GENERATE THE STORYBOARD IMAGE NOW.

INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached reference images; do not render any new words, labels, panel numbers, captions, or watermarks.

Generate ONE finished horizontal 3x1 storyboard contact sheet containing exactly three 16:9 widescreen panels arranged left to right (Panel A, Panel B, Panel C) separated by thin solid black borders, depicting three static instants from an 8-second continuous shot inside @GhostStudio.

REFERENCE HANDLES: @person_generation (adult man seated behind glossy black desk in dark navy blazer, white crew-neck t-shirt, transparent acetate eyeglasses with royal-blue temples, wavy dark-brown hair, light stubble, wristwatch, forearm tattoos), @GhostMascot (floating translucent white woven-fabric ghost with two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, warm golden-amber underglow), @GhostStudio (dark studio with glossy black desk, open silver laptop, void-black shadows, electric blue and ghost cyan neon lighting, warm amber pendant lamp, dark left wall panel, foreground desk props, rear blue monitor, and chrome bear figurine).

CAMERA PLAN FOR THE SEGMENT: motorized slider dolly-in arcing gently rightward from KF-01.png to KF-02.png while @GhostMascot glides rightward toward the shoulder of @person_generation.

PANEL A FRAMING (0s opening): static medium composition matching KF-01.png exactly, with @GhostMascot upright on the left midground and @person_generation focused on the open silver laptop.
PANEL B FRAMING (4s midpoint): static medium-close composition halfway through the rightward arc, with @GhostMascot positioned mid-glide halfway between the left wall panel and the right shoulder of @person_generation, beginning a slight 12-degree forward tilt while keeping the dark left wall panel clear behind it.
PANEL C FRAMING (8s final): static medium-close composition matching KF-02.png exactly, with @GhostMascot leaning 25 degrees forward beside the shoulder of @person_generation to observe the laptop screen while the left wall panel stays legible behind it.

CONTINUITY RULES: identical room layout, identical wardrobe, glasses, and lighting direction across all three panels; @GhostMascot must remain translucent white woven fabric with glowing neon magenta headphones and warm amber underglow in every panel.
FORBIDDEN: no written plan, no scene breakdown, no asset list, no follow-up questions, no extra panels, no invented characters, no invented props, no panel letters or timecodes drawn on the image.

Return ONLY the completed 3x1 storyboard contact-sheet image.
```

### <a id="sb-03"></a>Storyboard 03 (`clip-03`: `KF-02.png` → `KF-03.png`) — 🔄 **Regenerate With Fixed Camera Orientation**

- **Operator Attachments:** `03-clips/clip-03/KF-02.png` (Panel A) + `03-clips/clip-03/KF-03.png` (Panel C — **corrected back-facing camera**) + `01-references/mascot/GhostMascot.png`.
- **Save Output To:** `04-storyboards/storyboard-clip-03-3x1.png`.

```text
GENERATE THE STORYBOARD IMAGE NOW.

INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached reference images; do not render any new words, labels, panel numbers, captions, or watermarks.

Generate ONE finished horizontal 3x1 storyboard contact sheet containing exactly three 16:9 widescreen panels arranged left to right (Panel A, Panel B, Panel C) separated by thin solid black borders, depicting three static instants from an 8-second continuous shot inside @GhostStudio.

REFERENCE HANDLES: @person_generation (adult man seated in navy blazer, white t-shirt, transparent acetate eyeglasses with royal-blue temples behind open silver laptop), @GhostMascot (floating translucent white woven-fabric ghost with two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, warm golden-amber underglow), @GhostStudio (dark studio with glossy black desk, vintage black analog SLR camera resting on two stacked hardcover books on the left foreground, open silver laptop at center, matte-black mug and brushed-metal pen holder on the right, void-black shadows, electric blue and ghost cyan neon lighting, warm amber pendant lamp).

CAMERA PLAN FOR THE SEGMENT: gimbal descending arc and dolly-in from eye level down to the left foreground desk surface from KF-02.png to KF-03.png.

CRITICAL PROP ORIENTATION LOCK: in ALL THREE panels, the vintage black analog camera on the stacked books MUST remain in its exact back-three-quarter orientation from KF-02.png and KF-03.png, showing the black leatherette rear door, optical viewfinder eyepiece facing the viewer, and lens barrel pointing away to the right; NEVER rotate the camera to face its front glass lens toward the viewer.

PANEL A FRAMING (0s opening): static medium-close composition matching KF-02.png exactly, at eye level with @GhostMascot leaning near the shoulder of @person_generation.
PANEL B FRAMING (4s midpoint): static mid-descent composition angled downward halfway between eye level and desk level, bringing the back-facing vintage black analog camera and stacked books larger into the lower-left foreground while @GhostMascot floats midway down behind the camera and @person_generation begins softening into optical bokeh on the right.
PANEL C FRAMING (8s final): static low-angle close-up matching KF-03.png exactly, razor-sharp on the back-three-quarter vintage black analog camera (viewfinder facing viewer, lens pointing right) and stacked books with @GhostMascot hovering low right behind the camera and @person_generation softly blurred in the background.

CONTINUITY RULES: identical desk props, identical back-facing vintage camera orientation, identical lighting direction, and identical @GhostMascot white woven fabric, glowing magenta headphones, and warm amber underglow across all three panels.
FORBIDDEN: no rotated camera facing viewer, no front lens glass facing camera, no written plan, no scene breakdown, no asset list, no follow-up questions, no extra panels, no invented characters, no invented props, no panel letters or timecodes drawn on the image.

Return ONLY the completed 3x1 storyboard contact-sheet image.
```

### <a id="sb-04"></a>Storyboard 04 (`clip-04`: `KF-03.png` → `KF-04.png`) — ⚠️ **Needs Generation**

- **Operator Attachments:** `03-clips/clip-04/KF-03.png` (Panel A — **synced corrected camera**) + `03-clips/clip-04/KF-04.png` (Panel C) + `01-references/mascot/GhostMascot.png`.
- **Save Output To:** `04-storyboards/storyboard-clip-04-3x1.png`.

```text
GENERATE THE STORYBOARD IMAGE NOW.

INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached reference images; do not render any new words, labels, panel numbers, captions, or watermarks.

Generate ONE finished horizontal 3x1 storyboard contact sheet containing exactly three 16:9 widescreen panels arranged left to right (Panel A, Panel B, Panel C) separated by thin solid black borders, depicting three static instants from an 8-second continuous shot inside @GhostStudio.

REFERENCE HANDLES: @person_generation (adult man seated in navy blazer, white t-shirt, eyeglasses behind open silver laptop in soft bokeh), @GhostMascot (floating translucent white woven-fabric ghost with two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, warm golden-amber underglow), @GhostStudio (glossy black reflective desk with back-facing vintage black analog camera and stacked books on the left, open silver laptop at center, matte-black mug, flat smartphone, and brushed-metal pen holder with pens on the right, void-black shadows, electric blue and ghost cyan lighting, warm amber pendant light).

CAMERA PLAN FOR THE SEGMENT: low-angle motorized slider truck-right tracking shot skimming across the glossy black desk plane from KF-03.png to KF-04.png.

PANEL A FRAMING (0s opening): static low-angle close-up matching KF-03.png exactly, focused on the back-three-quarter vintage black analog camera (viewfinder facing viewer, lens pointing right) and stacked books on the left with @GhostMascot behind the camera.
PANEL B FRAMING (4s midpoint): static low-angle tabletop composition centered halfway across the glossy desk directly in front of the open silver laptop, with the back-facing vintage camera exiting the far left edge, the black mug and brushed-metal pen holder entering on the right edge, @person_generation softly out of focus behind the laptop, and @GhostMascot gliding mid-crossing in soft midground bokeh behind the right side of the laptop.
PANEL C FRAMING (8s final): static low-angle close-up matching KF-04.png exactly, razor-sharp on the matte-black mug, flat smartphone, and brushed-metal pen holder on the right with @GhostMascot hovering behind the pen holder and @person_generation blurred on the left.

CONTINUITY RULES: consistent low desk-level horizon line, identical desk props, identical lighting palette, and identical @GhostMascot white woven fabric, glowing magenta headphones, and warm amber underglow across all three panels.
FORBIDDEN: no rotated vintage camera, no written plan, no scene breakdown, no asset list, no follow-up questions, no extra panels, no invented characters, no invented props, no panel letters or timecodes drawn on the image.

Return ONLY the completed 3x1 storyboard contact-sheet image.
```

### <a id="sb-05"></a>Storyboard 05 (`clip-05`: `KF-04.png` → `KF-05.png`) — ✅ **Approved Asset Exists** (`04-storyboards/storyboard-clip-05-3x1.png`)

- **Operator Attachments (if regenerating):** `03-clips/clip-05/KF-04.png` + `03-clips/clip-05/KF-05.png` + `01-references/mascot/GhostMascot.png`.

```text
GENERATE THE STORYBOARD IMAGE NOW.

INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached reference images; do not render any new words, labels, panel numbers, captions, or watermarks.

Generate ONE finished horizontal 3x1 storyboard contact sheet containing exactly three 16:9 widescreen panels arranged left to right (Panel A, Panel B, Panel C) separated by thin solid black borders, depicting three static instants from an 8-second continuous shot inside @GhostStudio.

REFERENCE HANDLES: @GhostMascot (floating translucent white woven-fabric ghost with two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, warm golden-amber underglow), @GhostStudio (dark studio with glossy black foreground desk holding matte-black mug and brushed-metal pen holder, rear workstation with glowing electric-blue and cyan widescreen monitor, horizontal blue LED strip, chrome bear figurine, warm amber hanging pendant lamp, upper moodboard wall, and dark left wall panel under void-black shadows).

CAMERA PLAN FOR THE SEGMENT: gimbal diagonal pedestal-up and gentle dolly-in rising past the foreground desk tools toward the rear blue monitor workstation from KF-04.png to KF-05.png.

PANEL A FRAMING (0s opening): static low-angle close-up matching KF-04.png exactly, focused on the matte-black mug and brushed-metal pen holder with @GhostMascot hovering behind them on the upper right.
PANEL B FRAMING (4s midpoint): static mid-elevation composition rising past the top rim of the pen holder (now dropping softly out of the bottom edge in bokeh), revealing the chrome bear figurine and glowing blue rear widescreen monitor coming into sharper focus while @GhostMascot rises diagonally toward center-left midground.
PANEL C FRAMING (8s final): static medium composition matching KF-05.png exactly, with @GhostMascot sharply framed center-left facing right toward the glowing blue widescreen rear monitor, chrome bear figurine reflecting amber and blue lights below, warm pendant lamp above, and dark left wall panel visible on the left.

CONTINUITY RULES: identical rear workstation layout, identical practical lighting, and identical @GhostMascot white woven fabric, glowing magenta headphones, and warm amber underglow across all three panels.
FORBIDDEN: no written plan, no scene breakdown, no asset list, no follow-up questions, no extra panels, no invented characters, no invented props, no panel letters or timecodes drawn on the image.

Return ONLY the completed 3x1 storyboard contact-sheet image.
```

### <a id="sb-06"></a>Storyboard 06 (`clip-06`: `KF-05.png` → `KF-06.png`) — ✅ **Approved Asset Exists** (`04-storyboards/storyboard-clip-06-3x1.png`)

- **Operator Attachments (if regenerating):** `03-clips/clip-06/KF-05.png` + `03-clips/clip-06/KF-06.png` + `01-references/mascot/GhostMascot.png`.

```text
GENERATE THE STORYBOARD IMAGE NOW.

INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached reference images; do not render any new words, labels, panel numbers, captions, or watermarks.

Generate ONE finished horizontal 3x1 storyboard contact sheet containing exactly three 16:9 widescreen panels arranged left to right (Panel A, Panel B, Panel C) separated by thin solid black borders, depicting three static instants from an 8-second continuous shot inside @GhostStudio.

REFERENCE HANDLES: @person_generation (adult man seated at center wearing dark navy blazer, white crew-neck t-shirt, transparent acetate eyeglasses with royal-blue temples, wavy dark-brown hair, light stubble, silver chain, wristwatch, forearm tattoos), @GhostMascot (floating translucent white woven-fabric ghost with two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, warm golden-amber underglow), @GhostStudio (complete dark creative office with glossy black desk, open silver laptop at center, dark left wall panel, palm plant and blue neon, back-facing vintage camera on stacked books on the left desk, matte-black mug and brushed-metal pen holder on the right desk, rear moodboard, warm amber pendant lamp, chrome bear figurine, and blue widescreen rear monitor).

CAMERA PLAN FOR THE SEGMENT: gimbal diagonal pull-back with a gentle centering orbit widening from the rear blue monitor workstation back to the complete wide establishing shot from KF-05.png to KF-06.png.

PANEL A FRAMING (0s opening): static medium composition matching KF-05.png exactly, showing @GhostMascot center-left facing right toward the glowing blue widescreen rear monitor and chrome bear figurine.
PANEL B FRAMING (4s midpoint): static medium-wide composition halfway through the diagonal pull-back, revealing @person_generation re-entering the left-center seated behind the open silver laptop while @GhostMascot floats on the right midground in front of the blue rear monitor and chrome bear figurine.
PANEL C FRAMING (8s final): static wide establishing composition matching KF-06.png exactly, with @person_generation centered working calmly at the open silver laptop and @GhostMascot hovering serenely on the right midground beside him, all foreground and background studio props aligned under balanced void-black, electric blue, cyan, and warm amber lighting.

CONTINUITY RULES: identical room architecture, identical wardrobe, glasses, and lighting balance across all three panels; @GhostMascot must remain translucent white woven fabric with glowing neon magenta headphones and warm amber underglow in every panel.
FORBIDDEN: no written plan, no scene breakdown, no asset list, no follow-up questions, no extra panels, no invented characters, no invented props, no panel letters or timecodes drawn on the image.

Return ONLY the completed 3x1 storyboard contact-sheet image.
```

---

## 6. Unified Sequential Video Prompts (`clip-01`–`clip-06`) (Step 6)

### 6.1 Production Technical Spec (Multi-Engine Compatibility)

| Engine | Mode | Duration | Resolution / FPS | Motion Intensity | Notes |
| :--- | :--- | :---: | :---: | :---: | :--- |
| **Google Flow (Veo 3.1 Fast / Quality)** *(Primary)* | First & Last Frame + Storyboard Ref | `8s` (or `6s`) | `1080p`, `16:9`, `24fps` | Constant linear (Low-Medium) | Paste Agent Memory below; `AUDIO: Intentional silence.`; zero quotes, zero em dashes. |
| **Kling 2.1 Pro** | Start + End Frame | `5s` | `1080p`, `16:9`, `24fps` | `0.45` (Smooth linear) | Use Global Negative Prompt in negative field. |
| **Runway Gen-3 / Gen-4** | Keyframe Interpolation | `5s` | `1080p`, `16:9`, `24fps` | Camera Motion: `Slow / Steady` | Disable dynamic camera shake. |
| **Luma Dream Machine / Sora** | Start + End Keyframe | `5s–8s` | `1080p`, `16:9`, `24fps` | Steady motorized gimbal | Attach `KF-0X` and `KF-0Y` directly. |

### 6.2 Google Flow Agent Memory Block (Sanitized — Paste Once in `Settings -> Memory`)

```text
seguindo SYSTEM DIRECTIVE: GOOGLE FLOW VEO 3.1 FIRST AND LAST FRAME INTERPOLATION

SURFACE: Google Flow
MODEL: Veo 3.1 Fast / Veo 3.1 Quality
MODE: First and Last Frame
ASPECT RATIO: 16:9
DURATION: 8s (or 6s)
AUDIO: Intentional silence.

1. CONTINUOUS SINGLE-TAKE INTERPOLATION (ZERO CUTS)
- Every generation bridges an attached Start Frame (KF-0X) to an attached End Frame (KF-0Y) guided by the approved 3x1 storyboard sheet as one unbroken, continuous real-time shot inside @GhostStudio.
- Never insert cuts, jump cuts, cross-dissolves, fade to black, teleportation, or abrupt camera resets between frames.
- Use exactly one smooth, constant-velocity motorized camera trajectory (gimbal, slider, dolly, pedestal, or gentle orbital arc) for bidirectional scroll scrub.

2. VISUAL CONTINUITY, ACCESSORIES, AND LIGHTING LOCK
- Maintain consistent appearance and wardrobe for @danilo-character-sheet directly from the attached Start Frame, Storyboard, and End Frame: wavy dark-brown hair, light stubble, transparent acetate eyeglasses with royal-blue temples, navy-blue blazer, white crew-neck t-shirt, silver chain, wristwatch, and forearm tattoos.
- Maintain consistent design for @GhostMascot: translucent white woven fabric with soft folds, two vertical matte-black oval eyes, matte-black over-ear headphones with glowing neon magenta earcup ring, and warm golden-amber underglow beneath its wavy hem. Never turn orange; never remove headphones.
- Maintain consistent @GhostStudio practical lighting and prop orientations (including the back-facing vintage analog camera on the left desk): void-black shadows, electric blue and ghost cyan neon and monitor glow, and warm amber pendant light.

3. TEXT, AUDIO & NEGATIVE POLICY
- INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters inside the attached Start Frame and End Frame; do not render any new words, labels, subtitles, captions, or watermarks.
- AUDIO: Intentional silence. No dialogue, no SFX, no room tone, no music.
- NEGATIVE: cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, flickering lights, distorted hands, shaky handheld camera, whip pan, heavy motion blur, subtitles, watermarks, audio artifacts.
```

### 6.3 Per-Clip Video Prompts (`clip-01` to `clip-06`)

> **Global Video Negative Prompt (All 6 Clips):**  
> `cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts`

#### <a id="vid-01"></a>`VID-01` (`clip-01`: `KF-00.png` → `KF-01.png` · `0%–16%`)

- **Attachments:** `03-clips/clip-01/KF-00.png` (Start) + `03-clips/clip-01/KF-01.png` (End) + `04-storyboards/storyboard-clip-01-3x1.png` (Midpoint Ref).
- **Camera:** Motorized axial dolly-in (6–8%, subtle 5° shift) · **Motion Intensity:** Low (constant linear) · **Spec:** `1080p`, `24fps`, `8s`, `16:9`.

```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-00.png) through the midpoint framing of the attached storyboard to the attached End Frame (KF-01.png) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth, constant-velocity motorized axial dolly-in with a subtle 5-degree shift while maintaining crisp deep-to-medium focus on @person_generation and @GhostMascot. Keep the appearance, wavy dark-brown hair, transparent acetate eyeglasses with royal-blue temples, navy blazer, white t-shirt, wristwatch, and forearm tattoos of @person_generation completely consistent as he breathes naturally with subtle finger typing motion and a slight head tilt toward the open silver laptop. Keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it bobs gently in weightless hover on the left with soft cloth ripples. Keep all practical @GhostStudio lighting stable with smooth specular reflections across the glossy black desk.

AUDIO: Intentional silence.

**Negative Prompt:**  
`cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts`
```

#### <a id="vid-02"></a>`VID-02` (`clip-02`: `KF-01.png` → `KF-02.png` · `16%–33%`)

- **Attachments:** `03-clips/clip-02/KF-01.png` (Start) + `03-clips/clip-02/KF-02.png` (End) + `04-storyboards/storyboard-clip-02-3x1.png` (Midpoint Ref).
- **Camera:** Motorized slider dolly-in arcing gently rightward + progressive rack focus · **Motion Intensity:** Low-Medium (constant linear) · **Spec:** `1080p`, `24fps`, `8s`, `16:9`.

```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-01.png) through the midpoint framing of the attached storyboard to the attached End Frame (KF-02.png) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth motorized slider dolly-in arcing gently rightward at constant linear speed with progressive rack focus settling onto @GhostMascot and the open silver laptop. Keep the appearance, transparent acetate eyeglasses with royal-blue temples, navy blazer, white t-shirt, wristwatch, and forearm tattoos of @person_generation completely consistent as he stays calmly focused on the laptop screen. Keep every physical detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it glides smoothly rightward from the left midground toward the shoulder of @person_generation, tilting gently forward in weightless suspension without obstructing the dark left wall panel. Maintain consistent void-black shadows, electric blue and cyan neon illumination, and warm amber practical light with natural reflections across the glossy desk.

AUDIO: Intentional silence. 
**Negative Prompt:**  
`cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts`
```



```

#### <a id="vid-03"></a>`VID-03` (`clip-03`: `KF-02.png` → `KF-03.png` · `33%–50%`)

- **Attachments:** `03-clips/clip-03/KF-02.png` (Start) + `03-clips/clip-03/KF-03.png` (End — **back-facing camera locked**) + `04-storyboards/storyboard-clip-03-3x1.png` (Midpoint Ref).
- **Camera:** Gimbal descending arc + dolly-in to left tabletop + shallow DoF rack focus · **Motion Intensity:** Medium (constant linear) · **Spec:** `1080p`, `24fps`, `8s`, `16:9`.

```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-02.png) through the midpoint framing of the attached storyboard to the attached End Frame (KF-03.png) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth gimbal descending arc and dolly-in from eye level down to the left foreground of the glossy black desk at constant linear velocity, smoothly shifting into shallow depth of field locked crisply on the back-three-quarter vintage black analog camera (viewfinder facing viewer, lens barrel pointing right, never rotating) and stacked hardcover books while @person_generation and the rear studio melt into natural optical bokeh. Keep the glasses and navy blazer silhouette of @person_generation consistent in the soft background, and keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it descends smoothly behind the vintage camera. Keep the exact @GhostStudio lighting palette coherent with warm amber underglow kissing the top of the vintage camera and book spines with zero flicker.

AUDIO: Intentional silence.
**Negative Prompt:**  
`cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts`
```



```

#### <a id="vid-04"></a>`VID-04` (`clip-04`: `KF-03.png` → `KF-04.png` · `50%–67%`)

- **Attachments:** `03-clips/clip-04/KF-03.png` (Start — **synced**) + `03-clips/clip-04/KF-04.png` (End) + `04-storyboards/storyboard-clip-04-3x1.png` (Midpoint Ref).
- **Camera:** Low-angle motorized slider truck-right across glossy desk · **Motion Intensity:** Medium (constant linear) · **Spec:** `1080p`, `24fps`, `8s`, `16:9`.

```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-03.png) through the midpoint framing of the attached storyboard to the attached End Frame (KF-04.png) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth low-angle motorized slider truck-right tracking shot skimming across the glossy black desk plane at constant linear speed, passing cleanly in front of the open silver laptop and shifting the focal plane smoothly onto the matte-black mug, flat smartphone, and brushed-metal pen holder on the right foreground. Keep the appearance, transparent acetate glasses, navy blazer, white t-shirt, and working hands of @person_generation consistent in soft left-midground bokeh, and keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it glides fluidly from left to right behind @person_generation and the laptop to settle in a calm weightless hover behind the pen holder. Keep all @GhostStudio lighting completely steady as crisp reflections sweep smoothly across the polished tabletop.

AUDIO: Intentional silence.
**Negative Prompt:**  
`cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts`
```


```

#### <a id="vid-05"></a>`VID-05` (`clip-05`: `KF-04.png` → `KF-05.png` · `67%–84%`)

- **Attachments:** `03-clips/clip-05/KF-04.png` (Start) + `03-clips/clip-05/KF-05.png` (End) + `04-storyboards/storyboard-clip-05-3x1.png` (Midpoint Ref).
- **Camera:** Gimbal diagonal pedestal-up + gentle dolly-in + rack focus to rear monitor · **Motion Intensity:** Medium (constant linear) · **Spec:** `1080p`, `24fps`, `8s`, `16:9`.

```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-04.png) through the midpoint framing of the attached storyboard to the attached End Frame (KF-05.png) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth gimbal diagonal pedestal-up and gentle dolly-in rising past the foreground desk tools toward the rear workstation at constant linear motion, with progressive rack focus moving crisply onto @GhostMascot, the glowing blue widescreen rear monitor, and the chrome bear figurine. Keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it rises gracefully into the center-left midground and rotates gently toward the rear monitor in calm observation with soft cloth ripples. Maintain all @GhostStudio lighting and background architecture without drift, with crisp amber-blue-magenta reflections shifting naturally across the chrome figurine.

AUDIO: Intentional silence. 
**Negative Prompt:**  
`cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts`
```


```

#### <a id="vid-06"></a>`VID-06` (`clip-06`: `KF-05.png` → `KF-06.png` · `84%–100%`)

- **Attachments:** `03-clips/clip-06/KF-05.png` (Start) + `03-clips/clip-06/KF-06.png` (End) + `04-storyboards/storyboard-clip-06-3x1.png` (Midpoint Ref).
- **Camera:** Gimbal diagonal pull-back + centering orbit to wide establishing shot · **Motion Intensity:** Medium (constant linear) · **Spec:** `1080p`, `24fps`, `8s`, `16:9`.

```text
INTENTIONAL TEXT IN THE IMAGE: preserve only the existing diegetic text already printed on walls, books, mug, and posters in the attached Start Frame and End Frame; do not add any new words, labels, captions, subtitles, or watermarks.

One unbroken, continuous single-take shot inside @GhostStudio bridging the attached Start Frame (KF-05.png) through the midpoint framing of the attached storyboard to the attached End Frame (KF-06.png) with zero cuts, zero fades, and zero abrupt transitions. Execute one smooth gimbal diagonal pull-back with a gentle centering orbit widening at constant linear speed from the rear blue monitor to restore the complete wide architectural framing of the office, transitioning smoothly into balanced deep focus encompassing @person_generation, @GhostMascot, and the entire workstation. Keep the appearance, wavy dark-brown hair, transparent acetate eyeglasses with royal-blue temples, navy blazer, white t-shirt, silver chain, wristwatch, and forearm tattoos of @person_generation completely consistent as he sits calmly centered working at his open silver laptop. Keep every detail of @GhostMascot consistent (translucent white woven fabric, two vertical black oval eyes, matte-black over-ear headphones with glowing neon magenta ring, and warm golden-amber underglow) as it glides gracefully into a steady weightless hover on the right midground beside @person_generation. Maintain all @GhostStudio props and lighting balance settling smoothly into calm visual harmony.

AUDIO: Intentional silence.

**Negative Prompt:**  
`cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, missing headphones, altered glasses, rotated vintage camera, wardrobe change, morphing, visual drift, flickering lights, distorted hands, shaky handheld camera, fast whip pan, heavy motion blur, subtitles, captions, floating text, watermarks, audio artifacts`
```

```

---

## 7. Project Optimization & Post-Production Pipeline (Step 8)

### 7.1 Architectural & Deployment Optimization Recommendations

1. **Move Production Source Assets Out of `public/` Before Next Production Deploy:** `/public/sobre-images` currently holds **~130 MB** of raw reference photos, high-res PNGs, and markdown bibles. In Next.js / Vercel, everything inside `public/` is deployed as publicly accessible static assets. **Recommendation (separate future task):** Relocate this entire workspace to a non-public folder (e.g. `production/sobre-video/` or Cloudflare R2) and keep only final compressed WebP scroll-scrub frames in R2/CDN.
2. **Single Source of Truth for Keyframes:** Always update `02-keyframes/KF-0X.png` first, then copy to the two adjacent clip folders in `03-clips/` so boundary frames never fall out of sync (preventing the `KF-03` camera-flip bug permanently).
3. **Consistency Best Practices for Future Clips:**
   - **Previz Before Credits:** Always generate and approve the `3×1` storyboard contact sheet before spending Veo 3.1 / Kling credits.
   - **Lock Orientation Explicitly:** Any asymmetrical prop (camera, laptop, mug handle) must declare its exact orientation in both the positive and negative prompt.
   - **Motion-Only When Frames Are Strong:** Once `Start Frame` + `End Frame` + `Agent Memory` are attached in Google Flow, avoid re-describing static room details excessively; focus on linear camera path + subject micro-motion.

### 7.2 Updated FFmpeg Scrollytelling Pipeline (Aligned to New `03-clips/` Paths)

Once `clip-01.mp4` through `clip-06.mp4` are saved inside `03-clips/clip-01/`..`03-clips/clip-06/`:

```bash
# 1. Stitch 6 clips into zero-cut master (drops 1 duplicate boundary frame per splice)
ffmpeg \
  -i public/sobre-images/03-clips/clip-01/clip-01.mp4 \
  -i public/sobre-images/03-clips/clip-02/clip-02.mp4 \
  -i public/sobre-images/03-clips/clip-03/clip-03.mp4 \
  -i public/sobre-images/03-clips/clip-04/clip-04.mp4 \
  -i public/sobre-images/03-clips/clip-05/clip-05.mp4 \
  -i public/sobre-images/03-clips/clip-06/clip-06.mp4 \
  -filter_complex "\
    [0:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1[v0]; \
    [1:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v1]; \
    [2:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v2]; \
    [3:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v3]; \
    [4:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v4]; \
    [5:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,trim=start_frame=1,setpts=PTS-STARTPTS[v5]; \
    [v0][v1][v2][v3][v4][v5]concat=n=6:v=1:a=0[vout]" \
  -map "[vout]" -c:v libx264 -crf 16 -preset slow -pix_fmt yuv420p -movflags +faststart \
  public/sobre-images/sobre-single-take-master.mp4

# 2. Extract Desktop (1600x900) & Mobile (720x1080) WebP scroll-scrub frames
mkdir -p public/sobre-images/05-exports/desktop public/sobre-images/05-exports/mobile
ffmpeg -i public/sobre-images/sobre-single-take-master.mp4 -vf "fps=6,scale=1600:900:flags=lanczos" -c:v libwebp -q:v 78 -compression_level 6 -preset photo public/sobre-images/05-exports/desktop/frame-%04d.webp
ffmpeg -i public/sobre-images/sobre-single-take-master.mp4 -vf "fps=4,scale=-2:1080:flags=lanczos,crop=720:1080:(iw-720)/2:0" -c:v libwebp -q:v 74 -compression_level 6 -preset photo public/sobre-images/05-exports/mobile/frame-%04d.webp
```

---

## 8. Getting Started & Next Steps

### Quick Start (3 Steps)

1. **Generate the 3 remaining/updated storyboards** using Section 5 (`SB-01`, `SB-03` with fixed camera, `SB-04`) and save them into `04-storyboards/`.
2. **Generate all 6 clips in Google Flow (Veo 3.1)** by pasting Section 6.2 into `Agent Memory`, attaching `Start Frame` + `End Frame` from `03-clips/clip-0X/` + `storyboard-clip-0X-3x1.png`, and running prompts `VID-01` through `VID-06`.
3. **Run the FFmpeg pipeline** in Section 7.2 to stitch `sobre-single-take-master.mp4` and extract WebP frames for `/sobre` scroll-scrubbing, then verify rendered UI at `375px` and `1440px` before uploading to Cloudflare R2.

### Assumptions Documented

- All 6 clips target `16:9` widescreen, `1080p`, `24fps`, silent (`AUDIO: Intentional silence.`) for scroll-scrub playback.
- `KF-03.png` (10:12 AM, back-facing camera) is the canonical truth for `KF-03`, superseding `KF-03.2.PNG` and the older `clip-04/KF-03.PNG`.
- `.DS_Store` files and legacy directories were preserved non-destructively inside `99-archive/_legacy-dirs/`.
