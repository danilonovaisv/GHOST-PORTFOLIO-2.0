"""Local MCP Server for Google Flow / Veo 3.1 Media Generation & Frame Extraction.

Exposes three typed tools over stdio:
- generate_image: Imagen 4 (`imagen-4.0-generate-001`) or Nano Banana (`gemini-2.5-flash-image`)
- generate_video_veo: Veo 3.1 (`veo-3.1-fast-generate-preview` / `veo-3.1-generate-preview`)
  supporting Text-to-Video, First-Frame, and First+Last Frame interpolation
- extract_video_frames: Sequential WebP/JPG frame extraction via local FFmpeg

Credentials are read exclusively from environment variables:
- Gemini Developer API: GEMINI_API_KEY (or GOOGLE_API_KEY)
- Vertex AI ADC: GOOGLE_CLOUD_PROJECT (+ optional GOOGLE_CLOUD_LOCATION, GOOGLE_GENAI_USE_VERTEXAI)
"""

from __future__ import annotations

import asyncio
import base64
import io
import json
import logging
import mimetypes
import os
import shutil
import subprocess
import sys
from pathlib import Path
from typing import Annotated, Any, Literal

from google import genai
from google.genai import types
from mcp.server.fastmcp import FastMCP
from PIL import Image as PILImage
from pydantic import Field

# Strictly log to stderr so stdout remains clean for MCP JSON-RPC frames.
logging.basicConfig(
    stream=sys.stderr,
    level=logging.INFO,
    format="%(asctime)s [google-flow-media] %(levelname)s: %(message)s",
)
logger = logging.getLogger("google-flow-media")

WORKSPACE_ROOT = Path(
    os.environ.get("GHOST_WORKSPACE_ROOT") or Path(__file__).resolve().parents[2]
).resolve()


def _is_unset_env(value: str | None) -> bool:
    """Return True when an env value is missing, blank, or an unexpanded placeholder."""
    if not value:
        return True
    stripped = value.strip()
    return not stripped or (stripped.startswith("${") and stripped.endswith("}"))


def _load_local_env(repo_root: Path) -> None:
    """Silently load .env.local and .env from workspace root if env vars are unset."""
    for filename in (".env.local", ".env"):
        env_file = repo_root / filename
        if not env_file.is_file():
            continue
        try:
            for raw_line in env_file.read_text(encoding="utf-8").splitlines():
                line = raw_line.strip()
                if not line or line.startswith("#") or "=" not in line:
                    continue
                k, _, v = line.partition("=")
                k = k.strip()
                v = v.strip().strip('"').strip("'")
                if k and v:
                    # Only set if currently not present or empty
                    curr = os.environ.get(k)
                    if _is_unset_env(curr):
                        os.environ[k] = v
        except Exception as err:
            logger.warning("Failed reading %s: %s", env_file, err)


# Attempt loading local env files at startup
_load_local_env(WORKSPACE_ROOT)

mcp = FastMCP("google-flow-media")


def _resolve_workspace_path(raw_path: str) -> Path:
    """Resolve relative paths against WORKSPACE_ROOT and preserve absolute paths."""
    candidate = Path(raw_path).expanduser()
    if candidate.is_absolute():
        return candidate.resolve()
    return (WORKSPACE_ROOT / candidate).resolve()


def _build_genai_client() -> genai.Client:
    """Instantiate a Google GenAI client exclusively from environment variables."""
    api_key = os.environ.get("GEMINI_API_KEY") or os.environ.get("GOOGLE_API_KEY")
    project = os.environ.get("GOOGLE_CLOUD_PROJECT")
    location = os.environ.get("GOOGLE_CLOUD_LOCATION") or "us-central1"
    use_vertex_flag = (
        os.environ.get("GOOGLE_GENAI_USE_VERTEXAI", "").lower() == "true"
        or os.environ.get("GOOGLE_GENAI_USE_ENTERPRISE", "").lower() == "true"
    )

    if not _is_unset_env(api_key):
        logger.info("Initializing Google GenAI client via Gemini Developer API key.")
        return genai.Client(api_key=api_key.strip())

    if use_vertex_flag or not _is_unset_env(project):
        if _is_unset_env(project):
            raise RuntimeError(
                "Missing Vertex AI configuration: set GOOGLE_CLOUD_PROJECT (and optionally GOOGLE_CLOUD_LOCATION)."
            )
        logger.info("Initializing Google GenAI client via Vertex AI ADC (project=%s, location=%s)", project, location)
        return genai.Client(vertexai=True, project=project, location=location)

    raise RuntimeError(
        "Missing credentials: export GEMINI_API_KEY (Gemini Developer API) or set "
        "GOOGLE_CLOUD_PROJECT + GOOGLE_GENAI_USE_VERTEXAI=true with Vertex AI ADC."
    )


def _guess_image_mime(path: Path) -> str:
    """Determine MIME type for a local image file."""
    guessed, _ = mimetypes.guess_type(str(path))
    if guessed and guessed.startswith("image/"):
        return guessed
    suffix = path.suffix.lower()
    if suffix in {".jpg", ".jpeg"}:
        return "image/jpeg"
    if suffix == ".webp":
        return "image/webp"
    return "image/png"


def _load_local_image(raw_path: str) -> types.Image:
    """Read a local image into base64-validated bytes and wrap in google.genai.types.Image."""
    path = _resolve_workspace_path(raw_path)
    if not path.is_file():
        raise FileNotFoundError(f"Image file not found: {path}")

    raw_bytes = path.read_bytes()
    # Normalize through base64 encode/decode check to ensure valid binary payload
    encoded = base64.b64encode(raw_bytes)
    decoded = base64.b64decode(encoded)
    mime_type = _guess_image_mime(path)
    return types.Image(image_bytes=decoded, mime_type=mime_type)


def _save_image_bytes(raw_bytes: bytes, output_path: Path) -> int:
    """Write image bytes to disk, converting format if the target extension differs."""
    output_path.parent.mkdir(parents=True, exist_ok=True)
    ext = output_path.suffix.lower()
    pil_format_map = {
        ".png": "PNG",
        ".jpg": "JPEG",
        ".jpeg": "JPEG",
        ".webp": "WEBP",
    }
    target_format = pil_format_map.get(ext)
    if target_format is None:
        output_path.write_bytes(raw_bytes)
        return len(raw_bytes)

    with PILImage.open(io.BytesIO(raw_bytes)) as img:
        if target_format == "JPEG" and img.mode in {"RGBA", "LA", "P"}:
            img = img.convert("RGB")
        buf = io.BytesIO()
        save_kwargs: dict[str, Any] = {}
        if target_format in {"JPEG", "WEBP"}:
            save_kwargs["quality"] = 95
        img.save(buf, format=target_format, **save_kwargs)
        final_bytes = buf.getvalue()
    output_path.write_bytes(final_bytes)
    return len(final_bytes)


@mcp.tool()
def generate_image(
    prompt: Annotated[str, Field(min_length=3, description="Detailed visual prompt for image generation.")],
    aspect_ratio: Annotated[
        Literal["1:1", "3:4", "4:3", "9:16", "16:9"],
        Field(description="Output image aspect ratio."),
    ] = "16:9",
    output_path: Annotated[
        str,
        Field(description="Destination file path (relative to workspace root or absolute), e.g. public/assets/keyframes/kf-01.png."),
    ] = "public/assets/keyframes/generated.png",
    model: Annotated[
        Literal["imagen-4.0-generate-001", "gemini-2.5-flash-image"],
        Field(description="Model ID: 'imagen-4.0-generate-001' (Imagen 4) or 'gemini-2.5-flash-image' (Nano Banana)."),
    ] = "imagen-4.0-generate-001",
) -> str:
    """Generate a high-fidelity image using Imagen 4 or Gemini 2.5 Flash Image and save it to disk."""
    client = _build_genai_client()
    dest = _resolve_workspace_path(output_path)

    if model == "imagen-4.0-generate-001":
        mime = "image/jpeg" if dest.suffix.lower() in {".jpg", ".jpeg"} else "image/png"
        response = client.models.generate_images(
            model=model,
            prompt=prompt,
            config=types.GenerateImagesConfig(
                number_of_images=1,
                aspect_ratio=aspect_ratio,
                output_mime_type=mime,
            ),
        )
        if not response.generated_images or not response.generated_images[0].image:
            raise RuntimeError("Imagen 4 returned no generated images.")
        image_bytes = response.generated_images[0].image.image_bytes
        if not image_bytes:
            raise RuntimeError("Imagen 4 returned an empty image payload.")
    else:
        response = client.models.generate_content(
            model=model,
            contents=prompt,
            config=types.GenerateContentConfig(
                response_modalities=["IMAGE"],
                image_config=types.ImageConfig(aspect_ratio=aspect_ratio),
            ),
        )
        image_bytes = None
        candidates = getattr(response, "candidates", None) or []
        for candidate in candidates:
            content = getattr(candidate, "content", None)
            parts = getattr(content, "parts", None) or []
            for part in parts:
                inline = getattr(part, "inline_data", None)
                if inline and getattr(inline, "data", None):
                    image_bytes = inline.data
                    break
            if image_bytes:
                break
        if not image_bytes:
            raise RuntimeError(f"{model} returned no inline image bytes.")

    bytes_written = _save_image_bytes(image_bytes, dest)
    return json.dumps(
        {
            "status": "ok",
            "model": model,
            "aspect_ratio": aspect_ratio,
            "output_path": str(dest),
            "bytes_written": bytes_written,
        },
        indent=2,
    )


@mcp.tool()
async def generate_video_veo(
    prompt: Annotated[str, Field(min_length=3, description="5-part cinematic motion prompt for Veo 3.1.")],
    negative_prompt: Annotated[
        str,
        Field(description="Comma-separated elements to avoid (e.g. jump cuts, morphing, text overlays)."),
    ] = "",
    first_frame_path: Annotated[
        str | None,
        Field(description="Optional path to starting keyframe image for Image-to-Video or First+Last interpolation."),
    ] = None,
    last_frame_path: Annotated[
        str | None,
        Field(description="Optional path to ending keyframe image (requires first_frame_path)."),
    ] = None,
    aspect_ratio: Annotated[
        Literal["16:9", "9:16"],
        Field(description="Target video aspect ratio."),
    ] = "16:9",
    duration_seconds: Annotated[
        Literal[4, 6, 8],
        Field(description="Video clip duration in seconds (4, 6, or 8)."),
    ] = 8,
    fast_mode: Annotated[
        bool,
        Field(description="True uses veo-3.1-fast-generate-preview; False uses veo-3.1-generate-preview."),
    ] = True,
    output_path: Annotated[
        str,
        Field(description="Destination MP4 file path (relative to workspace root or absolute)."),
    ] = "public/assets/videos/output.mp4",
) -> str:
    """Generate a video via Veo 3.1 (Text-to-Video, First-Frame, or First+Last Frame interpolation) and save MP4."""
    if last_frame_path and not first_frame_path:
        raise ValueError("last_frame_path requires first_frame_path for First+Last Frame interpolation.")

    client = _build_genai_client()
    model_id = "veo-3.1-fast-generate-preview" if fast_mode else "veo-3.1-generate-preview"
    dest = _resolve_workspace_path(output_path)

    first_img = _load_local_image(first_frame_path) if first_frame_path else None
    last_img = _load_local_image(last_frame_path) if last_frame_path else None

    config_kwargs: dict[str, Any] = {
        "aspect_ratio": aspect_ratio,
        "duration_seconds": duration_seconds,
    }
    if negative_prompt.strip():
        config_kwargs["negative_prompt"] = negative_prompt.strip()
    if last_img is not None:
        config_kwargs["last_frame"] = last_img

    config = types.GenerateVideosConfig(**config_kwargs)

    gen_kwargs: dict[str, Any] = {
        "model": model_id,
        "prompt": prompt,
        "config": config,
    }
    if first_img is not None:
        gen_kwargs["image"] = first_img

    operation = client.models.generate_videos(**gen_kwargs)
    logger.info("Submitted Veo 3.1 operation (%s); polling until completion...", model_id)

    while not operation.done:
        await asyncio.sleep(10)
        operation = client.operations.get(operation)

    if getattr(operation, "error", None):
        raise RuntimeError(f"Veo 3.1 generation failed: {operation.error}")

    response = getattr(operation, "response", None)
    generated_videos = getattr(response, "generated_videos", None) or []
    if not generated_videos:
        raise RuntimeError("Veo 3.1 operation completed with no generated videos.")

    video_obj = generated_videos[0].video
    if not video_obj:
        raise RuntimeError("Veo 3.1 returned an empty video object.")

    dest.parent.mkdir(parents=True, exist_ok=True)
    if getattr(video_obj, "video_bytes", None):
        dest.write_bytes(video_obj.video_bytes)
    else:
        client.files.download(file=video_obj)
        video_obj.save(str(dest))

    mode = (
        "first_last_interpolation"
        if first_img is not None and last_img is not None
        else "image_to_video"
        if first_img is not None
        else "text_to_video"
    )
    return json.dumps(
        {
            "status": "ok",
            "model": model_id,
            "mode": mode,
            "aspect_ratio": aspect_ratio,
            "duration_seconds": duration_seconds,
            "output_path": str(dest),
            "bytes_written": dest.stat().st_size,
        },
        indent=2,
    )


@mcp.tool()
def extract_video_frames(
    video_path: Annotated[str, Field(description="Path to input video file (MP4/MOV/WebM).")],
    fps: Annotated[int, Field(ge=1, le=60, description="Frames per second to extract (1-60).")] = 24,
    output_dir: Annotated[
        str,
        Field(description="Directory where sequential frames (frame_001.webp / .jpg) will be written."),
    ] = "public/assets/frames",
    format: Annotated[
        Literal["webp", "jpg"],
        Field(description="Output image format for extracted frames ('webp' or 'jpg')."),
    ] = "webp",
) -> str:
    """Extract sequential image frames (frame_001.webp or .jpg) from a video using local FFmpeg."""
    ffmpeg_bin = shutil.which("ffmpeg")
    if not ffmpeg_bin:
        raise RuntimeError("ffmpeg binary was not found on PATH.")

    src = _resolve_workspace_path(video_path)
    if not src.is_file():
        raise FileNotFoundError(f"Video file not found: {src}")

    out_dir = _resolve_workspace_path(output_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    # Detect whether this ffmpeg build supports libwebp.
    # If not, extract as JPEG then convert via PIL to avoid a fatal encoder error.
    webp_supported = True
    if format == "webp":
        probe = subprocess.run(
            [ffmpeg_bin, "-encoders"],
            capture_output=True, text=True, check=False,
        )
        webp_supported = "libwebp" in probe.stdout

    if format == "webp" and not webp_supported:
        # Fallback: extract as JPEG into a tmp dir, then convert to WebP via PIL.
        import tempfile
        tmp_dir = Path(tempfile.mkdtemp(prefix="gfm_frames_"))
        jpg_pattern = tmp_dir / "frame_%03d.jpg"
        cmd = [ffmpeg_bin, "-y", "-i", str(src), "-vf", f"fps={fps}", "-q:v", "2", str(jpg_pattern)]
        logger.info("ffmpeg libwebp unavailable; extracting as JPEG then converting via PIL.")
        proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
        if proc.returncode != 0:
            raise RuntimeError(f"ffmpeg failed (exit {proc.returncode}): {proc.stderr.strip()}")
        for jpg_file in sorted(tmp_dir.glob("frame_*.jpg")):
            webp_dest = out_dir / jpg_file.name.replace(".jpg", ".webp")
            with PILImage.open(jpg_file) as img:
                img.save(webp_dest, format="WEBP", quality=85)
        frames = sorted(out_dir.glob("frame_*.webp"))
        return json.dumps(
            {
                "status": "ok",
                "video_path": str(src),
                "output_dir": str(out_dir),
                "format": format,
                "fps": fps,
                "frame_count": len(frames),
                "first_frame": str(frames[0]) if frames else None,
                "last_frame": str(frames[-1]) if frames else None,
                "_note": "Extracted via JPEG+PIL fallback (ffmpeg libwebp unavailable)",
            },
            indent=2,
        )

    pattern = out_dir / f"frame_%03d.{format}"
    cmd = [
        ffmpeg_bin,
        "-y",
        "-i",
        str(src),
        "-vf",
        f"fps={fps}",
    ]
    if format == "webp":
        cmd.extend(["-c:v", "libwebp", "-quality", "85"])
    else:
        cmd.extend(["-q:v", "2"])
    cmd.append(str(pattern))

    logger.info("Extracting frames at %d fps from %s -> %s", fps, src, out_dir)
    proc = subprocess.run(cmd, capture_output=True, text=True, check=False)
    if proc.returncode != 0:
        raise RuntimeError(f"ffmpeg failed (exit {proc.returncode}): {proc.stderr.strip()}")

    frames = sorted(out_dir.glob(f"frame_*.{format}"))
    return json.dumps(
        {
            "status": "ok",
            "video_path": str(src),
            "output_dir": str(out_dir),
            "format": format,
            "fps": fps,
            "frame_count": len(frames),
            "first_frame": str(frames[0]) if frames else None,
            "last_frame": str(frames[-1]) if frames else None,
        },
        indent=2,
    )


def main() -> None:
    """Run the MCP server over stdio transport."""
    mcp.run(transport="stdio")


if __name__ == "__main__":
    main()
