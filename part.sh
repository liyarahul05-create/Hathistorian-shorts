#!/bin/bash
# renders one part of the film; safe to run again
I=$1; export MAPWORK=$PWD/wk; [ -f wk.tar ] && tar xf wk.tar; mkdir -p ~/.fonts && cp wk/fonts/*.ttf ~/.fonts/ && fc-cache -f
python3 -c "import cairocffi,cv2,shapely" 2>/dev/null || pip install -q --break-system-packages cairocffi opencv-python-headless numpy shapely
which ffmpeg || (sudo apt-get update -q && sudo apt-get install -y -q ffmpeg)
A=$(( I * FRAMES / COUNT )); B=$(( (I + 1) * FRAMES / COUNT )); N=4; : > l.txt
for k in $(seq 0 $((N-1))); do a=$((A+k*(B-A)/N)); b=$((A+(k+1)*(B-A)/N)); echo "file p$k.mp4" >> l.txt; python3 film.py r $a $b p$k.mp4 & done; wait
ffmpeg -v error -y -f concat -safe 0 -i l.txt -c copy chunk.mp4
n=$(ffprobe -v error -count_packets -show_entries stream=nb_read_packets -of csv=p=0 chunk.mp4 | head -1 | tr -dc 0-9); echo "frames $n expected $((B-A))"; test "$n" = "$((B-A))"
