#!/bin/bash
cd /home/user/shorts
export SCALE=1 COMP=BridgeShort540 POST='{"msaa":0,"noshadow":true,"bloom":false}'
for s in 0 450 900 1350; do e=$((s+449));
  node scripts/render480.mjs out/r480/q_$(printf %04d $s).mp4 $s $e 1 > out/r480/q_$s.log 2>&1 &
done
wait; echo ALLDONE
