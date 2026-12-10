'use strict';
// ───────── 2~5편 공유 도우미 ─────────
const HZ = 860;
function haruHand(x, feet, s, A, side = 1) {
  const hip = feet - FEET_Y * s, sx0 = 76 * side, sy0 = -112, ex = sx0 + Math.sin(A[0] * D2R) * 62, ey = sy0 + Math.cos(A[0] * D2R) * 62;
  return [x + (ex + Math.sin(A[1] * D2R) * 60) * s, hip + (ey + Math.cos(A[1] * D2R) * 60) * s];
}
function solHand(x, feet, s, A, side = 1, sy = 1) {
  const hip = feet - SOL_FEET * s * sy, sx0 = 52 * side, sy0 = -88, ex = sx0 + Math.sin(A[0] * D2R) * 44, ey = sy0 + Math.cos(A[0] * D2R) * 44;
  return [x + (ex + Math.sin(A[1] * D2R) * 42) * s, hip + (ey + Math.cos(A[1] * D2R) * 42) * s * sy];
}
function scrub(T, camX, list) {
  for (const [x, s, dy] of (list || [[120, .5, 24], [330, .38, 12], [960, .46, 26], [1110, .34, 10]])) drawBirch(x - camX * 0.4, HZ + dy, s);
}
function dayStage(T, camX = 300, wb = 0.1) { worldBG(T, HZ, camX, wb); scrub(T, camX); }
function glassesProp(ang0 = 0) { // 손에 쥔 안경 (렌즈 하나가 앞)
  return a => { ctx.save(); ctx.rotate(ang0); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 26); ctx.lineWidth = 6; ctx.strokeStyle = '#16100C'; ctx.stroke(); ell(0, -36, 38, 38); fs('rgba(210,235,255,.55)', 8, '#16100C'); ctx.beginPath(); ctx.moveTo(-20, -52); ctx.lineTo(-8, -64); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ell(-70, -36, 38, 38); fs('rgba(210,235,255,.55)', 8, '#16100C'); ctx.beginPath(); ctx.moveTo(-32, -36); ctx.lineTo(-38, -36); ctx.lineWidth = 8; ctx.strokeStyle = '#16100C'; ctx.stroke(); ctx.restore(); };
}
function stepTracker(T, t, labels, steps, y = 640) {
  const n = labels.length; const w = 300, gap = 18, x0 = 540 - (n * w + (n - 1) * gap) / 2;
  labels.forEach((lb, i) => {
    const st = steps[i], k = eoBack(seg(t, st, st + 0.35)); if (k <= 0) return; const cur = (i === n - 1 || t < steps[i + 1]);
    ctx.save(); ctx.translate(x0 + i * (w + gap) + w / 2, y); ctx.scale(k, k);
    rrect(-w / 2, -40, w, 80, 24); fs(cur ? (EP.accent || HC.orange) : '#3DCB74', 6, OL);
    txt((cur ? '' : '✓ ') + lb, 0, 3, 34, '#fff', { stroke: null }); ctx.restore();
  });
}
function crouchH(x, feet, s, sy, o) { haru(x, feet, s, Object.assign({ sy, sx: 1 + (1 - sy) * 0.25, y: feet - FEET_Y * s * sy }, o)); }
function crouchS(x, feet, s, sy, o) { sol(x, feet, s, Object.assign({ sy, sx: 1 + (1 - sy) * 0.25, y: feet - SOL_FEET * s * sy }, o)); }
function blueFlame(x, y, h, T, a = 1) {
  if (h <= 1) return; ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.lineJoin = 'round';
  const L = [[1.0, '#3E6BFF', 1], [0.78, '#58B6FF', 0], [0.5, '#B8ECFF', 0], [0.26, '#FFFFFF', 0]];
  L.forEach(([k, col, ol], i) => {
    const hh = h * k * (1 + 0.09 * Math.sin(T * 14 + i * 2)), w = h * 0.3 * (0.5 + 0.5 * k), tx = Math.sin(T * 9 + i * 1.3) * h * 0.08;
    ctx.beginPath(); ctx.moveTo(-w, 0); ctx.bezierCurveTo(-w * 1.15, -hh * 0.35, -w * 0.4 + tx * 0.4, -hh * 0.62, tx, -hh);
    ctx.bezierCurveTo(w * 0.3 + tx * 0.4, -hh * 0.6, w * 1.15, -hh * 0.4, w, 0); ctx.quadraticCurveTo(0, h * 0.08, -w, 0); ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); if (ol) { ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); }
  });
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -h * 0.4, 6, 0, -h * 0.4, h * 1.1); g.addColorStop(0, 'rgba(120,190,255,.55)'); g.addColorStop(1, 'rgba(120,190,255,0)'); ctx.fillStyle = g; ctx.fillRect(-h * 1.1, -h * 1.5, h * 2.2, h * 2.2); ctx.restore();
  ctx.restore();
}
function sanitizerProp(spray = 0) {
  return a => { ctx.save(); ctx.rotate(-0.25);
    rrect(-20, -78, 40, 78, 12); fs('#F8FBFF', 6); ctx.fillStyle = '#3AA7F0'; ctx.fillRect(-16, -50, 32, 26);
    rrect(-8, -102, 16, 26, 4); fs('#C9D1DD', 5); ctx.beginPath(); ctx.moveTo(8, -96); ctx.lineTo(34, -96); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke();
    ctx.restore(); };
}
function tinderBundle() { return a => { ctx.save(); ctx.rotate(0.3); drawTinder(0, -10, 0.55, 0, 0); ctx.restore(); }; }
function twigHeld(len = 70, w = 8) { return a => { ctx.save(); ctx.rotate(0.9); drawTwig(0, -8, len, 0, w); ctx.restore(); }; }
function popK(t, t0, d = 0.35) { return eoBack(seg(t, t0, t0 + d)); }
function pitStack(x, y, s, T, k) { // k = {tin, thin, thick, glow}
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  drawStones(0, 0, 1.0);
  if (k.thick > 0) { // 굵은 가지 (뒤에서 앞으로)
    ctx.save(); ctx.translate(0, 0); ctx.scale(k.thick, k.thick);
    drawTwig(-58, -74, 150, -1.0, 22, '#6B4528'); drawTwig(58, -74, 150, 1.0, 22, '#6B4528'); drawTwig(0, -128, 130, 0.05, 20, '#6B4528');
    ctx.restore();
  }
  if (k.thin > 0) {
    ctx.save(); ctx.scale(k.thin, k.thin);
    for (let i = 0; i < 4; i++) { drawTwig(-24 - i * 8, -56, 116, -1.15 - i * 0.06, 10); drawTwig(24 + i * 8, -56, 116, 1.15 + i * 0.06, 10); }
    ctx.restore();
  }
  if (k.tin > 0) { ctx.save(); ctx.scale(k.tin, k.tin); drawTinder(0, -14, 1.0, k.glow || 0, T); ctx.restore(); }
  ctx.restore();
}
function dim(a, col = '0,0,0') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(${col},${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function sparkFall(x0, y0, x1, y1, T, t0, n = 10, seed = 7) {
  const u0 = T - t0; if (u0 < 0 || u0 > 0.6) return; const r = rng(seed);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const d = r() * 0.12, dur = 0.34 + r() * 0.16, u = (u0 - d) / dur; if (u < 0 || u > 1) continue;
    const tx = x1 + (r() - 0.5) * 70, ty = y1 + (r() - 0.5) * 16, mx = (x0 + tx) / 2 + (r() - 0.5) * 80, my = Math.min(y0, ty) - 30 - r() * 50;
    const P = k => [(1 - k) * (1 - k) * x0 + 2 * (1 - k) * k * mx + k * k * tx, (1 - k) * (1 - k) * y0 + 2 * (1 - k) * k * my + k * k * ty];
    const [px, py] = P(u), [qx, qy] = P(Math.max(0, u - 0.12));
    ctx.strokeStyle = `rgba(255,${190 + 60 * r() | 0},80,${1 - u * 0.5})`; ctx.lineWidth = 4.5; ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(px, py); ctx.stroke();
    ctx.fillStyle = `rgba(255,245,200,${1 - u * 0.4})`; ctx.beginPath(); ctx.arc(px, py, 4.5, 0, TAU); ctx.fill();
  }
  ctx.restore();
}

function campFire(x, y, s, T, lvl = 1, glow = 0.55) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  drawStones(0, 0, 1); drawLogs(0, 4, 0.8);
  drawFlame(0, -10, 40 + 190 * lvl, T); drawFlame(-50, -6, 100 * lvl, T + 1.5); drawFlame(54, -6, 90 * lvl, T + 2.7);
  ctx.restore(); fireGlow(x, y - 90 * s, 480 * s, glow * lvl, T); embers(x, y - 90 * s, T, 12, 130 * s, 320 * s * lvl);
}

function splash(x, y, T, t0, n = 16, seed = 5, h = 160) {
  const u = T - t0; if (u < 0 || u > 0.8) return; const r = rng(seed); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 1.8, sp = (0.4 + r() * 0.8) * h, px = x + Math.cos(a) * sp * u * 1.8, py = y + Math.sin(a) * sp * u * 1.8 + 520 * u * u; ell(px, py, 6 * (1 - u * 0.6), 9 * (1 - u * 0.6)); ctx.fillStyle = `rgba(150,215,255,${1 - u / 0.85})`; ctx.fill(); }
  ctx.restore();
}

function shardBurst(x, y, T, t0, n = 14, seed = 3, h = 300) {
  const u = T - t0; if (u < 0 || u > 0.9) return; const r = rng(seed); ctx.save();
  for (let i = 0; i < n; i++) { const a = (r() - 0.5) * TAU, sp = (0.5 + r() * 0.9) * h, px = x + Math.cos(a) * sp * u, py = y + Math.sin(a) * sp * u + 420 * u * u, rot = r() * 6 + u * 12; ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-10, 8); ctx.lineTo(0, -12); ctx.lineTo(12, 6); ctx.closePath(); ctx.globalAlpha = 1 - u / 0.95; fs('#8E96A5', 4); ctx.restore(); }
  ctx.restore();
}

function snowPile(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-90, -70, -20, -66); ctx.quadraticCurveTo(50, -92, 120, 0); ctx.closePath(); fs('#fff', 6, '#9DB4D2'); ctx.strokeStyle = '#D5E3F5'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-70, -22); ctx.quadraticCurveTo(0, -42, 60, -22); ctx.stroke(); ctx.restore(); }
