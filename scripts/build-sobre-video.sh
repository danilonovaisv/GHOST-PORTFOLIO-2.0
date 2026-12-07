#!/usr/bin/env bash
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

OUT_DIR="$REPO_ROOT/public/sobre-images"
CLIPS_DIR="$OUT_DIR/03-clips/midjourney_SOBRE-2"

DESKTOP_OUT="$OUT_DIR/video-sobre-scrub-desktop.mp4"
MOBILE_OUT="$OUT_DIR/video-sobre-scrub-mobile.mp4"
POSTER_OUT="$OUT_DIR/video-sobre-poster.jpg"

DESKTOP_MAX_BYTES=50000000
MOBILE_MAX_BYTES=30000000

if ! command -v ffmpeg >/dev/null 2>&1 || ! command -v ffprobe >/dev/null 2>&1; then
  echo "ERROR: ffmpeg and ffprobe are required." >&2
  exit 1
fi

INPUT_MODE="clips"
MASTER_INPUT=""

if [[ $# -ge 1 && -n "${1:-}" ]]; then
  if [[ -f "$1" ]]; then
    INPUT_MODE="master"
    MASTER_INPUT="$1"
    echo "==> Input mode: master file ($MASTER_INPUT)"
  else
    echo "ERROR: Provided input file does not exist: $1" >&2
    exit 1
  fi
else
  echo "==> Input mode: concatenating midjourney_SOBRE-2/cena-01..06.mp4"
  CLIPS=(
    "$CLIPS_DIR/cena-01.mp4"
    "$CLIPS_DIR/cena-02.mp4"
    "$CLIPS_DIR/cena-03.mp4"
    "$CLIPS_DIR/cena-04.mp4"
    "$CLIPS_DIR/cena-05.mp4"
    "$CLIPS_DIR/cena-06.mp4"
  )
  for clip in "${CLIPS[@]}"; do
    if [[ ! -f "$clip" ]]; then
      echo "ERROR: Missing clip: $clip" >&2
      exit 1
    fi
  done
fi

mkdir -p "$OUT_DIR"

get_file_size() {
  wc -c < "$1" | tr -d '[:space:]'
}

encode_target() {
  local label="$1"
  local width="$2"
  local height="$3"
  local max_bytes="$4"
  local out_file="$5"
  shift 5
  local crfs=("$@")

  local success=0
  for crf in "${crfs[@]}"; do
    echo "==> Encoding $label (${width}x${height}, CRF=$crf) -> $(basename "$out_file")"

    if [[ "$INPUT_MODE" == "master" ]]; then
      ffmpeg -y -hide_banner -loglevel error \
        -i "$MASTER_INPUT" \
        -vf "scale=${width}:${height}:flags=lanczos,setsar=1,fps=24,format=yuv420p,setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709" \
        -c:v libx264 -preset slow -crf "$crf" \
        -g 1 -x264-params "keyint=1:min-keyint=1:scenecut=0" \
        -pix_fmt yuv420p \
        -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
        -r 24 -fps_mode cfr -an -movflags +faststart \
        "$out_file"
    else
      local filter_complex=""
      local concat_inputs=""
      local i=0
      for i in 0 1 2 3 4 5; do
        filter_complex+="[${i}:v]scale=${width}:${height}:flags=lanczos,setsar=1,fps=24,format=yuv420p[v${i}];"
        concat_inputs+="[v${i}]"
      done
      filter_complex+="${concat_inputs}concat=n=6:v=1:a=0,setparams=colorspace=bt709:color_primaries=bt709:color_trc=bt709[vout]"

      ffmpeg -y -hide_banner -loglevel error \
        -i "${CLIPS[0]}" \
        -i "${CLIPS[1]}" \
        -i "${CLIPS[2]}" \
        -i "${CLIPS[3]}" \
        -i "${CLIPS[4]}" \
        -i "${CLIPS[5]}" \
        -filter_complex "$filter_complex" \
        -map "[vout]" \
        -c:v libx264 -preset slow -crf "$crf" \
        -g 1 -x264-params "keyint=1:min-keyint=1:scenecut=0" \
        -pix_fmt yuv420p \
        -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
        -r 24 -fps_mode cfr -an -movflags +faststart \
        "$out_file"
    fi

    local size
    size="$(get_file_size "$out_file")"
    echo "    Output size: $size bytes (budget < $max_bytes bytes)"

    if (( size < max_bytes )); then
      success=1
      break
    else
      echo "    Size exceeds budget ($size >= $max_bytes); stepping CRF..."
    fi
  done

  if (( success == 0 )); then
    echo "ERROR: $label still exceeds size budget after all CRF attempts." >&2
    exit 1
  fi
}

encode_target "desktop" 1920 1080 "$DESKTOP_MAX_BYTES" "$DESKTOP_OUT" 24 25 26
encode_target "mobile"  1280 720  "$MOBILE_MAX_BYTES"  "$MOBILE_OUT"  23 24 25

echo "==> Extracting poster frame 0 -> $(basename "$POSTER_OUT")"
ffmpeg -y -hide_banner -loglevel error \
  -i "$DESKTOP_OUT" \
  -vframes 1 -q:v 2 \
  "$POSTER_OUT"

echo ""
echo "==> Output files:"
ls -lh "$DESKTOP_OUT" "$MOBILE_OUT" "$POSTER_OUT"

verify_mp4() {
  local label="$1"
  local file="$2"
  local max_bytes="$3"
  local expected_w="$4"
  local expected_h="$5"

  echo ""
  echo "==> Verifying $label ($file)"

  local size
  size="$(get_file_size "$file")"
  if (( size >= max_bytes )); then
    echo "FAIL: byte size $size >= $max_bytes" >&2
    exit 1
  fi
  echo "  size_bytes=$size (< $max_bytes) [PASS]"

  local audio_streams
  audio_streams="$(ffprobe -v error -select_streams a -show_entries stream=index -of csv=p=0 "$file")"
  if [[ -n "$audio_streams" ]]; then
    echo "FAIL: expected 0 audio streams, found: $audio_streams" >&2
    exit 1
  fi
  echo "  audio_streams=0 [PASS]"

  local stream_info
  stream_info="$(ffprobe -v error -select_streams v:0 \
    -show_entries stream=width,height,pix_fmt,r_frame_rate,avg_frame_rate,color_space,color_primaries,color_transfer \
    -of default=noprint_wrappers=1 "$file")"
  echo "$stream_info" | sed 's/^/  /'

  grep -q "^width=${expected_w}$" <<< "$stream_info" || { echo "FAIL: width != $expected_w" >&2; exit 1; }
  grep -q "^height=${expected_h}$" <<< "$stream_info" || { echo "FAIL: height != $expected_h" >&2; exit 1; }
  grep -q "^pix_fmt=yuv420p$" <<< "$stream_info" || { echo "FAIL: pix_fmt != yuv420p" >&2; exit 1; }
  grep -q "^r_frame_rate=24/1$" <<< "$stream_info" || { echo "FAIL: r_frame_rate != 24/1" >&2; exit 1; }
  grep -q "^avg_frame_rate=24/1$" <<< "$stream_info" || { echo "FAIL: avg_frame_rate != 24/1" >&2; exit 1; }
  grep -q "^color_space=bt709$" <<< "$stream_info" || { echo "FAIL: color_space != bt709" >&2; exit 1; }
  grep -q "^color_primaries=bt709$" <<< "$stream_info" || { echo "FAIL: color_primaries != bt709" >&2; exit 1; }
  grep -q "^color_transfer=bt709$" <<< "$stream_info" || { echo "FAIL: color_transfer != bt709" >&2; exit 1; }

  local frames
  frames="$(ffprobe -v error -select_streams v:0 -read_intervals "%+#10" \
    -show_entries frame=key_frame,pict_type -of csv=p=0 "$file" | head -n 10)"
  local frame_count=0
  while IFS= read -r line; do
    [[ -z "$line" ]] && continue
    frame_count=$((frame_count + 1))
    if [[ "$line" != "1,I" ]]; then
      echo "FAIL: frame $frame_count is not key_frame=1,pict_type=I (got: $line)" >&2
      exit 1
    fi
  done <<< "$frames"

  if (( frame_count != 10 )); then
    echo "FAIL: expected 10 frames checked, got $frame_count" >&2
    exit 1
  fi
  echo "  first_10_frames=all key_frame=1,pict_type=I [PASS]"
}

verify_mp4 "desktop" "$DESKTOP_OUT" "$DESKTOP_MAX_BYTES" 1920 1080
verify_mp4 "mobile"  "$MOBILE_OUT"  "$MOBILE_MAX_BYTES"  1280 720

if [[ ! -s "$POSTER_OUT" ]]; then
  echo "FAIL: poster file missing or empty: $POSTER_OUT" >&2
  exit 1
fi
echo ""
echo "==> Verifying poster ($POSTER_OUT)"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,codec_name -of default=noprint_wrappers=1 "$POSTER_OUT" | sed 's/^/  /'

echo ""
echo "ALL CHECKS PASSED."
