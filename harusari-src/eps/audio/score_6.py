import os, sys
os.environ['EPN'] = '6'
sys.path.insert(0, '/home/claude/eps/audio'); sys.path.insert(0, '/home/claude/eps/voice')
from alib import *
import voice_ep as VC

make_wind([(0, .06), (60, .05)], [(0, .2), (60, .18)], 0.08)

def clack(t0, g=0.5, pan=0.0):
    S(t0, click(1.6), g, pan); S(t0, thud(140, 0.08, 0.5), g * 0.6, pan)
def pound(t0, g=0.5, pan=0.2):
    S(t0, thud(80, 0.2, 0.9), g, pan); S(t0 + 0.01, crunch(0.5), g * 0.5, pan)
def growl(t0, g=0.4):
    S(t0, slide(150, 62, 0.7, 14, 0.06), g); S(t0 + 0.02, lp(nz(int(0.7 * SR)), 260, 2) * expd(int(0.7 * SR), 0.3) * 0.6, g * 0.6)
def pours(t0, t1, g=0.3):
    tm = t0
    while tm < t1: S(tm, drip(0.7), g, rs.uniform(-.2, .3)); tm += rs.uniform(0.09, 0.16)

# ── SFX ──
# A
growl(0.3, 0.45); walk_steps(0.35, 2.0, 0.3, 0.25); S(2.0, whoosh(0.4, 300, 2200, 0.5), 0.2, 0.3)
S(2.45, pop(900, 1800, 0.1), 0.4); S(2.5, sparkle_s(0.5, 4, 3000), 0.5, 0.0, 0.3)
# B
S(4.3, pop(700, 1200, 0.1), 0.3); S(5.0, whoosh(0.4, 300, 2500, 0.4), 0.2)
S(5.55, crunch(1.2), 0.6); S(5.6, click(1.5), 0.3)
S(6.6, crunch(0.6), 0.3); S(6.8, crunch(0.5), 0.25)
S(7.0, slide(1100, 180, 0.7, 12, 0.05), 0.35, 0.0, 0.2); stinger(7.0)
shiver_clicks(7.2, 10.6, 0.3)
sad_trombone(9.3)
# C
S(11.2, whoosh(0.35, 300, 2500, 0.4), 0.2); pours(12.0, 13.9, 0.32)
S(13.5, blip(330, 0.18, 0.7), 0.2, -0.2); S(14.0, pop(800, 1400, 0.12), 0.35); S(14.1, bell(mtof(84), 0.8, 0.5), 0.2, 0.3, 0.3)
S(14.9, slide(500, 300, 0.4), 0.2)
# D
S(19.3, pop(700, 1200, 0.1), 0.3)
for k in range(3): clack(19.45 + 0.3 * k, 0.5, 0.3); S(19.5 + 0.3 * k, crunch(0.5), 0.3, 0.3)
tm = 21.3
while tm < 24.9: pound(tm, 0.5, 0.4); tm += 1 / 3.0
S(21.4, pop(700, 1300, 0.1), 0.35); S(23.2, pop(700, 1300, 0.1), 0.35)
# E
S(25.05, pop(600, 1300, 0.12), 0.4); S(25.05, whoosh(0.3, 500, 4000, 0.4), 0.2)
for tm in [25.2, 27.95, 31.0]: S(tm, pop(600, 1200, 0.12), 0.45); S(tm + 0.02, bell(mtof(79), 0.7, 0.5), 0.3, 0.2, 0.3)
for k in range(6): pound(25.95 + 0.4 * k, 0.4)
pours(28.8, 30.9, 0.3)
for i, tm in enumerate([31.1, 31.8, 32.5]): S(tm, pop(600 + 100 * i, 1200 + 100 * i, 0.12), 0.4); S(tm + 0.05, blip(500 + 100 * i, 0.1, 0.5), 0.2)
S(33.0, bell(mtof(91), 1.0, 1.0), 0.35, 0.2, 0.4); S(33.05, sparkle_s(0.5, 4, 3500), 0.4, 0.1, 0.3)
# F
tm = 35.4
while tm < 37.2: pound(tm, 0.55, 0.0); S(tm + 0.02, thud(60, 0.25, 0.7), 0.3); tm += 0.31
S(37.4, pop(900, 1800, 0.1), 0.3); S(37.45, whoosh(0.4, 300, 2500, 0.4), 0.2, 0.3)
pours(37.5, 38.8, 0.3)
S(39.5, slide(1100, 180, 0.6, 12, 0.05), 0.3); stinger(39.55); S(39.8, pop(700, 1300, 0.1), 0.3)
S(40.95, pop(900, 1500, 0.12), 0.45); S(41.0, bell(mtof(88), 0.9, 0.6), 0.25, 0.2, 0.3)
# G
S(42.1, bell(mtof(84), 1.2, 0.5), 0.25, 0.0, 0.4)
pours(42.7, 43.4, 0.25); pours(43.9, 44.5, 0.25); pours(45.0, 45.5, 0.25)
S(45.35, pop(800, 1500, 0.12), 0.4); S(45.4, bell(mtof(91), 0.9, 1.0), 0.3, 0.2, 0.3)
S(46.2, whoosh(0.5, 300, 5000, 0.6), 0.35); S(46.25, sparkle_s(0.8, 6, 2800), 0.6, 0.0, 0.3); fanfare(46.3)
for k in range(5): S(47.2 + k * 0.1, blip(400 + 60 * (k % 3), 0.08, 0.4), 0.15, 0.2)
S(47.7, sniff(0.8), 0.3); S(48.0, sniff(0.8), 0.3); S(49.0, sparkle_s(0.5, 4, 3500), 0.4, 0.2, 0.3)
# H / I
card_sfx(50.5); whoosh_in(55.55); S(55.95, sparkle_s(0.6, 5, 3000), 0.6, 0, 0.3)
S(57.4, whoosh(0.5, 300, 3500, 0.5), 0.3, -0.2)
growl(58.15, 0.5); S(58.7, breath_sig(1.2, 0.8, 250, 1900), 0.45, 0.3); sad_trombone(58.85)
S(59.2, thud(46, 1.0, 1.3), 0.45)

# ── Music ──
for m, g in [(57, .10), (60, .09), (64, .09)]: note_to(MUS, 0.0, pad(mtof(m), 3.9, 1.2, 1.2), g, 0, 0.5)
for tm, m in [(0.9, 72), (2.0, 69), (3.0, 76)]: note_to(MUS, tm, bell(mtof(m), 1.6, 0.5), 0.12, 0.3, 0.6)
comic_section(4.0, 7.0, 112, mel=[67, 72, 76, 72, 67, 64, 60, 64], bs=[48, 48, 55, 48], g=0.15)
drone(7.0, 3.9, 46, 0.2, 340)
comic_section(11.0, 14.6, 120, mel=[69, 72, 76, 72, 69, 67, 64, 67], bs=[45, 45, 52, 45], g=0.15)
calm_section(15.0, 17.0, 0, 0.2, 0.15, 0.12, bpm=84)
comic_section(17.0, 19.3, 112, mel=[72, 76, 79, 76, 72, 71, 67, 71], bs=[48, 48, 55, 48], g=0.14)
b = 60 / 112
for i in range(int((25 - 20.8) / (b / 2))):
    tm = 20.8 + i * b / 2; note_to(MUS, tm, marimba(mtof([67, 70, 72, 70, 67, 63, 65, 67][i % 8]), 0.3), 0.15, 0.2, 0.2)
    if i % 2 == 0: note_to(MUS, tm, thud(95, 0.2, 0.7), 0.2)
    note_to(MUS, tm, shaker(), 0.2, -0.2)
calm_section(25.0, 35.0, 0, 0.35, bpm=84)
comic_section(35.0, 39.5, 124, mel=[64, 67, 71, 67, 64, 59, 62, 64], bs=[40, 47, 40, 45], g=0.14)
calm_section(42.0, 46.2, 0, 0.45, 0.17, 0.14, bpm=84)
calm_section(46.2, 50.5, 0, 0.7, 0.2, 0.16, bpm=96, transpose=2)
card_section(50.5, 55.5); ending_pad(55.5, sting=False)
comic_section(57.6, 59.0, 128, mel=[72, 76, 79, 76, 72, 71, 67, 71], bs=[48, 48, 55, 48], g=0.13)

DUCK = load_voice(6, VC.L, VC.STY)
finish('/home/claude/eps/audio/ep6.wav', DUCK)
