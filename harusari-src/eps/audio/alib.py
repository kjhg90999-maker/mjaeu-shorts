import numpy as np, wave, sys
from scipy.signal import butter, sosfilt, fftconvolve

SR = 44100; DUR = 60.0; N = int(SR * DUR)
rs = np.random.default_rng(2026)

# ───────── 기본 도구 ─────────
def tt(d): return np.arange(int(d * SR)) / SR
def mtof(m): return 440.0 * 2 ** ((m - 69) / 12)
def sos(kind, fc, o=2): return butter(o, fc, btype=kind, fs=SR, output='sos')
def lp(x, fc, o=2): return sosfilt(sos('low', fc, o), x)
def hp(x, fc, o=2): return sosfilt(sos('high', fc, o), x)
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo, hi], btype='band', fs=SR, output='sos'), x)
def nz(n): return rs.standard_normal(n)
def norm(x): s = np.std(x); return x / s if s > 0 else x
def expd(n, tau): return np.exp(-np.arange(n) / SR / tau)
def bell_env(n): return np.sin(np.pi * np.arange(n) / max(n, 1)) ** 2
def atk(n, a): return 1 - np.exp(-np.arange(n) / SR / max(a, 1e-4))

def place(bus, t0, sig, gain=1.0, pan=0.0):
    i = int(t0 * SR)
    if i >= N or i < -len(sig): return
    sig = np.asarray(sig, dtype=np.float64)
    l = np.cos((pan + 1) * np.pi / 4) * np.sqrt(2); r = np.sin((pan + 1) * np.pi / 4) * np.sqrt(2)
    s = np.stack([sig * l, sig * r], 1) * gain
    a = max(0, -i); i = max(0, i)
    j = min(N, i + len(s) - a)
    bus[i:j] += s[a:a + (j - i)]

def curve(kfs):
    xp = [k[0] for k in kfs]; fp = [k[1] for k in kfs]
    return np.interp(np.arange(N) / SR, xp, fp)

# ───────── 악기 / 소리 ─────────
def bell(f, d=1.6, bright=1.0):
    t = tt(d); idx = 2.2 * bright * np.exp(-t / 0.25)
    return np.sin(2 * np.pi * f * t + idx * np.sin(2 * np.pi * f * 2.76 * t)) * np.exp(-t / (d / 3.2)) * atk(len(t), 0.002)
def ding(f=1318.0, d=1.8):
    t = tt(d); out = 0
    for r, a, tau in [(1, 1, 0.55), (2.76, 0.5, 0.28), (5.4, 0.25, 0.12), (8.9, 0.1, 0.06)]:
        out = out + a * np.sin(2 * np.pi * f * r * t) * np.exp(-t / tau)
    return out * atk(len(t), 0.001)
def pluck(f, d=0.5):
    t = tt(d)
    s = np.sin(2 * np.pi * f * t) + 0.5 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.12) + 0.22 * np.sin(6 * np.pi * f * t) * np.exp(-t / 0.05)
    return s * np.exp(-t / (d / 4.5)) * atk(len(t), 0.002)
def marimba(f, d=0.7):
    t = tt(d)
    return (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.28) + 0.35 * np.sin(2 * np.pi * f * 3.97 * t) * np.exp(-t / 0.045)) * atk(len(t), 0.001)
def bassn(f, d=0.45):
    t = tt(d); s = np.sin(2 * np.pi * f * t) + 0.35 * np.sin(4 * np.pi * f * t) * np.exp(-t / 0.1)
    return s * np.exp(-t / (d / 3.5)) * atk(len(t), 0.004)
def saw(f, t, fm=None):
    ph = np.cumsum(f * np.ones_like(t) / SR) if np.isscalar(f) else np.cumsum(f / SR)
    return 2 * (ph % 1) - 1
def pad(f, d, att=0.9, rel=1.2, bright=1600):
    t = tt(d + rel)
    s = 0
    for det in (-0.007, 0.0, 0.007):
        s = s + saw(f * (1 + det), t)
    s = lp(s / 3, bright, 2)
    n = len(t); env = np.minimum(1, np.arange(n) / SR / att) ** 1.5
    tail = np.arange(n) / SR - d; env = env * np.where(tail > 0, np.exp(-np.maximum(tail, 0) / (rel / 3)), 1)
    return s * env
def kick(d=0.32, f0=150, f1=44):
    t = tt(d); f = f1 + (f0 - f1) * np.exp(-t / 0.04)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.11) * atk(len(t), 0.001)
def snare(d=0.22):
    t = tt(d); return (bp(nz(len(t)), 1500, 7000) * np.exp(-t / 0.07) * 0.7 + np.sin(2 * np.pi * 190 * t) * np.exp(-t / 0.05) * 0.5)
def hat(d=0.07, open_=False):
    t = tt(0.25 if open_ else d); return hp(nz(len(t)), 7000) * np.exp(-t / (0.09 if open_ else 0.018)) * 0.5
def shaker(d=0.09):
    t = tt(d); return hp(nz(len(t)), 5000) * np.exp(-t / 0.03) * 0.35 * atk(len(t), 0.01)
def brass(f, d=0.22):
    t = tt(d); s = saw(f, t) + 0.6 * saw(f * 1.004, t); s = lp(s, 2300, 2)
    return s * np.exp(-t / (d / 2.6)) * atk(len(t), 0.012) * 0.6
def bassoon(f, d=0.4, vib=5.0):
    t = tt(d); fv = f * (1 + 0.012 * np.sin(2 * np.pi * vib * t) * atk(len(t), 0.2)); s = saw(fv, t) + 0.5 * saw(fv * 2, t)
    s = lp(s, 700, 2); n = len(t); env = atk(n, 0.03) * np.where(np.arange(n) / SR > d - 0.08, np.exp(-(np.arange(n) / SR - d + 0.08) / 0.03), 1)
    return s * env
def trombone(f0, f1, d=0.5):
    t = tt(d); f = np.linspace(f0, f1, len(t)); fv = f * (1 + 0.01 * np.sin(2 * np.pi * 6 * t) * atk(len(t), 0.15))
    s = lp(saw(fv, t) + 0.4 * saw(fv * 2, t), 1100, 2)
    n = len(t); return s * atk(n, 0.04) * np.exp(-np.maximum(np.arange(n) / SR - d + 0.1, 0) / 0.04)
def slide(f0, f1, d, vib=0, vibd=0.0):
    t = tt(d); f = f0 * (f1 / f0) ** (np.arange(len(t)) / len(t)) * (1 + vibd * np.sin(2 * np.pi * vib * t))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * atk(len(t), 0.01) * np.exp(-np.maximum(t - d * 0.7, 0) / (d * 0.1))
def pop(f0=500, f1=1000, d=0.14):
    t = tt(d); f = f0 + (f1 - f0) * np.minimum(1, t / 0.05)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.05) * atk(len(t), 0.001)
def whoosh(d, lo=500, hi=4000, peak=0.5, rev=False):
    n = int(d * SR); x = bp(nz(n), lo, hi, 2)
    e = np.where(np.arange(n) / n < peak, (np.arange(n) / n / peak) ** 1.5, ((1 - np.arange(n) / n) / (1 - peak)) ** 1.5)
    if rev: e = e[::-1]
    return x * e
def crunch(g=1.0):
    n = int(0.11 * SR); x = hp(nz(n), 1800) * expd(n, 0.03) * 0.8 + lp(nz(n), 160) * expd(n, 0.05) * 1.6
    n2 = int(0.07 * SR); y = np.zeros(n); y[int(0.03 * SR):int(0.03 * SR) + n2] = hp(nz(n2), 2500)[:n - int(0.03 * SR)] * 0.5 * expd(n2, 0.02)[:n - int(0.03 * SR)]
    return (x + y) * g
def thud(f=55, d=0.5, g=1.0):
    t = tt(d); return (np.sin(2 * np.pi * (f + 30 * np.exp(-t / 0.05)) * t) * np.exp(-t / 0.16) + 0.6 * lp(nz(len(t)), 220) * np.exp(-t / 0.06)) * g * atk(len(t), 0.002)
def trumpet(d=1.5, f0=190, f1=360, f2=250, g=1.0):
    t = tt(d); u = t / d
    f = np.where(u < 0.35, f0 + (f1 - f0) * (u / 0.35) ** 0.7, f1 + (f2 - f1) * ((u - 0.35) / 0.65)) * (1 + 0.03 * np.sin(2 * np.pi * 6.5 * t))
    ph = np.cumsum(f) / SR * 2 * np.pi; s = sum(np.sin(k * ph) / k ** 0.8 for k in range(1, 12))
    s = bp(s, 400, 3200, 2) * 1.2 + 0.25 * bp(nz(len(t)), 800, 2500) * np.sin(np.pi * u)
    return s * np.minimum(1, t / 0.07) * np.exp(-np.maximum(t - d * 0.75, 0) / 0.12) * g * 0.7
def blip(f, d=0.085, g=1.0, glide=0.93, sq=0.35):
    t = tt(d); ff = f * (1 + (glide - 1) * t / d)
    ph = np.cumsum(ff) / SR; tri = 2 * np.abs(2 * (ph % 1) - 1) - 1; sqw = np.sign(np.sin(2 * np.pi * ph))
    s = lp(tri + sq * sqw, 3400, 1)
    return s * np.minimum(1, t / 0.006) * np.exp(-np.maximum(t - d * 0.4, 0) / (d * 0.3)) * g * 0.6
def sniff(g=1.0):
    n = int(0.09 * SR); return bp(nz(n), 1800, 6500) * bell_env(n) ** 0.7 * g
def breath_sig(d, g=1.0, lo=300, hi=2800):
    n = int(d * SR); return bp(nz(n), lo, hi) * bell_env(n) * g
def heart(g=1.0):
    return thud(60, 0.25, g * 0.9)
def click(g=1.0):
    n = int(0.012 * SR); return bp(nz(n), 2200, 6000) * expd(n, 0.003) * g
def drip(g=1.0):
    d = 0.18; t = tt(d); f = 700 + 900 * np.exp(-t / 0.02) * 0 + 900 * np.minimum(1, t / 0.03)
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.045) * g * atk(len(t), 0.001)
def glug(g=1.0):
    d = 0.16; t = tt(d); f = 330 * (0.5 + 0.5 * np.exp(-t / 0.05)) + 60 * np.sin(2 * np.pi * 30 * t)
    return (np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.07) + 0.3 * lp(nz(len(t)), 700) * np.exp(-t / 0.05)) * g * atk(len(t), 0.004)
def sparkle_s(g=1.0, n=6, f0=2400):
    out = np.zeros(int(0.9 * SR))
    for k in range(n):
        b = bell(f0 * (1 + 0.25 * (k % 3) + 0.12 * k), 0.4, 0.4) * 0.5
        o = int(k * 0.07 * SR); out[o:o + len(b)] += b[:len(out) - o]
    return out * g
def reverb_ir(d=1.4, damp=4500):
    n = int(d * SR); ir = lp(nz(n), damp, 1) * np.exp(-np.arange(n) / SR / (d / 4.5)); ir[0] = 0
    return ir / np.sqrt(np.sum(ir ** 2))

# ───────── 버스 ─────────
WIND = np.zeros((N, 2)); SFX = np.zeros((N, 2)); MUS = np.zeros((N, 2)); VOX = np.zeros((N, 2)); REVSEND = np.zeros((N, 2))

def wind_ch(blz, wnd):
    rumble = norm(lp(nz(N), 170, 2)); howl = 0
    for fc, bw in [(360, 110), (610, 170), (940, 250), (1500, 420)]:
        b = norm(bp(nz(N), fc - bw / 2, fc + bw / 2, 2)); lfo = np.clip(0.55 + 0.9 * norm(lp(nz(N), 0.55, 1)), 0.05, 1.6)
        howl = howl + b * lfo
    hiss = norm(hp(nz(N), 3500, 1)); gust = np.clip(0.8 + 0.5 * norm(lp(nz(N), 0.3, 1)), 0.3, 1.6)
    amp = (0.04 + 0.96 * blz ** 1.1) * (0.5 + 0.5 * np.clip(wnd, 0, 1.3))
    return (0.55 * rumble + 0.5 * norm(howl) + 0.22 * hiss) * amp * gust
def make_wind(bliz, wind, gain=0.13):
    blz = curve([(a, b) for a, b in bliz]); wnd = curve([(a, b * 2) for a, b in wind])  # cfg wind(0~.5) → ep1 스케일(0~1.2)
    WIND[:, 0] = wind_ch(blz, wnd) * gain; WIND[:, 1] = wind_ch(blz, wnd) * gain

def S(t0, sig, g=1.0, pan=0.0, rev=0.0):
    place(SFX, t0, sig, g, pan)
    if rev > 0: place(REVSEND, t0, sig, g * rev, pan)
def note_to(bus, t0, sig, g, pan=0.0, rev=0.0):
    place(bus, t0, sig, g, pan)
    if rev > 0: place(REVSEND, t0, sig, g * rev * 0.6, pan)

# ───────── 목소리 ─────────
def load_voice(epn, lines, STY):
    import json
    cache = json.load(open(f'/home/claude/eps/voice/ep{epn}/lines.json')); byfile = {v['file']: v for v in cache.values()}
    mono = np.zeros(N)
    for lid, t0, t1, sty, sub, rd in lines:
        f = f'{lid}.wav'
        if f not in byfile: continue
        with wave.open(f'/home/claude/eps/voice/ep{epn}/lines/{f}') as w:
            assert w.getframerate() == SR
            x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float64) / 32768
        x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.10 * STY[sty]['gain']
        fi = int(0.008 * SR); x[:fi] *= np.linspace(0, 1, fi); x[-fi:] *= np.linspace(1, 0, fi)
        i = int(t0 * SR); mono[i:i + len(x)] += x[:N - i]
        place(VOX, t0, x, 1.0, 0.0); place(REVSEND, t0, x, 0.10, 0.0)
    env = np.abs(mono); env = sosfilt(butter(1, 9, 'low', fs=SR, output='sos'), env)
    return 1 - 0.42 * np.clip(env / 0.045, 0, 1)

# ───────── 음악 도우미 ─────────
CH = [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 57]]
AR = [[60, 64, 67, 71, 67, 64], [57, 60, 64, 67, 64, 60], [53, 57, 60, 64, 60, 57], [55, 59, 62, 67, 62, 59]]
def calm_section(t0, t1, ci0=0, lively=0.0, g_pad=0.17, g_arp=0.13, bpm=72, transpose=0, chords=None, arps=None):
    chords = chords or CH; arps = arps or AR; b = 60 / bpm; tm = t0; bar = 0
    while tm < t1 - 0.1:
        ci = (ci0 + bar) % 4; blen = min(4 * b, t1 - tm)
        for m in chords[ci]: note_to(MUS, tm, pad(mtof(m + transpose), blen, 0.8, 1.0), g_pad, 0.0, 0.4)
        note_to(MUS, tm, bassn(mtof(chords[ci][0] - 12 + transpose), 0.9), 0.3)
        for k in range(8):
            ta = tm + k * b / 2
            if ta >= t1: break
            note_to(MUS, ta, pluck(mtof(arps[ci][k % 6] + 12 + transpose), 0.5), g_arp, (-0.3 if k % 2 else 0.3), 0.4)
            if lively > 0:
                if k % 4 == 0: note_to(MUS, ta, kick(0.25, 120, 50), 0.28 * lively)
                if k % 4 == 2: note_to(MUS, ta, snare(), 0.14 * lively)
                note_to(MUS, ta, shaker(), 0.2 * lively, -0.2)
        tm += 4 * b; bar += 1
def comic_section(t0, t1, bpm=104, mel=None, bs=None, transpose=0, g=0.16):
    b = 60 / bpm; mel = mel or [69, 72, 76, 72, 69, 67, 64, 67]; bs = bs or [45, 45, 52, 45]
    for i in range(int((t1 - t0) / (b / 2))):
        tm = t0 + i * b / 2
        if tm >= t1 - 0.05: break
        note_to(MUS, tm, marimba(mtof(mel[i % 8] + transpose), 0.35), g, 0.25, 0.2)
        if i % 2 == 0: note_to(MUS, tm, bassn(mtof(bs[(i // 2) % 4] + transpose), 0.3), 0.3)
        note_to(MUS, tm, shaker(), 0.2 if i % 2 else 0.12, -0.2)
def drone(t0, d, f=55, g=0.28, cut=420):
    t = tt(d); dr = lp(saw(f, t) + 0.8 * saw(f * 1.5, t) + 0.5 * saw(f * 2, t), cut, 2) * np.minimum(1, t / 1.5) * np.where(t > d - 0.8, np.exp(-(t - (d - 0.8)) / 0.25), 1)
    note_to(MUS, t0, dr, g, 0, 0.1)
def card_section(t0=50.5, t1=55.5, bpm=96, transpose=0):
    b = 60 / bpm; chs = [[48, 55, 60, 64], [53, 57, 60, 65], [55, 59, 62, 67], [48, 55, 60, 64]]
    mel8 = [[79, 76, 72, 76, 79, 84, 79, 76], [77, 72, 69, 72, 77, 81, 77, 72], [79, 74, 71, 74, 79, 83, 79, 74], [84, 79, 76, 79, 84, 88, 84, 79]]
    tm = t0
    for bar in range(4):
        blen = 4 * b
        for m in chs[bar]: note_to(MUS, tm, pad(mtof(m + transpose), min(blen, t1 - tm), 0.5, 0.8), 0.15, 0, 0.4)
        note_to(MUS, tm, bassn(mtof(chs[bar][0] - 12 + transpose), 0.8), 0.3)
        for k in range(8):
            ta = tm + k * b / 2
            if ta >= t1: continue
            note_to(MUS, ta, marimba(mtof(mel8[bar][k] + transpose), 0.5), 0.2, 0.2 if k % 2 else -0.2, 0.3)
            if k % 2 == 0: note_to(MUS, ta, kick(0.22, 110, 50), 0.22)
            if k % 4 == 2: note_to(MUS, ta, snare(), 0.1)
            note_to(MUS, ta, shaker(), 0.18)
        tm += blen
        if tm >= t1: break
def ending_pad(t0=55.5, transpose=0, sting=True, tension_t=57.7):
    for m in [48, 55, 59, 62, 67]: note_to(MUS, t0, pad(mtof(m + transpose), 3.8, 0.6, 1.0), 0.16, 0, 0.4)
    note_to(MUS, t0, bassn(mtof(36 + transpose), 1.2), 0.3)
    for k, m in enumerate([72, 76, 79, 83]): note_to(MUS, t0 + 0.2 + k * 0.45, pluck(mtof(m + 12 + transpose), 0.8), 0.13, (-0.3 if k % 2 else 0.3), 0.5)
    if sting:
        t = tt(2.4); fl = np.sin(2 * np.pi * np.cumsum(mtof(81 + transpose) * (1 + 0.008 * np.sin(2 * np.pi * 5 * t))) / SR) * np.minimum(1, t / 0.8) * np.exp(-np.maximum(t - 1.8, 0) / 0.2)
        note_to(MUS, tension_t, fl * 0.5, 0.12, 0.3, 0.6); note_to(MUS, tension_t, pad(mtof(49 + transpose), 2.3, 0.9, 0.5), 0.1, 0, 0.3)
def card_sfx(t0=50.5):
    S(t0, whoosh(0.5, 300, 5000, 0.6), 0.4)
    for k, tm in enumerate([t0 + 0.45, t0 + 1.15, t0 + 1.85]): S(tm, pop(600 + 150 * k, 1200 + 200 * k, 0.12), 0.45); S(tm + 0.02, bell(mtof(76 + 3 * k), 0.8, 0.5), 0.3, 0.0, 0.3)
    S(t0 + 3.2, thud(100, 0.3, 0.8), 0.5); S(t0 + 3.22, bell(mtof(88), 1.2), 0.35, 0.3, 0.4)
def fire_crackle(t0, t1, g=0.28, dens=0.07, ramp=1.0):
    tm = t0
    while tm < t1:
        n = int(rs.uniform(0.006, 0.02) * SR); S(tm, hp(nz(n), 1500) * expd(n, 0.004), rs.uniform(0.06, 1.0) * g * min(1, (tm - t0) / ramp), rs.uniform(-0.7, 0.7)); tm += rs.exponential(dens)
def whoosh_in(t0): S(t0, whoosh(0.35, 400, 6000, 0.4), 0.3)
def shiver_clicks(t0, t1, g=0.3):
    tm = t0
    while tm < t1:
        S(tm, click(0.9 * rs.uniform(0.5, 1)), g, rs.uniform(-.3, .3)); tm += rs.uniform(0.035, 0.09)
def walk_steps(t0, t1, per=0.34, g=0.4):
    tm = t0
    while tm < t1: S(tm, crunch(0.7), g, rs.uniform(-0.1, 0.1)); tm += per
def stinger(t0):
    for i, m in enumerate([81, 84, 88]): S(t0, pluck(mtof(m), 0.35), 0.35, rev=0.2)
    S(t0, slide(300, 900, 0.22, 20, 0.04), 0.5); S(t0, thud(70, 0.4, 0.9), 0.6)
def riser(t0, d=0.7, g=0.45):
    n = int(d * SR); S(t0, bp(nz(n), 400, 6000) * (np.arange(n) / n) ** 2, g)
def fanfare(t0):
    for k, m in enumerate([72, 76, 79, 84]): S(t0 + k * 0.1, bell(mtof(m), 1.0, 0.7), 0.35, 0.2, 0.4)
    S(t0 + 0.5, bell(mtof(88), 1.2), 0.3, 0.2, 0.4)
def sad_trombone(t0): S(t0, trombone(233, 220, 0.38), 0.32); S(t0 + 0.4, trombone(220, 208, 0.38), 0.32); S(t0 + 0.8, trombone(208, 185, 0.7), 0.34)
def tv_on(t0): S(t0, pop(900, 1800, 0.12), 0.4); S(t0, sparkle_s(0.4), 0.8, 0, 0.3)
def tv_off(t0): S(t0, slide(2400, 120, 0.6), 0.28); S(t0, whoosh(0.6, 200, 7000, 0.8, rev=True), 0.35)

def finish(out, DUCK):
    ir = reverb_ir(1.4)
    REV = np.stack([fftconvolve(REVSEND[:, 0], ir)[:N], fftconvolve(REVSEND[:, 1], ir)[:N]], 1)
    mix = (WIND * 1.0 + MUS * 0.85 + REV * 0.55) * DUCK[:, None] + SFX * 0.85 * (1 - 0.18 * (1 - DUCK))[:, None] + VOX * 1.6
    fade = np.ones(N); fade[-int(0.5 * SR):] = np.linspace(1, 0, int(0.5 * SR)) ** 1.5; fade[:int(0.03 * SR)] = np.linspace(0, 1, int(0.03 * SR))
    mix *= fade[:, None]
    mix = mix / np.max(np.abs(mix)); mix = np.tanh(mix * 1.4) / np.tanh(1.4)
    rms = np.sqrt(np.mean(mix ** 2)); mix = mix * min(0.17 / rms, 0.97 / np.max(np.abs(mix))); mix = np.clip(mix, -0.98, 0.98)
    print('RMS dBFS', 20 * np.log10(np.sqrt(np.mean(mix ** 2))), 'peak', np.max(np.abs(mix)))
    for a in range(0, 60, 5):
        seg_ = mix[int(a * SR):int((a + 5) * SR)]; print(a, '%.1f' % (20 * np.log10(np.sqrt(np.mean(seg_ ** 2)) + 1e-9)))
    pcm = (mix * 32767).astype('<i2')
    with wave.open(out, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
    print('done', out)
