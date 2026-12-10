'use strict';
// ───────── 소품 & 공통 도우미 ─────────
function camBegin(z, px, py, cx = 540, cy = 960, rot = 0, sh = [0, 0]) {
  ctx.save(); ctx.translate(cx + sh[0], cy + sh[1]); ctx.scale(z, z); ctx.rotate(rot); ctx.translate(-px, -py);
}
function camEnd() { ctx.restore(); }
function worldBG(T, hz, camX = 0, wb = 0.85) {
  drawSky(T, hz, camX); drawMountainsAt(T, hz, camX); drawGround(T, hz, camX); whiteout(blizz(T) * wb);
}
function haru(x, feet, s, o) { drawHaru(Object.assign({ x, y: feet - FEET_Y * s, s }, o)); }
function runLegs(ph, amp, bend) {
  const a = Math.sin(ph) * amp, b = -Math.sin(ph) * amp;
  const kl = Math.max(0, Math.cos(ph)) * bend, kr = Math.max(0, -Math.cos(ph)) * bend;
  return { legL: [a, a - kl], legR: [b, b - kr] };
}
function flash(T, t0, dur = 0.14, a = 0.85, col = '#fff') {
  if (T < t0 || T > t0 + dur) return;
  ctx.save(); ctx.globalAlpha = a * (1 - (T - t0) / dur); ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore();
}

// ── 바위 ──
function drawRock(x, y, w, h, seed = 1, o = {}) {
  if (!o.sub) drawRock(x - w * 0.62, y + 4, w * 0.42, h * 0.5, seed + 5, { sub: true, c0: o.c0, c1: o.c1 });
  const r = rng(seed), n = 16, pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([x - w / 2 + t * w, y - h * Math.pow(Math.sin(Math.PI * t), 0.55) * (0.9 + 0.1 * r())]); }
  const body = () => { ctx.beginPath(); ctx.moveTo(x - w / 2 - 6, y + 6); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(x + w / 2 + 6, y + 6); ctx.closePath(); };
  groundShadow(x + w * 0.1, y + 8, w * 0.62, 0.22);
  body(); const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, o.c0 || '#9AA6B8'); g.addColorStop(1, o.c1 || '#5E6A80'); fs(g, 7);
  ctx.save(); body(); ctx.clip();
  // 면 분할
  ctx.fillStyle = 'rgba(30,40,60,.22)'; ctx.beginPath(); ctx.moveTo(x + w * 0.05, y - h * 0.95); ctx.lineTo(x + w * 0.5, y); ctx.lineTo(x + w * 0.1, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.beginPath(); ctx.moveTo(x - w * 0.4, y - h * 0.3); ctx.lineTo(x - w * 0.05, y - h * 0.9); ctx.lineTo(x - w * 0.1, y - h * 0.2); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(30,40,60,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x + w * 0.05, y - h * 0.95); ctx.lineTo(x + w * 0.1, y); ctx.moveTo(x - w * 0.25, y - h * 0.55); ctx.lineTo(x - w * 0.05, y - h * 0.2); ctx.stroke();
  // 위쪽 눈
  ctx.strokeStyle = '#F4F8FC'; ctx.lineWidth = h * 0.24; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); pts.slice(1, -1).forEach((p, i) => i ? ctx.lineTo(p[0], p[1] - 4) : ctx.moveTo(p[0], p[1] - 4)); ctx.stroke();
  ctx.restore();
  body(); fs(null, 7);
}
// ── 엘리베이터 ──
function elevBack(o) {
  const T = o.T || 0;
  groundShadow(590, 1348, 400, .32);
  ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(810, 520); ctx.lineTo(872, 486); ctx.lineTo(872, 1306); ctx.lineTo(810, 1340); ctx.closePath(); fs('#8590A0', 7);
  ctx.beginPath(); ctx.moveTo(270, 520); ctx.lineTo(332, 486); ctx.lineTo(872, 486); ctx.lineTo(810, 520); ctx.closePath(); fs('#D8E0E8', 7);
  // 지붕 위 눈
  ctx.beginPath(); ctx.moveTo(262, 520); ctx.quadraticCurveTo(268, 482, 330, 478); ctx.quadraticCurveTo(520, 462, 700, 470); ctx.quadraticCurveTo(840, 466, 878, 480); ctx.quadraticCurveTo(870, 496, 812, 522); ctx.closePath(); fs('#F4F8FC', 6);
  // 앞면
  rrect(270, 520, 540, 820, 8);
  const g = ctx.createLinearGradient(270, 0, 810, 0); g.addColorStop(0, '#C3CDD8'); g.addColorStop(.5, '#B2BDCA'); g.addColorStop(1, '#9FAAB8'); fs(g, 7);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(292, 540); ctx.lineTo(292, 1320); ctx.stroke();
  // 층 표시
  rrect(440, 556, 200, 62, 12); fs('#17151A', 6);
  if (o.ind) { ctx.shadowColor = '#FF8A2B'; ctx.shadowBlur = 24; txt('1', 540, 590, 50, '#FF9A3D', { stroke: null }); ctx.shadowBlur = 0; txt('▼', 592, 590, 26, '#FF9A3D', { stroke: null }); }
  // 호출 버튼
  rrect(754, 1090, 42, 112, 10); fs('#5E6877', 5);
  ctx.beginPath(); ctx.moveTo(775, 1114); ctx.lineTo(764, 1134); ctx.lineTo(786, 1134); ctx.closePath(); ctx.fillStyle = '#FFE08A'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(775, 1178); ctx.lineTo(764, 1158); ctx.lineTo(786, 1158); ctx.closePath(); ctx.fillStyle = '#9AA3B0'; ctx.fill();
  // 문 개구부 / 내부
  const open = o.open || 0;
  ctx.fillStyle = '#2A2830'; ctx.fillRect(340, 640, 400, 700);
  if (open > 0.001) {
    ctx.save(); ctx.beginPath(); ctx.rect(340, 640, 400, 700); ctx.clip();
    const w = ctx.createLinearGradient(0, 640, 0, 1340); w.addColorStop(0, '#FFF6DC'); w.addColorStop(1, '#E7CF9F'); ctx.fillStyle = w; ctx.fillRect(340, 640, 400, 700);
    ctx.fillStyle = 'rgba(120,80,30,.16)'; ctx.fillRect(340, 640, 36, 700); ctx.fillRect(704, 640, 36, 700);
    ctx.fillStyle = '#FFFBEA'; ctx.fillRect(340, 640, 400, 26);
    const lg = ctx.createLinearGradient(0, 666, 0, 760); lg.addColorStop(0, 'rgba(255,250,220,.9)'); lg.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = lg; ctx.fillRect(340, 666, 400, 100);
    rrect(340, 1000, 400, 22, 8); fs('#CDD5DE', 5); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(350, 1004, 380, 5);
    ctx.fillStyle = '#7A7F8A'; ctx.fillRect(340, 1290, 400, 50); ctx.fillStyle = 'rgba(255,255,255,.12)'; ctx.fillRect(340, 1290, 400, 8);
    ctx.restore();
    // 문틈 빛 번짐
    const sp = ctx.createRadialGradient(540, 1380, 20, 540, 1380, 420); sp.addColorStop(0, `rgba(255,226,150,${0.55 * open})`); sp.addColorStop(1, 'rgba(255,226,150,0)');
    ctx.save(); ctx.translate(0, 1380); ctx.scale(1, 0.32); ctx.translate(0, -1380); ctx.fillStyle = sp; ctx.fillRect(100, 1000, 880, 800); ctx.restore();
  }
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 7; ctx.strokeRect(340, 640, 400, 700);
}
function elevDoors(o) {
  const open = o.open || 0;
  ctx.save(); ctx.beginPath(); ctx.rect(340, 640, 400, 700); ctx.clip();
  const pan = (x0) => {
    rrect(x0, 640, 200, 700, 0); const g = ctx.createLinearGradient(x0, 0, x0 + 200, 0); g.addColorStop(0, '#CBD4DE'); g.addColorStop(.5, '#E6EBF1'); g.addColorStop(1, '#BFC9D5'); fs(g, 7);
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 + 40, 660, 18, 660); ctx.fillRect(x0 + 90, 660, 6, 660);
  };
  pan(340 - open * 200); pan(540 + open * 200);
  ctx.restore();
}
// ── 빙판 ──
function drawIce(x, y, w, h) {
  ctx.save(); ctx.translate(x, y);
  ell(0, 0, w / 2 + 10, h / 2 + 5); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill();
  ell(0, 0, w / 2, h / 2); const g = ctx.createLinearGradient(0, -h / 2, 0, h / 2); g.addColorStop(0, '#9FE3F5'); g.addColorStop(1, '#4FB5DB'); fs(g, 5, '#2C86B0');
  ctx.save(); ell(0, 0, w / 2, h / 2); ctx.clip();
  ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-w * 0.32 + i * w * .17, -h * 0.25); ctx.lineTo(-w * 0.22 + i * w * .17, -h * 0.05); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(30,110,160,.35)'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(-w * .3, h * .1); ctx.lineTo(-w * .1, h * .22); ctx.lineTo(w * .05, h * .08); ctx.lineTo(w * .26, h * .2); ctx.stroke();
  ctx.restore(); ctx.restore();
}
// ── 눈 더미 ──
function drawMound(x, y, w, h, o = {}) {
  const wob = o.wob || 0;
  ctx.beginPath(); ctx.moveTo(x - w / 2, y + 6);
  ctx.bezierCurveTo(x - w * 0.46, y - h * 0.45, x - w * 0.22, y - h * (1 + wob * .06), x, y - h * (1.02 + wob * .05));
  ctx.bezierCurveTo(x + w * 0.24, y - h * 0.98, x + w * 0.44, y - h * 0.5, x + w / 2, y + 6);
  ctx.quadraticCurveTo(x, y + 26, x - w / 2, y + 6); ctx.closePath();
  const g = ctx.createLinearGradient(0, y - h, 0, y + 20); g.addColorStop(0, '#FFFFFF'); g.addColorStop(1, '#D3E0EE'); fs(g, 6.5, '#8EA3BD');
  ctx.strokeStyle = 'rgba(160,185,215,.7)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - w * .3, y - h * .3); ctx.quadraticCurveTo(x - w * .1, y - h * .5, x + w * .05, y - h * .35); ctx.stroke();
}
// ── 연기 (티저) ──
function drawSmoke(x, y, T, a = 1, sc = 1) {
  ctx.save(); ctx.globalAlpha = a;
  const gl = ctx.createRadialGradient(x, y, 2, x, y, 70 * sc); gl.addColorStop(0, `rgba(255,170,70,${0.85 + 0.15 * Math.sin(T * 13)})`); gl.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = gl; ctx.fillRect(x - 90 * sc, y - 90 * sc, 180 * sc, 180 * sc);
  const N = 64, r = rng(12);
  for (let i = N - 1; i >= 0; i--) {
    const u = i / (N - 1), j = (r() - .5);
    const px = x + (Math.sin(T * 1.2 + u * 5.5) * 16 * u + u * u * 90 + j * 6) * sc, py = y - u * 360 * sc;
    const rad = (5 + u * u * 34 + u * 10) * sc;
    const g = ctx.createRadialGradient(px, py, 0, px, py, rad); const al = 0.6 * Math.pow(1 - u, 0.9);
    g.addColorStop(0, `rgba(74,68,78,${al})`); g.addColorStop(1, 'rgba(74,68,78,0)');
    ctx.fillStyle = g; ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2);
  }
  ctx.restore();
}
// ── 별 / 반짝임 ──
function sparkle(x, y, r, T, col = '#fff') {
  const k = 0.6 + 0.4 * Math.sin(T * 6 + x); ctx.save(); ctx.translate(x, y); ctx.rotate(Math.PI / 4 * 0); ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, -r * k); ctx.quadraticCurveTo(r * .12, -r * .12, r * k, 0); ctx.quadraticCurveTo(r * .12, r * .12, 0, r * k); ctx.quadraticCurveTo(-r * .12, r * .12, -r * k, 0); ctx.quadraticCurveTo(-r * .12, -r * .12, 0, -r * k); ctx.fill(); ctx.restore();
}
function dizzyStars(x, y, rx, ry, T, n = 4, r = 22) {
  for (let i = 0; i < n; i++) { const a = T * 5 + i * TAU / n; const sx = x + Math.cos(a) * rx, sy = y + Math.sin(a) * ry; ctx.save(); ctx.translate(sx, sy); ctx.rotate(a); ctx.beginPath(); for (let k = 0; k < 10; k++) { const rr = k % 2 ? r * .45 : r; const an = -Math.PI / 2 + k * Math.PI / 5; ctx.lineTo(Math.cos(an) * rr, Math.sin(an) * rr); } ctx.closePath(); fs('#FFD23F', 4); ctx.restore(); }
}
// ── 입김 ──
function breath(x, y, T, period = 2.6, size = 1, dir = 1, strength = 1) {
  const ph = (T / period) % 1; if (ph > 0.7) return; const u = ph / 0.7;
  ctx.save(); for (let i = 0; i < 5; i++) { const k = u - i * 0.07; if (k < 0) continue; ell(x + dir * (k * 110 + i * 4) * size, y - k * 50 * size + Math.sin(i + T * 3) * 4, (14 + k * 36) * size, (11 + k * 28) * size); ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - k) * strength})`; ctx.fill(); }
  ctx.restore();
}

// ── 무리 ──
const HERD = [
  { x0: 150, dy: 45, s: .26, v: 22, fog: .62, ph: 0.0 }, { x0: 430, dy: 36, s: .22, v: 18, fog: .66, ph: .3 }, { x0: 780, dy: 56, s: .28, v: 24, fog: .6, ph: .6 },
  { x0: -100, dy: 160, s: .46, v: 44, fog: .34, ph: .1 }, { x0: 560, dy: 175, s: .5, v: 48, fog: .3, ph: .5 },
];
function herd(T, camX, hz, o = {}) {
  const b = blizz(T), list = (o.list || HERD);
  for (const h of list) {
    const par = h.near ? 1 : (h.dy < 110 ? 0.35 : 0.65);
    const x = h.x0 + h.v * T - camX * par;
    if (x < -420 || x > W + 420) continue;
    const fog = clamp(h.fog * (o.fogMul != null ? o.fogMul : 1) + b * 0.3 * (h.near ? 0.3 : 1), 0, 0.9);
    const stand = o.stand ? 1 : 0;
    drawMammoth({ x, y: hz + h.dy, s: h.s, flip: 1, t: T, walk: stand ? 0 : T * 0.45 * (h.calf ? 1.6 : 1) + h.ph, wind: windStr(T) * 0.6, fog, calf: h.calf, tusk: h.tusk != null ? h.tusk : 1, headDown: stand ? 1 : 0, blink: 0, snow: 1, shadow: true });
  }
}
