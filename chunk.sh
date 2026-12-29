#!/bin/bash
# chunk.sh I : 1/24 of the film, on 4 processes
set -e; cd "$(dirname "$0")"; mkdir -p ~/.fonts out; cp fonts/*.ttf ~/.fonts/; fc-cache -f
export MAPWORK="$PWD/w" HQ=2160 FPS=60 PRESET=medium CRF=17 XT=1; T=5222; N=96; i=$((10#$1)); pids=()
for k in 0 1 2 3; do j=$((i*4+k)); python3 film.py r $((T*j/N)) $((T*(j+1)/N)) out/$(printf %02d $j).mp4 & pids+=($!); done
for p in "${pids[@]}"; do wait $p; done; ls -la out
