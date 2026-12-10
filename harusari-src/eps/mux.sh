#!/bin/bash
N=$1
V=/home/claude/eps/out/ep$N/video_only.mp4
A=/home/claude/eps/audio/ep$N.wav
O=/home/claude/eps/out/ep$N/DAY${N}_final.mp4
ffmpeg -v error -y -i $V -i $A -map 0:v -map 1:a -c:v copy -af "loudnorm=I=-16:TP=-1.5:LRA=11,aresample=48000" -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart $O && ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,sample_rate,duration -of default=nw=1 $O && ls -la $O
