#!/bin/bash
# usage: pipeline.sh N  — 음성 → 효과음/음악 → 렌더 → 믹스
N=$1; cd /home/claude/eps
node voice/gen_lines.js $N > /dev/null
( EPN=$N python3 voice/voice_ep.py > voice/ep${N}_voice.log 2>&1 && python3 audio/score_gen.py $N > audio/score_$N.log 2>&1 ) &
python3 src/render_ep.py $N > out_render_$N.log 2>&1 &
wait
bash mux.sh $N > out_mux_$N.log 2>&1
echo done > out/ep$N/pipeline_done.txt
