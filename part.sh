#!/bin/bash
# one render machine: slice $1 of $2, four processes
set -e; python3 -m pip install -q cairocffi opencv-python-headless numpy
T=$(python3 -c "import json;print(int(round(json.load(open('timeline.json'))['end']*$FPS)))"); a=$((T*$1/$2)); b=$((T*($1+1)/$2)); n=$((b-a)); rm -f q*.mp4
for j in 0 1 2 3; do python3 full.py r $((a+n*j/4)) $((a+n*(j+1)/4)) q$j.mp4 & done; wait
for j in 0 1 2 3; do [ -s q$j.mp4 ] || exit 1; echo "file q$j.mp4"; done > l.txt
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy chunk.mp4
c=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 chunk.mp4); echo frames $c of $n; [ "${c%,}" = "$n" ]
