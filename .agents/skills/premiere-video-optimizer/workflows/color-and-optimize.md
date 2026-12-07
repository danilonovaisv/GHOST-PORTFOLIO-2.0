# Color and Optimize Workflow

## Purpose
Structure a clean Lumetri color pipeline and optimize timeline performance and export settings for Adobe Premiere Pro deliveries.

## When to Use
- User asks to adjust or grade color across clips or sequences
- User wants to speed up timeline playback or prepare export settings

## Prerequisites
- Target delivery platform or broadcast spec (aspect ratio, frame rate, codec, loudness target) and clip color notes

## Steps

### Step 1: Normalize Color and Correct Exposure
Convert log/RAW footage to the working color space first, then balance temperature/tint, exposure, contrast, highlights, and shadows.

**Why:** Clean technical baselines make shot matching predictable and prevent clipping or crushed blacks.

### Step 2: Match Shots and Apply Creative Look
Match exposure, contrast, and hue across adjacent shots using scopes (Waveform, RGB Parade) and skin-tone checks before applying creative adjustments or LUTs.

**Why:** Consistent shot-to-shot continuity keeps viewer attention on the story rather than color jumps.

### Step 3: Optimize Timeline and Export Specs
Reduce effect/nesting overhead, use proxies or preview renders for heavy layers, and align export codec, bitrate/profile, frame rate, and loudness (-14 LUFS typical for web/social or project target).

**Why:** Matching sequence and export parameters prevents re-encode quality loss and audio level surprises after export.

## Output
- Color pipeline order, shot-matching notes, and timeline/export optimization checklist

## Quality Check
Before completing, verify:
- [ ] Technical correction precedes creative look/LUT application
- [ ] Scope and skin-tone checks are explicitly noted
- [ ] Export video and loudness settings match the delivery target
