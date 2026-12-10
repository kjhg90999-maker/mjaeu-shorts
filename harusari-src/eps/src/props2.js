'use strict';
// ───────── 2~5편 새 소품 ─────────
function nightTint(T, o = {}) {
  const n = night(T); if (n <= 0.005) return;
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#222C66'); g.addColorStop(.55, '#33447F'); g.addColorStop(1, '#4A5C9C');
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = n * (o.a || 0.92); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (o.fx != null) { // 불빛 주변은 밝게
    ctx.globalCompositeOperation = 'screen'; const r = o.fr || 520;
    const rg = ctx.createRadialGradient(o.fx, o.fy, 10, o.fx, o.fy, r); const fa = (o.fa == null ? 0.5 : o.fa) * n;
    rg.addColorStop(0, `rgba(255,170,80,${fa})`); rg.addColorStop(.5, `rgba(255,120,50,${fa * 0.42})`); rg.addColorStop(1, 'rgba(255,100,40,0)');
    ctx.globalAlpha = 1; ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  }
  // 별 · 달 (가산)
  ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = clamp(n * 1.2);
  const r = rng(91); for (let i = 0; i < 70; i++) { const x = r() * W, y = r() * 560 + 20, tw = 0.5 + 0.5 * Math.sin(T * (1 + r() * 3) + i); ctx.fillStyle = `rgba(255,250,225,${(0.35 + 0.5 * r()) * tw})`; ctx.beginPath(); ctx.arc(x, y, 1.5 + r() * 2.5, 0, TAU); ctx.fill(); }
  if (o.moon !== false) { const mx = o.mx || 800, my = o.my || 300; const mg = ctx.createRadialGradient(mx, my, 20, mx, my, 240); mg.addColorStop(0, 'rgba(210,225,255,.55)'); mg.addColorStop(1, 'rgba(210,225,255,0)'); ctx.fillStyle = mg; ctx.fillRect(mx - 260, my - 260, 520, 520); ctx.fillStyle = 'rgba(255,252,235,1)'; ctx.beginPath(); ctx.arc(mx, my, 58, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = 'rgba(205,210,225,.5)'; for (const [dx, dy, rr] of [[-16, -10, 11], [14, 16, 8], [18, -20, 6]]) { ctx.beginPath(); ctx.arc(mx + dx, my + dy, rr, 0, TAU); ctx.fill(); } }
  ctx.restore();
}
function fireGlow(x, y, r, a, T) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const k = a * (0.88 + 0.12 * Math.sin(T * 17) * Math.sin(T * 11 + 1));
  const g = ctx.createRadialGradient(x, y, 6, x, y, r); g.addColorStop(0, `rgba(255,170,70,${0.55 * k})`); g.addColorStop(.45, `rgba(255,110,40,${0.22 * k})`); g.addColorStop(1, 'rgba(255,90,30,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore();
}
function drawFlame(x, y, h, T, a = 1) {
  if (h <= 1) return;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.lineJoin = 'round';
  const L = [[1.0, '#FF6A1F', 1], [0.8, '#FF9F2E', 0], [0.55, '#FFD95A', 0], [0.3, '#FFF6C8', 0]];
  L.forEach(([k, col, ol], i) => {
    const hh = h * k * (1 + 0.07 * Math.sin(T * 11 + i * 2)), w = h * 0.34 * (0.5 + 0.5 * k), tx = Math.sin(T * 7 + i * 1.3) * h * 0.07;
    ctx.beginPath(); ctx.moveTo(-w, 0); ctx.bezierCurveTo(-w * 1.15, -hh * 0.35, -w * 0.4 + tx * 0.4, -hh * 0.62, tx, -hh);
    ctx.bezierCurveTo(w * 0.3 + tx * 0.4, -hh * 0.6, w * 1.15, -hh * 0.4, w, 0); ctx.quadraticCurveTo(0, h * 0.08, -w, 0); ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); if (ol) { ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); }
  });
  ctx.restore();
}
function embers(x, y, T, n, spread, h, seed = 3) {
  const r = rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < n; i++) { const sp = 0.5 + r() * 0.7, ph = (T * sp + r()) % 1, ox = (r() - 0.5) * spread, wob = Math.sin(T * 3 + i * 2.1) * 26 * ph; ctx.fillStyle = `rgba(255,${150 + 80 * ph | 0},60,${0.9 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x + ox + wob, y - ph * h, 2 + r() * 3 * (1 - ph), 0, TAU); ctx.fill(); }
  ctx.restore();
}
function drawTwig(x, y, len, ang, w = 12, col = '#7A5230', hi = '#A87C4F') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.lineTo(len / 2, 0); ctx.lineWidth = w + 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = w; ctx.strokeStyle = col; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-len / 2 + 6, -w * 0.18); ctx.lineTo(len / 2 - 10, -w * 0.18); ctx.lineWidth = w * 0.22; ctx.strokeStyle = hi; ctx.stroke();
  if (len > 120) { ctx.beginPath(); ctx.moveTo(len * 0.12, 0); ctx.lineTo(len * 0.28, -w * 1.5); ctx.moveTo(-len * 0.18, 0); ctx.lineTo(-len * 0.3, w * 1.3); ctx.lineWidth = w * 0.4; ctx.strokeStyle = col; ctx.stroke(); }
  ctx.restore();
}
function drawLogs(x, y, s, col = '#6B4528') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (const [dx, a] of [[-40, -0.22], [40, 0.22], [0, 0.0]]) { ctx.save(); ctx.translate(dx, 0); ctx.rotate(a); rrect(-80, -16, 160, 32, 16); fs(col, 6); ctx.fillStyle = '#A97C4E'; ell(78, 0, 8, 14); ctx.fill(); ctx.restore(); }
  ctx.restore();
}
function drawStones(x, y, s, n = 7) {
  const r = rng(5); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < n; i++) { const a = Math.PI * (i / (n - 1)) + Math.PI, px = Math.cos(a) * 118, py = Math.sin(a) * 36 * -1 + 6; ell(px, py, 28 + r() * 8, 18 + r() * 5, 0); fs(i % 2 ? '#8E96A5' : '#A3AAB8', 5.5); }
  ctx.restore();
}
function drawCampfire(x, y, s, T, lvl) { // lvl 0 불씨 · 0.35 작은 불 · 1 큰 불
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  drawStones(0, 0, 1);
  drawLogs(0, 4, 0.8);
  if (lvl > 0.02) { drawFlame(0, -6, 60 + 230 * lvl, T); drawFlame(-46, -4, (40 + 120 * lvl) * (lvl > 0.5 ? 1 : 0), T + 1.7); drawFlame(50, -4, (36 + 110 * lvl) * (lvl > 0.5 ? 1 : 0), T + 3.1); }
  ctx.restore();
  if (lvl > 0.1) embers(x, y - 20 * s, T, 14, 120 * s, 360 * s * (0.4 + lvl * 0.6));
}
function drawBark(x, y, s, ang = 0) { // 자작나무 껍질 말린 조각
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-60, -10); ctx.bezierCurveTo(-40, -42, 40, -42, 62, -8); ctx.bezierCurveTo(48, 22, -48, 22, -60, -10); ctx.closePath(); fs('#F7F2E6', 5.5);
  ctx.strokeStyle = '#3A322C'; ctx.lineWidth = 4; for (const [a, b] of [[-40, -14], [-14, -22], [14, -16], [36, -20], [-26, 6], [8, 8], [34, 2]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(a + 14, b + 2); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-56, -8); ctx.bezierCurveTo(-30, 8, 30, 8, 58, -6); ctx.lineWidth = 4; ctx.strokeStyle = '#D9D0BC'; ctx.stroke();
  ctx.restore();
}
function drawTinder(x, y, s, glow = 0, T = 0) { // 불쏘시개 둥지(깃털 같은 껍질 섬유)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const r = rng(8);
  ell(0, 6, 62, 24); fs('#D9C9A3', 5.5);
  for (let i = 0; i < 16; i++) { const a = r() * TAU, d = r() * 40; ctx.beginPath(); ctx.moveTo(Math.cos(a) * d, Math.sin(a) * d * 0.4); ctx.quadraticCurveTo(Math.cos(a) * (d + 18), -22 - r() * 22, Math.cos(a) * (d + 30), -6 - r() * 24); ctx.lineWidth = 5; ctx.strokeStyle = i % 2 ? '#F2E8CF' : '#C9B78C'; ctx.stroke(); }
  if (glow > 0) { ell(0, -4, 22, 12); ctx.fillStyle = `rgba(255,${120 + 80 * Math.sin(T * 9)},40,${glow})`; ctx.fill(); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(0, -4, 2, 0, -4, 60); g.addColorStop(0, `rgba(255,150,60,${0.8 * glow})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(-70, -70, 140, 140); ctx.restore(); }
  ctx.restore();
}
function drawFlint(x, y, s, ang = 0, kind = 'flint') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-34, 6); ctx.lineTo(-22, -22); ctx.lineTo(8, -30); ctx.lineTo(34, -12); ctx.lineTo(30, 14); ctx.lineTo(-4, 22); ctx.closePath();
  fs(kind === 'flint' ? '#6C6A66' : '#B8934A', 6);
  ctx.fillStyle = kind === 'flint' ? 'rgba(255,255,255,.22)' : 'rgba(255,240,170,.45)'; ctx.beginPath(); ctx.moveTo(-22, -22); ctx.lineTo(8, -30); ctx.lineTo(0, -8); ctx.lineTo(-18, -4); ctx.closePath(); ctx.fill();
  ctx.restore();
}
function sparkBurst(x, y, T, t0, n = 14, seed = 4, len = 130) {
  const u = T - t0; if (u < 0 || u > 0.55) return; const r = rng(seed); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.4, sp = (0.4 + r() * 0.9) * len, k = u * 2.2; const px = x + Math.cos(a) * sp * k, py = y + Math.sin(a) * sp * k + 220 * k * k * 0.35; const qx = x + Math.cos(a) * sp * (k - 0.1), qy = y + Math.sin(a) * sp * (k - 0.1) + 220 * (k - 0.1) ** 2 * 0.35;
    ctx.strokeStyle = `rgba(255,${200 + 55 * r() | 0},90,${1 - u / 0.55})`; ctx.lineWidth = 3.5 * (1 - u / 0.7); ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(px, py); ctx.stroke(); }
  ctx.restore();
}
function drawSunDisc(x, y, r, T) {
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, r * 0.3, x, y, r * 4.2); g.addColorStop(0, 'rgba(255,245,200,.9)'); g.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = g; ctx.fillRect(x - r * 4.2, y - r * 4.2, r * 8.4, r * 8.4); ctx.restore();
  ell(x, y, r, r); ctx.fillStyle = '#FFFBE0'; ctx.fill();
  ctx.save(); ctx.strokeStyle = 'rgba(255,248,210,.85)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = 0; i < 12; i++) { const a = i * TAU / 12 + T * 0.2, r0 = r * 1.35, r1 = r * (1.8 + 0.25 * Math.sin(T * 3 + i)); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); }
  ctx.restore();
}
// ── 개울 (얼음 + 흐르는 물길) ──
function drawStream(yc, h, camX, T, o = {}) {
  const x0 = -W, x1 = 2 * W, pts = [], pts2 = [];
  const off = x => Math.sin(x * 0.0042 + 1) * 34 + Math.sin(x * 0.011) * 12;
  ctx.save();
  ctx.beginPath(); for (let x = x0; x <= x1; x += 40) ctx.lineTo(x, yc - h / 2 + off(x - camX * 0.0)); for (let x = x1; x >= x0; x -= 40) ctx.lineTo(x, yc + h / 2 + off(x) * 0.8); ctx.closePath();
  const g = ctx.createLinearGradient(0, yc - h / 2, 0, yc + h / 2); g.addColorStop(0, '#CDEFFA'); g.addColorStop(1, '#9FD6EC'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#7FB8D2'; ctx.stroke();
  const wc = o.water == null ? 1 : o.water, wh = h * 0.42 * wc;
  if (wc > 0) { ctx.beginPath(); for (let x = x0; x <= x1; x += 30) ctx.lineTo(x, yc - wh / 2 + off(x) + Math.sin(x * 0.02) * 5); for (let x = x1; x >= x0; x -= 30) ctx.lineTo(x, yc + wh / 2 + off(x) * 0.9 + Math.sin(x * 0.017 + 2) * 5); ctx.closePath(); const wg = ctx.createLinearGradient(0, yc - wh / 2, 0, yc + wh / 2); wg.addColorStop(0, '#3E93C9'); wg.addColorStop(1, '#1F6EA6'); ctx.fillStyle = wg; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#17557F'; ctx.stroke();
    ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 26; i++) { const xx = mod(i * 143 - camX + T * 90, 3 * W) - W, yy = yc + Math.sin(i * 1.7) * wh * 0.28 + off(xx); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 46 + (i % 3) * 14, yy + 2); ctx.stroke(); } ctx.restore(); }
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; for (let i = 0; i < 18; i++) { const xx = x0 + i * 170 + 40, yy = yc - h * 0.36 + off(xx); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 40, yy + 14); ctx.lineTo(xx + 66, yy + 6); ctx.stroke(); }
  ctx.restore();
}
function drawStone(x, y, s, o = {}) { // heat 0~1 달군 돌 · wet · crack
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const heat = o.heat || 0;
  ctx.beginPath(); ctx.moveTo(-34, 14); ctx.bezierCurveTo(-42, -10, -22, -30, 4, -30); ctx.bezierCurveTo(32, -30, 44, -6, 36, 14); ctx.quadraticCurveTo(0, 26, -34, 14); ctx.closePath();
  const g = ctx.createLinearGradient(0, -30, 0, 20); g.addColorStop(0, mixc('#A4ABB9', '#FF8A3D', heat)); g.addColorStop(1, mixc('#6D7587', '#E24A1E', heat)); fs(g, 6);
  ctx.fillStyle = `rgba(255,255,255,${0.2 + 0.2 * heat})`; ctx.beginPath(); ctx.ellipse(-10, -16, 14, 6, -0.3, 0, TAU); ctx.fill();
  if (o.wet) { ctx.fillStyle = 'rgba(80,170,230,.4)'; ctx.fill(); for (let i = 0; i < 3; i++) { ell(-16 + i * 18, 20 + ((o.t || 0) * 30 + i * 9) % 18, 3, 5); ctx.fillStyle = '#8FD0F5'; ctx.fill(); } }
  if (o.crack) { ctx.beginPath(); ctx.moveTo(-6, -28); ctx.lineTo(2, -10); ctx.lineTo(-8, 2); ctx.lineTo(4, 16); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke(); }
  ctx.restore();
  if (heat > 0.5) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(x, y, 4, x, y, 70 * s); gg.addColorStop(0, `rgba(255,140,60,${0.5 * heat})`); gg.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = gg; ctx.fillRect(x - 80 * s, y - 80 * s, 160 * s, 160 * s); ctx.restore(); }
}
function steamPuffs(x, y, T, n = 5, h = 220, w = 40, a = 0.7, seed = 2) {
  const r = rng(seed); ctx.save();
  for (let i = 0; i < n; i++) { const ph = (T * 0.55 + r()) % 1, px = x + (r() - 0.5) * w + Math.sin(T * 2 + i * 1.7) * 20 * ph, py = y - ph * h, rad = 20 + ph * 44; const g = ctx.createRadialGradient(px, py, 0, px, py, rad); g.addColorStop(0, `rgba(255,255,255,${a * (1 - ph)})`); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2); }
  ctx.restore();
}
function drawBowl(x, y, s, o = {}) { // 통나무 그릇 + 물
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-96, -20); ctx.bezierCurveTo(-96, 50, -50, 74, 0, 74); ctx.bezierCurveTo(50, 74, 96, 50, 96, -20); ctx.closePath(); fs('#8A5A33', 7);
  ctx.fillStyle = '#A9784B'; ctx.beginPath(); ctx.ellipse(-48, 22, 22, 36, 0.4, 0, TAU); ctx.fill();
  ell(0, -20, 96, 30); fs('#6B4528', 7);
  const w = o.water == null ? 1 : o.water; if (w > 0) { ell(0, -18, 86, 24 * w); const wg = ctx.createLinearGradient(0, -40, 0, 8); wg.addColorStop(0, o.hot ? '#8FD0F2' : '#5FB4E3'); wg.addColorStop(1, '#2E86C1'); ctx.fillStyle = wg; ctx.fill();
    if (o.boil) { for (let i = 0; i < 8; i++) { const ph = (o.t * 1.6 + i * 0.37) % 1, bx = -56 + i * 16 + Math.sin(i * 2.1) * 6; ell(bx, -18 + Math.sin(i) * 6 - ph * 8, 4 + ph * 7, (3 + ph * 5) * 0.8); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 3.5; ctx.stroke(); } } }
  ctx.restore();
}
function drawMicrobe(x, y, s, T, col = '#7ED957', seed = 1) {
  ctx.save(); ctx.translate(x, y + Math.sin(T * 3 + seed) * 6); ctx.rotate(Math.sin(T * 2.3 + seed) * 0.3); ctx.scale(s, s);
  for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + T * 0.4; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 30, Math.sin(a) * 30); ctx.lineTo(Math.cos(a) * 44, Math.sin(a) * 44); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); ell(Math.cos(a) * 46, Math.sin(a) * 46, 6, 6); fs(col, 3.5); }
  ell(0, 0, 34, 31); fs(col, 5.5);
  ell(-11, -4, 8, 10); ctx.fillStyle = '#fff'; ctx.fill(); ell(12, -4, 8, 10); ctx.fill(); ell(-9, -3, 4, 5.5); ctx.fillStyle = OL; ctx.fill(); ell(14, -3, 4, 5.5); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-10, 12); ctx.quadraticCurveTo(0, 22, 10, 12); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-14, -16); ctx.lineTo(-4, -12); ctx.moveTo(15, -16); ctx.lineTo(5, -12); ctx.lineWidth = 4.5; ctx.stroke();
  ctx.restore();
}
// ── 우산 (펼침/접힘) ──
function drawUmbrella(x, y, s, ang = 0, open = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(0, 190); ctx.quadraticCurveTo(0, 226, 34, 226); ctx.lineWidth = 17; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#6B7280'; ctx.stroke();
  const w = 190 * (0.12 + 0.88 * open), hgt = 120 * (0.5 + 0.5 * open);
  ctx.beginPath(); ctx.moveTo(-w, 0); ctx.bezierCurveTo(-w, -hgt * 1.15, w, -hgt * 1.15, w, 0);
  for (let i = 0; i < 4; i++) ctx.quadraticCurveTo(w - (i + 0.5) * w / 2, 26 * open + 4, w - (i + 1) * w / 2, 0); ctx.closePath(); fs('#3E5CA8', 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.28)'; ctx.lineWidth = 5;
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(0, -hgt * 0.86); ctx.quadraticCurveTo(i * w * 0.2, -hgt * 0.4, i * w * 0.32, 8); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.beginPath(); ctx.ellipse(-w * 0.35, -hgt * 0.55, w * 0.2, hgt * 0.14, -0.5, 0, TAU); ctx.fill(); ctx.restore();
  ell(0, -hgt * 0.9 - 4, 9, 11); fs('#C7CDD8', 5);
  ctx.restore();
}
// ── 낙엽 ──
function drawLeaf(x, y, s, ang, col) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-26, 0); ctx.quadraticCurveTo(0, -24, 26, 0); ctx.quadraticCurveTo(0, 22, -26, 0); fs(col, 4);
  ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(60,30,10,.55)'; ctx.stroke(); ctx.restore();
}
const LEAFC = ['#C9792B', '#A8561F', '#D9A441', '#8A4A1E', '#B8651F', '#E0B35A'];
function drawLeafPile(x, y, w, h, seed = 1, amt = 1) {
  if (amt <= 0.02) return; const r = rng(seed); ctx.save();
  ctx.beginPath(); ctx.moveTo(x - w / 2, y + 6); ctx.bezierCurveTo(x - w * 0.42, y - h * 0.6 * amt, x - w * 0.2, y - h * amt, x, y - h * amt); ctx.bezierCurveTo(x + w * 0.22, y - h * amt, x + w * 0.42, y - h * 0.6 * amt, x + w / 2, y + 6); ctx.quadraticCurveTo(x, y + 22, x - w / 2, y + 6); ctx.closePath(); fs('#7E4E26', 7);
  ctx.save(); ctx.clip(); const n = Math.floor(70 * amt + 10);
  for (let i = 0; i < n; i++) { const lx = x + (r() - 0.5) * w * 0.9, ly = y - r() * h * amt * 0.95 + 6; drawLeaf(lx, ly, 0.7 + r() * 0.7, (r() - 0.5) * 3.2, LEAFC[i % LEAFC.length]); }
  ctx.restore(); ctx.beginPath(); ctx.moveTo(x - w / 2, y + 6); ctx.bezierCurveTo(x - w * 0.42, y - h * 0.6 * amt, x - w * 0.2, y - h * amt, x, y - h * amt); ctx.bezierCurveTo(x + w * 0.22, y - h * amt, x + w * 0.42, y - h * 0.6 * amt, x + w / 2, y + 6); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
// ── 나무 ──
function drawPine(x, y, s, snow = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rrect(-18, -130, 36, 140, 6); fs('#5A3C26', 7);
  for (let i = 0; i < 4; i++) { const yy = -120 - i * 120, w = 150 - i * 28; ctx.beginPath(); ctx.moveTo(-w, yy + 70); ctx.lineTo(0, yy - 90); ctx.lineTo(w, yy + 70); ctx.closePath(); fs(i % 2 ? '#2F7A4B' : '#3A8C57', 7);
    if (snow) { ctx.beginPath(); ctx.moveTo(-w * 0.55, yy - 2); ctx.quadraticCurveTo(-w * 0.3, yy - 18, 0, yy - 90); ctx.quadraticCurveTo(w * 0.3, yy - 18, w * 0.55, yy - 2); ctx.quadraticCurveTo(0, yy - 22, -w * 0.55, yy - 2); ctx.fillStyle = '#F4F8FC'; ctx.fill(); } }
  ctx.restore();
}
function drawBirch(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  rrect(-17, -420, 34, 430, 12); fs('#F4EFE4', 7);
  ctx.fillStyle = '#3B332D'; for (const [yy, ww] of [[-60, 18], [-130, 22], [-200, 14], [-270, 20], [-340, 12]]) { rrect(-17 + (yy % 3), yy, ww, 8, 3); ctx.fill(); rrect(17 - ww * 0.6, yy - 24, ww * 0.6, 7, 3); ctx.fill(); }
  ctx.strokeStyle = OL; ctx.lineWidth = 8; for (const [a, b, c, d] of [[0, -330, -70, -420], [0, -280, 80, -380], [0, -380, 30, -470]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); } ctx.strokeStyle = '#E8E1D2'; ctx.lineWidth = 4; for (const [a, b, c, d] of [[0, -330, -70, -420], [0, -280, 80, -380], [0, -380, 30, -470]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
  ctx.restore();
}
// ── 늑대 (실루엣) ──
function drawWolf(x, y, s, howl, T, col = '#222742') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const hy = -howl * 22;
  ctx.beginPath(); ctx.moveTo(-110, 0); ctx.bezierCurveTo(-120, -50, -70, -96, -10, -100); ctx.lineTo(24, -108); // 등 → 목
  ctx.bezierCurveTo(40, -136 - hy, 54, -176 - howl * 40, 78 + howl * 20, -214 - howl * 56); // 목 → 주둥이 끝(위로)
  ctx.lineTo(70 + howl * 18, -194 - howl * 52); ctx.lineTo(58 + howl * 8, -182 - howl * 30); ctx.lineTo(44, -150); // 턱
  ctx.bezierCurveTo(48, -110, 56, -70, 54, 0); ctx.lineTo(24, 0); ctx.lineTo(12, -30); ctx.lineTo(-24, 0); ctx.lineTo(-70, 0); ctx.closePath(); // 가슴 → 다리
  ctx.fillStyle = col; ctx.fill();
  // 꼬리
  ctx.beginPath(); ctx.moveTo(-108, -26); ctx.bezierCurveTo(-170, -50, -190, -4, -176, 8); ctx.bezierCurveTo(-150, -8, -128, 0, -104, 0); ctx.closePath(); ctx.fill();
  // 귀
  ctx.beginPath(); ctx.moveTo(30 + howl * 4, -178 - howl * 36); ctx.lineTo(26 + howl * 4, -214 - howl * 40); ctx.lineTo(48 + howl * 4, -186 - howl * 40); ctx.closePath(); ctx.fill();
  // 달빛 윤곽
  ctx.strokeStyle = 'rgba(190,210,255,.55)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-100, -34); ctx.bezierCurveTo(-90, -80, -50, -96, -10, -98); ctx.lineTo(22, -106); ctx.stroke();
  if (howl > 0.5) { ctx.globalAlpha = 0.8; ctx.strokeStyle = 'rgba(235,245,255,.85)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (T * 1.1 + i * 0.33) % 1; ctx.beginPath(); ctx.arc(96 + howl * 20, -226 - howl * 56, 30 + ph * 90, -1.3, -0.3); ctx.globalAlpha = 0.8 * (1 - ph); ctx.stroke(); } }
  ctx.restore();
}
// ── 돌 깨기 ──
function drawNodule(x, y, s, ang = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-50, 10); ctx.bezierCurveTo(-62, -26, -30, -52, 6, -50); ctx.bezierCurveTo(46, -50, 66, -16, 52, 16); ctx.quadraticCurveTo(0, 36, -50, 10); ctx.closePath(); fs('#7A746A', 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = '#B7AE9C'; ctx.beginPath(); ctx.ellipse(-4, 4, 42, 20, 0, Math.PI, 0); ctx.fill(); ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.ellipse(-18, -26, 20, 9, -0.4, 0, TAU); ctx.fill();
  if (o.flaked) { ctx.fillStyle = '#4C4A52'; ctx.beginPath(); ctx.moveTo(8, -50); ctx.lineTo(60, -20); ctx.lineTo(40, 8); ctx.lineTo(0, -10); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(8, -50); ctx.lineTo(0, -10); ctx.lineTo(40, 8); ctx.stroke(); }
  ctx.restore(); ctx.beginPath(); ctx.moveTo(-50, 10); ctx.bezierCurveTo(-62, -26, -30, -52, 6, -50); ctx.bezierCurveTo(46, -50, 66, -16, 52, 16); ctx.quadraticCurveTo(0, 36, -50, 10); ctx.closePath(); fs(null, 7);
  ctx.restore();
}
function drawHammerStone(x, y, s, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ell(0, 0, 38, 32); fs('#8A8F9B', 7); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.beginPath(); ctx.ellipse(-12, -12, 14, 8, -0.5, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(40,40,60,.35)'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(8, 4); ctx.lineTo(18, 14); ctx.stroke(); ctx.restore();
}
function drawFlake(x, y, s, ang = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-22, 8); ctx.quadraticCurveTo(-8, -22, 26, -8); ctx.lineTo(20, 8); ctx.closePath(); fs(o.col || '#5A5964', 4.5);
  ctx.beginPath(); ctx.moveTo(-20, 7); ctx.quadraticCurveTo(-6, -19, 24, -8); ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke(); ctx.restore();
}
function drawBlade(x, y, s, ang = 0, o = {}) { // 돌날(칼)
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-74, 10); ctx.quadraticCurveTo(-20, -34, 82, -4); ctx.quadraticCurveTo(10, 16, -74, 10); ctx.closePath(); fs(o.col || '#4E4C57', 6);
  ctx.beginPath(); ctx.moveTo(-66, 8); ctx.quadraticCurveTo(-12, -28, 76, -4); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.stroke();
  ctx.fillStyle = '#8B5A33'; ctx.fillRect(-92, 0, 24, 16); rrect(-96, -1, 30, 18, 6); fs('#8B5A33', 5); ctx.restore();
}
function drawHide(x, y, w, h, seed = 3) { // 털가죽
  ctx.save(); ctx.translate(x, y); ctx.beginPath(); const r = rng(seed), n = 18;
  for (let i = 0; i <= n; i++) { const a = i / n * TAU, rr = 1 + (i % 2 ? 0.1 : -0.04) + (r() - 0.5) * 0.06; ctx.lineTo(Math.cos(a) * w / 2 * rr, Math.sin(a) * h / 2 * rr); } ctx.closePath(); fs('#9A6A3A', 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(70,40,20,.5)'; ctx.lineWidth = 4; for (let i = 0; i < 26; i++) { const px = (r() - 0.5) * w * 0.85, py = (r() - 0.5) * h * 0.8; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 14, py + 8); ctx.stroke(); } ctx.fillStyle = 'rgba(255,230,180,.25)'; ctx.beginPath(); ctx.ellipse(-w * 0.12, -h * 0.12, w * 0.28, h * 0.2, 0, 0, TAU); ctx.fill(); ctx.restore();
  ctx.restore();
}
function drawOfficeScissors(x, y, s, ang = 0, open = 0.25, broke = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round';
  for (const sd of [-1, 1]) { ctx.save(); ctx.rotate(sd * open); ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(-12 * sd * 0 - 10, -130); ctx.lineTo(0, -140); ctx.lineTo(8, 0); ctx.closePath(); fs(sd < 0 ? '#D5DAE2' : '#B8BFCA', 5.5);
    if (broke && sd > 0) { ctx.fillStyle = '#EAF0F8'; ctx.beginPath(); ctx.moveTo(-10, -130); ctx.lineTo(-2, -112); ctx.lineTo(4, -134); ctx.lineTo(0, -140); ctx.closePath(); ctx.fill(); }
    ell(sd * 17, 44, 22, 28); fs('#F26B21', 6); ell(sd * 17, 44, 9, 15); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  ell(0, 0, 8, 8); fs('#6B7280', 4); ctx.restore();
}
function drawSnowCube(x, y, s) { // 눈 두부
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-44, -10); ctx.lineTo(0, -34); ctx.lineTo(48, -10); ctx.lineTo(48, 34); ctx.lineTo(0, 52); ctx.lineTo(-44, 34); ctx.closePath(); fs('#F8FBFF', 6);
  ctx.beginPath(); ctx.moveTo(-44, -10); ctx.lineTo(0, 12); ctx.lineTo(48, -10); ctx.moveTo(0, 12); ctx.lineTo(0, 52); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
  ctx.fillStyle = 'rgba(160,190,225,.45)'; ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(48, -10); ctx.lineTo(48, 34); ctx.lineTo(0, 52); ctx.closePath(); ctx.fill(); ctx.restore();
}
function drawStickBundle(x, y, s, ang, n = 5) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); for (let i = 0; i < n; i++) drawTwig(0, (i - n / 2) * 8, 120 + i * 9, (i - n / 2) * 0.06, 10, i % 2 ? '#7A5230' : '#8B6038'); ctx.restore();
}
function drawGrass(x, y, s, T = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 8, 0); ctx.quadraticCurveTo(i * 12 + Math.sin(T * 2 + i) * 6, -34, i * 18 + Math.sin(T * 2 + i) * 10, -66 + Math.abs(i) * 6); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4.5; ctx.strokeStyle = i % 2 ? '#B8A26B' : '#CDB87E'; ctx.stroke(); } ctx.restore();
}
