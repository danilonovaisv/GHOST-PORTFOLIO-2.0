---
name: google-flow-veo3-continuity
description: Enforces single-take visual continuity for Veo 3.1 First + Last Frame interpolation and Reference Ingredients (up to 3) across Google Flow / Gemini API / MCP video pipelines, preventing cuts, morphing, character drift, and safety-filter false positives.
---

# Google Flow & Veo 3.1 Continuity Skill (`google-flow-veo3-continuity`)

## 1. Purpose
Guarantee pixel-accurate, zero-cut continuity across sequential Imagen 4 / Gemini Image keyframes and Veo 3.1 clips generated via **First + Last Frame Interpolation** (`first_frame_path` + `last_frame_path`) using either the `google-flow-media` MCP server (`generate_image`, `generate_video_veo`, `extract_video_frames`) or the dedicated `/sobre` CLI pipeline (`scripts/veo3-pipeline/pipeline.py`).

---

## 2. Core Continuity & Identity Rules

### 2.1 Incremental Keyframe Chaining (Zero-Cut Handoff)
- **Strict Handoff Rule:** `last_frame` of Scene `N` **MUST** be the exact `first_frame` of Scene `N+1`:
  `KF-00 -> KF-01 -> KF-02 -> ... -> KF-N`
- **Incremental Regeneration:** When a single segment fails QA, regenerate only that segment (`--scene clip-0X` or re-running `generate_video_veo` for that specific pair of keyframes) without regenerating prior approved clips.
- **Zero-Cut Stitching:** When concatenating sequential clips via FFmpeg, drop 1 duplicate boundary frame on clips `02..N` (`trim=start_frame=1,setpts=PTS-STARTPTS`) to eliminate micro-stutters.

### 2.2 Canonical Identity Locking (`@Handles` + Hex Palette)
Always lock recurring subjects, locations, and hero objects with canonical `@PascalCase` handles (never real proper names, to avoid celebrity-filter false positives) and exact Ghost Design System hex codes in design specs and keyframe image prompts:

| Canonical Handle | Role / Domain | Locked Visual & Chromatic Invariants |
| :--- | :--- | :--- |
| **`@Personagem`** | Generic Talent / Protagonist | Define silhouette, hair, eyewear, wardrobe fabric/cut, accessories, and posture once; repeat verbatim across all keyframes. Never use real people's names. |
| **`@Cenario`** | Generic Environment / Set | Lock architectural geometry, practical light fixtures, reflective surfaces, and depth anchors (`#040013` Void Black, `#0b0d3a` Deep Navy). |
| **`@Produto`** | Hero Object / Artifact | Lock material finish (brushed aluminum, matte glass, anodized carbon), scale, logo-free surfaces, and primary accent (`#0048ff`, `#4fe6ff`, `#f501d3`). |
| **`@GhostMascot`** | `/sobre` Mascot Invariant | Translucent white woven fabric with soft gravitational folds and wavy hem; two vertical matte-black oval eyes; matte-black over-ear headphones with glowing neon magenta ring (`#f501d3`); warm golden-amber underglow beneath the hem. **Never** shift to translucent orange and **never** remove the headphones. |
| **`@CreativeLead`** | `/sobre` Lead Invariant | Seated adult creative lead at center desk: wavy dark-brown hair, light stubble, transparent acetate eyeglasses with royal-blue temples (`#0048ff`), navy-blue blazer, white crew-neck t-shirt, silver chain, wristwatch, forearm tattoos. |
| **`@GhostStudio`** | `/sobre` Studio Invariant | Dark minimalist studio (`#040013` shadows), glossy black reflective desk, open silver laptop, left dark wall panel (`DESIGN, NÃO É SÓ ESTÉTICA.`), vintage black analog camera on stacked hardcover books (`BRAND` / `CREATIVE DIRECTION`), matte-black mug (`IDEAS PEOPLE IMPACT`), warm amber hanging pendant lamp, rear blue widescreen monitor (`#0048ff` / `#4fe6ff`), moodboard (`GOOD IDEAS BETTER RESULTS`), and chrome bear figurine. |

> **Anti-Text-Bleed Rule for Veo Video Prompts:** Keep exact hex codes (`#040013`, `#0048ff`, `#4fe6ff`, `#f501d3`) in keyframe specs (`generate_image`), and translate them to natural color descriptors (`deep void black`, `electric cobalt blue`, `ghost cyan`, `neon magenta`) inside `generate_video_veo` positive prompts so Veo does not render literal hex strings on screen.

---

## 3. Five-Part Motion Prompt Formula (Veo 3.1)

Every `generate_video_veo` prompt MUST follow this exact 5-part structure (no em dashes `—`; use periods, commas, or colons):

1. **Câmera (Camera Trajectory):** One continuous, constant-velocity motorized move (e.g., `Smooth motorized gimbal dolly-in from medium wide to tight over-the-shoulder, locked horizon, constant velocity`).
2. **Ação (Physics & Motion):** Concrete physical motion bridging `first_frame_path` to `last_frame_path` with zero abrupt jumps (e.g., `@GhostMascot floats steadily forward while @CreativeLead turns slightly toward the glowing monitor`).
3. **Continuidade de Luz & Paleta (Lighting & Palette Continuity):** Consistent practical sources and color temperatures matching keyframes (e.g., `Deep void black shadows, electric cobalt blue key rim from rear widescreen, subtle ghost cyan specular highlight on desk, warm amber underglow`).
4. **Óptica & Fotorrealismo (Optics & Photorealism):** Real cinema lens, aperture, and micro-texture (e.g., `Shot on 35mm cinema prime lens at T2.0, natural shallow depth of field, subtle film grain, physically accurate reflections and fabric weave`).
5. **Áudio / SFX entre colchetes (Audio / SFX Bracket):** Explicit bracketed sound design or intentional silence for web scroll-scrubbing:
   - With sound: `[SFX: subtle low-frequency sub-bass hum, soft fabric rustle, crisp studio room tone]`
   - Scroll-scrub / UI background: `[AUDIO: intentional silence, no dialogue, no SFX, no music]`

### Mandatory `negative_prompt` Guardrail
Always pass a strict `negative_prompt` in `generate_video_veo` to block cuts, morphing, and artifacts:

```text
hard cut, jump cut, scene transition, crossfade, camera shake, handheld jitter, morphing, melting geometry, distorted anatomy, extra limbs, face drift, identity shift, ghost turning orange, missing headphones, text overlay, subtitles, watermark, logo artifacts, compression blockiness, overexposed highlights
```

---

## 4. MCP Tool Mapping (`google-flow-media`)

1. **Keyframes (`generate_image`):**
   - Generate `KF-00`, `KF-01`, etc. in `public/assets/keyframes/` (`imagen-4.0-generate-001` for photorealism or `gemini-2.5-flash-image` for rapid ideation).
   - Inspect and approve all keyframes visually before calling Veo 3.1.
2. **Video Interpolation (`generate_video_veo`):**
   - Pass `first_frame_path` and `last_frame_path`, `fast_mode=True` (`veo-3.1-fast-generate-preview`) for rapid iteration or `fast_mode=False` (`veo-3.1-generate-preview`) for final master render.
   - Save `.mp4` outputs to `public/assets/videos/`.
3. **Web Scroll / Sprite Frames (`extract_video_frames`):**
   - Extract `frame_001.webp`..`frame_NNN.webp` at `fps=24` (or `12`/`15` for lightweight scroll scrub) into `public/assets/frames/`.

---

## 5. Verification Checklist
- [ ] Keyframes (`first_frame` / `last_frame`) approved visually before calling `generate_video_veo`.
- [ ] Every `scene[N].last_frame` matches `scene[N+1].first_frame`.
- [ ] Canonical `@Handles` used consistently; zero real-person names, trademarks, or raw hex strings inside Veo positive prompts.
- [ ] 5-part formula + mandatory `negative_prompt` applied.
- [ ] For `/sobre` batch pipeline: `python3 scripts/veo3-pipeline/pipeline.py --dry-run` exits `0`.
