#!/bin/bash
cd /home/user/shorts
export SCALE=1
export POST='{"msaa":0,"noshadow":true,"bloom":false}'
for s in 0 300 600 900 1200 1500; do e=$((s+299)); f=out/r480/part_$(printf %04d $s).mp4
  [ -s "$f" ] && continue
  node scripts/render480.mjs $f $s $e 4 2>&1 | grep -E --line-buffered "^frames|^done|Error|rror:" | sed -u "s/^/[$s] /"
done
echo ALLDONE
