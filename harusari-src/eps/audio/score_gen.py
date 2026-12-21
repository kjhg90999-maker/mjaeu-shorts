# usage: python3 score_gen.py N  -- SFX 배열(ep{N}.js)을 읽어 효과음 · 음악을 만든다
import os, sys, re
N_EP = int(sys.argv[1]); os.environ['EPN'] = str(N_EP)
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import numpy as np
import voice_ep as VC

WIND = {28: ([(0, .15), (13, .12), (40, .1), (60, .1)], [(0, .25), (13, .2), (40, .12), (60, .12)]),
        29: ([(0, .12), (13, .1), (60, .1)], [(0, .2), (13, .2), (60, .12)]),
        30: ([(0, .12), (13, .1), (60, .1)], [(0, .2), (13, .16), (60, .12)]),
        31: ([(0, .15), (40, .12), (50, .4), (60, .4)], [(0, .22), (40, .18), (50, .45), (60, .45)]),
        32: ([(0, .1), (2, .5), (13, .5), (40, .45), (44, .2), (60, .1)], [(0, .2), (2, .55), (13, .55), (40, .5), (44, .22), (60, .14)])}
W0 = WIND.get(N_EP, ([(0, .12), (13, .1), (60, .1)], [(0, .2), (13, .18), (60, .12)]))
make_wind(W0[0], W0[1], 0.04)

def twinkle(t0, f=88, g=0.12): S(t0, sparkle_s(0.5, 4, 3000), g * 2.2, rs.uniform(-.4, .4), 0.3); S(t0 + 0.04, bell(mtof(f), 1.0, 0.5), g, rs.uniform(-.4, .4), 0.3)
def crunchy(t0, t1, per=0.34, g=0.2):
    tm = t0
    while tm < t1: S(tm, crunch(0.9), g, rs.uniform(-.1, .1), 0.1); S(tm + 0.01, thud(200, 0.05, 0.5), g * 0.25); tm += per
def creak(t0, g=0.16): S(t0, slide(500, 180, 0.7, 14, 0.06), g, rs.uniform(-.3, .3), 0.3); S(t0 + 0.1, slide(620, 260, 0.5, 20, 0.05), g * 0.6, rs.uniform(-.3, .3), 0.3)
def boom(t0, g=0.34): S(t0, thud(70, 0.4, 0.95), g, 0.1); S(t0 + 0.01, crunch(0.9), g * 0.4, 0.1, 0.1)
def collapse(t0, g=0.3): S(t0, thud(60, 0.5, 0.95), g, 0.1); S(t0 + 0.02, whoosh(0.5, 300, 3000, 0.5), g * 0.5); crunchy(t0 + 0.05, t0 + 0.6, 0.12, g * 0.5)
def glug_s(t0, g=0.3): S(t0, glug(1.0), g); S(t0 + 0.05, whoosh(0.3, 300, 1800, 0.4), g * 0.2)
def pop_s(t0, g=0.2): S(t0, pop(500, 900, 0.1), g)
def sandy(t0, t1, per=0.4, g=0.16):
    tm = t0
    while tm < t1: n = int(0.12 * SR); S(tm, bp(nz(n), 300, 2200) * bell_env(n), g, rs.uniform(-.1, .1), 0.1); S(tm + 0.005, thud(130, 0.07, 0.6), g * 0.5); tm += per
def sniff_t(t0, g=0.12):
    for i in range(3): n = int(0.1 * SR); S(t0 + i * 0.16, bp(nz(n), 1200, 5000) * bell_env(n), g, 0.2)

def heli_s(t0, dur, g=0.17):
    n = int(dur * SR); t = np.arange(n) / SR; x = bp(nz(n), 70, 650) + 0.5 * bp(nz(n), 900, 2200) * 0.3
    env = 0.35 + 0.65 * np.maximum(0, np.sin(2 * np.pi * 13 * t)) ** 2
    fade = np.minimum(1, t / 0.6) * np.minimum(1, np.maximum(0, (dur - t)) / 0.6)
    S(t0, x * env * fade, g, 0.1, 0.1)
if N_EP == 51:
    heli_s(10.2, 19.4, 0.15); heli_s(29.4, 3.6, 0.1)
# ── ep{N}.js 의 SFX 배열에서 소리 자동 배치 ──
src = open(f'/home/claude/eps/src/ep{N_EP}.js', encoding='utf-8').read()
blk = src[src.index('SFX = ['):]; blk = blk[:blk.index('];')]
for m in re.finditer(r"t0: ([\d.]+), t1: ([\d.]+), txt: '([^']*)'", blk):
    t0, t1, tx = float(m.group(1)), float(m.group(2)), m.group(3)
    pan = 0.1
    if '지글' in tx: S(t0, whoosh(max(1.0, t1 - t0), 2500, 7000, 0.4), 0.09)
    elif '두두두' in tx: heli_s(t0, max(1.6, t1 - t0 + 0.6), 0.14)
    elif '터벅' in tx: sandy(t0, t1 + 0.4, 0.42, 0.17)
    elif '빙글' in tx: S(t0, slide(900, 300, 0.9, 6, 0.08), 0.2); S(t0 + 0.1, trombone(300, 200, 0.8), 0.07)
    elif '쫙' in tx: S(t0, whoosh(0.25, 500, 3500, 0.5), 0.3); S(t0 + 0.08, pop(300, 900, 0.1), 0.28)
    elif '후우' in tx: S(t0, whoosh(0.9, 300, 1500, 0.5), 0.1)
    elif '뎅뎅' in tx: [S(t0 + 0.55 * k, ding(660.0, 1.2), 0.2, 0.0, 0.3) for k in range(2)]
    elif '다다다' in tx and N_EP in (41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51): sandy(t0, t1 + 0.2, 0.22, 0.17)
    elif '우우웅' in tx: S(t0, whoosh(max(1.2, t1 - t0), 120, 900, 0.7), 0.2)
    elif '따끔' in tx or '쿨럭' in tx: pop_s(t0, 0.2); S(t0 + 0.02, blip(900, 0.08, 0.9, 1.4), 0.16)
    elif '퉤퉤' in tx: [S(t0 + 0.3 * k, whoosh(0.18, 800, 4000, 0.5), 0.2) for k in range(2)]
    elif '휴우' in tx or '고요' in tx: S(t0, whoosh(1.0, 250, 1200, 0.5), 0.09)
    elif '헉헉' in tx: [S(t0 + 0.35 * k, whoosh(0.22, 500, 2200, 0.5), 0.1) for k in range(4)]
    elif '휘익' in tx or '휘이' in tx and '잉' not in tx: S(t0, slide(500, 1400, 0.5, 6, 0.08), 0.12)
    elif '풀썩' in tx: S(t0, thud(110, 0.18, 0.8), 0.3); S(t0 + 0.02, whoosh(0.35, 300, 2000, 0.5), 0.14)
    elif '푸드덕' in tx or '파닥' in tx: [S(t0 + 0.09 * k, whoosh(0.1, 1500, 5000, 0.5), 0.12) for k in range(6)]
    elif '파릇' in tx or '촉촉' in tx or '콕' in tx: S(t0, sparkle_s(0.4, 3, 2400), 0.14, pan, 0.3)
    elif '으슬' in tx or '으스스' in tx: shiver_clicks(t0, t1 + 0.2, 0.2)
    elif '쓱쓱' in tx: S(t0, whoosh(0.5, 600, 3000, 0.5), 0.12)
    elif '뽀득' in tx or '뚜벅' in tx or '다다다' in tx: crunchy(t0, t1 + 0.2, 0.2 if '다다다' in tx else 0.38, 0.17)
    elif '푹푹' in tx: crunchy(t0, t1, 0.3, 0.22); boom(t0, 0.12)
    elif '푹' in tx or '벅벅' in tx: S(t0, crunch(1.0), 0.3, pan, 0.1); S(t0 + 0.05, thud(150, 0.08, 0.7), 0.2)
    elif '와르르' in tx: collapse(t0, 0.34)
    elif '부스스' in tx or '스르륵' in tx or '샤아악' in tx: S(t0, whoosh(max(0.6, t1 - t0), 400, 3500, 0.5), 0.16)
    elif '쏴아아' in tx or '휘이잉' in tx: S(t0, whoosh(max(1.0, t1 - t0), 200, 4500, 0.6), 0.22)
    elif '쿵쿵쿵' in tx: [boom(t0 + 0.4 * k, 0.4) for k in range(3)]
    elif '쿵' in tx and '…' in tx: [boom(t0 + 0.8 * k, 0.36) for k in range(2)]
    elif '쿵' in tx: [boom(t0 + 0.4 * k, 0.4) for k in range(2)]
    elif '꿀꺽' in tx: glug_s(t0, 0.3); (glug_s(t0 + 0.6, 0.26) if '꿀꺽꿀꺽' in tx else None)
    elif '단단' in tx or '반짝' in tx or '말똥' in tx or '빼꼼' in tx: S(t0, sparkle_s(0.5, 4, 2800), 0.22, pan, 0.3); S(t0 + 0.04, bell(mtof(88), 1.0, 0.5), 0.14, 0.1, 0.3)
    elif '달그락' in tx: [S(t0 + 0.14 * k, blip(1900 + 200 * k, 0.05, 0.9, 0.6), 0.14) for k in range(4)]
    elif '덥석' in tx: pop_s(t0, 0.3); S(t0 + 0.03, thud(160, 0.08, 0.8), 0.22)
    elif '덜덜' in tx: shiver_clicks(t0, t1 + 0.4, 0.3)
    elif '꼬옥' in tx or '꾹' in tx: S(t0, pop(300, 700, 0.1), 0.26); S(t0 + 0.03, thud(130, 0.1, 0.7), 0.2)
    elif '차갑' in tx: S(t0, whoosh(0.5, 600, 3500, 0.5), 0.12); S(t0 + 0.1, trombone(280, 200, 0.7), 0.05)
    elif '짝짝' in tx: [S(t0 + 0.22 * k, thud(260, 0.05, 0.9), 0.26) for k in range(3)]
    elif '콜록' in tx: [S(t0 + 0.3 * k, whoosh(0.12, 600, 3000, 0.5), 0.14) for k in range(3)]
    elif '쿨쿨' in tx: [S(t0 + 0.9 * k, trombone(130, 100, 0.6), 0.1) for k in range(2)]
    elif '와아' in tx: S(t0, whoosh(max(1.2, t1 - t0), 500, 3500, 0.6), 0.12)
    elif '펑' in tx: boom(t0, 0.3); S(t0, whoosh(0.6, 200, 2500, 0.6), 0.15)
    elif '톡' in tx or '탁' in tx or '턱' in tx or '딱' in tx: S(t0, thud(220, 0.06, 0.9), 0.28); S(t0 + 0.01, blip(1400, 0.04, 0.9, 0.5), 0.14)
    elif '쪼르륵' in tx or '졸졸' in tx: [S(t0 + 0.16 * k, drip(), 0.16) for k in range(5)]; S(t0, glug(1.0), 0.16)
    elif '휙' in tx: S(t0, whoosh(0.4, 400, 2600, 0.5), 0.22)
    elif '냠냠' in tx: [S(t0 + 0.28 * k, pop(400 + 80 * (k % 2), 700, 0.08), 0.2) for k in range(4)]
    elif '킁킁' in tx: sniff_t(t0, 0.13); sniff_t(t0 + 0.6, 0.1)
    elif '타닥' in tx: fire_crackle(t0, t1, 0.18)
    elif '띵' in tx: S(t0, ding(1318.0, 1.8), 0.3, 0.0, 0.3)
    elif '딸깍' in tx: S(t0, blip(1600, 0.03, 0.9, 0.4), 0.2); S(t0 + 0.06, whoosh(0.4, 800, 3500, 0.5), 0.14)
    elif '보글' in tx: [S(t0 + 0.16 * k, pop(300 + 60 * (k % 3), 600, 0.07), 0.15) for k in range(7)]
    elif '우르릉' in tx or '쾅' in tx: boom(t0, 0.5); S(t0, whoosh(1.2, 80, 900, 0.7), 0.2)
    elif '살랑' in tx: S(t0, whoosh(1.2, 300, 2500, 0.5), 0.08)
    elif '슥슥' in tx or '사각' in tx or '바스락' in tx or '싹둑' in tx: [S(t0 + 0.18 * k, whoosh(0.16, 1500, 5000, 0.5), 0.1) for k in range(5)]
    elif '치익' in tx or '촤악' in tx or '첨벙' in tx or '철썩' in tx: S(t0, whoosh(0.9, 1500, 6000, 0.6), 0.2)
    elif '꼬르륵' in tx: S(t0, trombone(120, 70, 0.6), 0.14); S(t0 + 0.5, trombone(100, 60, 0.4), 0.1)
    elif '으르렁' in tx: S(t0, trombone(110, 90, 1.0), 0.16)
    elif '쏴아' in tx or '콸콸' in tx: S(t0, whoosh(max(1.0, t1 - t0), 400, 5000, 0.6), 0.16)
    elif '덜컹' in tx: [S(t0 + 0.28 * k, thud(70, 0.25, 0.9), 0.22) for k in range(4)]; S(t0, slide(120, 80, 1.0, 10, 0.1), 0.12)
    elif '핑글' in tx: S(t0, slide(900, 300, 0.9, 6, 0.08), 0.2); S(t0 + 0.1, trombone(300, 200, 0.8), 0.07)
    elif '꽥꽥' in tx: [S(t0 + 0.35 * k, trombone(520, 420, 0.18), 0.1) for k in range(3)]
    elif '뒤뚱' in tx: [S(t0 + 0.3 * k, pop(260 + 40 * (k % 2), 480, 0.08), 0.16) for k in range(4)]
    elif '멈칫' in tx or '헉' in tx: pop_s(t0, 0.2); S(t0 + 0.02, blip(700, 0.14, 0.9, 1.6), 0.2)
    else: pop_s(t0, 0.16)

# ── 에피소드별 추가 ──
EXTRA = {
 40: lambda: (S(0.45, blip(700, 0.14, 0.9, 1.6), 0.16), S(0.3, whoosh(1.2, 800, 5000, 0.6), 0.14), pop_s(5.9, 0.14), sandy(6.4, 12.8, 0.42, 0.15), pop_s(11.0, 0.16),
              sandy(13.4, 21.6, 0.6, 0.12), S(17.8, slide(900, 300, 0.9, 6, 0.08), 0.12), pop_s(22.8, 0.16), S(29.65, sparkle_s(0.5, 4, 2800), 0.24, 0.1, 0.3), S(29.7, bell(mtof(91), 1.2, 0.6), 0.16, 0.2, 0.3),
              glug_s(36.8, 0.26), pop_s(42.8, 0.14), S(47.6, bell(mtof(88), 1.2, 0.5), 0.14, 0.1, 0.3)),
 28: lambda: (crunchy(0.6, 5.3, 0.42, 0.14), S(0.45, blip(700, 0.14, 0.9, 1.6), 0.16), pop_s(8.3, 0.12), pop_s(17.8, 0.14), pop_s(25.0, 0.14), pop_s(40.0, 0.14),
              S(44.8, sparkle_s(0.5, 4, 2800), 0.18, 0.1, 0.3)),
 29: lambda: (S(0.45, blip(700, 0.14, 0.9, 1.6), 0.16), pop_s(8.3, 0.12), crunchy(42.6, 50.2, 0.22, 0.14), pop_s(25.0, 0.14), shiver_clicks(18.0, 20.5, 0.22),
              S(29.65, sparkle_s(0.5, 4, 2800), 0.22, 0.1, 0.3), S(29.7, bell(mtof(91), 1.2, 0.6), 0.16, 0.2, 0.3)),
 30: lambda: (S(0.45, blip(700, 0.14, 0.9, 1.6), 0.16), pop_s(15.6, 0.16), pop_s(25.0, 0.14), crunchy(31.0, 36.3, 0.34, 0.15), crunchy(40.4, 41.2, 0.4, 0.1),
              S(29.65, sparkle_s(0.5, 4, 2800), 0.22, 0.1, 0.3), S(57.0, whoosh(0.8, 300, 2400, 0.5), 0.06), S(59.2, thud(60, 0.4, 0.9), 0.14)),
 31: lambda: (S(0.45, blip(700, 0.14, 0.9, 1.6), 0.14), pop_s(5.9, 0.16), pop_s(15.6, 0.14), shiver_clicks(18.0, 20.0, 0.18), crunchy(31.4, 44.8, 0.4, 0.13),
              S(29.65, sparkle_s(0.5, 4, 2800), 0.22, 0.1, 0.3), S(29.7, bell(mtof(91), 1.2, 0.6), 0.16, 0.2, 0.3), S(25.2, sparkle_s(0.4, 4, 2800), 0.14, 0.1, 0.3), pop_s(44.8, 0.14)),
 32: lambda: (S(0.45, blip(700, 0.14, 0.9, 1.6), 0.16), pop_s(2.6, 0.14), pop_s(5.9, 0.16), crunchy(6.4, 15.6, 0.42, 0.13), shiver_clicks(2.6, 5.0, 0.2),
              pop_s(15.7, 0.14), S(17.8, whoosh(0.5, 300, 1800, 0.5), 0.14), pop_s(24.6, 0.18), S(26.5, sparkle_s(0.5, 4, 2800), 0.2, 0.1, 0.3), S(28.5, sparkle_s(0.5, 4, 2800), 0.2, 0.1, 0.3),
              S(29.65, sparkle_s(0.5, 4, 2800), 0.3, 0.1, 0.3), S(29.7, bell(mtof(91), 1.2, 0.6), 0.2, 0.2, 0.3), crunchy(31.5, 41.6, 0.42, 0.13),
              S(43.4, sparkle_s(0.6, 5, 3000), 0.2, 0.1, 0.3), pop_s(44.8, 0.14), S(47.4, bell(mtof(88), 1.2, 0.5), 0.14, 0.1, 0.3)),
}
(EXTRA.get(N_EP) or (lambda: pop_s(5.9, 0.14)))()

# ── J / K ──
card_sfx(50.5); whoosh_in(55.55); S(55.7, sparkle_s(0.6, 5, 3000), 0.4, 0.1, 0.3); S(55.9, sparkle_s(0.6, 5, 3000), 0.4, 0, 0.3)
for tm2, f in [(57.3, 88), (57.8, 93), (58.3, 91), (58.9, 96), (59.4, 88)]: twinkle(tm2, f, 0.12)
S(58.6, sparkle_s(0.6, 5, 3400), 0.2, 0.2, 0.3)

# ── 음악 ──
tp = {28: 0, 29: 2, 30: -2, 31: 3, 32: -1, 33: 0, 34: -2, 35: 2, 36: -1, 37: 3, 38: 1, 39: 0, 40: 0, 41: -2, 42: 2, 43: -1, 44: 3, 45: 0, 46: -2, 47: 2, 48: 1, 49: -1, 50: 3, 51: 0, 52: 2, 53: -2, 54: 1, 55: -1, 56: 3, 57: 2, 58: -2, 59: 1, 60: -1, 61: 3, 62: -2, 63: 0}[N_EP]
for m, g in [(52 + tp, .10), (59 + tp, .08)]: note_to(MUS, 0.0, pad(mtof(m), 3.5, 1.2, 1.2), g, 0, 0.5)
drone(0.0, 5.4, 55 + tp, 0.2, 420)
calm_section(5.4, 13.0, N_EP % 4, 0.15, 0.15, 0.11, bpm=72, transpose=tp)
comic_section(13.0, 25.0, 108, mel=[64, 67, 71, 67, 64, 62, 67, 71], bs=[40, 40, 47, 40], g=0.11, transpose=tp)
calm_section(25.0, 34.5, (N_EP + 1) % 4, 0.3, 0.15, 0.12, bpm=80, transpose=tp)
comic_section(34.5, 44.0, 104, mel=[67, 71, 74, 71, 67, 66, 71, 74], bs=[43, 43, 50, 43], g=0.12, transpose=tp)
calm_section(44.0, 50.5, (N_EP + 2) % 4, 0.1, 0.16, 0.12, bpm=68, transpose=tp)
card_section(50.5, 55.5, transpose=tp); ending_pad(55.5, transpose=tp, sting=(N_EP in (30, 31)))

DUCK = load_voice(N_EP, VC.L, VC.STY)
finish(f'/home/claude/eps/audio/ep{N_EP}.wav', DUCK)
