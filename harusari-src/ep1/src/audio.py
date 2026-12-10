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

# 1) 바람 (시각 눈보라 곡선과 동일)
blz = curve([(0, .85), (3, .9), (9, .85), (15, .6), (22, .6), (28, .8), (31.5, .75), (34.5, .12), (40, .06), (60, .05)])
wnd = curve([(0, 1.0), (3, 1.2), (9, 1.0), (15, 1.1), (22, 1.1), (28, 1.2), (32, 1.0), (35, .25), (45, .15), (60, .12)])
def wind_ch():
    rumble = norm(lp(nz(N), 170, 2))
    howl = 0
    for fc, bw in [(360, 110), (610, 170), (940, 250), (1500, 420)]:
        b = norm(bp(nz(N), fc - bw / 2, fc + bw / 2, 2)); lfo = np.clip(0.55 + 0.9 * norm(lp(nz(N), 0.55, 1)), 0.05, 1.6)
        howl = howl + b * lfo
    hiss = norm(hp(nz(N), 3500, 1))
    gust = np.clip(0.8 + 0.5 * norm(lp(nz(N), 0.3, 1)), 0.3, 1.6)
    amp = (0.04 + 0.96 * blz ** 1.1) * (0.5 + 0.5 * np.clip(wnd, 0, 1.3))
    return (0.55 * rumble + 0.5 * norm(howl) + 0.22 * hiss) * amp * gust
WIND[:, 0] = wind_ch() * 0.13; WIND[:, 1] = wind_ch() * 0.13
# 장면 전환 시 바람 살짝 줄이기: 엘리베이터 문 열리기 전 (0~1) 조금 낮게
pre = np.interp(np.arange(N) / SR, [0, 0.9, 1.6], [0.55, 0.55, 1.0]); WIND *= pre[:, None]

# ───────── 효과음 타임라인 ─────────
def S(t0, sig, g=1.0, pan=0.0, rev=0.0):
    place(SFX, t0, sig, g, pan)
    if rev > 0: place(REVSEND, t0, sig, g * rev, pan)

# A: 엘리베이터
S(0.5, ding(), 0.8, 0, 0.3)
S(0.93, thud(90, 0.3, 0.6), 0.5);
S(0.95, whoosh(0.9, 400, 2600, 0.45), 0.5, 0.1)
t = tt(0.9); hum = lp(saw(np.linspace(80, 135, len(t)), t), 380, 2) * bell_env(len(t)); S(0.95, hum, 0.35)
S(1.0, whoosh(0.9, 200, 1500, 0.7), 0.35, -0.4)
# 충격 (1.65) : 스팅 + 보잉
t = tt(0.4); S(1.66, slide(300, 900, 0.22, 20, 0.04), 0.5)
for i, m in enumerate([81, 84, 88]): S(1.66, pluck(mtof(m), 0.35), 0.35, rev=0.2)
S(1.66, thud(70, 0.4, 0.9), 0.6)
S(2.55, thud(48, 0.9, 1.4), 0.9); S(2.55, whoosh(0.5, 300, 5000, 0.2), 0.5)  # DAY 1 슬램
for i, tm in enumerate([2.4, 2.62, 2.92, 3.1, 3.3, 3.5]): pass

# B1: 매머드 무리
S(4.55, trumpet(1.6, 170, 330, 220, 1.0), 0.55, 0.5, 0.6)
for k in range(5): S(4.2 + k * 0.62, thud(52, 0.5, 1.0), 0.45, -0.2 + 0.1 * k)
S(5.0, pop(700, 1200), 0.35, 0.3)  # 핀 표시
# B2: 걸어나옴
for k in range(5): S(6.55 + k * 0.17, crunch(0.7), 0.5, 0.0)
S(7.22, ding(1175, 1.4), 0.6, 0, 0.3); S(7.2, whoosh(0.4, 300, 2200, 0.5), 0.35)
# TV 꺼짐 + 사라짐
S(7.7, slide(2400, 120, 0.6), 0.28); S(7.7, whoosh(0.6, 200, 7000, 0.8, rev=True), 0.35)
S(8.3, pop(1800, 3200, 0.1), 0.35)
S(8.28, sparkle_s(0.45), 1.0, 0.0, 0.3)
for k, tm in enumerate([8.72, 8.88, 9.05]): S(tm, click(1.0), 0.55, 0.3)
S(8.95, trombone(233, 220, 0.38), 0.32); S(9.35, trombone(220, 208, 0.38), 0.32); S(9.75, trombone(208, 185, 0.7), 0.34)

# C: 떨림 / 이론은 만렙 / 기억 안 나
tm = 9.1
while tm < 11.5:
    S(tm, click(0.9 * rs.uniform(0.5, 1)), 0.3, rs.uniform(-.3, .3)); tm += rs.uniform(0.035, 0.09)
S(11.58, pop(500, 1100, 0.18), 0.5, 0.4); S(11.58, whoosh(0.3, 600, 4000, 0.4), 0.3)
for k, m in enumerate([72, 76, 79, 84]): S(12.1 + k * 0.1, bell(mtof(m), 1.0, 0.7), 0.35, 0.2, 0.4)  # LV.MAX 팡파르
S(12.6, bell(mtof(88), 1.2), 0.3, 0.2, 0.4)
S(13.55, slide(520, 140, 0.4), 0.45); S(13.9, pop(260, 200, 0.2), 0.4)
S(14.1, thud(60, 0.7, 1.1), 0.7); S(14.55, thud(60, 0.7, 1.1), 0.75)
# 라이저 (14.4~15.0)
n = int(0.7 * SR); rs_ = bp(nz(n), 400, 6000) * (np.arange(n) / n) ** 2; S(14.4, rs_, 0.45)
S(15.0, thud(48, 0.9, 1.4), 0.9); S(15.0, whoosh(0.4, 400, 5000, 0.2), 0.45)

# D: 달리기 발소리
tm = 15.35
while tm < 19.45:
    S(tm, crunch(0.9), 0.4 * min(1, (tm - 15.2) / 0.6) + 0.1, rs.uniform(-.1, .1)); tm += 0.1923 * 1.0 + (0.0 if tm < 17 else 0.0)
# E: 미끄러짐
S(19.5, slide(1500, 160, 0.5, 14, 0.03), 0.5)
S(19.52, whoosh(0.6, 500, 5000, 0.3), 0.4)
S(20.0, whoosh(1.8, 300, 2500, 0.3), 0.3, 0.0)
t = tt(1.9); S(20.1, slide(380, 380, 1.9, 4.5, 0.35) * 0.5, 0.25)       # 빙글빙글 휘이~
S(20.1, lp(nz(len(t)), 900) * bell_env(len(t)) * 0.5, 0.35)
S(21.88, thud(140, 0.5, 1.2), 0.9); S(21.9, marimba(200, 0.5) * 1.2, 0.7)
S(21.9, slide(500, 180, 0.35, 18, 0.06), 0.25)
for k in range(5): S(22.1 + k * 0.1, bell(2400 + 200 * (k % 3), 0.5, 0.5), 0.3, -0.5 + 0.25 * k)
# F: 얼굴 대면
for k in range(8): S(22.6 + k * 0.78, heart(1.0), 0.45)
for k in range(8): S(22.6 + k * 0.78 + 0.2, heart(0.7), 0.35)
t = tt(2.8); S(22.5, lp(nz(len(t)), 120, 2) * norm(1 + 0.8 * np.sin(2 * np.pi * 0.35 * t)) * 0.6, 0.55)   # 매머드 숨소리
for k, tm in enumerate(np.arange(23.2, 24.6, 0.19)): S(tm, sniff(1.0), 0.55, -0.5 + 0.05 * k)
S(24.0, thud(60, 0.4, 0.5), 0.3, -0.4)
# 흡입 → 재채기
n = int(0.7 * SR); ins = bp(nz(n), 300, 5000) * (np.arange(n) / n) ** 2.5; S(24.8, ins, 0.55)
S(24.8, slide(200, 1400, 0.7) * 0.4 * (np.arange(int(0.7 * SR)) / (0.7 * SR)) ** 2, 0.3)
n = int(0.5 * SR); bl = (bp(nz(n), 600, 8000) * expd(n, 0.12) + 0.8 * lp(nz(n), 400) * expd(n, 0.08)); S(25.5, bl, 1.0)
S(25.5, thud(70, 0.5, 1.5), 1.0); S(25.51, trumpet(0.28, 520, 760, 600, 1.0), 0.6, 0, 0.5)
S(25.55, whoosh(0.7, 300, 6000, 0.12), 0.7, 0.3)
S(26.3, thud(120, 0.4, 0.9), 0.5, 0.6); S(26.32, marimba(220, 0.5), 0.35, 0.6)
S(26.8, bassoon(mtof(45), 0.28), 0.35); S(27.12, bassoon(mtof(43), 0.28), 0.35); S(27.45, bassoon(mtof(41), 0.9, 4.5), 0.38)
S(26.9, trumpet(0.8, 240, 200, 260, 0.6), 0.2, 0.3, 0.5)  # 머쓱한 매머드
# G: 눈더미
tm = 28.1
while tm < 29.45: S(tm, thud(110, 0.18, 0.5), 0.3); tm += 0.21
S(29.5, pop(300, 1100, 0.16), 0.8); S(29.5, whoosh(0.5, 300, 7000, 0.2), 0.5)
t = tt(1.4); S(29.75, slide(520, 440, 1.4, 6, 0.08) * 0.3, 0.3); S(29.75, bell(2300, 1.2, 0.5), 0.15, 0.4, 0.4)
S(30.6, breath_sig(1.3, 1.0), 0.5, 0.0)
S(31.7, breath_sig(1.2, 0.8), 0.35, 0.0)
# H: STOP
S(32.5, whoosh(1.2, 600, 8000, 0.95, rev=False), 0.25);
for k, tm in enumerate([32.6, 35.6, 38.6, 41.6]): S(tm, pop(600 + 80 * k, 1200 + 100 * k, 0.12), 0.45, -0.3)
S(33.0, breath_sig(1.4, 1.0), 0.55); S(34.4, breath_sig(1.4, 0.9, 200, 2200), 0.5)
S(35.5, breath_sig(1.3, 0.7), 0.0)
for k, tm in enumerate([35.85, 36.25, 36.65]): S(tm, bell(mtof(72 + 4 * k), 1.0, 0.5), 0.4, 0.3, 0.4)
for k, tm in enumerate([36.1, 36.5]): S(tm, click(1.0), 0.4)
for k, tm in enumerate([38.7, 39.5, 40.3]): S(tm, pop(800 + 100 * k, 1500, 0.1), 0.4, 0.2)
for k, tm in enumerate([41.85, 42.45, 43.05]): S(tm, pop(520, 880, 0.1), 0.35, 0.3)
S(42.65, bell(mtof(84), 0.8, 0.4), 0.4, 0.3, 0.3); S(42.65, click(1.0), 0.4)
# I: 텀블러
for k, tm in enumerate([44.78, 45.18, 45.58]): S(tm, hp(nz(int(0.12 * SR)), 300) * expd(int(0.12 * SR), 0.05) * 0.6, 0.45); S(tm, thud(130, 0.2, 0.4), 0.25)
S(44.9, pop(700, 1100, 0.1), 0.35)
S(46.55, whoosh(0.4, 500, 4000, 0.6), 0.3)
tm = 47.3
while tm < 48.5: S(tm, drip(rs.uniform(0.5, 1.0)), 0.3, rs.uniform(-0.4, 0.4), 0.4); tm += rs.uniform(0.12, 0.3)
S(47.1, sniff(1.0), 0.3, 0.7); S(47.3, pop(900, 1400, 0.12), 0.25, 0.7)  # 새끼 매머드
tm = 46.6
while tm < 47.7: S(tm, click(0.4), 0.15); tm += rs.uniform(0.06, 0.14)
S(49.0, glug(1.0), 0.8); S(49.2, glug(0.8), 0.7); S(49.38, glug(0.6), 0.6)
S(49.55, breath_sig(0.8, 0.8, 300, 3000), 0.4)
S(49.3, pop(700, 1400, 0.12), 0.4)
for k, m in enumerate([72, 76, 79, 84, 88]): S(49.5 + k * 0.1, bell(mtof(m), 1.2, 0.6), 0.35, 0.0, 0.4)
S(49.6, sparkle_s(0.6), 0.8, 0.0, 0.4)
# J: 카드
S(50.5, whoosh(0.5, 300, 5000, 0.6), 0.4)
for k, tm in enumerate([50.95, 51.65, 52.35]): S(tm, pop(600 + 150 * k, 1200 + 200 * k, 0.12), 0.45); S(tm + 0.02, bell(mtof(76 + 3 * k), 0.8, 0.5), 0.3, 0.0, 0.3)
S(53.7, thud(100, 0.3, 0.8), 0.5); S(53.72, bell(mtof(88), 1.2), 0.35, 0.3, 0.4)
# K: 엔딩
S(55.5, whoosh(0.35, 400, 6000, 0.4), 0.3)
S(55.95, sparkle_s(0.6, 5, 3000), 0.6, 0, 0.3)
# 모닥불 장작 소리 + 먼 연기 (58~60)
tm = 57.9
while tm < 60:
    n = int(rs.uniform(0.006, 0.02) * SR); S(tm, hp(nz(n), 1500) * expd(n, 0.004), rs.uniform(0.06, 0.28) * min(1, (tm - 57.9) / 1.0), rs.uniform(0.2, 0.7)); tm += rs.exponential(0.07)
S(58.55, pop(700, 1500, 0.14), 0.45, 0.0, 0.3); S(58.57, bell(mtof(79), 1.4, 0.6), 0.3, 0.0, 0.4)
S(59.0, thud(46, 1.1, 1.3), 0.5)

# ───────── 목소리 (Supertonic TTS 대사 트랙) ─────────
sys.path.insert(0, '/home/claude/ep1/voice')
import json as _json
import voice as VC
_c = _json.load(open('/home/claude/ep1/voice/lines.json'))
_byfile = {v['file']: v for v in _c.values()}
VOICE_MONO = np.zeros(N)
for lid, t0, t1, sty, sub, rd in VC.L:
    f = f'{lid}.wav'
    if f not in _byfile: continue
    with wave.open(f'/home/claude/ep1/voice/lines/{f}') as w:
        assert w.getframerate() == SR
        x = np.frombuffer(w.readframes(w.getnframes()), '<i2').astype(np.float64) / 32768
    x = x / (np.sqrt(np.mean(x ** 2)) + 1e-9) * 0.10 * VC.STY[sty]['gain']
    fi = int(0.008 * SR); x[:fi] *= np.linspace(0, 1, fi); x[-fi:] *= np.linspace(1, 0, fi)
    i = int(t0 * SR); VOICE_MONO[i:i + len(x)] += x[:N - i]
    place(VOX, t0, x, 1.0, 0.0)
    place(REVSEND, t0, x, 0.10, 0.0)
# 대사 구간에서 배경(바람·음악)을 살짝 낮추는 덕킹
_env = np.abs(VOICE_MONO); _env = sosfilt(butter(1, 9, 'low', fs=SR, output='sos'), _env)
DUCK = 1 - 0.42 * np.clip(_env / 0.045, 0, 1)

# ───────── 음악 ─────────
def note_to(bus, t0, sig, g, pan=0.0, rev=0.0):
    place(bus, t0, sig, g, pan)
    if rev > 0: place(REVSEND, t0, sig, g * rev * 0.6, pan)

# 1) 0–9 서스펜스 + 귀여운 코믹
t = tt(9.4); dr = lp(saw(55, t) + 0.8 * saw(82.4, t) + 0.5 * saw(110.5, t), 420, 2) * np.minimum(1, t / 1.5) * np.where(t > 8.6, np.exp(-(t - 8.6) / 0.25), 1)
note_to(MUS, 0.0, dr, 0.28, 0, 0.1)
for tm, m in [(0.1, 57), (3.8, 76), (5.4, 70), (6.9, 69)]: note_to(MUS, tm, bell(mtof(m), 1.6, 0.5), 0.12, 0.3, 0.6)
# 2) 9–13.5 코믹 (104 bpm)
b = 60 / 104; mel = [69, 72, 76, 72, 69, 67, 64, 67]; bs = [45, 45, 52, 45]
for i in range(int((13.5 - 9.0) / (b / 2))):
    tm = 9.0 + i * b / 2
    if tm >= 13.45: break
    note_to(MUS, tm, marimba(mtof(mel[i % 8]), 0.35), 0.16, 0.25, 0.2)
    if i % 2 == 0: note_to(MUS, tm, bassn(mtof(bs[(i // 2) % 4]), 0.3), 0.3)
    note_to(MUS, tm, shaker(), 0.2 if i % 2 else 0.12, -0.2)
# 3) 15–21.9 패닉 (160 bpm)
b = 60 / 160
bassline = [45, 45, 48, 45, 50, 50, 52, 47]; stabs = [(57, 60, 64), (57, 62, 65)]
i = 0; tm = 15.0
while tm < 21.85:
    beat = i % 8
    note_to(MUS, tm, bassn(mtof(bassline[beat]), 0.22), 0.34)
    if beat % 2 == 0: note_to(MUS, tm, kick(), 0.45)
    if beat % 2 == 1 and tm > 15.3: note_to(MUS, tm, snare(), 0.32)
    note_to(MUS, tm, hat(), 0.3, 0.2); note_to(MUS, tm + b / 2, hat(), 0.22, 0.2)
    if beat in (2, 6) and tm > 15.2:
        for m in stabs[(beat // 4) % 2]: note_to(MUS, tm + b / 2, brass(mtof(m + 12), 0.18), 0.12, 0.0)
    i += 1; tm += b
# 4) 22.5–25.5 긴장 베이스
t = tt(3.3); tn = lp(saw(29, t) + saw(30.9, t) + 0.6 * saw(58, t), 260, 2) * np.minimum(1, t / 1.2) * np.where(t > 2.9, np.exp(-(t - 2.9) / 0.03), 1)
note_to(MUS, 22.5, tn, 0.32, 0, 0.1)
# 5) 28–29.5 코믹 베이스 킥킥
for k in range(7): note_to(MUS, 28.1 + k * 0.21, bassoon(mtof(40 + (k % 2) * 3), 0.16), 0.22)
# 6) 30.8–32.5 낮은 드론
t = tt(1.9); note_to(MUS, 30.6, lp(saw(65.4, t) + saw(98, t), 300, 2) * np.minimum(1, t / 0.6) * np.exp(-np.maximum(t - 1.4, 0) / 0.2), 0.2, 0, 0.1)
# 7) 32.5–44.5 차분한 희망 (72 bpm)
b = 60 / 72; chords = [[48, 55, 59, 64], [45, 52, 55, 60], [41, 48, 52, 57], [43, 50, 55, 57]]; arps = [[60, 64, 67, 71, 67, 64], [57, 60, 64, 67, 64, 60], [53, 57, 60, 64, 60, 57], [55, 59, 62, 67, 62, 59]]
def calm_section(t0, t1, ci0, lively=0.0, g_pad=0.17, g_arp=0.13):
    tm = t0; bar = 0
    while tm < t1 - 0.1:
        ci = (ci0 + bar) % 4; blen = min(4 * b, t1 - tm)
        for m in chords[ci]: note_to(MUS, tm, pad(mtof(m), blen, 0.8, 1.0), g_pad, 0.0, 0.4)
        note_to(MUS, tm, bassn(mtof(chords[ci][0] - 12), 0.9), 0.3)
        for k in range(8):
            ta = tm + k * b / 2
            if ta >= t1: break
            note_to(MUS, ta, pluck(mtof(arps[ci][k % 6] + 12), 0.5), g_arp, (-0.3 if k % 2 else 0.3), 0.4)
            if lively > 0:
                if k % 4 == 0: note_to(MUS, ta, kick(0.25, 120, 50), 0.28 * lively)
                if k % 4 == 2: note_to(MUS, ta, snare(), 0.14 * lively)
                note_to(MUS, ta, shaker(), 0.2 * lively, -0.2)
        tm += 4 * b; bar += 1
calm_section(32.5, 44.5, 0, 0.0)
calm_section(44.5, 50.5, 0, 0.7, 0.18, 0.15)
# 8) 50.5–55.5 카드 (96 bpm 마림바 멜로디)
b = 60 / 96; chs = [[48, 55, 60, 64], [53, 57, 60, 65], [55, 59, 62, 67], [48, 55, 60, 64]]
mel8 = [[79, 76, 72, 76, 79, 84, 79, 76], [77, 72, 69, 72, 77, 81, 77, 72], [79, 74, 71, 74, 79, 83, 79, 74], [84, 79, 76, 79, 84, 88, 84, 79]]
tm = 50.5
for bar in range(4):
    blen = 4 * b
    for m in chs[bar]: note_to(MUS, tm, pad(mtof(m), min(blen, 55.5 - tm), 0.5, 0.8), 0.15, 0, 0.4)
    note_to(MUS, tm, bassn(mtof(chs[bar][0] - 12), 0.8), 0.3)
    for k in range(8):
        ta = tm + k * b / 2
        if ta < 55.5: note_to(MUS, ta, marimba(mtof(mel8[bar][k]), 0.5), 0.2, 0.2 if k % 2 else -0.2, 0.3)
        if k % 2 == 0 and ta < 55.5: note_to(MUS, ta, kick(0.22, 110, 50), 0.22)
        if k % 4 == 2 and ta < 55.5: note_to(MUS, ta, snare(), 0.1)
        if ta < 55.5: note_to(MUS, ta, shaker(), 0.18)
    tm += blen
    if tm >= 55.5: break
# 9) 55.5–60 엔딩 패드 + 마지막 긴장음
for m in [48, 55, 59, 62, 67]: note_to(MUS, 55.5, pad(mtof(m), 3.8, 0.6, 1.0), 0.16, 0, 0.4)
note_to(MUS, 55.5, bassn(mtof(36), 1.2), 0.3)
for k, m in enumerate([72, 76, 79, 83]): note_to(MUS, 55.7 + k * 0.45, pluck(mtof(m + 12), 0.8), 0.13, (-0.3 if k % 2 else 0.3), 0.5)
t = tt(2.4); fl = np.sin(2 * np.pi * np.cumsum(mtof(81) * (1 + 0.008 * np.sin(2 * np.pi * 5 * t))) / SR) * np.minimum(1, t / 0.8) * np.exp(-np.maximum(t - 1.8, 0) / 0.2)
note_to(MUS, 57.7, fl * 0.5, 0.12, 0.3, 0.6)
note_to(MUS, 57.7, pad(mtof(49), 2.3, 0.9, 0.5), 0.1, 0, 0.3)   # 불협 반음(Db) → 다음 편 긴장

# ───────── 믹스 ─────────
ir = reverb_ir(1.4)
def rev_bus(bus): return np.stack([fftconvolve(bus[:, 0], ir)[:N], fftconvolve(bus[:, 1], ir)[:N]], 1)
REV = rev_bus(REVSEND)
mix = (WIND * 1.0 + MUS * 0.85 + REV * 0.55) * DUCK[:, None] + SFX * 0.85 * (1 - 0.18 * (1 - DUCK))[:, None] + VOX * 1.6
# 마지막 0.4초 페이드 & 첫 0.05초
fade = np.ones(N); fade[-int(0.5 * SR):] = np.linspace(1, 0, int(0.5 * SR)) ** 1.5; fade[:int(0.03 * SR)] = np.linspace(0, 1, int(0.03 * SR))
mix *= fade[:, None]
# 마스터: 부드러운 클립 + 정규화
mix = mix / np.max(np.abs(mix))
mix = np.tanh(mix * 1.4) / np.tanh(1.4)
rms = np.sqrt(np.mean(mix ** 2)); target = 0.17
mix = mix * min(target / rms, 0.97 / np.max(np.abs(mix)))
mix = np.clip(mix, -0.98, 0.98)
print('RMS dBFS', 20 * np.log10(np.sqrt(np.mean(mix ** 2))), 'peak', np.max(np.abs(mix)))
for a in range(0, 60, 5):
    seg_ = mix[int(a * SR):int((a + 5) * SR)]
    print(a, '%.1f' % (20 * np.log10(np.sqrt(np.mean(seg_ ** 2)) + 1e-9)))
pcm = (mix * 32767).astype('<i2')
with wave.open(sys.argv[1] if len(sys.argv) > 1 else '/home/claude/ep1/audio/ep1.wav', 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes(pcm.tobytes())
print('done')
