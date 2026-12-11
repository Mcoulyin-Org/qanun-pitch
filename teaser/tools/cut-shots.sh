#!/bin/sh
# Cuts, retimes and grades the Act 1–2 stock shots (public/footage → public/shots).
# Grade: darker, desaturated, teal-green shadows, warm highlights (creative-direction.md §2).
set -e
cd "$(dirname "$0")/../remotion/public"
mkdir -p shots
G="eq=contrast=1.10:saturation=0.70:gamma=0.92,colorbalance=rs=-0.05:gs=0.02:bs=0.04:rm=-0.02:bm=0.01:rh=0.06:gh=0.025:bh=-0.05"
cut() { # name src in(s) frames speed brightness
  ffmpeg -v error -y -ss "$3" -i "footage/$2" -an -vf "setpts=PTS/$5,fps=30,scale=1920:1080:flags=lanczos,eq=brightness=$6,$G,format=yuv420p" \
    -frames:v "$4" -c:v libx264 -crf 15 -preset medium -g 15 "shots/$1.mp4"
}
cut s1-macro-text   mixkit-21588.mp4    3.0  80 1   -0.10
cut s2-contract-pen pexels-8061568.mp4  1.0  83 1    0.00
cut s3-glasses      mixkit-221.mp4      4.0  71 1   -0.04
cut s4-desk-papers  pexels-30117916.mp4 2.0  68 1    0.02
cut s5-scattered    pexels-30117914.mp4 1.0  62 1    0.02
cut s6-magnifier    mixkit-13807.mp4    1.0  56 1   -0.10
cut s7-highlighter  pexels-7841607.mp4  2.0  44 1    0.00
cut s8-lean-back    mixkit-39841.mp4    8.4  44 0.8  0.00
