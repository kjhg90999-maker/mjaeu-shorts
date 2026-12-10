import os, sys
os.environ['EPN'] = '18'
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import numpy as np
import voice_ep as VC

make_wind([(0, .03), (60, .03)], [(0, .08), (60, .08)], 0.04)

def rain_bed(d, g=1.0, t_fade0=44.0, t_fade1=47.4):
    n = int(d * SR); t = np.arange(n) / SR
    x = bp(nz(n), 2200, 9500) * 0.8 + lp(nz(n), 700) * 0.25
    x = x * (0.85 + 0.15 * np.sin(2 * np.pi * 0.35 * t))
    env = np.clip(t / 0.5, 0, 1) * np.clip((t_fade1 - t) / (t_fade1 - t_fade0), 0, 1)
    return x * env * g
def thunder(t0, g=0.5):
    n = int(2.2 * SR); t = np.arange(n) / SR; x = lp(nz(n), 170, 3) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t)); x = x * atk(n, 0.05) * np.exp(-t / 0.9)
    S(t0, x, g, 0, 0.3)
def kchirp(t0, f=1500, g=0.22, up=True):
    S(t0, blip(f, 0.09, 0.9, 1.35 if up else 0.8), g, rs.uniform(-.3, .3), 0.2); S(t0 + 0.12, blip(f * 1.25, 0.1, 0.9, 1.2), g * 0.9, rs.uniform(-.3, .3), 0.2); S(t0 + 0.27, blip(f * 1.1, 0.08, 0.8, 0.9), g * 0.7, rs.uniform(-.3, .3), 0.2)
def tap(t0, g=0.25): S(t0, click(1.0), g, rs.uniform(-.2, .2)); S(t0 + 0.01, thud(220, 0.12, 0.6), g * 0.5)
def squeak(t0, d=0.7, g=0.12):
    t = tt(d); f = 900 + 500 * np.sin(2 * np.pi * 7 * t) * np.exp(-t / d); x = np.sin(np.cumsum(f) / SR * 2 * np.pi) * bell_env(len(t)); S(t0, x, g, 0.1)
def water_pour(t0, d=1.8, g=0.16): n = int(d * SR); S(t0, bp(nz(n), 900, 4800) * atk(n, 0.1) * expd(n, d * 0.8), g, 0, 0.1)

S(0, rain_bed(47.4, 1.0), 0.10, 0, 0.1)
# ── A: 폭우, 번개 ──
S(0.55, whoosh(1.2, 300, 2500, 0.5), 0.1); shiver_clicks(0.6, 3.5, 0.12); thunder(2.35, 0.5); S(2.4, sparkle_s(0.5, 4, 3200), 0.2, 0.1, 0.3); S(2.5, blip(700, 0.12, 0.9, 1.2), 0.2)
# ── B: 짜고, 닦고 ──
shiver_clicks(3.8, 6.7, 0.1); S(3.9, bell(mtof(64), 1.0, 0.5), 0.14, 0.2, 0.4); S(4.1, pop(500, 900, 0.1), 0.22)
S(6.85, pop(450, 800, 0.1), 0.2)
for k in range(5): squeak(7.0 + k * 0.32, 0.3, 0.09)
water_pour(7.4, 2.0, 0.2)
S(9.1, pop(500, 900, 0.1), 0.22)
tm = 9.4
while tm < 10.6: S(tm, whoosh(0.22, 800, 5000, 0.5), 0.12, rs.uniform(-.3, .3)); tm += 0.26
S(10.2, sparkle_s(0.6, 5, 3000), 0.3, 0.1, 0.3); S(10.25, bell(mtof(84), 1.2, 0.6), 0.2, 0.2, 0.3)
# ── C: 알이 굴러온다 ──
S(11.3, blip(900, 0.12, 0.9, 1.25), 0.24); S(11.35, pop(500, 900, 0.1), 0.2)
for tm2, g in [(11.45, 0.3), (11.95, 0.26), (12.4, 0.22), (12.8, 0.18)]: S(tm2, thud(90, 0.25, 0.9), g, -0.3); S(tm2, blip(300, 0.1, 0.8, 0.8), 0.1)
S(11.1, lp(nz(int(2.2 * SR)), 380) * bell_env(int(2.2 * SR)), 0.2, -0.3, 0.1)
S(13.3, thud(55, 0.7, 1.2), 0.5); S(13.32, crunch(0.7), 0.2); S(13.4, blip(1000, 0.1, 0.9, 1.25), 0.22); S(13.45, pop(500, 900, 0.1), 0.2)
S(15.45, pop(500, 900, 0.1), 0.22); S(16.0, bell(mtof(60), 1.2, 0.5), 0.12, 0.2, 0.4)
for i, tm2 in enumerate([17.95, 18.35, 18.75, 19.15, 19.55]): S(tm2, bell(mtof(88 - (i % 2) * 3), 0.5, 0.4), 0.07, 0.2, 0.5); tap(tm2 + 0.1, 0.07)
# ── D: 만지면 안 되는데 ──
S(20.15, bell(mtof(55), 1.4, 0.5), 0.16, 0.2, 0.4); S(21.05, blip(1200, 0.14, 0.9, 0.7), 0.24); S(21.2, pop(500, 900, 0.1), 0.2)
S(22.35, pop(500, 900, 0.1), 0.22)
S(25.45, blip(1100, 0.12, 0.9, 1.2), 0.24); S(25.5, sparkle_s(0.5, 4, 3000), 0.3, 0.1, 0.3); S(25.55, bell(mtof(88), 1.0, 0.6), 0.22, 0.2, 0.3); S(25.7, pop(500, 900, 0.1), 0.24)
# ── E: 우비 덮개 ──
S(28.65, pop(500, 900, 0.1), 0.24); S(28.8, whoosh(0.6, 400, 3500, 0.5), 0.16)
for tm2 in [31.2, 31.85]: S(tm2, crunch(0.8), 0.28); S(tm2 + 0.02, thud(110, 0.2, 0.8), 0.3)
S(32.9, whoosh(1.2, 300, 2800, 0.5), 0.22); tm = 33.2
while tm < 34.3: S(tm, bp(nz(int(0.2 * SR)), 1500, 6000) * bell_env(int(0.2 * SR)), 0.1); tm += 0.22
for tm2 in [34.8, 35.35]: S(tm2, thud(80, 0.3, 1.0), 0.38); S(tm2 + 0.02, crunch(0.5), 0.12)
S(35.9, trombone(233, 196, 0.5), 0.16); S(36.4, trombone(196, 175, 0.7), 0.14)
# ── F: 기다림 → 부화 ──
for tm2 in [38.7, 39.45, 40.2]: S(tm2, drip(1.0), 0.14, 0.4)
for tm2 in [39.4, 40.0, 40.55, 40.95]: tap(tm2, 0.2)
riser(40.7, 0.7, 0.2)
for tm2, g in [(41.35, 0.4), (41.9, 0.45), (42.4, 0.5), (42.8, 0.45)]: S(tm2, click(1.0), g); S(tm2 + 0.01, crunch(0.5), 0.15)
S(43.0, thud(70, 0.4, 1.0), 0.4); S(43.02, crunch(0.9), 0.4); S(43.05, sparkle_s(0.6, 5, 3000), 0.3, 0.1, 0.3); S(43.15, pop(500, 900, 0.1), 0.3)
kchirp(43.6, 1500, 0.24); kchirp(44.1, 1700, 0.22)
# ── G: 엄마? → 졸졸 ──
S(44.9, sparkle_s(0.6, 5, 3000), 0.28, 0.1, 0.3); S(45.65, blip(900, 0.12, 0.9, 1.2), 0.22); S(45.7, pop(500, 900, 0.1), 0.2)
kchirp(46.0, 1600, 0.22); kchirp(46.7, 1800, 0.2)
walk_steps(47.6, 50.4, 0.34, 0.2)
tm = 47.65
while tm < 50.3: S(tm, blip(520, 0.05, 0.6, 0.9), 0.06, -0.3); tm += 0.17
kchirp(48.2, 1500, 0.18); kchirp(49.2, 1700, 0.18)
# ── J / K ──
card_sfx(50.5); whoosh_in(55.55); S(55.7, sparkle_s(0.6, 5, 3000), 0.4, 0.1, 0.3); S(55.9, sparkle_s(0.6, 5, 3000), 0.4, 0, 0.3)
kchirp(57.4, 1700, 0.26); kchirp(58.0, 1900, 0.22); S(57.5, sparkle_s(0.4, 4, 3000), 0.18, 0.1, 0.3)

# ── Music ──
for m, g in [(50, .10), (57, .08)]: note_to(MUS, 0.0, pad(mtof(m), 3.5, 1.2, 1.2), g, 0, 0.5)
for tm2, m in [(0.9, 62), (2.0, 59), (3.0, 55)]: note_to(MUS, tm2, bell(mtof(m), 1.6, 0.5), 0.1, 0.3, 0.6)
comic_section(3.6, 11.0, 96, mel=[62, 66, 69, 66, 62, 61, 66, 69], bs=[38, 38, 45, 38], g=0.12)
calm_section(11.0, 20.0, 0, 0.1, 0.14, 0.1, bpm=72)
calm_section(20.0, 28.2, 1, 0.0, 0.15, 0.1, bpm=66)
comic_section(28.2, 37.0, 100, mel=[64, 67, 71, 67, 64, 62, 67, 71], bs=[40, 40, 47, 40], g=0.12)
calm_section(37.0, 43.0, 0, 0.0, 0.12, 0.08, bpm=60)
calm_section(43.0, 50.5, 0, 0.5, 0.2, 0.15, bpm=86)
card_section(50.5, 55.5); ending_pad(55.5, sting=False)

DUCK = load_voice(18, VC.L, VC.STY)
finish('/home/claude/eps/audio/ep18.wav', DUCK)
