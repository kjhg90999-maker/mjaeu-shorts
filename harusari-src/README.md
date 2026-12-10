# 하루살이 제작 소스 (복원본)
- eps/src : 에피소드 HTML/Canvas 소스 (cfgN.js, epN.js, 공용 라이브러리, mk.py, render_ep.py, snap.py)
- eps/voice, eps/audio : 음성(Supertonic TTS) · 효과음/음악 생성 스크립트
- eps/pipeline.sh N : 음성 → 오디오 → 렌더 → 믹스 / mux.sh
- ep1/voice : TTS 호출 스크립트 (tts.sh)
- rec : 대화 기록에서 소스를 복원할 때 쓴 스크립트
TTS 런타임/모델(sherpa-onnx v2.0.1, supertonic-3 int8, sense-voice)은 GitHub 릴리스에서 내려받아 /home/claude/eps/tts 에 풀어 둔다.
