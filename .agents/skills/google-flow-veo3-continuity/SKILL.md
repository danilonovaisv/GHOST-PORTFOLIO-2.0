---
name: google-flow-veo3-continuity
description: Enforces single-take visual continuity for Veo 3.1 First + Last Frame interpolation and Reference Ingredients (up to 3) across multi-clip Google Flow / Gemini API video pipelines, preventing cuts, morphing, character drift, and safety-filter false positives.
---

# Google Flow & Veo 3.1 Single-Take Continuity Skill (`google-flow-veo3-continuity`)

## 1. Purpose
Guarantee pixel-accurate, zero-cut continuity across sequential Veo 3.1 clips generated via **First + Last Frame Interpolation** (`image` + `last_frame`) and optional **Reference Ingredients** (up to 3 locked assets) without regenerating the entire video when a single scene needs adjustment.

## 2. Non-Negotiable Visual Invariants (`GHOST-PORTFOLIO-2.0 /sobre`)

| Domain | Locked Invariants |
| :--- | :--- |
| **`@GhostMascot`** | Translucent white woven fabric with soft gravitational folds and wavy hem; two vertical matte-black oval eyes; matte-black over-ear headphones with glowing neon magenta ring (`#f501d3` in CSS/design docs, written as `neon magenta` in Veo prompts to prevent text bleed); warm golden-amber underglow beneath the hem. **Never** shift to translucent orange and **never** remove the headphones. |
| **`@CreativeLead`** | Seated adult creative lead at center desk: wavy dark-brown hair, light stubble, transparent acetate eyeglasses with royal-blue temples, navy-blue blazer, white crew-neck t-shirt, silver chain, wristwatch, forearm tattoos. Use neutral role handle `@CreativeLead` (never real proper names) to prevent Google Flow celebrity-filter false positives. |
| **`@GhostStudio`** | Dark minimalist studio with glossy black reflective desk, open silver laptop, left dark wall panel (`DESIGN, NÃO É SÓ ESTÉTICA.`), vintage black analog camera on stacked hardcover books (`BRAND` / `CREATIVE DIRECTION`), matte-black mug (`IDEAS PEOPLE IMPACT`) and pen holder, warm amber hanging pendant lamp, rear blue widescreen monitor, moodboard (`GOOD IDEAS BETTER RESULTS`), and chrome bear figurine. |
| **Color Palette** | Void-black (`#040013`) & deep navy (`#0b0d3a`) shadows, electric blue (`#0048ff`) & ghost cyan (`#4fe6ff`) practical lights, neon magenta (`#f501d3`) headphone accent, and warm amber practical rim/underglow. |
| **Chain Continuity** | Strict zero-cut handoff: `scene[N].end_frame` **MUST** equal `scene[N+1].start_frame` (`KF-00 -> KF-01 -> KF-02 -> KF-03 -> KF-04 -> KF-05 -> KF-06`). |

## 3. Operational Rules

1. **Always Dry-Run First:** Never invoke live paid Veo 3.1 generation before `python3 scripts/veo3-pipeline/pipeline.py --dry-run` passes all continuity, file-existence, and safety-hygiene checks.
2. **First + Last Frame Chaining (`veo_first_last_to_video`):**
   - Attach exact `start_frame` and `end_frame` per clip.
   - Use **one** continuous constant-velocity motorized camera trajectory (gimbal, slider, dolly, pedestal, gentle orbit) so consecutive clips stitch seamlessly and support bidirectional scroll scrub.
3. **Reference Ingredients (`veo_ingredients_to_video`, max 3):**
   - Lock up to 3 neutral-named reference files:
     1. `public/sobre-images/01-references/mascot/GhostMascot.png`
     2. `public/sobre-images/01-references/character-sheets/person_generation.jpg`
     3. Optional scene-specific `storyboard-clip-0X-3x1.png` (never inject wide `KF-00.png` into close-up clips `clip-03..05`).
4. **Anti-Filter & Anti-Text-Bleed Hygiene:**
   - Never include real full names, biometric phrases (`exact facial identity`), trademarked product names (`Apple MacBook`, `Bearbrick`), or raw hex codes (`#0048ff`, `#f501d3`) inside Veo positive prompts.
   - Always attach the strict `negative_prompt` blocking cuts, jump cuts, morphing, ghost turning orange, missing headphones, subtitles, and shaky camera.
5. **Incremental Regeneration:**
   - Re-render only failing clips via `--scene clip-0X --execute`; preserve approved segments and metadata (`clip-0X.meta.json`).
6. **Zero-Cut Concatenation:**
   - Drop 1 duplicate boundary frame on clips `02..06` via FFmpeg `trim=start_frame=1,setpts=PTS-STARTPTS` before `concat=n=6:v=1:a=0`.

## 4. Verification Checklist
- [ ] `python3 scripts/veo3-pipeline/pipeline.py --dry-run` exits `0`.
- [ ] Every clip's `end_frame` matches the next clip's `start_frame`.
- [ ] Zero real-person names, hex codes, or em dashes in assembled positive prompts.
- [ ] Per-scene `.meta.json` records `prompt_hash`, `start_frame`, `end_frame`, and `status`.
