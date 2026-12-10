import os, sys
os.environ['EPN'] = '4'
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import voice_ep as VC

make_wind([(0, .10), (11, .12), (20, .10), (60, .06)], [(0, .3), (11, .45), (17, .5), (25, .3), (45, .1), (60, .1)], 0.11)

def howl(t0, d=2.0, f0=330, f1=560, g=0.5):
    n = int(d * SR); t = np.arange(n) / SR
    env = np.minimum(1, t / 0.35) * np.minimum(1, (d - t) / 0.7) ** 1.5
    fr = f0 + (f1 - f0) * np.minimum(1, t / (d * 0.55)) - (f1 - f0) * 0.35 * np.maximum(0, (t - d * 0.6) / (d * 0.4))
    fr = fr * (1 + 0.012 * np.sin(2 * np.pi * 5.2 * t) * np.minimum(1, t / 0.8))
    ph = 2 * np.pi * np.cumsum(fr) / SR
    x = np.sin(ph) + 0.45 * np.sin(2 * ph) + 0.2 * np.sin(3 * ph) + 0.08 * lp(nz(n), 2500, 2)
    S(t0, lp(x, 3200, 2) * env * g, 0.7, 0.2, 0.55)

def leaf_rustle(t0, d, g=0.3):
    n = int(d * SR); x = bp(nz(n), 1800, 6500, 2) * (0.5 + 0.5 * np.abs(lp(nz(n), 14, 1)) / (np.std(lp(nz(n), 14, 1)) + 1e-9) * 0.5)
    S(t0, x * bell_env(n) * 0.5, g, rs.uniform(-.3, .3), 0.15)
def wind_gust(t0, d, g=0.3): n = int(d * SR); S(t0, bp(nz(n), 200, 1800, 2) * bell_env(n) * 0.9, g, 0.0, 0.3)

# ── SFX ──
walk_steps(0.2, 3.9, 0.36, 0.28)
S(0.35, pop(500, 300, 0.12), 0.25)
# B  cave search
S(4.3, slide(600, 250, 0.7, 6, 0.02), 0.3); S(4.35, bell(mtof(60), 1.2, 0.4), 0.2, 0.0, 0.4)
walk_steps(5.0, 6.0, 0.3, 0.25)
S(6.3, pop(800, 1500, 0.1), 0.35)                                   # TV 떠올림
tv_on(6.1); tv_off(7.9)
S(8.3, thud(80, 0.3, 0.7), 0.35); S(8.5, whoosh(0.4, 300, 2500, 0.5), 0.3)
for tm in [8.7, 9.0, 9.3]: S(tm, thud(130, 0.12, 0.6), 0.3, rs.uniform(-.3, .3))   # 뼈대 세우기
S(9.8, pop(700, 1500, 0.12), 0.45); fanfare(9.85)
# C  night cold
shiver_clicks(11.2, 16.8, 0.3)
wind_gust(12.8, 1.8, 0.35); wind_gust(14.2, 1.5, 0.3)
S(13.0, whoosh(0.9, 300, 2600, 0.5), 0.3, -0.3)
S(14.9, pop(900, 1800, 0.12), 0.4); stinger(15.0)
S(15.05, bell(mtof(81), 1.5, 0.7), 0.3, 0.2, 0.5); S(15.1, bell(mtof(82), 1.5, 0.7), 0.3, -0.2, 0.5)
for k in range(5): S(15.3 + k * 0.28, blip(500 + 60 * (k % 3), 0.09, 0.6), 0.2, rs.uniform(-.4, .4))
# D  Sol
walk_steps(17.0, 19.2, 0.3, 0.2); S(19.3, pop(900, 1800, 0.1), 0.4)
for k, f in enumerate([880, 1175]): S(21.1 + k * 0.14, blip(f, 0.08, 0.8), 0.22, 0.3)
leaf_rustle(21.6, 1.2, 0.3); leaf_rustle(23.5, 0.9, 0.3)
S(21.4, pop(700, 1300, 0.1), 0.4); S(23.45, pop(600, 1100, 0.1), 0.4)
# E  build
for tm in [25.2, 27.95, 31.0]: S(tm, pop(600, 1200, 0.12), 0.45); S(tm + 0.02, bell(mtof(79), 0.7, 0.5), 0.3, 0.2, 0.3)
leaf_rustle(25.4, 1.6, 0.4); S(26.3, thud(70, 0.3, 0.6), 0.3); leaf_rustle(26.4, 1.0, 0.3)
for tm in [28.4, 28.9, 29.4, 29.9]: S(tm, thud(140, 0.12, 0.6), 0.3, rs.uniform(-.3, .3))
S(30.2, whoosh(0.5, 300, 2000, 0.5), 0.25)
for tm in [31.4, 31.9, 32.4, 32.9, 33.4, 33.9]: leaf_rustle(tm, 0.45, 0.35)
S(34.4, sparkle_s(0.6, 4, 3000), 0.5, 0.0, 0.3)
# F  cutaway diagram
tv_on(35.0)
for tm in [35.7, 37.9, 40.4]: S(tm, pop(800, 1500, 0.1), 0.35); S(tm + 0.03, bell(mtof(84), 0.8, 0.5), 0.2, 0.2, 0.4)
leaf_rustle(36.0, 1.2, 0.3); leaf_rustle(38.1, 1.2, 0.3)
S(41.6, pop(700, 1400, 0.12), 0.4); S(41.6, sparkle_s(0.5, 5, 3000), 0.5, 0.0, 0.3)
# G  warm sleep
wind_gust(44.8, 2.0, 0.22); S(44.0, breath_sig(1.0, 0.7, 300, 2200), 0.35)
S(44.6, bell(mtof(72), 1.6, 0.4), 0.25, 0.2, 0.5)
for tm in [48.2, 49.2]: S(tm, breath_sig(1.2, 0.7, 250, 1800), 0.3)
S(47.8, sparkle_s(0.6, 5, 3000), 0.5, 0.0, 0.3)
# H / I
card_sfx(50.5); whoosh_in(55.55); S(55.95, sparkle_s(0.6, 5, 3000), 0.6, 0, 0.3)
howl(56.45, 2.2, 330, 560, 0.55)
S(57.65, slide(900, 300, 0.25), 0.4); stinger(57.7)
riser(57.0, 0.7, 0.3)
S(58.6, thud(46, 1.1, 1.3), 0.5)

# ── Music ──
for m, g in [(57, .10), (60, .09), (64, .09)]: note_to(MUS, 0.0, pad(mtof(m), 3.9, 1.2, 1.2), g, 0, 0.5)
for tm, m in [(0.8, 69), (1.9, 67), (3.0, 64)]: note_to(MUS, tm, bell(mtof(m), 1.6, 0.5), 0.12, 0.3, 0.6)
comic_section(4.0, 6.0, 96, mel=[64, 67, 69, 67, 64, 62, 60, 62], bs=[45, 45, 52, 45], g=0.14)
comic_section(8.0, 11.0, 112, mel=[67, 71, 74, 71, 67, 66, 62, 66], bs=[43, 43, 50, 43], g=0.15)
drone(11.1, 5.8, 41, 0.25, 320)
calm_section(17.0, 25.0, 0, 0.1, 0.17, 0.12, bpm=72, transpose=-3)
b = 60 / 104
for i in range(int((35 - 25.2) / (b / 2))):
    tm = 25.2 + i * b / 2; note_to(MUS, tm, marimba(mtof([67, 70, 72, 70, 67, 63, 65, 67][i % 8]), 0.3), 0.14, 0.2, 0.2)
    if i % 2 == 0: note_to(MUS, tm, thud(95, 0.2, 0.7), 0.22)
    note_to(MUS, tm, shaker(), 0.18, -0.2)
comic_section(35.0, 42.0, 100, mel=[72, 76, 79, 76, 72, 71, 67, 71], bs=[48, 48, 55, 48], g=0.12)
calm_section(42.0, 50.5, 0, 0.5, 0.18, 0.15, bpm=76)
card_section(50.5, 55.5); ending_pad(55.5, sting=False)

DUCK = load_voice(4, VC.L, VC.STY)
finish('/home/claude/eps/audio/ep4.wav', DUCK)
