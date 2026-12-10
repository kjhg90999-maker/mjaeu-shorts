'use strict';
// ───────── 쥬라기 DAY 7 (통산 19일째) · 비 오는 날의 지붕 공학 ─────────
const rainA = T => (T < 50.5 ? 1 : 0.35);
// ── 쉼터 지오메트리 (왼쪽이 높고 오른쪽 처마가 낮은 한쪽 경사 지붕) ──
const RX = 110, RY = 560, REX = 960, REY = 1170;
const RLEN = Math.hypot(REX - RX, REY - RY), RUx = (REX - RX) / RLEN, RUy = (REY - RY) / RLEN, RNx = RUy, RNy = -RUx;
const RTH = 62, RLIFT = 26;
const ROWS = [{ sa: 760, sb: 1060 }, { sa: 560, sb: 860 }, { sa: 360, sb: 660 }, { sa: 160, sb: 460 }, { sa: -40, sb: 260 }]; // k=0 이 처마(맨 아래) 줄
const SEAMS = [160, 360, 560, 760];           // '위→아래' 방식일 때 물이 스며드는 이음새(s)
function sagK(T) { return eio(seg(T, 47.2, 50.4)); }
function rp(s, off, sag = 0) { const k = Math.sin(Math.PI * Math.max(0, Math.min(1, s / RLEN))) * sag * 105; return [RX + RUx * s + RNx * off, RY + RUy * s + RNy * off + k]; }
const ALLB = [-9, -9, -9, -9, -9];
function rowPoly(k, mode, sag) {
  const r = ROWS[k], n = 10, top = [], bot = [];
  for (let i = 0; i <= n; i++) { const s = lerp(r.sa, r.sb, i / n), u = i / n, lf = mode === 'right' ? RLIFT * u : RLIFT * (1 - u); bot.push(rp(s, lf, sag)); top.push(rp(s, lf + RTH, sag)); }
  return { top, bot };
}
function drawRow(k, mode, T, rowT, sag, fly) {
  const t0 = rowT[k]; if (T < t0 && t0 > -5) return;
  const drop = t0 < -5 ? 0 : 1 - eoBack(seg(T, t0, t0 + 0.5)), a = t0 < -5 ? 1 : Math.min(1, seg(T, t0, t0 + 0.2) * 1.5);
  const { top, bot } = rowPoly(k, mode, sag);
  ctx.save(); ctx.globalAlpha = a * (1 - fly); ctx.translate(fly * (140 + k * 40), -drop * 300 - fly * 520); ctx.rotate(fly * (0.5 + k * 0.1));
  ctx.beginPath(); ctx.moveTo(top[0][0], top[0][1]); for (const p of top) ctx.lineTo(p[0], p[1]); for (let i = bot.length - 1; i >= 0; i--) ctx.lineTo(bot[i][0], bot[i][1]); ctx.closePath();
  const g = ctx.createLinearGradient(top[5][0], top[5][1], bot[5][0], bot[5][1]);
  if (mode === 'right') { g.addColorStop(0, k % 2 ? '#62C768' : '#52B95E'); g.addColorStop(1, k % 2 ? '#3E9A52' : '#37904C'); } else { g.addColorStop(0, k % 2 ? '#8DAE55' : '#7FA24E'); g.addColorStop(1, k % 2 ? '#5F8346' : '#587A42'); }
  fs(g, 6, '#17492A');
  ctx.strokeStyle = 'rgba(15,70,35,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath();
  for (let i = 1; i < 10; i++) { const m = [(top[i][0] + bot[i][0]) / 2, (top[i][1] + bot[i][1]) / 2]; if (i === 1) ctx.moveTo(m[0], m[1]); else ctx.lineTo(m[0], m[1]); } ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 5; ctx.beginPath(); for (let i = 1; i < 10; i++) { const p = top[i]; if (i === 1) ctx.moveTo(p[0], p[1]); else ctx.lineTo(p[0], p[1]); } ctx.stroke();
  ctx.restore();
}
function roofFrame(T, a = 1, sag = 0) {
  ctx.save(); ctx.lineCap = 'round'; ctx.globalAlpha = a;
  for (const [x0, y0, x1, y1] of [[RX - 8, rp(0, -14)[1], RX - 8, 1452], [REX - 34, rp(RLEN - 30, -14)[1], REX - 34, 1452]]) { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = OL; ctx.lineWidth = 24; ctx.stroke(); ctx.strokeStyle = '#A57B4E'; ctx.lineWidth = 14; ctx.stroke(); }
  const p0 = rp(-30, -12, sag), p1 = rp(RLEN + 20, -12, sag);
  ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); for (let i = 1; i <= 12; i++) { const q = rp(lerp(-30, RLEN + 20, i / 12), -12, sag); ctx.lineTo(q[0], q[1]); } ctx.strokeStyle = OL; ctx.lineWidth = 24; ctx.stroke(); ctx.strokeStyle = '#B88B58'; ctx.lineWidth = 14; ctx.stroke();
  ctx.restore();
}
function topOff(s, mode, rowT, T) {
  let best = -1;
  for (let k = 0; k < 5; k++) { const r = ROWS[k]; if (s < r.sa || s > r.sb) continue; if (rowT[k] > -5 && T < rowT[k] + 0.4) continue; if (best < 0) best = k; else best = mode === 'right' ? Math.max(best, k) : Math.min(best, k); }
  if (best < 0) return RTH; const r = ROWS[best], u = (s - r.sa) / (r.sb - r.sa); return RTH + (mode === 'right' ? RLIFT * u : RLIFT * (1 - u));
}
// 지붕 위를 흐르는 빗물: right → 처마 밖으로, wrong → 이음새로 스며듦
function roofWater(T, mode, rowT, sag, a = 1) {
  ctx.save(); const B = [10, 160, 360, 560, 760, 1060];
  const dot = (p, sz, al) => { ell(p[0], p[1], 9 * sz, 6.5 * sz); ctx.fillStyle = `rgba(150,215,255,${al})`; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(20,80,130,${al * 0.8})`; ctx.stroke(); };
  if (mode === 'wrong') {
    for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) {
      const u = (T * 0.8 + j / 3 + i * 0.21) % 1, s = lerp(B[i] + 8, B[i + 1] - 4, u * u * 0.4 + u * 0.6), al = (1 - Math.max(0, (u - 0.85) / 0.15)) * a;
      if (s > RLEN - 5) continue; dot(rp(s, topOff(s, mode, rowT, T) + 7, sag), 1, al);
    }
    for (const sm of SEAMS) { const p = rp(sm, RTH + RLIFT + 4, sag); ell(p[0], p[1], 20, 7); ctx.fillStyle = `rgba(110,185,240,${0.85 * a})`; ctx.fill(); }
  } else {
    for (let j = 0; j < 12; j++) { const u = (T * 0.55 + j / 12) % 1, s = u * (RLEN + 10); if (s > RLEN - 12) continue; dot(rp(s, topOff(s, mode, rowT, T) + 7, sag), 0.9, 0.85 * a); }
  }
  ctx.restore();
}
function eaveWater(T, a = 1) { const p = rp(RLEN - 6, 8); for (let i = 0; i < 3; i++) drips(p[0] + 18 + i * 14, p[1] + 20, 1436, T + i * 0.17, 2, 30 + i); ripples(p[0] + 34, 1442, 140, T, 4, 9); }
function seamDrips(T, rows, xHaru) { for (let i = 0; i < 4; i++) { const sm = SEAMS[i], p = rp(sm, -4); const y1 = i === 0 ? 1436 : (i === 2 ? 1436 : 1436); if (Math.abs(p[0] - xHaru) < 70) continue; drips(p[0], p[1] + 4, y1, T, 2, 40 + i); if (y1 >= 1400) ripples(p[0], 1444, 90, T, 3, 12 + i); } }
// 비를 가려 주는 지붕 아래는 비가 안 보이도록 마스크
function shelterClip(rightEdge = REX + 40) {
  ctx.beginPath(); ctx.rect(-60, -60, W + 120, H + 120);
  const sE = Math.min(RLEN + 40, (rightEdge - RX) / RUx), a = rp(-60, 70), b = rp(sE, 70);
  ctx.moveTo(a[0] - 20, a[1] - 10); ctx.lineTo(b[0], b[1]); ctx.lineTo(rightEdge, 1500); ctx.lineTo(RX - 90, 1500); ctx.closePath(); ctx.clip('evenodd');
}
function ponchoWall(T, k) {
  if (k <= 0) return; const x0 = REX - 6, y0 = REY + 8, sway = Math.sin(T * 6) * 5 * (1 - k * 0.4);
  ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6);
  const dy = (1 - eoBack(k)) * -420;
  ctx.translate(0, dy);
  ctx.beginPath(); ctx.moveTo(x0 - 26, y0 - 18); ctx.lineTo(x0 + 70 + sway, y0 - 8); ctx.lineTo(x0 + 78 + sway, 1450);
  for (let i = 1; i <= 8; i++) ctx.lineTo(lerp(x0 + 78 + sway, x0 - 36, i / 8), 1450 + (i % 2 ? 10 : -3)); ctx.closePath();
  fs('rgba(255,224,70,.78)', 7); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0 + 6, y0 + 40); ctx.lineTo(x0 + 22 + sway, 1380); ctx.stroke(); ctx.restore();
}
// 위→아래(✕) / 아래→위(○) 단면 설명 카드
function seamInset(cx, cy, T, t0, t1, good) {
  const k = eoBack(seg(T, t0, t0 + 0.4)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0) return;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
  rrect(-215, -160, 430, 320, 30); fs('rgba(255,252,238,.97)', 7);
  txt(good ? '○ 아래에서 위로' : '✕ 위에서 아래로', 0, -118, 42, good ? '#12926E' : '#E8423B', { sw: 0 });
  ctx.save(); rrect(-200, -86, 400, 236, 20); ctx.clip();
  ctx.translate(-170, -60); ctx.rotate(0.4);
  const th = 34, lf = 24, W2 = 165, xs = [0, 88, 176, 264];
  const slab = (x, mode) => {
    const l0 = mode === 'right' ? 0 : lf, l1 = mode === 'right' ? lf : 0;
    ctx.beginPath(); ctx.moveTo(x, -th - l0); ctx.lineTo(x + W2, -th - l1); ctx.lineTo(x + W2, -l1); ctx.lineTo(x, -l0); ctx.closePath();
    const g = ctx.createLinearGradient(0, -th - 20, 0, 0); g.addColorStop(0, good ? '#62C768' : '#8DAE55'); g.addColorStop(1, good ? '#3E9A52' : '#5F8346'); fs(g, 5, '#17492A');
  };
  const order = good ? [3, 2, 1, 0].map(i => xs[i]) : xs;
  for (const x of order) slab(x, good ? 'right' : 'wrong');
  const dotp = (x, y, al) => { ell(x, y, 9, 7); ctx.fillStyle = `rgba(110,190,245,${al})`; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = `rgba(20,80,130,${al})`; ctx.stroke(); };
  for (let j = 0; j < 3; j++) {
    const u = (T * 0.7 + j / 3) % 1;
    if (good) { const x = lerp(10, 430, u); let id = 0; for (let i = 0; i < 4; i++) if (x >= xs[i] && x <= xs[i] + W2) id = i; const uu = Math.max(0, Math.min(1, (x - xs[id]) / W2)); dotp(x, -th - lf * uu - 10, 1); }
    else { const seamX = xs[1]; if (u < 0.7) { const x = lerp(10, seamX - 8, u / 0.7); dotp(x, -th - lf * (1 - x / W2) - 10, 1); } else { const v = (u - 0.7) / 0.3; dotp(seamX - 6, 8 + v * 80, 1 - v * 0.8); } }
  }
  ctx.restore(); ctx.restore();
}
// 콩이 등 비늘 확대(기와처럼 겹침)
function scaleLens(x, y, r, T, t0, t1) {
  const k = eoBack(seg(T, t0, t0 + 0.4)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  ell(0, 0, r, r); fs('#FFF7D6', 10);
  ctx.save(); ell(0, 0, r - 6, r - 6); ctx.clip();
  ctx.fillStyle = '#F6D56B'; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  ctx.save(); ctx.rotate(0.55);
  for (let ry = r + 60, row = 0; ry > -r - 60; ry -= 38, row++) for (let cx = -r - 60 + (row % 2 ? 30 : 0); cx < r + 60; cx += 60) {
    ctx.beginPath(); ctx.moveTo(cx + 30, ry - 44); ctx.lineTo(cx + 30, ry); ctx.arc(cx, ry, 30, 0, Math.PI, false); ctx.lineTo(cx - 30, ry - 44); ctx.closePath();
    const g = ctx.createLinearGradient(0, ry - 44, 0, ry + 30); g.addColorStop(0, '#FFE58F'); g.addColorStop(1, '#E8B84C'); fs(g, 4, '#B8842A');
    if ((cx + row * 7) % 3 === 0) { ell(cx, ry - 8, 8, 6); ctx.fillStyle = 'rgba(224,138,58,.6)'; ctx.fill(); }
  }
  ctx.restore();
  for (let j = 0; j < 5; j++) { const u = (T * 0.8 + j / 5) % 1, xx = -r * 0.7 + j * r * 0.34 + Math.sin(u * 6 + j) * 6, yy = lerp(-r, r, u); ell(xx, yy, 9, 15); ctx.fillStyle = 'rgba(120,190,245,.95)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,80,130,.8)'; ctx.stroke(); ell(xx - 3, yy - 5, 3, 4); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); }
  ctx.restore(); ctx.restore();
}
function hearts(x, y, T, t0, t1, n = 4) { if (T < t0 || T > t1) return; for (let i = 0; i < n; i++) { const u = ((T - t0) * 0.9 + i / n) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.translate(x + Math.sin(u * 5 + i * 2) * 40 + (i - n / 2) * 34, y - u * 190); const s = 0.9 + (i % 2) * 0.4; ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-26, -8, -12, -30, 0, -14); ctx.bezierCurveTo(12, -30, 26, -8, 0, 10); fs('#FF6F8E', 5); ctx.restore(); } }
function zzz(x, y, T, a = 1) { for (let i = 0; i < 3; i++) { const u = (T * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = a * Math.sin(u * Math.PI); txt('Z', x + u * 50 + i * 10, y - u * 120, 40 + i * 14, '#FFFFFF', { sw: 10 }); ctx.restore(); } }
function stage19(kind, T, camX = 300, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage(kind, T, camX); }
function weather19(T, o = {}) { camEnd(); const a = rainA(T); if (a < 0.01) return; rainTint((o.tint == null ? 0.42 : o.tint) * a); ctx.save(); if (o.clip !== false) shelterClip(o.edge); rainFull(T, a, o.slant == null ? 0.2 : o.slant, o.dens || 1.3); ctx.restore(); }
function wetHaru(x, feet, T, a = 1) { ctx.save(); ctx.globalAlpha = a; drips(x - 70, feet - 300, feet - 140, T, 2, 21); drips(x + 80, feet - 330, feet - 150, T, 2, 24); ctx.restore(); }
function creakFx(T, t0) { const u = T - t0; if (u < 0 || u > 0.9) return; ctx.save(); ctx.globalAlpha = 1 - u / 0.9; const r = rng(8); for (let i = 0; i < 7; i++) { ctx.fillStyle = 'rgba(80,60,40,.8)'; const x = 300 + r() * 600, y = 760 + u * 260 * (0.5 + r()) + r() * 80; ell(x, y, 5, 5); ctx.fill(); } ctx.restore(); }

SUBS = [
  { t0: 0.45, t1: 2.0, txt: '으악! 또 [[샌다]]!', size: 88 }, { t0: 2.25, t1: 3.55, txt: '[[한숨도]] 못 잤어…', size: 78 },
  { t0: 3.9, t1: 6.0, txt: '잎을 [[이렇게]] 덮었는데…', size: 70 }, { t0: 6.3, t1: 8.8, txt: '잎을 [[위에서 아래로]] 놓으면\n물이 새요', size: 56 },
  { t0: 9.1, t1: 11.0, txt: '왜 자꾸 [[새지]]…', size: 82 }, { t0: 11.45, t1: 13.35, txt: '어? [[콩이]]는 뽀송뽀송하네?', size: 62 },
  { t0: 13.65, t1: 16.35, txt: '[[비늘]]이 기와처럼 겹쳐 있어!', size: 62 }, { t0: 16.65, t1: 19.6, txt: '물이 [[쭉]] 흘러내려!', size: 80 },
  { t0: 20.1, t1: 23.0, txt: '[[아래에서 위로]] 겹치면 되는구나!', size: 56 }, { t0: 23.3, t1: 25.4, txt: '[[큰 잎]]을 모으자!', size: 82 },
  { t0: 25.7, t1: 28.0, txt: '[[콩이]]야, 같이 가자!', size: 78 }, { t0: 28.55, t1: 30.4, txt: '먼저 [[경사]]부터 만들고!', size: 72 },
  { t0: 30.85, t1: 33.0, txt: '맨 [[아래 줄]]부터 깔자!', size: 76 }, { t0: 33.4, t1: 36.5, txt: '[[아래에서 위로]],\n기와처럼 겹쳐요', size: 62 },
  { t0: 37.4, t1: 39.4, txt: '앗, [[바람]]이 이쪽에서 불어!', size: 62 }, { t0: 39.7, t1: 42.1, txt: '입구는 [[바람 반대쪽]]에 내요', size: 58 },
  { t0: 42.4, t1: 44.4, txt: '[[우비]]는 바람막이로!', size: 78 }, { t0: 44.9, t1: 46.6, txt: '와, 하나도 [[안 새]]!', size: 84 },
  { t0: 46.9, t1: 48.7, txt: '이제 좀 [[자]] 볼까…', size: 82 }, { t0: 49.0, t1: 50.4, txt: '어? [[지붕]]이 처지는데?!', size: 66 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.5, t1: 1.5, txt: '똑!', x: 430, y: 680, size: 96, fill: '#CFE6FF', rot: 0.05, shake: 4 },
  { t0: 0.7, t1: 1.9, txt: '쏴아아!', x: 850, y: 800, size: 88, fill: '#CFE6FF', rot: 0.05, shake: 3 },
  { t0: 4.3, t1: 6.0, txt: '똑, 똑…', x: 700, y: 1050, size: 66, fill: '#CFE6FF', rot: 0.04 },
  { t0: 9.4, t1: 10.9, txt: '주르륵', x: 530, y: 800, size: 70, fill: '#CFE6FF', rot: -0.04 },
  { t0: 12.2, t1: 13.2, txt: '부르르!', x: 850, y: 1200, size: 80, fill: '#FFF3C2', rot: 0.05, shake: 5 },
  { t0: 16.8, t1: 18.0, txt: '쪼르르', x: 330, y: 780, size: 72, fill: '#CFE6FF', rot: -0.05 },
  { t0: 20.2, t1: 21.2, txt: '반짝!', x: 760, y: 780, size: 90, fill: '#FFF3A8', rot: 0.05, shake: 3 },
  { t0: 24.0, t1: 25.2, txt: '부스럭', x: 810, y: 1060, size: 66, fill: '#BFEFA0', rot: 0.04 },
  { t0: 26.6, t1: 27.8, txt: '졸졸', x: 330, y: 1150, size: 66, fill: '#FFE9A8', rot: -0.04 },
  { t0: 28.6, t1: 29.6, txt: '휙!', x: 560, y: 760, size: 86, fill: '#FFFFFF', rot: 0.05, shake: 3 },
  { t0: 31.0, t1: 32.0, txt: '탁!', x: 700, y: 940, size: 92, fill: '#BFEFA0', rot: -0.05, shake: 5 },
  { t0: 33.5, t1: 34.5, txt: '탁!', x: 560, y: 790, size: 92, fill: '#BFEFA0', rot: 0.05, shake: 5 },
  { t0: 35.5, t1: 36.6, txt: '짠!', x: 320, y: 640, size: 100, fill: '#FFE45E', rot: -0.05, shake: 4 },
  { t0: 37.6, t1: 39.0, txt: '휘이잉', x: 840, y: 780, size: 82, fill: '#E3F1FF', rot: 0.05, shake: 3 },
  { t0: 42.5, t1: 43.6, txt: '펄럭', x: 690, y: 1070, size: 78, fill: '#FFF2A0', rot: 0.05 },
  { t0: 45.0, t1: 46.4, txt: '뽀송~', x: 320, y: 840, size: 80, fill: '#FFFFFF', rot: -0.04 },
  { t0: 47.3, t1: 49.0, txt: '쿨쿨…', x: 780, y: 770, size: 70, fill: '#FFE9A8', rot: 0.04 },
  { t0: 48.0, t1: 49.0, txt: '삐걱…', x: 620, y: 1040, size: 76, fill: '#FFD08A', rot: -0.05, shake: 3 },
  { t0: 49.5, t1: 50.5, txt: '삐그덕!', x: 640, y: 1060, size: 84, fill: '#FF9A8A', rot: -0.05, shake: 6 },
  { t0: 57.4, t1: 58.6, txt: '휘익~', x: 740, y: 560, size: 86, fill: '#E3F1FF', rot: 0.05, shake: 3 },
];

// ── 지붕이 달린 쉼터 한 번에 그리기 ──
function shelter(T, mode, rowT, o = {}) {
  const sag = o.sag || 0, fly = o.fly || 0;
  roofFrame(T, 1, sag);
  if (mode === 'wrong') { for (const k of [4, 3, 2, 1, 0]) drawRow(k, 'wrong', T, rowT, sag, fly); } else { for (const k of [0, 1, 2, 3, 4]) drawRow(k, 'right', T, rowT, sag, 0); }
  if (o.water !== false && fly === 0) roofWater(T, mode, rowT, sag, o.wa == null ? 1 : o.wa);
}

// ── A (0–3.6): 또 새는 지붕 ──
defScene('A', 0, 3.6, (T, t) => {
  stage19('valley', T);
  const hx = 245;
  shelter(T, 'wrong', ALLB);
  kongi(600, 1442, 1.0, T, { pose: 'sleep', eyes: 'closed', mouth: 'none', flip: -1 });
  const hit = T >= 0.5;
  const o = hit ? { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-60, -50], armR: [60, 50], antStiff: 1, sweat: 1, look: [0, -0.8], tilt: 4 * Math.sin(T * 9) }
    : { eyes: 'closed', mouth: 'flat', open: 0.4, armL: [-45, 40], armR: [45, -40], antDroop: 1, tilt: -4 + Math.sin(T * 2) * 2, look: [0, 0.3] };
  HR(T, hx, 1440, o);
  if (!hit) zzz(hx + 60, 800, T);
  // 이마에 떨어지는 물방울
  const sp = rp(160, -4); if (T >= 0.12 && T < 0.5) { const u = (T - 0.12) / 0.38, yy = lerp(sp[1] + 4, 775, u * u); ell(sp[0], yy, 7, 12 + u * 6); ctx.fillStyle = 'rgba(160,215,255,.95)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(20,70,120,.8)'; ctx.stroke(); }
  if (T >= 0.5 && T < 1.0) { const u = (T - 0.5) / 0.5; ctx.save(); ctx.globalAlpha = 1 - u; for (let i = 0; i < 6; i++) { const a = -Math.PI * (0.1 + 0.8 * i / 5); ell(sp[0] + Math.cos(a) * 70 * u, 775 + Math.sin(a) * 60 * u, 5, 5); ctx.fillStyle = 'rgba(160,215,255,.95)'; ctx.fill(); } ctx.restore(); }
  seamDrips(T, 0, hx);
  jFore('valley', T, 300); weather19(T, { tint: 0.45 }); vignette();
  exclaim(hx, 600, T, 0.55, 1.6, 1.0, '!!');
});

// ── B (3.6–11): 위→아래로 덮은 지붕은 샌다 ──
defScene('B', 3.6, 11, (T, t) => {
  stage19('valley', T);
  const hx = T < 9.2 ? 245 : lerp(245, 360, eio(seg(T, 9.2, 9.7)));
  shelter(T, 'wrong', ALLB);
  kongi(600, 1442, 1.0, T, { pose: 'sleep', eyes: 'closed', mouth: 'none', flip: -1 });
  const look = T >= 3.9 && T < 6.0, tell = T >= 6.3 && T < 8.8;
  const o = look ? { eyes: 'squint', mouth: 'flat', open: 0.5, armL: [-45, 40], armR: [150 + 8 * Math.sin(T * 5), 172], look: [0.3, -0.9], tilt: -3 }
    : (tell ? { eyes: 'normal', mouth: 'flat', open: 0.5, armL: [-45, 40], armR: [45, -40], look: [0.4, -0.7], antWave: 0.3 }
      : { eyes: 'tired', mouth: 'frown', open: 0.6, armL: [-75, 60], armR: [75, -60], look: [0.2, 0.2], antDroop: 1, sweat: 1, tilt: 3 * Math.sin(T * 1.5) });
  HR(T, hx, 1440, o);
  seamDrips(T, 0, hx);
  const sp = rp(360, -4); if (T >= 9.5) drips(sp[0], sp[1] + 4, 790, T, 2, 77);
  jFore('valley', T, 300); weather19(T, { tint: 0.45 }); vignette();
  seamInset(790, 770, T, 6.3, 8.85, false);
  pin('잎 이음새가 위를 보면', '빗물이 틈으로 들어가요', 760, 640, rp(360, 40)[0], rp(360, 40)[1], T, 4.1, 5.95);
  exclaim(hx, 600, T, 9.1, 10.2, 0.9, '…');
});

// ── C (11–19.8): 콩이 등은 왜 안 젖을까 ──
defScene('C', 11, 19.8, (T, t) => {
  stage19('pond', T, 300);
  ripples(560, 1342, 700, T, 6, 5);
  const hx = 300, kx = 700;
  const sh = T >= 12.2 && T < 13.2;
  groundShadow(kx, 1448, 150, 0.25);
  kongi(kx, 1442, 1.35, T, { pose: 'stand', eyes: sh ? 'closed' : 'open', mouth: sh ? 'o' : 'smile', flip: -1, rot: sh ? 0.07 * Math.sin(T * 36) : 0, wag: 1.0, look: [-0.5, 0] });
  if (sh) { ctx.save(); for (let i = 0; i < 9; i++) { const u = ((T - 12.2) * 1.4 + i * 0.11) % 1, a = -Math.PI * (0.05 + 0.9 * (i % 5) / 4); const rr = 140 + u * 150; ell(kx + Math.cos(a) * rr * (i % 2 ? 1 : -1), 1190 + Math.sin(a) * rr * 0.6, 7, 11); ctx.fillStyle = `rgba(150,210,255,${0.9 * (1 - u)})`; ctx.fill(); } ctx.restore(); }
  const o = T < 13.65 ? { eyes: 'wide', mouth: 'o', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [0.9, 0.2], antStiff: 1, shiver: 0.3 }
    : (T < 16.65 ? { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [120, 160], look: [0.9, -0.2], antStiff: 1, cheeks: 0.4 }
      : { eyes: 'sparkle', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], look: [0.9, 0.1], antWave: 0.8, cheeks: 0.4 });
  HR(T, hx, 1440, o);
  scaleLens(740, 760, 210, T, 13.65, 19.4);
  if (T >= 13.7 && T < 19.4) { const k = eoBack(seg(T, 13.65, 14.0)); ctx.save(); ctx.globalAlpha = k * 0.9; ctx.setLineDash([14, 12]); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.beginPath(); ctx.moveTo(735, 975); ctx.lineTo(715, 1170); ctx.stroke(); ctx.restore(); }
  jFore('pond', T, 300); weather19(T, { clip: false, tint: 0.42, dens: 1.5 }); vignette();
  exclaim(hx, 760, T, 11.5, 12.6, 1.0, '!?'); exclaim(hx, 760, T, 13.7, 14.8, 1.0, '!');
  pin('비늘이 기와처럼 겹쳐요', '위쪽 비늘이 아래쪽을 덮어요', 300, 640, 700, 1150, T, 15.4, 17.0);
});

// ── D (19.8–28.2): 아래에서 위로! 잎 모으기 ──
defScene('D', 19.8, 28.2, (T, t) => {
  stage19('stream', T, 300);
  const idea = T >= 20.1 && T < 23.0, gather = T >= 23.3 && T < 25.5, go = T >= 25.7;
  // 땅에 쌓인 큰 잎
  const pileN = T < 23.6 ? 0 : (T < 24.2 ? 2 : (T < 24.8 ? 4 : 6));
  for (let i = 0; i < pileN; i++) bigLeaf(760 + (i % 3) * 40 - 40, 1420 - Math.floor(i / 3) * 24 - (i % 2) * 6, 230, 56, (i % 2 ? 0.1 : -0.12) + i * 0.03);
  let hx = 300, o;
  if (idea) o = { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [150, 176], antStiff: 1, look: [0.2, -0.6], cheeks: 0.4, tilt: 0 };
  else if (gather) { hx = lerp(300, 640, eio(seg(T, 23.3, 24.6))); o = Object.assign({ eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-60, -70], armR: [60, 70], look: [0.8, 0.4] }, walkP(T, 5, 14, 10)); }
  else if (go) { hx = lerp(640, 760, eio(seg(T, 25.7, 28.0))); o = Object.assign({ eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-60, -70], armR: [60, 70], look: [0.8, 0.3], cheeks: 0.4 }, walkP(T, 5, 14, 10)); }
  else o = { eyes: 'normal', mouth: 'flat', armL: [-45, 40], armR: [45, -40] };
  HR(T, hx, 1440, o);
  if (go) { // 큰 잎을 들고 가는 하루
    ctx.save(); const lx = hx + 90, ly = 1060; bigLeaf(lx, ly, 300, 72, -0.55 + Math.sin(T * 5) * 0.03); ctx.restore();
    const kx = lerp(380, 560, eio(seg(T, 25.7, 28.0)));
    kongi(kx, 1442, 1.0, T, { pose: 'walk', eyes: 'happy', mouth: 'smile', look: [0.8, 0], speed: 9 });
    bigLeaf(kx + 108, 1360 + Math.sin(T * 9) * 3, 170, 48, -0.25);
  } else if (!idea) kongi(430, 1442, 1.0, T, { pose: 'stand', eyes: 'open', mouth: 'smile', look: [0.8, 0] });
  else kongi(430, 1442, 1.0, T, { pose: 'stand', eyes: 'open', mouth: 'smile', look: [0.8, 0], hop: 6 });
  if (gather) for (let i = 0; i < 3; i++) { const u = ((T - 23.3) * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI) * 0.8; ctx.translate(hx + 60 + i * 34, 1150 - u * 80); bigLeaf(0, 0, 70, 20, i * 0.8 + u * 2, { lw: 3 }); ctx.restore(); }
  jFore('stream', T, 300); weather19(T, { clip: false, tint: 0.42, dens: 1.4 }); vignette();
  exclaim(hx, 760, T, 20.15, 21.4, 1.0, '!'); if (idea) { ctx.save(); } if (idea) ctx.restore();
  pin('아래에서 위로 겹쳐요', '위 잎이 아래 잎을 덮어야 해요', 790, 640, 560, 1000, T, 21.6, 23.0);
});

// ── E (28.2–37): 경사 → 맨 아래 줄 → 위로 ──
const RT_E = [31.0, 31.9, 33.5, 34.5, 35.5];
defScene('E', 28.2, 37, (T, t) => {
  stage19('fern', T, 300);
  const fly = eio(seg(T, 28.4, 29.4));
  if (T < 29.6) { roofFrame(T, 1, 0); for (const k of [4, 3, 2, 1, 0]) drawRow(k, 'wrong', T, ALLB, 0, fly); if (fly > 0 && fly < 1) leavesFall(T, 28.4, 29.6, 16, 6, 1 - fly); }
  else shelter(T, 'right', RT_E);
  // 경사 표시선
  if (T >= 29.0 && T < 30.9) { const k = eoBack(seg(T, 29.0, 29.5)) * (1 - seg(T, 30.5, 30.9)); ctx.save(); ctx.globalAlpha = k; const p0 = rp(80, -50), p1 = rp(RLEN - 120, -50); ctx.setLineDash([16, 12]); ctx.strokeStyle = '#FFE45E'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p0[0] + 300, p0[1]); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke(); ctx.beginPath(); ctx.arc(p0[0], p0[1], 230, 0, Math.atan2(p1[1] - p0[1], p1[0] - p0[0])); ctx.strokeStyle = '#FFE45E'; ctx.lineWidth = 8; ctx.stroke(); txt('경사!', p0[0] + 290, p0[1] + 150, 64, '#FFE45E', { sw: 12 }); ctx.restore(); }
  kongi(600, 1442, 1.0, T, { pose: 'sleep', eyes: 'closed', mouth: 'none', flip: -1 });
  const hx = 880, w = Math.sin(T * 8), reach = T >= 30.8;
  const o = T >= 35.6 ? { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [150, 176], antStiff: 1, look: [-0.7, -0.4], cheeks: 0.4 }
    : (reach ? { eyes: 'determined', mouth: 'chatter', open: 0.6, armL: [140 + 6 * w, 170], armR: [45, -40], look: [-0.8, -0.7], tilt: -3 } : { eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [-0.8, 0.1] });
  HR(T, hx, 1440, o);
  if (T >= 29.6) eaveWater(T);
  jFore('fern', T, 300); weather19(T, { tint: 0.4, dens: 1.2 }); vignette();
  pin('경사를 만들어요', '비스듬해야 물이 흘러 내려가요', 760, 400 + 280, rp(300, 60)[0], rp(300, 60)[1], T, 29.0, 30.8);
  pin('맨 아래 줄부터', '위 줄이 아래 줄을 덮어요', 800, 700, rp(850, 50)[0], rp(850, 50)[1], T, 31.0, 33.3);
  exclaim(hx, 760, T, 35.6, 36.6, 0.9, '♪');
});

// ── F (37–44.5): 바람이 들이친다 → 입구 방향 → 우비 바람막이 ──
defScene('F', 37, 44.5, (T, t) => {
  stage19('canyon', T, 300);
  const wall = eoBack(seg(T, 42.2, 43.2));
  shelter(T, 'right', ALLB, { wa: 1 });
  ponchoWall(T, wall);
  const wet = T < 42.2 ? Math.min(0.9, seg(T, 37.2, 39.5)) : 0.9 * (1 - seg(T, 43.3, 44.4));
  kongi(600, 1442, 1.0, T, { pose: 'sit', eyes: T < 43.3 ? 'sad' : 'happy', mouth: T < 43.3 ? 'cry' : 'smile', flip: -1, wet, wag: 0, look: [0.6, 0.2] });
  if (T < 42.4) { ctx.save(); const r = rng(5); for (let i = 0; i < 16; i++) { const u = (T * 1.8 + r()) % 1; ell(REX - 40 - u * 380 + r() * 40, 1250 + r() * 160 + u * 30, 6, 10); ctx.fillStyle = `rgba(150,210,255,${0.9 * (1 - u)})`; ctx.fill(); } ctx.restore(); }
  const hx = 860, o = T < 39.7 ? { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-60, -40], armR: [60, 40], look: [0.9, -0.1], antStiff: 1, sweat: 1, tilt: -4 }
    : (T < 42.4 ? { eyes: 'normal', mouth: 'flat', open: 0.5, armL: [-45, 40], armR: [45, -40], look: [-0.6, -0.3], antWave: 0.3, shiver: 0.4 }
      : { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [150, 176], cheeks: 0.4, antWave: 0.8 });
  HR(T, hx, 1440, o);
  if (T < 42.2) wetHaru(hx, 1440, T);
  // 바람 화살표
  if (T >= 37.4 && T < 42.2) { const k = eoBack(seg(T, 37.4, 37.9)) * (1 - seg(T, 41.9, 42.2)); ctx.save(); ctx.globalAlpha = k; for (let i = 0; i < 3; i++) { const yy = 700 + i * 90, xo = ((T * 260 + i * 120) % 340); ctx.strokeStyle = '#E3F1FF'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1000 - xo, yy); ctx.lineTo(820 - xo, yy); ctx.moveTo(850 - xo, yy - 28); ctx.lineTo(820 - xo, yy); ctx.lineTo(850 - xo, yy + 28); ctx.stroke(); } ctx.restore(); }
  // 입구 표시
  if (T >= 39.9 && T < 42.1) { const k = eoBack(seg(T, 39.9, 40.4)) * (1 - seg(T, 41.8, 42.1)); ctx.save(); ctx.globalAlpha = k; txt('입구', 250, 1100, 56, '#FFE45E', { sw: 12 }); ctx.beginPath(); ctx.moveTo(250, 1140); ctx.lineTo(250, 1230); ctx.moveTo(212, 1196); ctx.lineTo(250, 1236); ctx.lineTo(288, 1196); ctx.strokeStyle = '#FFE45E'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore(); }
  eaveWater(T);
  jFore('canyon', T, 300); weather19(T, { slant: -0.5, dens: 1.7, tint: 0.42, edge: T < 42.2 ? REX - 420 : REX + 40 }); vignette();
  pin('바람 반대쪽에 입구', '바람 쪽은 막고 등지고 열어요', 780, 640, 250, 1090, T, 39.9, 42.1);
  exclaim(hx, 760, T, 37.5, 38.6, 1.0, '!!');
});

// ── G (44.5–50.5): 하나도 안 새는 지붕 → 콩이는 지붕 위에서 잠들고 → 처진다 ──
defScene('G', 44.5, 50.5, (T, t) => {
  stage19('cycad', T, 300);
  const sag = sagK(T) * 0.95;
  shelter(T, 'right', ALLB, { sag });
  ponchoWall(T, 1);
  const hop = seg(T, 46.0, 46.9), sp = rp(700, RTH + RLIFT + 6, sag), roofPos = [sp[0], sp[1]];
  if (T < 46.0) kongi(600, 1442, 1.0, T, { pose: 'sit', eyes: 'happy', mouth: 'smile', flip: -1, look: [-0.4, 0.2] });
  else if (T < 46.9) { const u = eio(hop); kongi(lerp(600, roofPos[0], u), lerp(1442, roofPos[1], u) - Math.sin(Math.PI * u) * 220, 1.0, T, { pose: 'walk', eyes: 'happy', mouth: 'o', flip: 1, hop: 0, speed: 14, rot: 0.62 * u }); }
  else { kongi(roofPos[0], roofPos[1] + 10, 0.9, T, { pose: 'sleep', eyes: 'closed', mouth: 'none', flip: -1, rot: 0.62 }); zzz(roofPos[0] + 20, roofPos[1] - 80, T); }
  const hx = 245, up = T >= 49.0;
  const o = up ? { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-60, -50], armR: [60, 50], look: [0.7, -0.9], antStiff: 1, sweat: 1, tilt: 3 * Math.sin(T * 12) }
    : (T >= 46.9 ? { eyes: 'closed', mouth: 'smile', open: 0.5, armL: [-45, 40], armR: [45, -40], tilt: -5, cheeks: 0.4, antDroop: 0.6 }
      : { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [150, 176], cheeks: 0.4, antStiff: 1, look: [0.5, -0.4] });
  HR(T, hx, 1440, o);
  eaveWater(T);
  if (T >= 48.0) creakFx(T, 48.0); if (T >= 49.5) creakFx(T, 49.5);
  if (T >= 44.6 && T < 46.5) for (let i = 0; i < 3; i++) { const u = ((T - 44.6) * 1.0 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); jSparkle(200 + i * 110, 950 - u * 60, T, i, 1.2); ctx.restore(); }
  jFore('cycad', T, 300); weather19(T, { tint: 0.4, dens: 1.2 }); vignette();
  exclaim(hx, 600, T, 49.05, 50.3, 1.0, '!?');
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stage19('stream', T, 300);
  HR(T, 600, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, antWave: 0.8 });
  kongi(380, 1442, 1.0, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.8, 0] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 하늘에서 뭔가 ──
defScene('K', 55.5, 60, (T, t) => {
  stage19('valley', T, 300);
  const sag = 0.95;
  shelter(T, 'right', ALLB, { sag, wa: 0.7 }); ponchoWall(T, 1);
  const sp = rp(700, RTH + RLIFT + 6, sag);
  kongi(sp[0], sp[1] + 10, 0.9, T, { pose: 'sleep', eyes: 'closed', mouth: 'none', flip: -1, rot: 0.62 }); zzz(sp[0] + 20, sp[1] - 80, T);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), look = T >= 57.8;
  const hx = 245;
  HR(T, hx, 1440, { eyes: look ? 'wide' : (salute ? 'determined' : 'happy'), mouth: look ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : (look ? [60, 50] : [10, 20]), armL: look ? [-60, -50] : [150, 176], look: look ? [0.8, -0.9] : [0.5, -0.4], antWave: 0.5, cheeks: 0.3, antStiff: look ? 1 : 0, sweat: look ? 1 : 0 });
  if (T >= 57.2) { const u = seg(T, 57.2, 59.6); ptero(lerp(1300, -300, u), 380 - Math.sin(u * Math.PI) * 30, 3.4, T, '#2A3730'); bigShadow(lerp(1300, -300, u), 1430, 360, 50, 0.3 * Math.sin(u * Math.PI)); }
  eaveWater(T);
  jFore('valley', T, 300); weather19(T, { tint: 0.4, dens: 0.7 }); vignette(0.85);
  drawNext(t, 3.3);
});
