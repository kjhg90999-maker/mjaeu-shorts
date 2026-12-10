#!/bin/bash
# usage: chain_next.sh PREV N  — PREV 파이프라인이 끝나면 N 시작
cd /home/claude/eps
while [ ! -f out/ep$1/pipeline_done.txt ]; do sleep 10; done
./pipeline.sh $2
