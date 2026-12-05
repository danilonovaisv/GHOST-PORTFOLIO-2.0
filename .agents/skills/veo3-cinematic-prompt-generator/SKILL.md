---
name: veo3-cinematic-prompt-generator
description: Analyzes first/last frame images (local files) + scene description to generate Google Flow optimized VEO3 prompts for cinematic single-take videos. Supports both single-scene interpolation and multi-scene chained sequences with continuity locks. Output: Google Flow Frames-to-Video ready text prompt with Five-Part Formula structure.
---

# VEO3 Cinematic Prompt Generator

Generate Google Flow / VEO3 optimized prompts from first + last frame images and scene descriptions. Produces cinematic single-take video prompts with zero cuts, no camera shake, strict continuity locks for characters, palette, and environment.

## When to Use

- User has first_frame + last_frame image files + scene description → wants Google Flow ready prompt
- User wants VEO3 single-scene interpolation (first_frame → last_frame)
- User wants multi-scene chain (Scene N last_frame = Scene N+1 first_frame)
- User needs continuity locks: character identity, color palette, environment, props
- User wants Five-Part Formula prompts: Camera + Subject + Lighting/Palette + Photorealism + Audio

## Input

**Required:**
- `first_frame_path`: Local path to first frame image
- `last_frame_path`: Local path to last frame image
- `scene_description`: Text description of the cinematic transition

**Optional (for multi-scene chains):**
- `canonical_locks`: JSON with character, palette, environment, prop specifications
- `previous_last_frame_path`: Path to previous scene's last_frame (for chaining)
- `scene_number`: Scene index in sequence
- `duration_seconds`: 4, 6, or 8 (default 8)
- `aspect_ratio`: "16:9" or "9:16" (default "16:9")

## Output

Google Flow Frames-to-Video ready text prompt using Five-Part Formula:

```
CINEMATOGRAPHY & CAMERA: [Exact camera move - smooth continuous orbital/dolly/push-in, locked focal length, zero cuts, no shake]
SUBJECT ACTION & PACING: [Character movement from first_frame to last_frame with clear pacing - glides unhurriedly, turns head smoothly, etc.]
ENVIRONMENT & LIGHTING CONTINUITY: [Fixed light sources, reflections, palette stability, hex colors, no drift]
STYLE & PHOTOREALISM: [Photorealistic cinematography, lens characteristics, natural motion blur, 8K detail]
SOUNDSTAGE & AUDIO: [Ambient/SFX in brackets, e.g., [soft ambient studio hum], or dialogue in quotes]

NEGATIVE PROMPT: cuts, jump cuts, morphing, color shift, altered accessories, distorted text, extra limbs, blurry, flicker, camera shake, handheld, unstable, warping
```

## Steps

### 1. Receive & Validate Inputs
- Confirm local file paths exist for first_frame and last_frame
- Read scene_description
- If multi-scene: verify previous_last_frame matches current first_frame (continuity)
- Load canonical_locks if provided (character, palette, environment, props)

### 2. Analyze Frame Pair (Visual Analysis)
Extract from both frames:
- **Composition**: Camera angle, framing, subject position, depth
- **Lighting**: Key light direction, fill, color temperature, practical sources
- **Color Palette**: Dominant hex colors, accent colors, mood
- **Subject**: Identity markers (clothing, accessories, pose, expression)
- **Environment**: Set dressing, background text/signage, reflections, props
- **Motion Vectors**: Inferred movement direction from pose/position delta

### 3. Build Continuity Locks (Canonical Handles)
If not provided in input, derive and present for user confirmation:
- `@CharacterName`: Exact visual invariants (materials, hex colors, accessories, eye color)
- `@EnvironmentName`: Fixed spatial anchors, wall text, signage, prop positions
- `@PaletteName`: Hex codes for primary/secondary/accent, lighting temperature
- `@PropName`: Hero prop specs (material, color, position, typography)

**Present to user for approval before proceeding.**

### 4. Author Interpolation Prompt (Five-Part Formula)

**Part 1 - CINEMATOGRAPHY & CAMERA:**
- Specify exact continuous camera move type:
  - Orbital arc (degrees, direction, radius)
  - Dolly/push-in/pull-back (distance, speed curve)
  - Truck/pedestal (lateral/vertical shift)
  - Locked-off (static with subject motion only)
- Lock focal length (e.g., "35mm equivalent, no zoom")
- "Zero cuts, single continuous take, no camera shake, stabilized"

**Part 2 - SUBJECT ACTION & PACING:**
- Describe transition from first_frame pose → last_frame pose
- Pacing keywords: "glides unhurriedly", "moves with deliberate grace", "transitions smoothly"
- Micro-movements: breathing, subtle head turns, weight shifts
- Duration alignment: action completes exactly at clip end

**Part 3 - ENVIRONMENT & LIGHTING CONTINUITY:**
- Reinforce fixed light sources from frame analysis
- Lock palette hex codes: "Void black #040013 holds, electric blue #0048ff accents stable"
- Reflections consistent: "Mirror reflection matches subject position throughout"
- Background text/signage: "Wall text 'STUDIO' remains legible and unchanged"
- No color shift, no lighting flicker

**Part 4 - STYLE & PHOTOREALISM:**
- "Photorealistic 8K cinematography, natural lens breathing"
- Lens spec: "35mm T1.5, subtle vignette, organic film grain"
- "Natural motion blur on fast elements, zero AI morphing artifacts"
- "Accurate depth of field, subject separation maintained"

**Part 5 - SOUNDSTAGE & AUDIO:**
- Ambient in brackets: `[quiet studio ambient, subtle air handling hum]`
- Foley if relevant: `[soft fabric rustle on movement]`
- Or intentional silence: `[intentional silence]`

**NEGATIVE PROMPT (always included):**
```
cuts, jump cuts, morphing, color shift, altered accessories, distorted text, extra limbs, blurry, flicker, camera shake, handheld, unstable, warping, zooming, reframing, jitter
```

### 5. Multi-Scene Chain Handling
If `scene_number > 1` and `previous_last_frame_path` provided:
- Verify visual continuity: last_frame of Scene N-1 ≈ first_frame of Scene N
- Carry forward all canonical locks unchanged
- Add handoff note: "Scene N begins exactly where Scene N-1 ends - identical frame, seamless continuation"

### 6. Output Delivery
Present the complete Google Flow prompt in a copy-paste code block.
Include summary of continuity locks used.
Flag any risks: large spatial jumps, complex motion in short duration, missing reference images.

## Examples

### Single Scene Example
**Input:**
- first_frame: `/path/to/empty_room.jpg`
- last_frame: `/path/to/furnished_room.jpg`
- scene_description: "Furniture pieces fade in elegantly as room transforms from empty to fully decorated living room"

**Output:**
```
CINEMATOGRAPHY & CAMERA: Locked-off 35mm wide shot, zero camera movement, absolute stability, single continuous 8s take
SUBJECT ACTION & PACING: Sofa materializes at 2s, coffee table at 3.5s, floor lamp at 5s, bookshelf at 6.5s - each piece fades in with subtle scale-up from 0.95 to 1.0 over 0.8s, unhurried elegant pacing
ENVIRONMENT & LIGHTING CONTINUITY: Warm 3200K key light from left window holds constant, #E8D5B7 wall paint stable, #2C1810 walnut furniture grain consistent, floor reflection matches throughout
STYLE & PHOTOREALISM: Photorealistic 8K, 35mm T1.5, natural film grain, organic lens breathing, accurate depth of field
SOUNDSTAGE & AUDIO: [Quiet room tone, subtle whoosh on each piece materializing, warm wood creak at 6.5s]

NEGATIVE PROMPT: cuts, jump cuts, morphing, color shift, altered accessories, distorted text, extra limbs, blurry, flicker, camera shake, handheld, unstable, warping, zooming, reframing, jitter
```

### Multi-Scene Chain Example (Scene 2 of 3)
**Input:**
- first_frame: `/path/to/person_standing.jpg` (matches Scene 1 last_frame)
- last_frame: `/path/to/person_at_desk.jpg`
- scene_description: "Person walks to desk and sits, camera dolly follows smoothly"
- canonical_locks: { "@OfficeWorker": {...}, "@OfficeSet": {...}, "@Palette": {...} }
- previous_last_frame_path: `/path/to/person_standing.jpg`
- scene_number: 2

**Output:**
```
CINEMATOGRAPHY & CAMERA: Smooth dolly forward 2m tracking subject, 35mm locked, zero shake, continuous from Scene 1 end frame
SUBJECT ACTION & PACING: @OfficeWorker walks 3 steps to desk over 4s, natural gait, weight shift visible, sits at 6s with smooth torso lowering, hands find keyboard at 7.5s
ENVIRONMENT & LIGHTING CONTINUITY: @OfficeSet fluorescent 4500K overhead holds, #0048ff monitor glow stable, @Palette void black #040013 walls unchanged, wall clock "09:15" legible throughout
STYLE & PHOTOREALISM: Photorealistic 8K, 35mm T1.5, natural motion blur on walk, zero AI artifacts
SOUNDSTAGE & AUDIO: [Office HVAC hum, footsteps on carpet 4 beats, chair gentle scrape at 6s, keyboard soft tap at 7.5s]

NEGATIVE PROMPT: cuts, jump cuts, morphing, color shift, altered accessories, distorted text, extra limbs, blurry, flicker, camera shake, handheld, unstable, warping, zooming, reframing, jitter

CONTINUITY NOTE: Scene 2 begins at exact frame where Scene 1 ends - @OfficeWorker standing at mark, seamless single-take continuation
```

## Trigger Phrases
- "generate veo3 prompt from frames"
- "create google flow prompt first last frame"
- "veo3 cinematic prompt from images"
- "analyze frames for video generation"
- "single take video prompt veo3"
- "frames to video prompt generator"
- "continuous shot prompt veo3"

## Compatibility
- Works with: Google Flow UI (Frames-to-Video), each::labs API, Vertex AI Veo 3.1
- Requires: Local image file access, user confirmation on canonical locks
- Output: Plain text prompt (copy-paste ready for Google Flow)