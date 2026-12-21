import json, os, subprocess, wave, difflib, re, sys
import numpy as np

TOOLS = '/home/claude/ep1/voice'
EPN = os.environ.get('EPN', '2')
V = f'/home/claude/eps/voice/ep{EPN}'
LINES = f'{V}/lines'
os.makedirs(LINES, exist_ok=True)
CACHE = f'{V}/lines.json'
cache = json.load(open(CACHE)) if os.path.exists(CACHE) else {}

# 스타일: sid, 기본속도, 피치(반음), 게인
STY = {
    'H':  dict(sid=7, spd=0.95, st=2, gain=1.0),     # 하루 평소
    'HS': dict(sid=7, spd=1.05, st=4, gain=1.15),    # 하루 비명/패닉
    'HC': dict(sid=7, spd=0.88, st=0, gain=0.85),    # 하루 차분/혼잣말
    'N':  dict(sid=3, spd=0.95, st=0, gain=1.0),     # 해설
    'S':  dict(sid=1, spd=0.92, st=3, gain=1.0),     # 솔 (또박또박한 외국어 억양)
    'SB': dict(sid=2, spd=1.0, st=5, gain=0.9),      # 솔 원시어 블립
    'R':  dict(sid=4, spd=0.93, st=-1, gain=1.0),    # 연구원 (EP39)
    'K':  dict(sid=4, spd=1.0, st=5, gain=1.0),      # 고조선 아이 (시즌 5)
    'E':  dict(sid=0, spd=0.86, st=-2, gain=1.0),    # 고조선 촌장 (시즌 5)
    'V':  dict(sid=5, spd=0.95, st=1, gain=1.0),     # 고조선 마을 어른 (시즌 5)
}
import importlib.util
spec = importlib.util.spec_from_file_location('lines_ep', f'/home/claude/eps/voice/lines_{EPN}.py'); LM = importlib.util.module_from_spec(spec); spec.loader.exec_module(LM)
L = LM.L; REF = getattr(LM, 'REF', {}); FORCE = getattr(LM, 'FORCE', {})

def sh(cmd, **k): return subprocess.run(cmd, shell=True, capture_output=True, text=True, **k)
def dur(p):
    w = wave.open(p); return w.getnframes() / w.getframerate()

def make(lid, text, sty, spd, steps=16, tempo=1.0):
    s = STY[sty]; raw = f'{LINES}/{lid}.raw.wav'; out = f'{LINES}/{lid}.wav'
    sh(f'STEPS={steps} {TOOLS}/tts.sh {s["sid"]} {spd} {raw} "{text}"')
    # 앞뒤 무음 제거 + 피치 + 템포 + 24k 모노
    pit = 2 ** (s['st'] / 12)
    filt = ['silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02',
            'areverse', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03', 'areverse']
    if s['st'] != 0: filt.append(f'rubberband=pitch={pit:.5f}:formant=preserved')
    if abs(tempo - 1) > 1e-3: filt.append(f'atempo={tempo:.4f}')
    filt.append('aresample=44100')
    sh(f'ffmpeg -v error -y -i {raw} -ac 1 -af "{",".join(filt)}" {out}')
    return dur(out)

RT = f'{TOOLS}/tts/sherpa-onnx-v2.0.1-linux-x64-shared'; AM = f'{TOOLS}/tts/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17'
def asr(lid):
    p = f'{LINES}/{lid}.wav'; q = f'{LINES}/{lid}.asr.wav'
    sh(f'ffmpeg -v error -y -i {p} -ac 1 -ar 16000 -af "apad=pad_dur=0.4" {q}')
    r = sh(f'LD_LIBRARY_PATH={RT}/lib {RT}/bin/sherpa-onnx-offline --sense-voice-model={AM}/model.int8.onnx --tokens={AM}/tokens.txt --sense-voice-language=ko --sense-voice-use-itn=1 --num-threads=2 {q}')
    txt = (r.stdout + r.stderr)
    m = re.search(r'"text"\s*:\s*"([^"]*)"', txt)
    return m.group(1) if m else ''
def norm(s): return re.sub(r'[\s\.\,\!\?…~·\-]', '', s)
def score(a, b): return difflib.SequenceMatcher(None, norm(a), norm(b)).ratio()
# 자막 원문과 ITN 결과를 비교하기 위한 기준 (숫자는 아라비아 숫자)

def best(lid, t0, t1, sty, sub, rd):
    key = f'{lid}|{rd}|{sty}'
    if key in cache and os.path.exists(f'{LINES}/{lid}.wav'): return cache[key]
    if lid in FORCE:
        spd, steps, fref = FORCE[lid]; d = make(lid, rd, sty, spd, steps); t = asr(lid)
        cache[key] = dict(file=f'{lid}.wav', dur=d, asr=t, score=score(t, fref), sid_spd=f'{STY[sty]["sid"]}|{spd:.2f}', read=rd, sub=sub, t0=t0, win=t1 - t0)
        json.dump(cache, open(CACHE, 'w'), ensure_ascii=False, indent=1); return cache[key]
    s = STY[sty]; w = t1 - t0; tries = []
    for steps, spd in [(16, s['spd']), (24, s['spd']), (32, s['spd']), (20, s['spd'] * 0.9)]:
        d = make(lid, rd, sty, spd, steps)
        t = asr(lid); ref = REF.get(lid, rd); sc = score(t, ref)
        tries.append((sc, steps, spd, t, d))
        print(f'  {lid} steps={steps} spd={spd:.2f} dur={d:.2f}s asr="{t}" score={sc:.2f}', flush=True)
        if sc >= 0.93: break
    sc, steps, spd, t, d = max(tries, key=lambda x: x[0])
    # 길이 맞추기: 창보다 길면 속도 올려 재생성 후 남는 것은 atempo
    if d > w:
        need = d / w
        spd2 = min(spd * min(need, 1.2), 1.25); d = make(lid, rd, sty, spd2, steps)
        if d > w: d = make(lid, rd, sty, spd2, steps, tempo=min(d / w, 1.15)) if d / w > 1.0 else d
        t = asr(lid); sc = score(t, REF.get(lid, rd))
        print(f'  {lid} fit -> spd={spd2:.2f} dur={d:.2f}s (window {w:.2f}) asr="{t}" score={sc:.2f}', flush=True)
        spd = spd2
    cache[key] = dict(file=f'{lid}.wav', dur=d, asr=t, score=sc, sid_spd=f'{s["sid"]}|{spd:.2f}', read=rd, sub=sub, t0=t0, win=w)
    json.dump(cache, open(CACHE, 'w'), ensure_ascii=False, indent=1)
    return cache[key]

if __name__ == '__main__':
    only = sys.argv[1:]
    for lid, t0, t1, sty, sub, rd in L:
        if only and lid not in only: continue
        r = best(lid, t0, t1, sty, sub, rd)
        print(lid, '%.2fs/%.2fs' % (r['dur'], t1 - t0), 'score %.2f' % r['score'], r['asr'], flush=True)
