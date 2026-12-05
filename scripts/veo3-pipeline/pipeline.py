#!/usr/bin/env python3
"""Incremental Veo 3.1 Image-to-Video and First+Last Frame Pipeline.

Dry-run mode is enabled by default. Pass --execute explicitly to invoke live paid API calls.
Supports resuming, single-scene re-runs (--scene clip-0X), locked invariants, up to 3 reference
ingredients, and zero-cut FFmpeg concatenation (--concat).
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from invariants import (
    CONTINUITY_DIRECTIVE,
    DEFAULT_INGREDIENTS,
    DEFAULT_NEGATIVE_PROMPT,
    GHOST_MASCOT_INVARIANT,
    OFFICE_INVARIANT,
    PALETTE_INVARIANT,
    TEXT_POLICY_PREFIX,
    sanitize_prompt_text,
    validate_ingredients,
    validate_prompt_hygiene,
    validate_scene_chain,
)

REPO_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_MANIFEST = REPO_ROOT / "public/sobre-images/VEO-3.1-CANONICAL-PROMPTS.json"
DEFAULT_OUTPUT_ROOT = REPO_ROOT / "public/sobre-images/03-clips"


def load_local_env(repo_root: Path) -> None:
    """Silently load .env.local / .env into os.environ without overwriting exported vars or printing values."""
    for filename in (".env.local", ".env"):
        env_path = repo_root / filename
        if not env_path.is_file():
            continue
        for raw_line in env_path.read_text(encoding="utf-8").splitlines():
            line = raw_line.strip()
            if not line or line.startswith("#") or "=" not in line:
                continue
            key, _, val = line.partition("=")
            key = key.strip()
            val = val.strip().strip('"').strip("'")
            if key and val:
                os.environ.setdefault(key, val)


def build_assembled_prompt(
    scene: dict[str, Any], silent: bool = True, *, first_frame_only: bool = False
) -> str:
    """Assemble a Veo-safe, continuity-locked positive prompt for a single scene."""
    if first_frame_only:
        motion = scene["motion"]
        audio = scene["audio_domain"]
        picture = " ".join([
            "Begin exactly at the supplied image and continue in one unbroken take. "
            "Keep the set rigid and preserve existing inscriptions on their surfaces.",
            motion["camera"],
            motion["subject"],
            motion["environment"],
            motion["optics"],
        ])
        sound = "Audio: Intentional silence." if silent else (
            f"Audio: SFX: {audio['sfx']} Ambient: {audio['ambient_noise']}"
        )
        return f"{picture}\n\n{sound}"

    cine = scene.get("cinematography", {})
    physics = scene.get("physics_and_action", {})
    camera_path = cine.get("camera_path", "")
    lens = cine.get("lens_and_optics", "")

    timeline_parts: list[str] = []
    for beat in physics.get("kinetic_timeline", []):
        ts = beat.get("timestamp", "")
        motion = beat.get("motion", "")
        if motion:
            timeline_parts.append(f"{ts} {motion}".strip())

    audio_line = "AUDIO: Intentional silence. No dialogue, no SFX, no room tone, no music."
    if not silent:
        audio = scene.get("audio_domain", {})
        sfx = audio.get("sfx", "")
        ambient = audio.get("ambient_noise", "")
        audio_line = f"AUDIO: {sfx} {ambient}".strip()

    raw_prompt = " ".join(
        part
        for part in [
            TEXT_POLICY_PREFIX,
            CONTINUITY_DIRECTIVE,
            f"Camera: {camera_path} ({lens})." if camera_path else "",
            " ".join(timeline_parts),
            GHOST_MASCOT_INVARIANT,
            PALETTE_INVARIANT,
            OFFICE_INVARIANT,
            audio_line,
        ]
        if part
    )
    return sanitize_prompt_text(raw_prompt)


def build_negative_prompt(scene: dict[str, Any]) -> str:
    """Merge scene-specific negative prompt with mandatory global continuity guards."""
    scene_neg = scene.get("quality_control", {}).get("negative_prompt", "")
    merged = [item.strip() for item in f"{DEFAULT_NEGATIVE_PROMPT}, {scene_neg}".split(",") if item.strip()]
    seen: set[str] = set()
    deduped: list[str] = []
    for token in merged:
        key = token.lower()
        if key not in seen:
            seen.add(key)
            deduped.append(token)
    return ", ".join(deduped)


def compute_prompt_hash(payload: dict[str, Any]) -> str:
    """Deterministic SHA-256 hash of a scene request payload for resume/idempotency."""
    canonical = json.dumps(payload, sort_keys=True, ensure_ascii=False).encode("utf-8")
    return hashlib.sha256(canonical).hexdigest()[:16]


def run_gemini_veo(
    scene_id: str,
    model_id: str,
    prompt: str,
    negative_prompt: str,
    start_frame: Path,
    end_frame: Path | None,
    ingredients: list[Path],
    use_ingredients: bool,
    api_cfg: dict[str, Any],
    output_mp4: Path,
) -> dict[str, Any]:
    """Execute Veo 3.1 generation via the official google-genai SDK."""
    from google import genai
    from google.genai import types

    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    use_enterprise = os.environ.get("GOOGLE_GENAI_USE_ENTERPRISE", "").lower() == "true"
    if not api_key and not use_enterprise:
        raise RuntimeError(
            "Missing credentials: set GEMINI_API_KEY (Developer API) or "
            "GOOGLE_CLOUD_PROJECT + GOOGLE_CLOUD_LOCATION + GOOGLE_GENAI_USE_ENTERPRISE=true (Vertex AI)."
        )

    client = genai.Client(api_key=api_key) if api_key and not use_enterprise else genai.Client()

    first_img = types.Image.from_file(location=str(start_frame))
    config_kwargs: dict[str, Any] = {
        "aspect_ratio": api_cfg.get("aspect_ratio", "16:9"),
        "duration_seconds": int(api_cfg.get("duration_seconds", 8)),
        "resolution": api_cfg.get("resolution", "1080p"),
        "person_generation": api_cfg.get("person_generation", "allow_adult"),
        "negative_prompt": negative_prompt,
    }
    if end_frame is not None:
        config_kwargs["last_frame"] = types.Image.from_file(location=str(end_frame))
    else:
        config_kwargs.update(
            generate_audio=api_cfg["generate_audio"],
            enhance_prompt=False,
            number_of_videos=1,
        )

    if use_ingredients and ingredients:
        config_kwargs["reference_images"] = [
            types.VideoGenerationReferenceImage(
                image=types.Image.from_file(location=str(ref)),
                reference_type="asset",
            )
            for ref in ingredients[:3]
        ]

    config = types.GenerateVideosConfig(**config_kwargs)
    operation = client.models.generate_videos(
        model=model_id,
        source=types.GenerateVideosSource(prompt=prompt, image=first_img),
        config=config,
    )

    print(f"[{scene_id}] Submitted Veo 3.1 operation; polling until completion...")
    while not operation.done:
        time.sleep(15)
        operation = client.operations.get(operation)

    if not operation.response or not operation.response.generated_videos:
        raise RuntimeError(f"[{scene_id}] Veo operation finished with no generated video output.")

    generated_video = operation.response.generated_videos[0]
    output_mp4.parent.mkdir(parents=True, exist_ok=True)
    video = generated_video.video
    if not video.video_bytes:
        client.files.download(file=video)
    video.save(str(output_mp4))
    return {"provider": "gemini", "model": model_id, "output_mp4": str(output_mp4)}


def run_eachlabs_veo(
    scene_id: str,
    prompt: str,
    start_url: str,
    end_url: str,
    api_cfg: dict[str, Any],
) -> dict[str, Any]:
    """Submit Veo 3.1 First+Last Frame job via each::labs REST API (requires HTTPS frame URLs)."""
    import urllib.request

    api_key = os.environ.get("EACHLABS_API_KEY")
    if not api_key:
        raise RuntimeError("Missing credentials: set EACHLABS_API_KEY for --provider eachlabs.")

    body = json.dumps(
        {
            "model": "veo3-1-first-last-frame-to-video",
            "version": "0.0.1",
            "input": {
                "first_frame_url": start_url,
                "last_frame_url": end_url,
                "prompt": prompt,
                "duration": int(api_cfg.get("duration_seconds", 8)),
                "resolution": api_cfg.get("resolution", "1080p"),
                "aspect_ratio": api_cfg.get("aspect_ratio", "16:9"),
                "generate_audio": False,
            },
        }
    ).encode("utf-8")

    req = urllib.request.Request(
        "https://api.eachlabs.ai/v1/prediction",
        data=body,
        headers={"Content-Type": "application/json", "X-API-Key": api_key},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


def concat_segments_zero_cut(clip_paths: list[Path], output_master: Path, dry_run: bool) -> None:
    """Concatenate approved segments dropping 1 duplicate boundary frame on clips 2..N."""
    ffmpeg_bin = shutil.which("ffmpeg")
    if not ffmpeg_bin:
        raise RuntimeError("ffmpeg not found on PATH.")

    missing = [str(p) for p in clip_paths if not p.is_file()]
    if missing and not dry_run:
        raise FileNotFoundError(f"Cannot concatenate; missing clip files: {missing}")

    inputs: list[str] = []
    filters: list[str] = []
    concat_labels: list[str] = []

    for idx, clip in enumerate(clip_paths):
        inputs.extend(["-i", str(clip)])
        if idx == 0:
            filters.append(f"[{idx}:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1[v{idx}]")
        else:
            filters.append(
                f"[{idx}:v]fps=24,scale=1920:1080:flags=lanczos,setsar=1,"
                f"trim=start_frame=1,setpts=PTS-STARTPTS[v{idx}]"
            )
        concat_labels.append(f"[v{idx}]")

    filter_complex = "; ".join(filters) + f"; {''.join(concat_labels)}concat=n={len(clip_paths)}:v=1:a=0[vout]"
    cmd = [
        ffmpeg_bin,
        "-y",
        *inputs,
        "-filter_complex",
        filter_complex,
        "-map",
        "[vout]",
        "-c:v",
        "libx264",
        "-crf",
        "16",
        "-preset",
        "slow",
        "-pix_fmt",
        "yuv420p",
        "-movflags",
        "+faststart",
        str(output_master),
    ]

    if dry_run:
        print("\n[DRY-RUN] Zero-cut FFmpeg concat command:")
        print(" ", " ".join(cmd))
        return

    subprocess.run(cmd, check=True)
    print(f"[OK] Master single-take saved to {output_master}")


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(
        description="Incremental Veo 3.1 video pipeline (dry-run by default)."
    )
    parser.add_argument("--manifest", type=Path, default=DEFAULT_MANIFEST, help="Path to canonical prompts JSON.")
    parser.add_argument("--output-dir", type=Path, help="Override the directory for clip outputs.")
    parser.add_argument("--provider", choices=["gemini", "eachlabs"], default="gemini", help="Veo 3.1 API provider.")
    parser.add_argument("--model", type=str, default=None, help="Override Veo model ID (e.g. veo-3.1-fast-generate-001).")
    parser.add_argument("--scene", action="append", default=[], help="Run only specific scene ID(s), e.g. --scene clip-03.")
    parser.add_argument("--ingredient", action="append", default=[], help="Reference image path (repeatable, max 3).")
    parser.add_argument("--use-ingredients", action="store_true", help="Attach reference_images alongside First+Last frames.")
    parser.add_argument("--with-audio", action="store_true", help="Use scene audio_domain instead of intentional silence.")
    parser.add_argument("--resume", action="store_true", default=True, help="Skip scenes already rendered with matching hash.")
    parser.add_argument("--force", action="store_true", help="Force re-generation even if matching output exists.")
    parser.add_argument("--cdn-base", type=str, default="", help="Base HTTPS URL for --provider eachlabs frame URLs.")
    parser.add_argument("--concat", action="store_true", help="Concatenate all 6 clips into zero-cut master MP4.")
    parser.add_argument("--dry-run", action="store_true", default=True, help="Validate and preview payloads without API calls (default).")
    parser.add_argument("--execute", action="store_true", help="Execute live paid API calls (disables dry-run).")
    return parser.parse_args()


def main() -> int:
    load_local_env(REPO_ROOT)
    args = parse_args()
    dry_run = not args.execute

    if not args.manifest.is_file():
        print(f"[ERROR] Manifest not found: {args.manifest}", file=sys.stderr)
        return 2

    manifest = json.loads(args.manifest.read_text(encoding="utf-8"))
    input_mode = manifest.get("input_mode", "first_last_frames")
    if input_mode not in {"image_to_video", "first_last_frames"}:
        print(f"[ERROR] Unsupported input_mode: {input_mode}", file=sys.stderr)
        return 2

    first_frame_only = input_mode == "image_to_video"
    if first_frame_only and (args.provider != "gemini" or args.use_ingredients or args.ingredient):
        print("[ERROR] Image-to-video requires the Google provider and one input image.", file=sys.stderr)
        return 2
    if first_frame_only and args.concat:
        print(
            "[ERROR] --concat requires first_last_frames because it trims the shared frame and discards audio.",
            file=sys.stderr,
        )
        return 2

    output_dir = args.output_dir or (
        DEFAULT_OUTPUT_ROOT / "image-to-video" if first_frame_only else DEFAULT_OUTPUT_ROOT
    )
    all_scenes: list[dict[str, Any]] = manifest.get("scenes", [])
    default_model = args.model or manifest.get("model_id", "veo-3.1-generate-001")
    ingredients_rel = [] if first_frame_only else (args.ingredient or list(DEFAULT_INGREDIENTS))

    # 1. Pre-flight continuity & reference validation (always across the full chain)
    boundary_key = "target_frame" if first_frame_only else "end_frame"
    chain_errors = validate_scene_chain(all_scenes, REPO_ROOT, boundary_key)
    ingredient_errors = validate_ingredients(ingredients_rel, REPO_ROOT)

    if chain_errors or ingredient_errors:
        print("[FAIL] Pre-flight validation failed:", file=sys.stderr)
        for err in [*chain_errors, *ingredient_errors]:
            print(f"  - {err}", file=sys.stderr)
        return 1

    target_scenes = [s for s in all_scenes if not args.scene or s.get("scene_id") in args.scene]
    if not target_scenes:
        print(f"[ERROR] No matching scenes for filter: {args.scene}", file=sys.stderr)
        return 2

    print(f"=== Veo 3.1 Pipeline ({'DRY-RUN' if dry_run else 'LIVE EXECUTE'}) ===")
    print(f"Input mode  : {input_mode}")
    print(f"Manifest    : {args.manifest.resolve().relative_to(REPO_ROOT)}")
    print(f"Provider    : {args.provider} | Model: {default_model}")
    print(f"Ingredients : {ingredients_rel} (attach={args.use_ingredients})")
    print(f"Chain check : PASS ({len(all_scenes)} scenes, shared reference paths verified)\n")

    hygiene_failures = 0
    clip_outputs: list[Path] = []

    for scene in target_scenes:
        scene_id = scene["scene_id"]
        anchors = scene["visual_anchors"]
        api_cfg = scene.get("api_configuration", {})
        model_id = args.model or api_cfg.get("model_id", default_model)

        start_path = (REPO_ROOT / anchors["start_frame"]).resolve()
        end_path = None if first_frame_only else (REPO_ROOT / anchors["end_frame"]).resolve()
        ingredient_paths = [(REPO_ROOT / rel).resolve() for rel in ingredients_rel]

        generate_audio = args.with_audio or (first_frame_only and api_cfg["generate_audio"])
        prompt = build_assembled_prompt(
            scene, silent=not generate_audio, first_frame_only=first_frame_only
        )
        negative_prompt = build_negative_prompt(scene)
        hygiene_issues = validate_prompt_hygiene(prompt)

        clip_dir = output_dir / scene_id
        output_mp4 = clip_dir / f"{scene_id}.mp4"
        meta_path = clip_dir / f"{scene_id}.meta.json"
        clip_outputs.append(output_mp4)

        request_snapshot = {
            "scene_id": scene_id,
            "provider": args.provider,
            "model_id": model_id,
            "start_frame": anchors["start_frame"],
            "ingredients": ingredients_rel if args.use_ingredients else [],
            "prompt": prompt,
            "negative_prompt": negative_prompt,
            "api_configuration": {
                "aspect_ratio": api_cfg.get("aspect_ratio", "16:9"),
                "duration_seconds": int(api_cfg.get("duration_seconds", 8)),
                "resolution": api_cfg.get("resolution", "1080p"),
                "person_generation": api_cfg.get("person_generation", "allow_adult"),
                "generate_audio": generate_audio,
            },
        }
        if first_frame_only:
            request_snapshot["input_mode"] = input_mode
            request_snapshot["api_configuration"]["enhance_prompt"] = False
        else:
            request_snapshot["end_frame"] = anchors["end_frame"]
        prompt_hash = compute_prompt_hash(request_snapshot)

        if hygiene_issues:
            hygiene_failures += 1
            print(f"[FAIL] [{scene_id}] Prompt hygiene errors:")
            for issue in hygiene_issues:
                print(f"  - {issue}")
            continue

        # Incremental resume check
        if args.resume and not args.force and output_mp4.is_file() and meta_path.is_file():
            existing_meta = json.loads(meta_path.read_text(encoding="utf-8"))
            if existing_meta.get("prompt_hash") == prompt_hash and existing_meta.get("status") == "completed":
                print(f"[SKIP] [{scene_id}] Already rendered with matching hash {prompt_hash}.")
                continue

        if dry_run:
            frame_summary = (
                f"{start_path.name} (QA target: {Path(anchors[boundary_key]).name})"
                if first_frame_only else f"{start_path.name} -> {end_path.name}"
            )
            print(
                f"[DRY-RUN OK] [{scene_id}] {frame_summary} | "
                f"{request_snapshot['api_configuration']['duration_seconds']}s "
                f"{request_snapshot['api_configuration']['resolution']} | audio={generate_audio} | "
                f"hash={prompt_hash} | prompt_chars={len(prompt)}"
            )
            continue

        # Live execution
        if args.provider == "gemini":
            result = run_gemini_veo(
                scene_id=scene_id,
                model_id=model_id,
                prompt=prompt,
                negative_prompt=negative_prompt,
                start_frame=start_path,
                end_frame=end_path,
                ingredients=ingredient_paths,
                use_ingredients=args.use_ingredients,
                api_cfg=request_snapshot["api_configuration"],
                output_mp4=output_mp4,
            )
        else:
            if not args.cdn_base:
                raise RuntimeError("--cdn-base is required when using --provider eachlabs.")
            base = args.cdn_base.rstrip("/")
            result = run_eachlabs_veo(
                scene_id=scene_id,
                prompt=prompt,
                start_url=f"{base}/{anchors['start_frame']}",
                end_url=f"{base}/{anchors['end_frame']}",
                api_cfg=api_cfg,
            )

        meta_record = {
            **request_snapshot,
            "prompt_hash": prompt_hash,
            "status": "completed",
            "generated_at": datetime.now(timezone.utc).isoformat(),
            "provider_response": result,
        }
        clip_dir.mkdir(parents=True, exist_ok=True)
        meta_path.write_text(json.dumps(meta_record, indent=2, ensure_ascii=False), encoding="utf-8")
        print(f"[DONE] [{scene_id}] Saved output + metadata to {meta_path.relative_to(REPO_ROOT)}")

    if hygiene_failures:
        return 1

    if args.concat:
        all_clip_paths = [output_dir / s["scene_id"] / f"{s['scene_id']}.mp4" for s in all_scenes]
        master_out = output_dir / "sobre-single-take-master.mp4"
        concat_segments_zero_cut(all_clip_paths, master_out, dry_run=dry_run)

    print("\n[SUCCESS] Pipeline completed cleanly." + (" (Dry-run only; pass --execute for live API)" if dry_run else ""))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
