import os, sys
os.environ['EPN'] = '3'
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import voice_ep as VC

make_wind([(0, .12), (60, .06)], [(0, .3), (60, .25)], 0.10)

def stream_loop(t0, t1, g=0.3):
    n = int((t1 - t0) * SR); x = bp(nz(n), 600, 2600, 2) * (0.6 + 0.4 * lp(nz(n), 6, 1) / (np.std(lp(nz(n), 6, 1)) + 1e-9) * 0.3)
    e = np.minimum(1, np.arange(n) / SR / 0.8) * np.minimum(1, (n - np.arange(n)) / SR / 0.6)
    S(t0, x * e * 0.5, g, 0.0, 0.1)
def bubbles(t0, t1, g=0.3, dens=0.12):
    tm = t0
    while tm < t1: S(tm, drip(1.0) * rs.uniform(0.4, 1), g, rs.uniform(-0.3, 0.3)); tm += rs.exponential(dens)
def hiss(t0, d, g=0.3): n = int(d * SR); S(t0, hp(nz(n), 2500) * bell_env(n) * 0.5, g, 0.0, 0.1)

# ── SFX ──
S(0.40, thud(48, 0.9, 1.4), 0.8); S(0.38, whoosh(0.5, 300, 5000, 0.2), 0.5)
shiver_clicks(0.2, 1.0, 0.25); S(1.0, sniff(1.0), 0.35)
S(1.6, whoosh(0.4, 300, 1800, 0.5), 0.25)
for tm in [2.05, 2.25, 2.4]: S(tm, thud(320, 0.1, 0.5), 0.35, 0.2)       # 빈 텀블러 탈탈
S(2.45, slide(520, 160, 0.4), 0.4); S(2.5, pop(260, 200, 0.2), 0.35)
# B
tv_on(4.05); tv_off(5.5); S(5.9, bell(mtof(84), 1.0, 0.6), 0.3, 0.2, 0.4)
walk_steps(4.9, 5.3, 0.2, 0.2); S(5.5, crunch(0.7), 0.3)                  # 눈 푸기
S(7.0, crunch(1.6), 0.7); S(7.25, crunch(1.4), 0.6)                         # 아삭
S(7.7, slide(2000, 500, 0.3), 0.35); S(7.7, pop(700, 200, 0.2), 0.3)        # 머리 띵
shiver_clicks(8.0, 11.0, 0.3); S(8.3, pop(500, 800, 0.12), 0.4); S(8.35, thud(60, 0.5, 0.8), 0.4)
sad_trombone(9.3)
# C
walk_steps(11.0, 12.3, 0.16, 0.3); stream_loop(11.5, 17.0, 0.55)
S(12.05, pop(700, 1400, 0.1), 0.35)
for tm in [13.0, 13.2, 13.4]: S(tm, glug(1.0), 0.45, -0.2)
S(14.0, slide(300, 700, 0.3, 12, 0.03), 0.35)
S(14.7, pop(900, 1800, 0.12), 0.45); stinger(14.9)
S(15.0, bell(mtof(81), 1.5, 0.7), 0.3, 0.2, 0.5); S(15.05, bell(mtof(82), 1.5, 0.7), 0.3, -0.2, 0.5)       # 불협
for k in range(6): S(15.2 + k * 0.28, blip(500 + 60 * (k % 3), 0.09, 0.6), 0.2, rs.uniform(-.4, .4))
# D
walk_steps(17.0, 19.4, 0.22, 0.28)
S(19.3, pop(900, 1800, 0.1), 0.4); S(19.4, thud(70, 0.4, 0.9), 0.4)
S(20.0, pop(800, 1500, 0.1), 0.4)
for k, f in enumerate([880, 1175]): S(21.7 + k * 0.14, blip(f, 0.08, 0.8), 0.22, 0.3)
S(21.95, pop(700, 1300, 0.1), 0.4); S(22.35, pop(600, 1100, 0.1), 0.4)
S(22.0, drip(1.0), 0.25); S(22.5, drip(1.0), 0.25)
# E
for tm in [25.2, 27.95, 31.0]: S(tm, pop(600, 1200, 0.12), 0.45); S(tm + 0.02, bell(mtof(79), 0.7, 0.5), 0.3, 0.2, 0.3)
fire_crackle(25.0, 58.5, 0.22, 0.07, 1.0)
hiss(26.0, 1.4, 0.15)
for tm in [28.5, 28.8, 29.1, 29.4, 29.7, 30.0]: S(tm, glug(1.0), 0.35, 0.3)
S(30.2, pop(500, 900, 0.1), 0.25)
S(31.6, click(1.8), 0.6, -0.3); S(31.7, thud(160, 0.15, 0.5), 0.4)
S(32.6, whoosh(0.7, 300, 3000, 0.5), 0.3, 0.2)
S(33.4, thud(90, 0.3, 0.9), 0.5); S(33.4, lp(nz(int(0.5 * SR)), 2500, 2) * expd(int(0.5 * SR), 0.12) * 1.5, 0.5, 0.2); hiss(33.45, 1.2, 0.35)
bubbles(33.6, 35.0, 0.35, 0.06)
fanfare(34.0)
# F
S(36.15, whoosh(0.6, 300, 2500, 0.5), 0.3, -0.2)
S(36.9, thud(100, 0.3, 0.7), 0.4); hiss(37.0, 2.0, 0.28)
tm = 38.4
while tm < 39.4: S(tm, click(1.4), 0.45, rs.uniform(-.3, .3)); tm += rs.uniform(0.05, 0.14) * (1.3 - (tm - 38.4))
riser(38.0, 1.4, 0.4)
S(39.4, thud(52, 0.9, 1.5), 0.95); S(39.4, lp(nz(int(1.0 * SR)), 1200, 2) * expd(int(1.0 * SR), 0.2) * 2.2, 0.8); S(39.42, whoosh(0.5, 300, 7000, 0.1), 0.6)
for k in range(6): S(39.5 + k * 0.07, click(1.4), 0.4, rs.uniform(-.7, .7))
sad_trombone(40.6)
# G
S(43.3, thud(110, 0.25, 0.7), 0.4); hiss(43.35, 1.3, 0.3)
bubbles(43.5, 45.0, 0.25, 0.08)
for tm in [46.9, 47.2, 47.5]: S(tm, glug(1.0), 0.5, 0.2)
S(48.0, breath_sig(0.6, 0.8, 300, 2000), 0.4); S(48.3, sparkle_s(0.6, 5, 3000), 0.6, 0.0, 0.3)
S(47.85, pop(600, 1200, 0.12), 0.4)
# H/I
card_sfx(50.5); whoosh_in(55.55); S(55.95, sparkle_s(0.6, 5, 3000), 0.6, 0, 0.3)
S(57.65, slide(900, 300, 0.25), 0.4); S(57.8, whoosh(0.7, 400, 3500, 0.4), 0.35, 0.1)
S(58.3, thud(60, 0.3, 0.8), 0.4); S(58.55, splash_s(0.8) if False else lp(nz(int(0.4 * SR)), 3000, 2) * expd(int(0.4 * SR), 0.1) * 1.2, 0.5, 0.3)
S(58.2, pop(700, 1500, 0.14), 0.45); sad_trombone(58.85)
S(59.05, thud(46, 1.1, 1.3), 0.5)
stream_loop(57.2, 60, 0.35)

# ── Music ──
for m, g in [(60, .10), (64, .09), (67, .09)]: note_to(MUS, 0.0, pad(mtof(m), 3.9, 1.2, 1.2), g, 0, 0.5)
for tm, m in [(1.0, 72), (2.1, 69), (3.0, 67)]: note_to(MUS, tm, bell(mtof(m), 1.6, 0.5), 0.12, 0.3, 0.6)
comic_section(4.0, 11.0, 104, mel=[67, 70, 72, 70, 67, 65, 62, 65], bs=[43, 43, 50, 43], g=0.15)
comic_section(11.0, 14.6, 120, g=0.16)
drone(14.7, 2.4, 46, 0.25, 380)
comic_section(17.0, 19.3, 112, mel=[72, 76, 79, 76, 72, 71, 67, 71], bs=[48, 48, 55, 48], g=0.14)
b = 60 / 112
for i in range(int((25 - 20.8) / (b / 2))):
    tm = 20.8 + i * b / 2; note_to(MUS, tm, marimba(mtof([67, 70, 72, 70, 67, 63, 65, 67][i % 8]), 0.3), 0.15, 0.2, 0.2)
    if i % 2 == 0: note_to(MUS, tm, thud(95, 0.2, 0.7), 0.25)
    note_to(MUS, tm, shaker(), 0.2, -0.2)
calm_section(25.0, 35.0, 0, 0.35, bpm=84)
b = 60 / 120
for i in range(int((39.3 - 35.0) / (b / 2))):
    tm = 35.0 + i * b / 2; note_to(MUS, tm, bassn(mtof([45, 45, 48, 45][i % 4]), 0.2), 0.25 * min(1, 0.4 + (tm - 35) / 3))
    if i % 4 == 0: note_to(MUS, tm, kick(0.22, 120, 48), 0.3)
comic_section(40.7, 42.0, 120, mel=[64, 67, 71, 67, 64, 59, 62, 64], bs=[40, 47, 40, 45], g=0.15)
calm_section(42.0, 50.5, 0, 0.5, 0.18, 0.15, bpm=88)
card_section(50.5, 55.5); ending_pad(55.5, sting=False)
comic_section(57.6, 59.0, 128, mel=[72, 76, 79, 76, 72, 71, 67, 71], bs=[48, 48, 55, 48], g=0.13)

DUCK = load_voice(3, VC.L, VC.STY)
finish('/home/claude/eps/audio/ep3.wav', DUCK)
