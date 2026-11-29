# Google Flow Media MCP Server (`google-flow-media`)

Local stdio MCP server for generating high-fidelity images (Imagen 4 / Gemini 2.5 Flash Image), Veo 3.1 videos (Text-to-Video & First+Last Frame interpolation), and sequential web animation frames via FFmpeg.

## Exposed Tools

1. `generate_image(prompt, aspect_ratio, output_path, model)`
   - Models: `imagen-4.0-generate-001` (default) or `gemini-2.5-flash-image`
2. `generate_video_veo(prompt, negative_prompt, first_frame_path, last_frame_path, aspect_ratio, duration_seconds, fast_mode, output_path)`
   - Models: `veo-3.1-fast-generate-preview` (`fast_mode=True`) or `veo-3.1-generate-preview` (`fast_mode=False`)
3. `extract_video_frames(video_path, fps, output_dir, format)`
   - Extracts `frame_001.webp` or `frame_001.jpg` via `ffmpeg`

## Environment Variables

- **Gemini Developer API:** `GEMINI_API_KEY` (or `GOOGLE_API_KEY`)
- **Vertex AI ADC (optional):** `GOOGLE_CLOUD_PROJECT`, `GOOGLE_CLOUD_LOCATION`, `GOOGLE_GENAI_USE_VERTEXAI=true`

Never hardcode keys in source or config files.

## Local Setup & Offline Validation

```bash
uv --project tools/google-flow-mcp sync
uv --project tools/google-flow-mcp run pytest
```
