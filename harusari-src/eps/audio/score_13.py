import os, sys
os.environ['EPN'] = '13'
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import voice_ep as VC

make_wind([(0, .03), (60, .03)], [(0, .08), (60, .08)], 0.05)

def stomp(t0, g=0.5): S(t0, thud(46, 1.1, 1.4), g); S(t0 + 0.02, crunch(0.7), 0.22)
def rustle(t0, d=0.7, g=0.25): S(t0, bp(nz(int(d * SR)), 1800, 6500) * atk(int(d * SR), 0.05) * expd(int(d * SR), d / 2.2), g, rs.uniform(-.4, .4))
def trickle(t0, t1, g=0.2, per=0.17):
    t = t0
    while t < t1: S(t, drip(0.9), g * rs.uniform(.6, 1.0), rs.uniform(-.5, .5), 0.15); t += per * rs.uniform(.6, 1.5)
def flap(t0, n=6, g=0.16):
    for i in range(n): S(t0 + i * 0.07, hp(nz(int(0.12 * SR)), 2200) * expd(int(0.12 * SR), 0.04), g, rs.uniform(-.5, .5))

# ── A: 엘리베이터 문 열림 → 쿵 쿵 ──
stomp(0.3, 0.45); stomp(1.0, 0.5); S(1.2, pop(300, 120, 0.2), 0.3)
rustle(0.5, 1.2, 0.2); S(2.0, whoosh(1.2, 300, 3500, 0.7), 0.3); riser(2.0, 1.5, 0.3)
# ── B: 점검 · 물소리 ──
S(3.7, bell(mtof(81), 1.2, 0.6), 0.28, 0.2, 0.4)
for i in range(7): S(4.7 + i * 0.09, pop(500 + 70 * i, 900 + 80 * i, 0.08), 0.22, (-0.4 + i * 0.13))
S(4.3, blip(900, 0.12, 0.7), 0.22); S(6.0, blip(700, 0.12, 0.8, 1.1), 0.3); S(6.02, bell(mtof(86), 0.8, 0.6), 0.25, 0.2, 0.3)
S(8.7, blip(500, 0.14, 0.9, 0.8), 0.25); trickle(9.0, 11.0, 0.22)
# ── C: 숲 달리기 → 쿵! → 발자국 ──
walk_steps(11.2, 15.5, 0.27, 0.3)
stomp(15.55, 0.7); rustle(15.6, 1.4, 0.3); riser(15.7, 0.4, 0.2)
S(16.1, blip(260, 0.2, 0.9, 0.8), 0.22)
stomp(17.95, 0.85); rustle(18.0, 1.0, 0.25); S(18.1, whoosh(0.5, 200, 1600, 0.4), 0.2)
# ── D: 실패 ──
walk_steps(20.1, 21.7, 0.17, 0.4); S(21.85, pop(400, 800, 0.1), 0.3); S(21.9, glug(0.9), 0.3); S(22.0, whoosh(0.3, 800, 5000, 0.5), 0.18)
for tm in [23.5, 23.85, 24.2, 24.55]: S(tm, glug(1.0), 0.3, 0.1)
S(24.95, sparkle_s(0.4, 3, 3000), 0.25, 0.1, 0.3)
stomp(25.7, 0.55); stomp(26.55, 0.6); stomp(27.4, 0.65)
flap(25.8, 8, 0.2); flap(26.5, 8, 0.18); rustle(25.8, 1.0, 0.22)
S(25.9, blip(1000, 0.1, 0.9), 0.2)
# ── E: 숨기 · 관찰 ──
rustle(28.25, 0.8, 0.28); walk_steps(28.3, 29.0, 0.13, 0.3)
for tm, f in [(31.5, 900), (32.5, 800), (33.6, 1000)]: S(tm, slide(f * 1.3, f * 0.7, 0.35, 8, 0.05), 0.14, rs.uniform(-.4, .4), 0.3)
for tm in [32.6, 35.0]: S(tm, pop(300, 700, 0.1), 0.3); S(tm, whoosh(0.4, 700, 4500, 0.5), 0.2)
flap(34.2, 8, 0.2); S(33.5, blip(330, 0.2, 0.8, 0.8), 0.16)
# ── F: 조용히 한 컵 ──
walk_steps(37.5, 40.3, 0.5, 0.16); S(37.3, bell(mtof(79), 1.0, 0.5), 0.2, 0.2, 0.4)
trickle(40.7, 43.7, 0.2, 0.15); S(40.7, pop(300, 600, 0.1), 0.3)
S(43.3, blip(800, 0.12, 0.8, 1.1), 0.25)
# ── G: 마신다 · 체크 ──
for tm in [44.8, 45.2, 45.6, 46.0]: S(tm, glug(1.0), 0.32, 0.1)
S(46.1, ding(1568, 1.2), 0.3, 0.1, 0.3); S(46.12, bell(mtof(88), 1.0, 0.6), 0.25, 0.2, 0.3); S(46.15, sparkle_s(0.5, 5, 3200), 0.3, 0.1, 0.3)
S(47.3, sparkle_s(0.3, 4, 2600), 0.2, 0.1, 0.3)
# ── H / I ──
card_sfx(50.5); whoosh_in(55.55); S(55.9, sparkle_s(0.6, 5, 3000), 0.5, 0, 0.3)
S(56.8, whoosh(2.8, 100, 900, 0.7), 0.2)
trickle(57.0, 59.9, 0.16, 0.12)
S(58.55, trombone(112, 84, 1.5), 0.32, 0.3, 0.4); S(58.55, thud(44, 1.2, 1.2), 0.4)
stomp(59.35, 0.45)
riser(59.1, 0.8, 0.3)

# ── Music ──
for m, g in [(52, .10), (59, .09), (67, .08)]: note_to(MUS, 0.0, pad(mtof(m), 3.5, 1.2, 1.2), g, 0, 0.5)
for tm, m in [(0.9, 64), (2.0, 62), (3.0, 59)]: note_to(MUS, tm, bell(mtof(m), 1.6, 0.5), 0.1, 0.3, 0.6)
comic_section(3.6, 11.0, 100, mel=[64, 67, 71, 67, 64, 62, 59, 62], bs=[40, 40, 47, 40], g=0.12)
comic_section(11.0, 19.9, 108, mel=[62, 66, 69, 66, 62, 61, 57, 61], bs=[38, 38, 45, 38], g=0.13)
comic_section(19.9, 25.5, 116, mel=[67, 71, 74, 71, 67, 66, 62, 66], bs=[43, 43, 50, 43], g=0.14)
calm_section(25.5, 28.2, 0, 0.1, 0.17, 0.1, bpm=84)
calm_section(28.2, 37.1, 0, 0.35, bpm=84)
calm_section(37.1, 44.5, 0, 0.5, 0.17, 0.14, bpm=90)
calm_section(44.5, 50.5, 0, 0.7, 0.2, 0.16, bpm=96, transpose=2)
card_section(50.5, 55.5); ending_pad(55.5, sting=False)
drone(57.0, 3.0, 50, 0.24, 300)

DUCK = load_voice(13, VC.L, VC.STY)
finish('/home/claude/eps/audio/ep13.wav', DUCK)
