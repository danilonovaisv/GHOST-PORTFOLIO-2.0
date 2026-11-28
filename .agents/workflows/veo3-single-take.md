---
description: Incremental Veo 3.1 single-take video generation workflow (First + Last Frame chaining, continuity QA, and zero-cut FFmpeg stitching)
---

# Workflow: Veo 3.1 Single-Take Video Pipeline (`veo3-single-take`)

## Triggers
- Generating or regenerating one or more segments of `/sobre` (`clip-01`..`clip-06`) via Veo 3.1 First + Last Frame interpolation.
- Stitching approved single-take segments into a zero-cut master MP4 and WebP scroll-scrub frames.

## 1. Pre-Flight Checks
1. Verify local runtime & assets exist:
   - Keyframes `public/sobre-images/02-keyframes/KF-00.png` through `KF-06.png`.
   - Reference ingredients `public/sobre-images/01-references/mascot/GhostMascot.png` and `public/sobre-images/01-references/character-sheets/person_generation.jpg`.
   - Canonical prompt manifest `public/sobre-images/VEO-3.1-CANONICAL-PROMPTS.json`.
2. Verify credentials (never print or commit real keys):
   - **Gemini API:** `GEMINI_API_KEY` (or `GOOGLE_API_KEY`) exported in shell.
   - **Vertex AI / Agent Platform:** `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION`, `GOOGLE_GENAI_USE_ENTERPRISE=true` + ADC login.
   - **each::labs (optional):** `EACHLABS_API_KEY` + `--cdn-base https://assets.portfoliodanilo.com`.

## 2. Dry-Run Validation (Mandatory Before Paid Calls)
```bash
python3 scripts/veo3-pipeline/pipeline.py --dry-run --concat
```
Confirm:
- `Chain check : PASS (6 scenes, zero-cut handoff verified)`
- Every clip reports `[DRY-RUN OK]` with zero hygiene violations (no real names, no raw hex codes, no trademarks).
- FFmpeg concat command previews cleanly.

## 3. Incremental API Execution (Human Approval Required Before Paid Render)
- **Single-scene test / re-run** (recommended first, e.g. `clip-01` with fast model):
```bash
python3 scripts/veo3-pipeline/pipeline.py --execute --scene clip-01 --model veo-3.1-fast-generate-001
```
- **Resume remaining scenes** (skips already-completed clips with matching `prompt_hash`):
```bash
python3 scripts/veo3-pipeline/pipeline.py --execute --resume
```
- **Force re-generate one failing scene** without touching prior scenes:
```bash
python3 scripts/veo3-pipeline/pipeline.py --execute --scene clip-03 --force
```

## 4. Post-Render Continuity Verification & Zero-Cut Stitching
1. Inspect each rendered `public/sobre-images/03-clips/clip-0X/clip-0X.mp4` and its `clip-0X.meta.json`:
   - `@GhostMascot` remains translucent white woven fabric with glowing neon magenta headphones and warm amber underglow (zero orange drift).
   - `@CreativeLead` preserves glasses, navy blazer, and posture with zero face morphing.
   - End frame of `clip-0N` visually matches Start frame of `clip-0(N+1)`.
2. Stitch all 6 approved clips with 1 duplicate boundary frame removed on clips `02..06`:
```bash
python3 scripts/veo3-pipeline/pipeline.py --execute --concat --resume
```
3. Output master is saved to `public/sobre-images/03-clips/sobre-single-take-master.mp4`.
