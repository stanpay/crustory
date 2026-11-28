#!/usr/bin/env bash
# Build the web videos (public/videos) from the 4K originals in 참고/디자인/러니영상.
#
# Usage: scripts/generate-site-videos.sh
# Requires: ffmpeg (set FFMPEG=/path/to/ffmpeg when it is not on PATH)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
SOURCE_DIR="$ROOT/참고/디자인/러니영상"
TARGET_DIR="$ROOT/public/videos"
FFMPEG="${FFMPEG:-ffmpeg}"

mkdir -p "$TARGET_DIR"

# encode <source file> <target name> <poster time in seconds>
encode() {
  local source="$SOURCE_DIR/$1"
  local name="$2"
  local poster_time="$3"

  # 1080p H.264 + AAC: plays in every browser; faststart lets playback begin before the download ends
  "$FFMPEG" -v error -y -i "$source" \
    -map 0:v:0 -map 0:a:0 \
    -vf "scale=1920:-2" -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -profile:v high \
    -c:a aac -b:a 128k -movflags +faststart -write_tmcd 0 \
    "$TARGET_DIR/$name.mp4"

  "$FFMPEG" -v error -y -ss "$poster_time" -i "$source" \
    -map 0:v:0 -frames:v 1 -vf "scale=1280:-2" \
    -c:v libwebp -quality 95 -compression_level 6 \
    "$TARGET_DIR/$name.webp"

  echo "$name.mp4 $(du -h "$TARGET_DIR/$name.mp4" | cut -f1) / $name.webp $(du -h "$TARGET_DIR/$name.webp" | cut -f1)"
}

encode "무제 프로젝트 - 4K.mov" "runie-no-finish-line" 5
encode "피자소리 - 4K.mov" "runie-the-first-cut" 6
encode "러니피자티저2 - 4K.mov" "runie-the-secret-is-served" 8.5
