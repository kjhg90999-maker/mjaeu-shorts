'use strict';
// ───────── 쥬라기 DAY 10 (통산 22일째) · 별이 달라졌다 ─────────
function stage22(kind, T, camX = 300, o = {}, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage(kind, T, camX, o); }
function nc(T, fn) { const n = night(T); if (n < 0.05) { fn(); return; } ctx.save(); ctx.filter = `brightness(${1 - 0.3 * n}) saturate(${1 - 0.15 * n})`; fn(); ctx.restore(); }
const JHZ2 = 860;
function sunDisc(x, y, T) { ctx.save(); const g = ctx.createRadialGradient(x, y, 20, x, y, 190); g.addColorStop(0, 'rgba(255,246,200,.85)'); g.addColorStop(1, 'rgba(255,246,200,0)'); ctx.fillStyle = g; ctx.fillRect(x - 200, y - 200, 400, 400); ctx.strokeStyle = 'rgba(255,225,120,.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + T * 0.25, r0 = 62, r1 = 62 + 18 + 8 * Math.sin(T * 3 + i * 1.7); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); } ell(x, y, 46, 46); ctx.fillStyle = '#FFE680'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#E8A92A'; ctx.stroke(); ell(x - 12, y - 12, 12, 12); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); ctx.restore(); }

// ── 지면 표시: 막대 · 그림자 · 돌 · 선 ──
const SB = [640, 1370];                 // 막대 밑동
const TIP1 = [330, 1385], TIP2 = [456, 1347];
function shadowTip(k) { return [lerp(TIP1[0], TIP2[0], k), lerp(TIP1[1], TIP2[1], k)]; }
function stickUp(x, y, h, ang, s = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 20 * s; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -h); ctx.stroke(); ctx.strokeStyle = '#B07A42'; ctx.lineWidth = 13 * s; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-3, -6); ctx.lineTo(-3, -h + 8); ctx.stroke(); ctx.restore(); }
function shadowLine(x0, y0, x1, y1, a = 1) { ctx.save(); ctx.globalAlpha = 0.55 * a; ctx.lineCap = 'round'; ctx.strokeStyle = '#17231D'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }
function markStone(x, y, T, t0, s = 1, ox = null, oy = null) { const u = T - t0; if (u < 0) return; const e = eio(seg(T, t0, t0 + 0.4)); let px = x, py = y; if (ox != null && u < 0.4) { px = lerp(ox, x, e); py = lerp(oy, y, e) - Math.sin(Math.PI * e) * 120; } else if (ox == null && u < 0.3) py = y - (1 - eoBack(seg(T, t0, t0 + 0.3))) * 90; ctx.save(); ctx.translate(px, py); ctx.scale(s, s); jRock(0, 0, 84, 52, 7, { c0: '#D8D3C4', c1: '#8B8574', lw: 6 }); ctx.restore(); }
function holeMark(x, y) { ell(x, y + 2, 20, 7); ctx.fillStyle = 'rgba(60,40,22,.55)'; ctx.fill(); }
function lineE(T, t0, t1) { // 두 점을 잇는 선 (동서)
  const k = eio(seg(T, t0, t1)); if (k <= 0) return; ctx.save(); ctx.lineCap = 'round'; ctx.setLineDash([26, 18]);
  const dx = TIP2[0] - TIP1[0], dy = TIP2[1] - TIP1[1], a = [TIP1[0] - dx * 0.85, TIP1[1] - dy * 0.85], b = [TIP2[0] + dx * 0.95, TIP2[1] + dy * 0.95];
  const m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], p = [lerp(m[0], a[0], k), lerp(m[1], a[1], k)], q = [lerp(m[0], b[0], k), lerp(m[1], b[1], k)];
  ctx.strokeStyle = OL; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 8; ctx.stroke(); ctx.setLineDash([]); ctx.restore();
}
function ewLabels(T, t0, t1) {
  const k = eoBack(seg(T, t0, t0 + 0.35)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0.01) return;
  const dx = TIP2[0] - TIP1[0], dy = TIP2[1] - TIP1[1];
  ctx.save(); ctx.globalAlpha = clamp(k); txt('서', TIP1[0] - dx * 0.55 - 20, TIP1[1] - dy * 0.55 - 70, 80, '#FFE45E', { sw: 16 }); txt('동', TIP2[0] + dx * 0.6 + 30, TIP2[1] + dy * 0.6 - 70, 80, '#7FE0FF', { sw: 16 }); ctx.restore();
}
function northArrow(T, t0, t1) {
  const k = eio(seg(T, t0, t1)); if (k <= 0) return; const mx = (TIP1[0] + TIP2[0]) / 2, my = (TIP1[1] + TIP2[1]) / 2, ex = mx + 14, ey = my - 330 * k;
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(mx, my); ctx.lineTo(ex, ey);
  if (k > 0.85) { ctx.moveTo(ex - 32, ey + 42); ctx.lineTo(ex, ey); ctx.lineTo(ex + 32, ey + 42); }
  ctx.strokeStyle = OL; ctx.lineWidth = 20; ctx.stroke(); ctx.strokeStyle = '#FF7A59'; ctx.lineWidth = 11; ctx.stroke();
  if (k > 0.9) txt('북', ex + 6, ey - 52, 88, '#FF9B7E', { sw: 16 }); ctx.restore();
}

// ── 휴대폰 · 보조배터리 ──
function starMap(w, h, mode, T) { // 앱 화면: 별자리 선
  ctx.fillStyle = '#0E1633'; ctx.fillRect(0, 0, w, h); const r = rng(9); for (let i = 0; i < 26; i++) { ell(r() * w, r() * h, 1.6 + r() * 1.4, 1.6); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); }
  const P = [[0.15, 0.62], [0.3, 0.5], [0.44, 0.56], [0.58, 0.44], [0.66, 0.26], [0.84, 0.3], [0.8, 0.5]];
  ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 3; ctx.lineJoin = 'round'; ctx.beginPath(); P.forEach((p, i) => i ? ctx.lineTo(p[0] * w, p[1] * h) : ctx.moveTo(p[0] * w, p[1] * h)); ctx.stroke();
  for (const p of P) { ell(p[0] * w, p[1] * h, 5, 5); ctx.fillStyle = '#FFF6B0'; ctx.fill(); }
}
function phoneW(x, y, s, rot, T, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (o.glow) { const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 260); g.addColorStop(0, 'rgba(160,200,255,.45)'); g.addColorStop(1, 'rgba(160,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -260, 520, 520); }
  rrect(-56, -98, 112, 196, 16); fs('#262B36', 7);
  ctx.save(); rrect(-47, -86, 94, 172, 9); ctx.clip();
  if (o.mode === 'map') { ctx.translate(-47, -86); starMap(94, 172, 'map', T); } else if (o.mode === 'low') { ctx.fillStyle = '#10172E'; ctx.fillRect(-47, -86, 94, 172); } else { ctx.fillStyle = '#1B2238'; ctx.fillRect(-47, -86, 94, 172); }
  ctx.restore();
  if (o.mode === 'low') { rrect(-24, -22, 48, 24, 5); fs('#10172E', 4); ctx.fillStyle = '#E8423B'; ctx.fillRect(-20, -18, 11, 16); txt('5%', 4, -9, 19, '#FF8F8F', { sw: 0 }); }
  if (o.pct != null) { rrect(-24, -22, 48, 24, 5); fs('#10172E', 4); ctx.fillStyle = '#44D17E'; ctx.fillRect(-20, -18, 40 * o.pct, 16); }
  ctx.restore();
}
function powerBank(x, y, s, T, on) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-38, -62, 76, 124, 14); fs('#3A8FE0', 6); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-26, -50, 10, 92); for (let i = 0; i < 3; i++) { ell(18, -30 + i * 20, 6, 6); ctx.fillStyle = on ? '#9BFFB0' : '#27425F'; ctx.fill(); } ctx.restore(); }
function cable(x0, y0, x1, y1, sag = 60) { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + (x1 - x0) * 0.2, y0 + sag, x0 + (x1 - x0) * 0.8, y1 + sag, x1, y1); ctx.strokeStyle = OL; ctx.lineWidth = 11; ctx.stroke(); ctx.strokeStyle = '#EDEDED'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
function inset(x, y, w, h, T, t0, t1, draw, bg = '#FFFDF4') {
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.35)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha = clamp(k);
  rrect(-w / 2, -h / 2, w, h, 30); fs(bg, 8);
  ctx.save(); rrect(-w / 2, -h / 2, w, h, 30); ctx.clip(); ctx.translate(-w / 2, -h / 2); draw(w, h, T); ctx.restore();
  ctx.restore();
}
function sparkleBurst(x, y, T, t0, n = 8) { const u = T - t0; if (u < 0 || u > 0.9) return; ctx.save(); ctx.globalAlpha = 1 - u / 0.9; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 40 + u * 120; jSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r, i + 1.57, 0, 1.5); } ctx.restore(); }
function clockIcon(x, y, r, T, t0, t1, fromMin = 0, toMin = 15) {
  const k = eoBack(seg(T, t0, t0 + 0.35)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0.01) return;
  const m = lerp(fromMin, toMin, eio(seg(T, t0 + 0.4, t1 - 0.4)));
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha = clamp(k); ell(0, 0, r, r); fs('#FFFDF4', 8);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU - Math.PI / 2; ctx.strokeStyle = OL; ctx.lineWidth = i % 3 ? 3 : 6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82); ctx.lineTo(Math.cos(a) * r * 0.92, Math.sin(a) * r * 0.92); ctx.stroke(); }
  ctx.lineCap = 'round'; const a = m / 60 * TAU - Math.PI / 2; ctx.strokeStyle = OL; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.74, Math.sin(a) * r * 0.74); ctx.stroke();
  ctx.strokeStyle = '#E8423B'; ctx.lineWidth = 5; ctx.stroke(); ell(0, 0, 9, 9); ctx.fillStyle = OL; ctx.fill();
  ctx.save(); ctx.globalAlpha = 0.28; ctx.fillStyle = '#E8423B'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r * 0.74, -Math.PI / 2, a); ctx.closePath(); ctx.fill(); ctx.restore();
  txt('15분', 0, r + 54, 58, '#FFE45E', { sw: 14 }); ctx.restore();
}
function kongiAt(x, feet, s, T, o) { nc(T, () => kongi(x, feet, s, T, o)); }
function haruAt(T, x, feet, o) { nc(T, () => HR(T, x, feet, o)); }

SUBS = [
  { t0: 0.45, t1: 2.2, txt: '와, [[별]]이 쏟아진다!', size: 78 }, { t0: 2.6, t1: 5.15, txt: '어? 아는 [[별자리]]가\n없네?', size: 66 },
  { t0: 5.9, t1: 7.9, txt: '[[별자리 앱]]을 켜 보자!', size: 66 }, { t0: 8.2, t1: 10.0, txt: '[[보조배터리]] 연결!', size: 76 },
  { t0: 10.3, t1: 12.1, txt: '하나도 [[안 맞아]]!', size: 84 }, { t0: 12.4, t1: 15.4, txt: '[[1억 5천만 년]] 동안\n별이 움직였어요', size: 62 },
  { t0: 16.0, t1: 18.3, txt: '해 [[그림자]]로\n방향을 찾자!', size: 66 }, { t0: 18.6, t1: 20.2, txt: '[[막대]]를 세우고!', size: 80 },
  { t0: 20.5, t1: 22.4, txt: '그림자 끝에 [[첫 표시]]!', size: 66 }, { t0: 22.9, t1: 24.8, txt: '[[15분]]쯤 기다려요', size: 76 },
  { t0: 26.0, t1: 27.5, txt: '앗! [[콩이]]야!', size: 88 }, { t0: 27.9, t1: 29.6, txt: '같은 자리에 [[다시]] 꽂고…', size: 62 },
  { t0: 29.8, t1: 31.6, txt: '그림자 끝에 [[둘째 표시]]!', size: 62 }, { t0: 32.2, t1: 34.0, txt: '[[두 점]]을 이어 볼까?', size: 70 },
  { t0: 34.3, t1: 36.9, txt: '이 선이 대략 [[동서]]예요', size: 62 }, { t0: 37.2, t1: 39.6, txt: '첫 점이 [[서쪽]],\n둘째 점이 [[동쪽]]!', size: 66 },
  { t0: 40.2, t1: 42.2, txt: '그럼 [[북쪽]]은 이쪽!', size: 76 }, { t0: 42.6, t1: 44.8, txt: '이제 길을 잃지 않겠어!', size: 68 },
  { t0: 45.4, t1: 48.4, txt: '별은 달라져도\n[[해]]는 그대로네!', size: 66 }, { t0: 48.8, t1: 50.4, txt: '고마워, [[해님]]!', size: 82 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.7, t1: 1.9, txt: '반짝반짝', x: 800, y: 650, size: 76, fill: '#FFF2A0', rot: -0.05 },
  { t0: 6.9, t1: 7.8, txt: '삑!', x: 900, y: 980, size: 96, fill: '#9ED8FF', rot: 0.05, shake: 4 },
  { t0: 8.9, t1: 9.8, txt: '찰칵!', x: 900, y: 1140, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 4 },
  { t0: 10.4, t1: 11.5, txt: '삑삑!', x: 900, y: 980, size: 92, fill: '#FF8F8F', rot: 0.05, shake: 5 },
  { t0: 19.0, t1: 20.0, txt: '콕!', x: 500, y: 1240, size: 96, fill: '#FFE45E', rot: 0.05, shake: 4 },
  { t0: 21.4, t1: 22.4, txt: '톡!', x: 500, y: 1300, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 3 },
  { t0: 26.0, t1: 27.0, txt: '쿵!', x: 800, y: 1200, size: 110, fill: '#FFD08A', rot: 0.05, shake: 8 },
  { t0: 28.3, t1: 29.2, txt: '쏙!', x: 860, y: 1230, size: 90, fill: '#FFE45E', rot: -0.04, shake: 4 },
  { t0: 30.6, t1: 31.5, txt: '톡!', x: 560, y: 1290, size: 86, fill: '#FFFFFF', rot: 0.05, shake: 3 },
  { t0: 40.6, t1: 41.6, txt: '쓰윽~', x: 560, y: 980, size: 80, fill: '#FFD2BF', rot: 0.05 },
  { t0: 58.2, t1: 59.4, txt: '반짝…', x: 300, y: 640, size: 76, fill: '#FFF2A0', rot: -0.05 },
];

// ── A (0–5.4): 별이 쏟아지는 밤 ──
defScene('A', 0, 5.4, (T, t) => {
  stage22('pond', T, 300, { moon: { x: 840, y: 360, r: 62 } });
  campFire(820, 1470, 1.0, T, 0.8, 0.3);
  const hx = 360, squint = T > 2.6;
  haruAt(T, hx, 1440, { eyes: squint ? 'squint' : 'sparkle', mouth: squint ? 'flat' : 'big', open: 0.8, armL: [-45, 40], armR: [45, -40], look: [0.2, -1], tilt: squint ? -2 : 0, cheeks: squint ? 0 : 0.3, antWave: squint ? 0 : 0.7 });
  kongiAt(560, 1442, 0.95, T, { pose: 'stand', eyes: 'wide', mouth: 'o', look: [-0.3, -1], flip: -1 });
  jFore('pond', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 2.7, 4.0, 1.0, '?');
});

// ── B (5.4–15.6): 별자리 앱 · 보조배터리 · 안 맞는다 ──
defScene('B', 5.4, 15.6, (T, t) => {
  stage22('valley', T, 300, { moon: { x: 220, y: 380, r: 56 } });
  const hx = 380, connected = T >= 8.9;
  const pct = connected ? clamp(seg(T, 9.0, 11.0)) : 0;
  const mode = T < 6.8 ? 'low' : (T < 8.9 ? 'low' : 'map');
  haruAt(T, hx, 1440, { eyes: T < 10.3 ? 'determined' : 'wide', mouth: T < 10.3 ? 'smile' : 'o', open: 0.7, armL: [-45, 40], armR: [95, 150], look: [0.6, -0.2], sweat: T >= 10.3 ? 1 : 0, antStiff: T >= 10.3 ? 1 : 0 });
  kongiAt(860, 1442, 0.95, T, { pose: 'sit', eyes: 'open', mouth: 'smile', look: [-0.8, 0], flip: -1 });
  const px = hx + 150, py = 1135;
  if (T >= 6.0) {
    if (T >= 8.4) { powerBank(px + 120, py + 150, 0.8, T, connected); if (connected) cable(px + 120, py + 100, px + 8, py + 78, 40); }
    phoneW(px, py, 1.15, 0.12, T, { mode: T < 6.9 ? 'dark' : (T < 9.0 ? 'low' : (T < 10.3 ? 'low' : 'map')), glow: T >= 6.9, pct: T >= 8.9 && T < 10.3 ? pct : null });
  }
  if (T >= 8.4 && T < 9.6) sparkleBurst(px + 120, py + 120, T, 8.9, 6);
  jFore('valley', T, 300); camEnd(); jNightGrade(night(T) * 0.0); vignette();
  inset(790, 700, 460, 340, T, 10.5, 12.3, (w, h) => {
    ctx.fillStyle = '#0E1633'; ctx.fillRect(0, 0, w, h);
    ctx.save(); ctx.translate(14, 54); ctx.scale(0.42, 0.42); starMap(420, 560, 'map', T); ctx.restore();
    const P = [[0.08, 0.4], [0.18, 0.74], [0.3, 0.32], [0.34, 0.8], [0.42, 0.55], [0.5, 0.24], [0.2, 0.5]];
    ctx.save(); ctx.translate(w * 0.54, 54); for (const p of P) { ell(p[0] * 190 + 4, p[1] * 230, 5, 5); ctx.fillStyle = '#FFF6B0'; ctx.fill(); } ctx.restore();
    txt('앱', w * 0.25, 30, 44, '#FFD23F', { sw: 0 }); txt('진짜 하늘', w * 0.74, 30, 44, '#9ED8FF', { sw: 0 }); txt('≠', w * 0.5, h * 0.55, 90, '#FF6B6B', { sw: 0 });
  }, '#0B1330');
  inset(790, 700, 470, 350, T, 12.6, 15.5, (w, h) => {
    ctx.fillStyle = '#0B1330'; ctx.fillRect(0, 0, w, h);
    const A = [[0.12, 0.7], [0.28, 0.55], [0.42, 0.6], [0.56, 0.42], [0.66, 0.24], [0.84, 0.3]], B = [[0.18, 0.28], [0.3, 0.74], [0.5, 0.36], [0.6, 0.7], [0.78, 0.5], [0.9, 0.22]];
    const k = eio(seg(T, 13.0, 14.8)), pts = A.map((p, i) => [lerp(p[0], B[i][0], k), lerp(p[1], B[i][1], k)]);
    ctx.setLineDash([8, 8]); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; A.forEach((p, i) => { ctx.beginPath(); ctx.moveTo(p[0] * w, 70 + p[1] * (h - 130)); ctx.lineTo(pts[i][0] * w, 70 + pts[i][1] * (h - 130)); ctx.stroke(); }); ctx.setLineDash([]);
    ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 4; ctx.lineJoin = 'round'; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0] * w, 70 + p[1] * (h - 130)) : ctx.moveTo(p[0] * w, 70 + p[1] * (h - 130))); ctx.stroke();
    for (const p of pts) { ell(p[0] * w, 70 + p[1] * (h - 130), 7, 7); ctx.fillStyle = '#FFF6B0'; ctx.fill(); }
    txt('1억 5천만 년', w / 2, 36, 40, '#FFE45E', { sw: 0 }); txt('별자리가 달라져요', w / 2, h - 30, 36, '#CFE6FF', { sw: 0 });
  }, '#0B1330');
  exclaim(hx, 760, T, 10.4, 11.6, 1.0, '!?');
});

// ── C (15.6–22.6): 해 그림자 방향 찾기 · 막대 세우기 · 첫 표시 ──
defScene('C', 15.6, 22.6, (T, t) => {
  stage22('cycad', T, 300, { sunX: 520, sunY: 640 });
  sunDisc(520, 600, T);
  holeMark(SB[0], SB[1]);
  const plant = seg(T, 19.0, 19.3);
  let hx, o;
  if (T < 18.5) { hx = 860; o = { eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-45, 40], armR: [T > 17.0 ? 150 : 45, T > 17.0 ? 176 : -40], look: [-0.5, -0.6], flip: -1, antStiff: 1 }; }
  else if (T < 19.4) { hx = 860; o = { eyes: 'determined', mouth: 'flat', open: 0.7, armL: [-45, 40], armR: [60, 120], look: [-0.9, 0.3], flip: -1 }; }
  else if (T < 21.3) { hx = lerp(860, 215, eio(seg(T, 19.5, 21.3))); o = Object.assign({ eyes: 'determined', mouth: 'flat', open: 0.6, look: [-0.9, 0.5], flip: -1 }, walkP(T, 4.8, 12, 9)); }
  else { hx = 215; o = { eyes: T < 21.9 ? 'determined' : 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [T < 21.6 ? 110 : 45, T < 21.6 ? 70 : -40], look: [0.9, 0.6], flip: 1, cheeks: T < 21.9 ? 0 : 0.3 }; }
  haruAt(T, hx, 1440, o);
  kongiAt(980, 1442, 0.95, T, { pose: 'sit', eyes: 'open', mouth: 'smile', look: [-0.8, 0], flip: -1 });
  if (T >= 18.6) { const y0 = T < 19.3 ? lerp(1120, SB[1], eio(plant)) : SB[1], xs = T < 19.3 ? lerp(hx - 150, SB[0], eio(plant)) : SB[0]; stickUp(xs, y0, 300, 0); }
  if (T >= 19.3) shadowLine(SB[0], SB[1] - 4, TIP1[0], TIP1[1] - 4, eio(seg(T, 19.3, 19.9)));
  markStone(TIP1[0], TIP1[1], T, 21.55, 1, 215 + 120, 1180);
  if (T >= 21.9 && T < 22.6) sparkleBurst(TIP1[0], TIP1[1] - 40, T, 21.95, 6);
  jFore('cycad', T, 300); camEnd(); vignette();
  pin('해는 동쪽에서 떠요', '그림자는 서쪽으로 길어져요', 330, 1010, 500, 640, T, 16.2, 18.3);
});

// ── D (22.6–31.8): 15분 뒤 · 콩이가 막대를 쓰러뜨리다 · 둘째 표시 ──
defScene('D', 22.6, 31.8, (T, t) => {
  const kk = eio(seg(T, 22.9, 25.6));
  stage22('cycad', T, 300, { sunX: lerp(520, 700, kk), sunY: lerp(640, 570, kk) });
  sunDisc(lerp(520, 600, kk), lerp(600, 585, kk), T);
  holeMark(SB[0], SB[1]);
  const fallen = T >= 26.0 && T < 27.9, replanted = T >= 28.4, fall = eio(seg(T, 26.0, 26.5));
  // 하루
  let hx = 215, o;
  if (T < 26.0) o = { eyes: T > 23.8 ? 'tired' : 'normal', mouth: T > 23.8 ? 'frown' : 'flat', open: 0.5, armL: [-8, -8], armR: [-8, -8], look: [0.6, 0.3], flip: 1, tilt: Math.sin(T * 3) * 1.5 };
  else if (T < 27.1) o = { eyes: 'wide', mouth: 'o', open: 0.9, armL: [-60, -50], armR: [60, 50], look: [0.9, 0.3], flip: 1, antStiff: 1, sweat: 1 };
  else if (T < 28.0) { hx = lerp(215, 520, eio(seg(T, 27.1, 28.0))); o = Object.assign({ eyes: 'determined', mouth: 'flat', open: 0.6, look: [0.9, 0.3], flip: 1 }, walkP(T, 4.8, 12, 9)); }
  else if (T < 28.8) { hx = 520; o = { eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-45, 40], armR: [60, 120], look: [0.9, 0.3], flip: 1 }; }
  else if (T < 29.8) { hx = lerp(520, 215, eio(seg(T, 28.8, 29.8))); o = Object.assign({ eyes: 'happy', mouth: 'smile', open: 0.7, look: [0.9, 0.4], flip: -1 }, walkP(T, 4.8, 12, 9)); }
  else o = { eyes: T < 30.8 ? 'determined' : 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [T < 30.6 ? 110 : 45, T < 30.6 ? 70 : -40], look: [0.9, 0.6], flip: 1, cheeks: T < 30.8 ? 0 : 0.3 };
  haruAt(T, hx, 1440, o);
  // 콩이
  let kx = 980, kpose = 'sit';
  if (T < 24.6) { kx = 980; kpose = 'sit'; } else if (T < 26.0) { kx = lerp(980, 720, eio(seg(T, 25.2, 26.0))); kpose = 'walk'; } else if (T < 27.5) { kx = 720; kpose = 'stand'; } else { kx = lerp(720, 920, eio(seg(T, 27.5, 28.4))); kpose = T < 28.4 ? 'walk' : 'sit'; }
  kongiAt(kx, 1442, 0.95, T, { pose: kpose, eyes: T >= 26.0 && T < 27.5 ? 'wide' : 'happy', mouth: T >= 26.0 && T < 27.5 ? 'o' : 'smile', look: [-0.9, 0], flip: -1, speed: 6 });
  // 그림자 · 막대 · 돌 (바닥 표시는 사람 위에)
  const sh = T < 26.0 ? kk : (replanted ? 1 : null);
  if (sh !== null) { const tp = shadowTip(sh); shadowLine(SB[0], SB[1] - 4, tp[0], tp[1] - 4, 1); }
  if (T < 26.0 || replanted) stickUp(SB[0], SB[1], 300, 0);
  else if (T < 27.1) stickUp(SB[0], SB[1], 300, -fall * 1.45);
  else if (T < 28.4) { const u = eio(seg(T, 27.4, 28.2)); stickUp(lerp(SB[0], hx + 150, u), lerp(SB[1], 1220, u), 300, lerp(-1.45, 0.25, u)); }
  markStone(TIP1[0], TIP1[1], T, 0);
  markStone(TIP2[0], TIP2[1], T, 30.6, 1, 215 + 120, 1180);
  if (replanted && T < 29.0) sparkleBurst(SB[0], SB[1] - 120, T, 28.4, 5);
  if (T >= 30.9 && T < 31.8) sparkleBurst(TIP2[0], TIP2[1] - 40, T, 30.95, 6);
  jFore('cycad', T, 300); camEnd(); vignette();
  clockIcon(800, 700, 110, T, 22.9, 25.6, 0, 15);
  exclaim(hx, 760, T, 26.1, 27.0, 1.0, '!!');
});

// ── E (31.8–39.8): 두 점을 잇는 선 = 동서 ──
defScene('E', 31.8, 39.8, (T, t) => {
  stage22('cycad', T, 300, { sunX: 700, sunY: 570 });
  sunDisc(600, 585, T);
  holeMark(SB[0], SB[1]);
  haruAt(T, 840, 1440, { eyes: T < 34.3 ? 'happy' : 'determined', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [T > 34.3 ? 120 : 60, T > 34.3 ? 90 : 120], look: [-0.8, 0.5], flip: -1, antWave: 0.4 });
  kongiAt(1000, 1442, 0.95, T, { pose: 'sit', eyes: 'open', mouth: 'smile', look: [-0.9, 0], flip: -1 });
  stickUp(SB[0], SB[1], 300, 0); shadowLine(SB[0], SB[1] - 4, TIP2[0], TIP2[1] - 4, 1);
  markStone(TIP1[0], TIP1[1], T, 0); markStone(TIP2[0], TIP2[1], T, 0);
  lineE(T, 32.3, 34.0);
  ewLabels(T, 35.6, 39.7);
  jFore('cycad', T, 300); camEnd(); vignette();
  pin('두 점을 이은 선', '대략 동서 방향이에요', 360, 960, (TIP1[0] + TIP2[0]) / 2, TIP1[1] - 30, T, 34.3, 37.0);
  pin('먼저 찍은 점 = 서쪽', '해는 동에서 서로 가요', 360, 960, TIP1[0], TIP1[1] - 20, T, 37.2, 39.7);
});

// ── F (39.8–45.0): 북쪽은 이쪽 ──
defScene('F', 39.8, 45.0, (T, t) => {
  stage22('cycad', T, 300, { sunX: 700, sunY: 570 });
  sunDisc(600, 585, T);
  holeMark(SB[0], SB[1]);
  haruAt(T, 840, 1440, { eyes: T < 42.6 ? 'sparkle' : 'happy', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [150, 176], look: [-0.4, -0.7], flip: -1, antStiff: 1, cheeks: 0.4 });
  kongiAt(1000, 1442, 0.95, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [-0.8, -0.4], flip: -1, hop: T >= 43.0 ? 20 : 0, wag: 1 });
  stickUp(SB[0], SB[1], 300, 0); shadowLine(SB[0], SB[1] - 4, TIP2[0], TIP2[1] - 4, 1);
  markStone(TIP1[0], TIP1[1], T, 0); markStone(TIP2[0], TIP2[1], T, 0);
  lineE(T, -2, -1); ewLabels(T, 39.8, 41.0);
  northArrow(T, 40.6, 41.8);
  if (T >= 41.8 && T < 42.7) sparkleBurst(430, 1000, T, 41.8, 6);
  jFore('cycad', T, 300); camEnd(); vignette();
  exclaim(840, 760, T, 41.0, 42.0, 0.9, '!');
});

// ── G (45.0–50.5): 노을 · 해님 ──
defScene('G', 45.0, 50.5, (T, t) => {
  stage22('stream', T, 300, { sunX: 760, sunY: 760 });
  ctx.save(); jWaterOver(T, 1420, 1700, 0.5); ctx.restore();
  haruAt(T, 420, 1440, { eyes: T < 48.8 ? 'happy' : 'sparkle', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [T > 48.8 ? 150 : 45, T > 48.8 ? 176 : -40], look: [0.7, -0.3], cheeks: 0.3, antWave: 0.6 });
  kongiAt(600, 1442, 0.95, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.9, -0.2], flip: 1, wag: 1 });
  jFore('stream', T, 300); camEnd(); vignette();
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stage22('pond', T, 300);
  HR(T, 600, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, antWave: 0.8 });
  kongi(380, 1442, 1.0, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.8, 0] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 다시 밤하늘 · 별이 이상하다 ──
defScene('K', 55.5, 60, (T, t) => {
  stage22('canyon', T, 300, { moon: { x: 260, y: 400, r: 60 } });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), up = T >= 57.9;
  haruAt(T, 700, 1440, { eyes: up ? 'wide' : (salute ? 'determined' : 'happy'), mouth: up ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: up ? [0.2, -1] : [-0.5, 0.4], antWave: 0.5, cheeks: 0.3 });
  kongiAt(860, 1442, 1.0, T, { pose: 'stand', eyes: up ? 'wide' : 'happy', mouth: up ? 'o' : 'smile', look: up ? [-0.3, -1] : [-0.9, 0], wag: up ? 0.2 : 1.0, flip: -1 });
  jFore('canyon', T, 300); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
