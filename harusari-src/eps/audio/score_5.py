import os, sys
os.environ['EPN'] = '5'
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import voice_ep as VC

make_wind([(0, .08), (60, .06)], [(0, .25), (12, .3), (60, .2)], 0.09)

def clack(t0, g=0.5, f=1800, pan=0.0):
    S(t0, click(1.6), g, pan); S(t0, thud(140, 0.08, 0.5), g * 0.6, pan)
    S(t0 + 0.005, bp(nz(int(0.12 * SR)), 2500, 7000, 2) * expd(int(0.12 * SR), 0.03) * 0.8, g * 0.5, pan)
def snip(t0, g=0.4):
    S(t0, bp(nz(int(0.08 * SR)), 3500, 9000, 2) * expd(int(0.08 * SR), 0.02) * 1.2, g, 0.1); S(t0 + 0.12, click(1.0), g * 0.6, 0.1)
def shard_ticks(t0, n=7, g=0.3):
    for k in range(n): S(t0 + 0.04 + k * rs.uniform(0.04, 0.09), blip(rs.uniform(2000, 4200), 0.04, 0.5), g, rs.uniform(-.6, .6))
def metal_clang(t0, g=0.6):
    for f, gg in [(1760, 1.0), (2349, 0.7), (3136, 0.5)]: S(t0, bell(f, 0.9, 1.0), g * gg, 0.1, 0.3)
    S(t0, click(2.0), g, 0.1)
def slice_rip(t0, t1, g=0.35):
    n = int((t1 - t0) * SR); x = bp(nz(n), 1200, 5200, 2) * (0.6 + 0.4 * np.sin(np.arange(n) / SR * 40)) * np.minimum(1, np.arange(n) / SR / 0.1) * np.minimum(1, (n - np.arange(n)) / SR / 0.15)
    S(t0, x * 0.7, g, 0.0, 0.1)

# ── SFX ──
# A
S(0.2, breath_sig(0.9, 0.9, 200, 1400), 0.4); S(0.5, slide(380, 220, 0.4), 0.2)
walk_steps(0.35, 2.0, 0.3, 0.25); S(2.0, whoosh(0.4, 300, 2200, 0.5), 0.2, 0.3)
S(0.95, pop(900, 1800, 0.1), 0.4); S(1.0, sparkle_s(0.5, 4, 3000), 0.5, 0.0, 0.3)
S(2.7, pop(600, 1100, 0.1), 0.3)
# B
S(4.1, whoosh(0.5, 400, 5000, 0.4), 0.3, -0.2); S(4.5, sparkle_s(0.5, 4, 3500), 0.4, 0.1, 0.2)
for k in range(6): snip(5.0 + k * 0.42, 0.3)
S(6.4, slide(300, 700, 0.5, 8, 0.03), 0.2)
for k in range(5): snip(6.3 + k * 0.4, 0.35)
metal_clang(7.65, 0.65); stinger(7.7)
S(7.75, whoosh(0.6, 500, 5000, 0.3), 0.3, 0.5)
S(8.5, thud(120, 0.2, 0.5), 0.3); sad_trombone(9.2)
# C
tv_on(11.05); tv_off(12.75)
S(11.6, bell(mtof(88), 0.8, 0.5), 0.2, 0.2, 0.4)
tm = 12.9
while tm < 14.65: clack(tm, 0.32 + 0.1 * rs.uniform(0, 1), pan=rs.uniform(-.2, .3)); tm += rs.uniform(0.12, 0.2)
riser(13.2, 1.3, 0.3)
S(14.66, click(2.2), 0.6, -0.3); S(14.7, bell(mtof(96), 0.9, 1.0), 0.4, -0.3, 0.3); S(14.72, pop(1400, 2400, 0.1), 0.4, -0.3)
S(15.0, breath_sig(0.9, 0.8, 300, 2200), 0.35); S(15.25, sparkle_s(0.6, 5, 3200), 0.5, 0.0, 0.3)
S(15.1, pop(800, 1400, 0.12), 0.35)
# D
S(19.3, pop(900, 1800, 0.1), 0.4); S(19.4, thud(70, 0.4, 0.9), 0.3)
for k, f in enumerate([880, 1175]): S(21.1 + k * 0.14, blip(f, 0.08, 0.8), 0.22, 0.3)
S(20.0, thud(90, 0.12, 0.6), 0.3, 0.3); S(20.6, thud(110, 0.12, 0.7), 0.3, 0.3); S(20.7, click(1.2), 0.3, 0.3)
S(21.3, pop(700, 1300, 0.1), 0.4); S(21.6, pop(600, 1100, 0.1), 0.4); S(23.4, pop(700, 1300, 0.1), 0.4)
clack(22.9, 0.3, pan=0.4)
# E
S(25.05, pop(600, 1300, 0.12), 0.4); S(25.05, whoosh(0.3, 500, 4000, 0.4), 0.2)
for tm in [25.2, 27.95, 31.0]: S(tm, pop(600, 1200, 0.12), 0.45); S(tm + 0.02, bell(mtof(79), 0.7, 0.5), 0.3, 0.2, 0.3)
clack(25.9, 0.35); S(26.3, crunch(1.0), 0.45); S(26.5, crunch(0.9), 0.4); S(26.9, crunch(0.8), 0.3)
for k in range(3):
    t0 = 28.33 + 0.85 * k; S(t0 - 0.2, whoosh(0.25, 400, 3500, 0.5), 0.2, 0.3); clack(t0, 0.5, pan=0.2)
    S(t0 + 0.12, bell(mtof(96), 0.4, 1.0), 0.18, 0.0, 0.2); shard_ticks(t0 + 0.2, 3, 0.2)
S(30.3, sparkle_s(0.6, 5, 3200), 0.5, 0.0, 0.3); S(30.35, slide(1200, 2400, 0.3), 0.15)
S(31.1, pop(700, 1500, 0.12), 0.45); stinger(31.15)
for k in range(4): t0 = 31.2 + 0.9 * k; S(t0, click(1.4), 0.3, 0.2); shard_ticks(t0 + 0.05, 6, 0.25)
S(31.5, whoosh(0.4, 400, 3000, 0.5), 0.25); S(33.0, sparkle_s(0.5, 4, 3500), 0.4, 0.1, 0.3)
# F
tm = 36.3
while tm < 38.0: clack(tm, 0.45, pan=rs.uniform(-.2, .3)); S(tm + 0.02, thud(70, 0.25, 0.8), 0.3); tm += 0.29
S(37.4, pop(900, 1800, 0.12), 0.45); stinger(37.45)
S(37.9, whoosh(0.5, 300, 3000, 0.5), 0.2, 0.5)
S(40.3, pop(700, 1500, 0.12), 0.45); fanfare(40.35); S(40.6, sparkle_s(0.6, 5, 3000), 0.5, 0.0, 0.3)
sad_trombone(41.3)
# G
S(42.6, whoosh(0.4, 400, 3000, 0.4), 0.2, 0.3)
slice_rip(42.8, 45.2, 0.38)
for k in range(8): S(43.0 + k * 0.28, click(0.5), 0.15, rs.uniform(-.3, .3))
S(43.35, pop(700, 1300, 0.1), 0.4)
S(46.45, whoosh(0.5, 300, 6000, 0.6), 0.4); S(46.5, sparkle_s(0.8, 7, 2800), 0.7, 0.0, 0.3); fanfare(46.55)
S(47.3, sparkle_s(0.5, 4, 3500), 0.4, 0.2, 0.3); S(49.0, sparkle_s(0.5, 4, 3500), 0.4, -0.2, 0.3)
# H / I
card_sfx(50.5); whoosh_in(55.55); S(55.95, sparkle_s(0.6, 5, 3000), 0.6, 0, 0.3)
S(57.4, whoosh(0.5, 300, 3500, 0.5), 0.3, -0.2)
S(58.15, thud(130, 0.12, 0.9), 0.5, -0.2); S(58.15, lp(nz(int(0.25 * SR)), 1200, 2) * expd(int(0.25 * SR), 0.06) * 1.2, 0.4)
S(58.25, slide(900, 250, 0.3), 0.3); S(58.3, pop(500, 300, 0.12), 0.4)
S(58.7, breath_sig(1.2, 0.8, 250, 1900), 0.45, 0.3); sad_trombone(58.85)
S(59.2, thud(46, 1.0, 1.3), 0.45)

# ── Music ──
for m, g in [(60, .10), (64, .09), (67, .09)]: note_to(MUS, 0.0, pad(mtof(m), 3.9, 1.2, 1.2), g, 0, 0.5)
for tm, m in [(0.9, 76), (2.0, 72), (3.0, 79)]: note_to(MUS, tm, bell(mtof(m), 1.6, 0.5), 0.12, 0.3, 0.6)
comic_section(4.0, 7.5, 108, mel=[67, 72, 76, 72, 67, 64, 60, 64], bs=[48, 48, 55, 48], g=0.15)
drone(8.2, 2.7, 48, 0.2, 360)
comic_section(11.0, 14.6, 132, mel=[69, 72, 76, 72, 69, 67, 64, 67], bs=[45, 45, 52, 45], g=0.15)
calm_section(15.2, 17.0, 0, 0.2, 0.15, 0.12, bpm=84)
comic_section(17.0, 19.3, 112, mel=[72, 76, 79, 76, 72, 71, 67, 71], bs=[48, 48, 55, 48], g=0.14)
b = 60 / 112
for i in range(int((25 - 20.8) / (b / 2))):
    tm = 20.8 + i * b / 2; note_to(MUS, tm, marimba(mtof([67, 70, 72, 70, 67, 63, 65, 67][i % 8]), 0.3), 0.15, 0.2, 0.2)
    if i % 2 == 0: note_to(MUS, tm, thud(95, 0.2, 0.7), 0.25)
    note_to(MUS, tm, shaker(), 0.2, -0.2)
calm_section(25.0, 35.0, 0, 0.35, bpm=84)
comic_section(35.0, 40.0, 124, mel=[64, 67, 71, 67, 64, 59, 62, 64], bs=[40, 47, 40, 45], g=0.14)
calm_section(42.0, 50.5, 0, 0.5, 0.18, 0.15, bpm=88)
card_section(50.5, 55.5); ending_pad(55.5, sting=False)
comic_section(57.6, 59.0, 128, mel=[72, 76, 79, 76, 72, 71, 67, 71], bs=[48, 48, 55, 48], g=0.13)

DUCK = load_voice(5, VC.L, VC.STY)
finish('/home/claude/eps/audio/ep5.wav', DUCK)
