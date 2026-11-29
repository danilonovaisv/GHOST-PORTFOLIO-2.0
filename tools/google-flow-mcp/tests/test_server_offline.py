"""Offline tests for google-flow-media MCP server (no paid API calls)."""

from __future__ import annotations

import json
import shutil
import subprocess
from pathlib import Path

import anyio
import pytest
from mcp import ClientSession, StdioServerParameters
from mcp.client.stdio import stdio_client

SERVER_DIR = Path(__file__).resolve().parents[1]
SERVER_SCRIPT = SERVER_DIR / "server.py"


def test_stdio_handshake_and_tools_list() -> None:
    """Verify the MCP server boots cleanly over stdio and exposes the 3 typed tools."""

    async def _run() -> list[str]:
        params = StdioServerParameters(
            command="uv",
            args=["run", "--project", str(SERVER_DIR), "python", str(SERVER_SCRIPT)],
        )
        async with stdio_client(params) as (read, write):
            async with ClientSession(read, write) as session:
                await session.initialize()
                tools_resp = await session.list_tools()
                return sorted(tool.name for tool in tools_resp.tools)

    tool_names = anyio.run(_run)
    assert tool_names == [
        "extract_video_frames",
        "generate_image",
        "generate_video_veo",
    ]


def test_missing_credentials_raises_clean_error(monkeypatch: pytest.MonkeyPatch) -> None:
    """Verify _build_genai_client fails cleanly when no credentials are present."""
    import sys

    sys.path.insert(0, str(SERVER_DIR))
    import server  # noqa: E402

    for var in (
        "GEMINI_API_KEY",
        "GOOGLE_API_KEY",
        "GOOGLE_CLOUD_PROJECT",
        "GOOGLE_GENAI_USE_VERTEXAI",
        "GOOGLE_GENAI_USE_ENTERPRISE",
    ):
        monkeypatch.delenv(var, raising=False)

    with pytest.raises(RuntimeError, match="Missing credentials"):
        server._build_genai_client()


def test_extract_video_frames_synthetic_mp4(tmp_path: Path) -> None:
    """Generate a synthetic 1s test video via ffmpeg and validate extract_video_frames via MCP stdio."""
    ffmpeg_bin = shutil.which("ffmpeg")
    if not ffmpeg_bin:
        pytest.skip("ffmpeg not installed on PATH")

    sample_mp4 = tmp_path / "synthetic.mp4"
    frames_dir = tmp_path / "frames"

    subprocess.run(
        [
            ffmpeg_bin,
            "-y",
            "-f",
            "lavfi",
            "-i",
            "testsrc=duration=1:size=320x180:rate=12",
            "-pix_fmt",
            "yuv420p",
            str(sample_mp4),
        ],
        check=True,
        capture_output=True,
    )

    async def _run() -> dict[str, object]:
        params = StdioServerParameters(
            command="uv",
            args=["run", "--project", str(SERVER_DIR), "python", str(SERVER_SCRIPT)],
        )
        async with stdio_client(params) as (read, write):
            async with ClientSession(read, write) as session:
                await session.initialize()
                result = await session.call_tool(
                    "extract_video_frames",
                    {
                        "video_path": str(sample_mp4),
                        "fps": 6,
                        "output_dir": str(frames_dir),
                        "format": "webp",
                    },
                )
                assert not result.isError
                text = result.content[0].text  # type: ignore[union-attr]
                return json.loads(text)

    payload = anyio.run(_run)
    assert payload["status"] == "ok"
    assert payload["frame_count"] == 6
    assert (frames_dir / "frame_001.webp").is_file()
    assert (frames_dir / "frame_006.webp").is_file()
