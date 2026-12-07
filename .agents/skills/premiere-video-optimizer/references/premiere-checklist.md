# Premiere Pro Audit and Optimization Checklist

## Purpose
Provide a concise reference table for auditing clips, stabilization, color, and timeline/export readiness in Adobe Premiere Pro.

## When to Load
Load this reference when generating a structured audit or handoff checklist for a Premiere Pro project.

---

| Stage | What to Check | Target / Safe Baseline | Manual Verification Needed |
| --- | --- | --- | --- |
| Footage & Sequence | Resolution, frame rate, VFR, color space | Matches sequence; constant frame rate; log normalized | Confirm audio sync and no dropped frames |
| Stabilization | Camera motion type, jitter, rolling shutter | No Motion (locked) or Smooth Motion 5% to 25%, Subspace Warp | Check frame edges, crop scale, and warp artifacts |
| Color (Lumetri) | White balance, exposure, contrast, shot match, LUT | Balanced highlights/shadows, consistent skin tones | Inspect Waveform, RGB Parade, and calibrated preview |
| Timeline & Export | Heavy effects/nesting, proxies, codec, loudness | Clean stack, matched frame rate, -14 LUFS (or target spec) | Watch full export for render glitches and audio peaks |
