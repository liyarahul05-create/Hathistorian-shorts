#!/bin/bash
cd /home/user/shorts
export SCALE=1 COMP=BridgeShort540 POST='{"msaa":0,"noshadow":true,"bloom":false}'
for s in 900 1013 1126 1239; do e=$((s+112)); [ $e -gt 1349 ] && e=1349
  node scripts/render480.mjs out/r480/r_$s.mp4 $s $e 1 > out/r480/r_$s.log 2>&1 &
done
wait; echo ALLDONE
