import os, sys
os.environ['EPN'] = '23'
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import numpy as np
import voice_ep as VC

make_wind([(0, .03), (60, .03)], [(0, .05), (60, .05)], 0.02)

def kchirp(t0, f=1500, g=0.22, up=True):
    S(t0, blip(f, 0.09, 0.9, 1.35 if up else 0.8), g, rs.uniform(-.3, .3), 0.2); S(t0 + 0.12, blip(f * 1.25, 0.1, 0.9, 1.2), g * 0.9, rs.uniform(-.3, .3), 0.2); S(t0 + 0.27, blip(f * 1.1, 0.08, 0.8, 0.9), g * 0.7, rs.uniform(-.3, .3), 0.2)
def twinkle(t0, f=88, g=0.12): S(t0, sparkle_s(0.5, 4, 3000), g * 2.2, rs.uniform(-.4, .4), 0.3); S(t0 + 0.04, bell(mtof(f), 1.0, 0.5), g, rs.uniform(-.4, .4), 0.3)
def bird(t0, f=2600, g=0.09):
    S(t0, blip(f, 0.07, 0.9, 1.4), g, rs.uniform(-.6, .6), 0.2); S(t0 + 0.1, blip(f * 1.2, 0.08, 0.9, 0.8), g * 0.9, rs.uniform(-.6, .6), 0.2)
    if rs.uniform() > 0.4: S(t0 + 0.22, blip(f * 1.35, 0.06, 0.8, 1.2), g * 0.7, rs.uniform(-.6, .6), 0.2)
def birds(t0, t1, per=1.6, g=0.08):
    tm = t0
    while tm < t1: bird(tm, rs.uniform(2200, 3300), g); tm += rs.uniform(per * 0.7, per * 1.3)
def cricket(t0, t1, g=0.05):
    tm = t0
    while tm < t1:
        for k in range(3): S(tm + k * 0.07, blip(4300 + rs.uniform(-80, 80), 0.035, 0.8, 1.0), g, rs.uniform(-.7, .7), 0.1)
        tm += rs.uniform(0.55, 1.1)
def limp(t0, t1, per=0.62, g=0.2):  # 절뚝: 쿵-툭 짝
    tm = t0; i = 0
    while tm < t1:
        S(tm, thud(130, 0.11, 0.9), g, -0.1); S(tm + 0.01, crunch(0.3), g * 0.35)
        S(tm + 0.27, thud(170, 0.07, 0.7), g * 0.55, 0.1)
        tm += per; i += 1
def bubbles(t0, t1, g=0.1):
    tm = t0
    while tm < t1:
        S(tm, glug(1.0), g, rs.uniform(-.4, .4), 0.2); tm += rs.uniform(0.28, 0.6)

birds(0.0, 5.4, 2.0, 0.05)
# ── A (절뚝절뚝) ──
limp(0.4, 5.3, 0.62, 0.16); kchirp(1.5, 1500, 0.08); S(2.9, trombone(260, 190, 0.7), 0.07)
# ── B (신발 · 축축 · 물집) ──
S(5.4, pop(500, 900, 0.1), 0.18); S(6.4, whoosh(0.4, 400, 2800, 0.5), 0.14); S(6.9, thud(110, 0.12, 0.9), 0.28)
for tm2 in (8.55, 8.85, 9.15): S(tm2, drip(1.0), 0.16, rs.uniform(-.3, .3), 0.2)
S(8.9, thud(70, 0.2, 0.9), 0.18)
S(10.35, blip(700, 0.14, 0.9, 0.7), 0.24); S(10.57, blip(700, 0.14, 0.9, 0.7), 0.24); S(10.45, pop(500, 900, 0.1), 0.22); S(11.6, trombone(233, 175, 0.9), 0.12)
S(12.6, pop(500, 900, 0.1), 0.2); S(12.9, whoosh(2.2, 300, 2000, 0.6), 0.09, 0.1)
for tm2 in (13.4, 14.1, 14.8): S(tm2, crunch(0.3), 0.07, rs.uniform(-.3, .3))
# ── C (유혹 · 세균) ──
S(15.6, pop(500, 900, 0.1), 0.18); S(16.2, whoosh(0.45, 400, 2400, 0.5), 0.1)
S(17.9, blip(1400, 0.1, 0.9, 1.3), 0.14)
S(18.6, pop(500, 900, 0.1), 0.2); S(18.9, trombone(330, 190, 0.8), 0.1)
for tm2 in (19.4, 19.8, 20.2): S(tm2, blip(180, 0.1, 0.9, 0.8, 0.5), 0.12, 0, 0.1)
S(21.4, thud(90, 0.3, 0.9), 0.2); S(21.45, click(1.0), 0.3); S(22.5, whoosh(0.4, 500, 1800, 0.5), 0.08)
S(23.3, pop(500, 900, 0.1), 0.2); S(24.3, sparkle_s(0.5, 4, 3000), 0.22, 0.1, 0.3); S(24.35, bell(mtof(88), 1.0, 0.5), 0.14, 0.2, 0.3)
# ── D (닦기 · 갈아 신기) ──
S(25.6, pop(500, 900, 0.1), 0.2)
for k in range(5): S(26.0 + k * 0.17, whoosh(0.14, 1400, 5200, 0.5), 0.1, -0.2 + k * 0.1)
S(28.5, whoosh(0.9, 700, 2200, 0.7), 0.1)
S(31.0, thud(160, 0.1, 0.9), 0.2); S(31.02, whoosh(0.2, 400, 2400, 0.5), 0.12)
S(32.25, sparkle_s(0.6, 5, 3000), 0.32, 0.1, 0.3); S(32.3, bell(mtof(91), 1.2, 0.6), 0.2, 0.2, 0.3); S(32.35, bell(mtof(95), 1.2, 0.6), 0.14, -0.2, 0.3)
# ── E (널기 · 따뜻한 연못) ──
S(34.9, whoosh(0.3, 400, 2000, 0.5), 0.12); S(35.15, thud(110, 0.1, 0.8), 0.2); S(35.3, click(1.0), 0.2)
bubbles(36.0, 44.0, 0.1); birds(36.0, 47.0, 2.4, 0.05)
S(36.2, pop(500, 900, 0.1), 0.16); S(38.5, pop(500, 900, 0.1), 0.16)
S(39.9, sparkle_s(0.5, 4, 3000), 0.22, 0.1, 0.3); S(40.0, bell(mtof(88), 1.1, 0.5), 0.14, 0.2, 0.3)
# ── F (발이 가장 큰 장비 · 내 구두!) ──
S(43.1, bell(mtof(86), 1.0, 0.5), 0.08, 0.1, 0.3)
S(48.7, whoosh(0.3, 500, 2600, 0.5), 0.1); S(48.9, blip(900, 0.14, 0.9, 1.5), 0.22); S(48.92, pop(500, 900, 0.1), 0.2); S(49.1, trombone(260, 330, 0.5), 0.08)
for tm2 in (49.5, 50.0): S(tm2, breath_sig(0.4, 0.5), 0.05, 0.3)
# ── J / K ──
card_sfx(50.5); whoosh_in(55.55); S(55.7, sparkle_s(0.6, 5, 3000), 0.4, 0.1, 0.3); S(55.9, sparkle_s(0.6, 5, 3000), 0.4, 0, 0.3)
for tm2, f in [(57.3, 88), (57.8, 93), (58.3, 91), (58.9, 96), (59.4, 88)]: twinkle(tm2, f, 0.12)
kchirp(58.0, 1700, 0.12)
# ── Music ──
for m, g in [(52, .10), (59, .08)]: note_to(MUS, 0.0, pad(mtof(m), 3.5, 1.2, 1.2), g, 0, 0.5)
calm_section(0.0, 5.4, 0, 0.0, 0.16, 0.10, bpm=66)
comic_section(5.4, 12.5, 98, mel=[62, 65, 69, 65, 62, 60, 65, 69], bs=[38, 38, 45, 38], g=0.10)
calm_section(12.5, 25.2, 1, 0.2, 0.15, 0.11, bpm=76)
comic_section(25.2, 33.9, 106, mel=[64, 67, 71, 67, 64, 62, 67, 71], bs=[40, 40, 47, 40], g=0.12)
calm_section(33.9, 42.8, 2, 0.1, 0.14, 0.10, bpm=70)
comic_section(42.8, 50.5, 108, mel=[67, 71, 74, 71, 67, 66, 71, 74], bs=[43, 43, 50, 43], g=0.12)
card_section(50.5, 55.5); ending_pad(55.5, sting=False)

DUCK = load_voice(23, VC.L, VC.STY)
finish('/home/claude/eps/audio/ep23.wav', DUCK)
