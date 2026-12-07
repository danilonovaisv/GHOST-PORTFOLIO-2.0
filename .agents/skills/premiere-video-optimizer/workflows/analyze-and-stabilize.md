# Analyze and Stabilize Workflow

## Purpose
Audit clip telemetry and camera motion in an Adobe Premiere Pro project to decide which clips need stabilization and with what safe parameters.

## When to Use
- User asks to inspect footage specs or detect shake/jitter
- User needs Warp Stabilizer settings for clips in a sequence

## Prerequisites
- Clip list, sequence specs, or project/footage metadata available in the workspace or user prompt

## Steps

### Step 1: Audit Footage and Sequence Telemetry
Compare each clip's frame rate, resolution, pixel aspect ratio, and color space against the active sequence settings, and flag variable frame rate (VFR) or heavy compression.

**Why:** Mismatched timebases and VFR clips introduce cadence stutters and audio drift before effects are even evaluated.

### Step 2: Classify Camera Motion and Artifacts
Categorize each clip as locked/tripod, controlled camera move, handheld walk/pan, or erratic motion, noting rolling shutter skew or fine-detail blur.

**Why:** Stabilization should preserve intentional movement rather than flattening every camera move into a static lock.

### Step 3: Set Conservative Stabilization Parameters
Recommend **No Motion** for locked shots and **Smooth Motion** for moving shots with conservative smoothness (5% to 25%) and **Subspace Warp**. Note crop/scale impact and mark extreme rolling shutter or high-frequency shake for manual review.

**Why:** Low-to-moderate smoothing reduces distracting jitter while keeping straight lines and textures natural.

## Output
- Clip-by-clip motion and telemetry table with recommended stabilization action and manual check notes

## Quality Check
Before completing, verify:
- [ ] Sequence vs. clip frame rate and color space mismatches are noted
- [ ] Locked shots are not over-stabilized unnecessarily
- [ ] High-risk rolling shutter or warping cases are flagged for manual review
