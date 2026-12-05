"""Canonical visual invariants and pre-flight continuity validators for the Veo 3.1 single-take pipeline."""

from __future__ import annotations

import re
from pathlib import Path
from typing import Any

# Canonical locked invariants injected into every Veo 3.1 clip request.
# Written with color names (no raw hex codes) and neutral role handles to prevent
# Veo text-bleed and Google Flow celebrity-filter false positives.
GHOST_MASCOT_INVARIANT = (
    "Preserve @GhostMascot with zero drift: translucent white woven fabric with soft folds "
    "and wavy hem, two vertical matte-black oval eyes, matte-black over-ear headphones with "
    "glowing neon magenta earcup ring, and warm golden-amber underglow beneath its hem."
)

PALETTE_INVARIANT = (
    "Preserve studio palette and practical lighting: void-black and deep navy shadows, "
    "electric blue and ghost cyan neon and monitor glow, neon magenta headphone accent, "
    "and warm amber pendant light."
)

OFFICE_INVARIANT = (
    "Maintain exact @GhostStudio architecture and props across interpolation: glossy black "
    "reflective desk, open silver laptop, dark left wall panel with diegetic lettering, "
    "vintage analog camera on stacked hardcover books, matte-black mug, pen holder, "
    "warm amber pendant lamp, rear blue widescreen monitor, moodboard wall, and chrome bear figurine."
)

CONTINUITY_DIRECTIVE = (
    "One unbroken continuous single-take shot bridging Start Frame to End Frame with zero cuts, "
    "zero fades, and constant linear motorized camera motion."
)

TEXT_POLICY_PREFIX = (
    "INTENTIONAL TEXT IN THE IMAGE: preserve only existing diegetic text already printed on walls, "
    "books, mug, and posters in the attached Start Frame and End Frame; do not render any new words, "
    "labels, captions, subtitles, or watermarks."
)

DEFAULT_NEGATIVE_PROMPT = (
    "cuts, jump cut, cross-dissolve, fade to black, scene change, ghost turning orange, "
    "missing headphones, altered glasses, wardrobe change, morphing, visual drift, "
    "flickering lights, distorted hands, shaky handheld camera, fast whip pan, "
    "heavy motion blur, subtitles, captions, floating text, watermarks"
)

DEFAULT_INGREDIENTS = [
    "public/sobre-images/01-references/mascot/GhostMascot.png",
    "public/sobre-images/01-references/character-sheets/person_generation.png",
]

MAX_INGREDIENTS = 3

# Patterns that commonly cause text-bleed or celebrity/IP safety-filter false positives in Veo 3.1.
FORBIDDEN_PROMPT_PATTERNS: list[tuple[str, str]] = [
    (r"#[0-9a-fA-F]{6}\b", "Raw hex color code detected (use color names to avoid text bleed)"),
    (r"\bDanilo\s*Novais\b", "Real person full name detected (use neutral handle @CreativeLead)"),
    (r"\bexact\s+facial\s+identity\b", "Biometric likeness phrasing detected (use neutral continuity wording)"),
    (r"\bApple\s+MacBook\b|\bMacBook\b", "Trademarked laptop name detected (use 'silver laptop')"),
    (r"\bBearbrick\b", "Trademarked figurine name detected (use 'chrome bear figurine')"),
]


def sanitize_prompt_text(text: str) -> str:
    """Replace known celebrity/IP/hex triggers with Veo-safe equivalents."""
    cleaned = text
    cleaned = re.sub(r"\bDanilo\s*Novais\b", "@CreativeLead", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\bApple\s+MacBook\b|\bMacBook\b", "silver laptop", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\bBearbrick\b", "chrome bear figurine", cleaned, flags=re.IGNORECASE)
    cleaned = re.sub(r"\bexact\s+facial\s+identity\b", "consistent appearance", cleaned, flags=re.IGNORECASE)
    cleaned = cleaned.replace("—", " - ")
    return cleaned


def validate_prompt_hygiene(prompt: str) -> list[str]:
    """Return list of hygiene violations found in an assembled Veo positive prompt."""
    issues: list[str] = []
    for pattern, message in FORBIDDEN_PROMPT_PATTERNS:
        if re.search(pattern, prompt, flags=re.IGNORECASE):
            issues.append(message)
    return issues


def validate_scene_chain(
    scenes: list[dict[str, Any]], repo_root: Path, boundary_key: str = "end_frame"
) -> list[str]:
    """Check source images and the shared reference at each scene boundary."""
    errors: list[str] = []
    if not scenes:
        return ["Manifest contains zero scenes."]

    prev_end: Path | None = None
    prev_id: str | None = None

    for scene in scenes:
        scene_id = scene.get("scene_id", "<unknown>")
        anchors = scene.get("visual_anchors", {})
        start_rel = anchors.get("start_frame")
        end_rel = anchors.get(boundary_key)

        if not start_rel or not end_rel:
            errors.append(f"[{scene_id}] Missing start_frame or {boundary_key} in visual_anchors.")
            continue

        start_path = (repo_root / start_rel).resolve()
        end_path = (repo_root / end_rel).resolve()

        if not start_path.is_file():
            errors.append(f"[{scene_id}] start_frame not found on disk: {start_rel}")
        if not end_path.is_file():
            errors.append(f"[{scene_id}] {boundary_key} not found on disk: {end_rel}")

        if prev_end is not None and start_path != prev_end:
            errors.append(
                f"Continuity break between [{prev_id}] {boundary_key} ({prev_end.name}) "
                f"and [{scene_id}] start_frame ({start_path.name})."
            )

        prev_end = end_path
        prev_id = scene_id

    return errors


def validate_ingredients(ingredient_paths: list[str], repo_root: Path) -> list[str]:
    """Enforce max 3 locked reference ingredients and verify files exist."""
    errors: list[str] = []
    if len(ingredient_paths) > MAX_INGREDIENTS:
        errors.append(
            f"Too many reference ingredients ({len(ingredient_paths)} > {MAX_INGREDIENTS} max)."
        )
    for rel in ingredient_paths:
        path = (repo_root / rel).resolve()
        if not path.is_file():
            errors.append(f"Reference ingredient not found on disk: {rel}")
    return errors
