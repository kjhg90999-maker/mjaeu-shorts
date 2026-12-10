#!/bin/bash
# usage: tts.sh SID SPEED OUT "text"
RT=/home/claude/ep1/voice/tts/sherpa-onnx-v2.0.1-linux-x64-shared
M=/home/claude/ep1/voice/tts/sherpa-onnx-supertonic-3-tts-int8-2026-05-11
SID=$1; SPEED=$2; OUT=$3; TEXT=$4
LD_LIBRARY_PATH=$RT/lib $RT/bin/sherpa-onnx-offline-tts \
  --supertonic-duration-predictor=$M/duration_predictor.int8.onnx \
  --supertonic-text-encoder=$M/text_encoder.int8.onnx \
  --supertonic-vector-estimator=$M/vector_estimator.int8.onnx \
  --supertonic-vocoder=$M/vocoder.int8.onnx \
  --supertonic-tts-json=$M/tts.json \
  --supertonic-unicode-indexer=$M/unicode_indexer.bin \
  --supertonic-voice-style=$M/voice.bin \
  --lang=ko --num-steps=${STEPS:-16} --num-threads=2 \
  --sid=$SID --speed=$SPEED --output-filename=$OUT "$TEXT" >/dev/null 2>&1
