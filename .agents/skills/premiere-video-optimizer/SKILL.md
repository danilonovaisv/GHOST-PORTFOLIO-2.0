---
name: premiere-video-optimizer
description: Analyze, stabilize, color-grade, and optimize video clips and timelines in Adobe Premiere Pro projects for IDE agents. Use when the user asks to analyze premiere video, stabilize clips in premiere, adjust or color grade video in premiere, optimize premiere timeline or export settings, audit footage in a premiere project, or standardize post-production steps across video edits.
---

# Premiere Video Optimizer

Standardizes clip analysis, stabilization planning, Lumetri color grading, and timeline/export optimization for Adobe Premiere Pro workflows used with IDE agents.

---

## When to Use

- User asks to analyze video clips, codecs, frame rates, or camera shake in a Premiere Pro project
- User wants safe Warp Stabilizer settings or rolling-shutter/jitter troubleshooting
- User asks for Lumetri color correction, creative look order, shot matching, or scope verification
- User wants timeline playback optimization, proxy/render recommendations, or export encoding specs
- User wants a repeatable technical checklist or handoff plan for Premiere Pro post-production

---

## Steps

### 1. Audit Clips and Sequence Specs
Inspect resolution, frame rate vs. sequence timebase, color space or log profile, codec type, and motion characteristics (locked tripod, handheld, pan/tilt, dolly) for every target clip.

**Why:** Catching variable frame rates, mismatched timebases, or heavy long-GOP codecs early prevents sync drift, wasted renders, and awkward motion artifacts later.

### 2. Plan Stabilization Safely
Use **No Motion** for static tripod or locked shots and **Smooth Motion** for intentional camera moves. Keep smoothness conservative (typically 5% to 25%), set method to **Subspace Warp**, avoid heavy scale cropping when borders can be handled cleanly, and flag rolling shutter skew or high-frequency jitter for manual/optical review.

**Why:** Pushing smoothness too high bends straight geometry, creates jelly/warping artifacts, and softens fine detail.

### 3. Structure Color Correction and Grading
Normalize log or camera color space first, then apply technical correction (white balance, exposure, contrast, highlights, shadows) before any creative look, LUT, or shot matching across cuts. Check Waveform, RGB Parade, and skin tones rather than relying only on uncalibrated monitors.

**Why:** Applying creative looks or matching shots before balancing exposure and white balance causes uneven color shifts across scenes.

### 4. Optimize Timeline and Export Readiness
Check codec playback efficiency, use proxies or render previews when needed, remove redundant nested sequences or duplicate effects, and verify export frame rate, bitrate/profile, and audio loudness (-14 LUFS for web/social or the required broadcast target).

**Why:** Clean sequence structure and matched delivery specs avoid dropped frames, playback stalls, and unnecessary re-encoding.

---

## Gotchas

- **Over-promising automated UI/scope tuning:** IDE agents cannot directly judge final visual polish or Lumetri scopes without inspected frames or user feedback, so separate deterministic checks from manual verification in Premiere Pro.
- **Skipping color order:** Never stack heavy creative looks or saturation boosts on top of uncalibrated log or clipped exposure.
- **Stabilizing every clip blindly:** Static shots or fast whip-pans often look worse with aggressive warp smoothing than left untouched or trimmed.
