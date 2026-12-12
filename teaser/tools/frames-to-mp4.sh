#!/bin/sh
# Turns a record-ui.mjs frame folder (variable-rate screencast) into a constant 30 fps MP4.
# Usage: tools/frames-to-mp4.sh <frameDir> <out.mp4>
set -e
dir="$1"; out="$2"
python3 - "$dir" > "$dir/concat.txt" <<'PY'
import json, os, sys
d = sys.argv[1]
ts = json.load(open(os.path.join(d, 'frames.json')))
for i, t in enumerate(ts):
    print(f"file 'f{i:05d}.jpg'")
    dur = (ts[i + 1] - t) if i + 1 < len(ts) else 0.5
    print(f"duration {max(dur, 0.001):.4f}")
print(f"file 'f{len(ts) - 1:05d}.jpg'")
PY
ffmpeg -v error -y -f concat -safe 0 -i "$dir/concat.txt" -vf "fps=30,scale=1920:1080:flags=lanczos,format=yuv420p" \
  -c:v libx264 -crf 14 -preset slow -movflags +faststart "$out"
