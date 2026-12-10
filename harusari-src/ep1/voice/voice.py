import json, os, subprocess, wave, difflib, re, sys
import numpy as np

V = '/home/claude/ep1/voice'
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
}
# id, 시작, 최대 끝, 스타일, 자막 원문, 읽기용 문장
L = [
    ('l01', 2.45, 4.10, 'H',  '여기 1층 아닌데?!',              '여기 일 층 아닌데?!'),
    ('l02', 4.30, 6.45, 'H',  '저건… 매머드?',                  '저건… 매머드?'),
    ('l03', 7.50, 9.10, 'H',  '엘리베이터가 사라졌다',            '엘리베이터가 사라졌다.'),
    ('l04', 9.20, 11.55, 'H', '퇴근길이었는데… 영하 25도, 와이셔츠 한 장', '퇴근길이었는데… 영하 이십오 도, 와이셔츠 한 장.'),
    ('l05', 11.65, 13.50, 'H', '이론은 만렙! 영상 300편 정주행',   '이론은 만렙! 영상 삼백 편 정주행.'),
    ('l06', 13.60, 15.00, 'HC', '…기억이 안 나',                '기억이 안 나.'),
    ('l07', 15.15, 17.30, 'HS', '일단 뛰어!!',                  '일단 뛰어! 일단 뛰어!!'),
    ('l07b', 17.60, 19.40, 'HS', '(비명)',                     '살려줘어어!'),
    ('l08', 19.70, 22.30, 'HS', '빙판이다아아아!',               '빙판이다아아아!'),
    ('l09', 22.80, 25.30, 'HC', '…뒤에 뭐가 있어',               '뒤에 뭐가 있어.'),
    ('l10', 26.75, 28.10, 'HC', '…재채기였다',                  '재채기였다.'),
    ('l11', 28.20, 30.55, 'H',  '패닉 = 생존율 ↓',              '패닉은 생존율 하락!'),
    ('l12', 30.85, 32.50, 'HC', '…멈추자.',                    '멈추자.'),
    ('l13', 32.70, 35.50, 'HC', 'Stop: 멈추고 숨 고르기',         '스톱. 멈추고 숨 고르기.'),
    ('l14', 35.70, 38.50, 'HC', 'Think: 체온 > 물 > 음식',        '씽크. 체온, 물, 음식.'),
    ('l15', 38.70, 41.50, 'HC', 'Observe: 바람 · 바위 · 매머드',   '옵저브. 바람, 바위, 매머드.'),
    ('l16', 41.70, 44.50, 'HC', 'Plan: 바람 피하고 눈은 텀블러에 담기', '플랜. 바람 피하고, 눈은 텀블러에 담기.'),
    ('l17', 44.75, 46.55, 'H',  '눈은 그냥 말고 텀블러에!',        '눈은 그냥 말고 텀블러에!'),
    ('l18', 46.75, 48.55, 'H',  '체온으로 천천히 녹이면…',          '체온으로 천천히 녹이면…'),
    ('l19', 49.50, 50.90, 'H',  '물 확보! 오늘의 미션 성공',        '물 확보! 미션 성공!'),
    ('l20', 51.05, 52.45, 'N',  '패닉이면 STOP',                 '하나, 패닉이면 스톱.'),
    ('l21', 52.55, 54.15, 'N',  '우선순위 체온 > 물 > 음식',       '둘, 체온, 물, 음식 순서.'),
    ('l22', 54.25, 55.55, 'N',  '눈은 담아서 녹여 마시기',         '셋, 눈은 담아서 녹이기.'),
    ('l23', 55.85, 57.30, 'H',  '금일 생존 보고 완료.',            '금일 생존 보고 완료.'),
    ('l24', 57.45, 59.00, 'HC', '퇴근은… 내일.',                 '퇴근은… 내일.'),
]

def sh(cmd, **k): return subprocess.run(cmd, shell=True, capture_output=True, text=True, **k)
def dur(p):
    w = wave.open(p); return w.getnframes() / w.getframerate()

def make(lid, text, sty, spd, steps=16, tempo=1.0):
    s = STY[sty]; raw = f'{LINES}/{lid}.raw.wav'; out = f'{LINES}/{lid}.wav'
    sh(f'STEPS={steps} {V}/tts.sh {s["sid"]} {spd} {raw} "{text}"')
    # 앞뒤 무음 제거 + 피치 + 템포 + 24k 모노
    pit = 2 ** (s['st'] / 12)
    filt = ['silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.02',
            'areverse', 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03', 'areverse']
    if s['st'] != 0: filt.append(f'rubberband=pitch={pit:.5f}:formant=preserved')
    if abs(tempo - 1) > 1e-3: filt.append(f'atempo={tempo:.4f}')
    filt.append('aresample=44100')
    sh(f'ffmpeg -v error -y -i {raw} -ac 1 -af "{",".join(filt)}" {out}')
    return dur(out)

RT = f'{V}/tts/sherpa-onnx-v2.0.1-linux-x64-shared'; AM = f'{V}/tts/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17'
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
REF = {'l01': '여기1층아닌데', 'l04': '퇴근길이었는데영하25도와이셔츠한장', 'l05': '이론은만렙영상300편정주행'}

FORCE = {'l08': (0.5, 16, '빙판이다'), 'l24': (0.95, 16, '퇴근은내일')}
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
