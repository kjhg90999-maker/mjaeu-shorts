'use strict';
// ───────── 통산 23편~ 공통 도우미 (쥬라기 DAY 11~12 · 시즌 3 공용) ─────────
function stageJ(kind, T, camX = 300, o = {}, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage(kind, T, camX, o); }
function nc(T, fn) { const n = night(T); if (n < 0.05) { fn(); return; } ctx.save(); ctx.filter = `brightness(${1 - 0.3 * n}) saturate(${1 - 0.15 * n})`; fn(); ctx.restore(); }
function kongiAt(x, feet, s, T, o) { nc(T, () => kongi(x, feet, s, T, o)); }
function haruAt(T, x, feet, o) { nc(T, () => HR(T, x, feet, o)); }
function sparkleBurst(x, y, T, t0, n = 8) { const u = T - t0; if (u < 0 || u > 0.9) return; ctx.save(); ctx.globalAlpha = 1 - u / 0.9; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 40 + u * 120; jSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r, i + 1.57, 0, 1.5); } ctx.restore(); }
function inset(x, y, w, h, T, t0, t1, draw, bg = '#FFFDF4') {
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.35)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha = clamp(k);
  rrect(-w / 2, -h / 2, w, h, 30); fs(bg, 8);
  ctx.save(); rrect(-w / 2, -h / 2, w, h, 30); ctx.clip(); ctx.translate(-w / 2, -h / 2); draw(w, h, T); ctx.restore();
  ctx.restore();
}
function sunDisc(x, y, T) { ctx.save(); const g = ctx.createRadialGradient(x, y, 20, x, y, 190); g.addColorStop(0, 'rgba(255,246,200,.85)'); g.addColorStop(1, 'rgba(255,246,200,0)'); ctx.fillStyle = g; ctx.fillRect(x - 200, y - 200, 400, 400); ctx.strokeStyle = 'rgba(255,225,120,.75)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { const a = i / 10 * TAU + T * 0.25, r0 = 62, r1 = 62 + 18 + 8 * Math.sin(T * 3 + i * 1.7); ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r0, y + Math.sin(a) * r0); ctx.lineTo(x + Math.cos(a) * r1, y + Math.sin(a) * r1); ctx.stroke(); } ell(x, y, 46, 46); ctx.fillStyle = '#FFE680'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = '#E8A92A'; ctx.stroke(); ell(x - 12, y - 12, 12, 12); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); ctx.restore(); }
function shoeProp(a) { ctx.save(); ctx.translate(0, -34); ctx.scale(1.45, 1.45); drawShoe(0, 0, 1, -0.35, 0, 0); ctx.restore(); }

// ── 양말 / 물티슈 (손에 쥐는 소품 · 바닥 소품) ──
function sockShape(wet = 0, stripes = true) { // 중심 (0,0), 길이 약 120
  ctx.beginPath(); ctx.moveTo(-22, -62); ctx.lineTo(18, -62); ctx.lineTo(18, 8); ctx.quadraticCurveTo(18, 22, 42, 28); ctx.quadraticCurveTo(62, 36, 54, 56); ctx.lineTo(-22, 56); ctx.closePath();
  fs(wet ? '#D9DCE2' : '#F7F7F2', 6);
  if (wet) { ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(90,120,160,.28)'; ctx.fillRect(-30, -20, 100, 90); ctx.restore(); ctx.beginPath(); ctx.moveTo(-22, -62); ctx.lineTo(18, -62); ctx.lineTo(18, 8); ctx.quadraticCurveTo(18, 22, 42, 28); ctx.quadraticCurveTo(62, 36, 54, 56); ctx.lineTo(-22, 56); ctx.closePath(); fs(null, 6); }
  else if (stripes) { ctx.save(); ctx.beginPath(); ctx.moveTo(-22, -62); ctx.lineTo(18, -62); ctx.lineTo(18, -40); ctx.lineTo(-22, -40); ctx.closePath(); ctx.fillStyle = '#EA4A3D'; ctx.fill(); ctx.beginPath(); ctx.moveTo(-22, -34); ctx.lineTo(18, -34); ctx.lineTo(18, -24); ctx.lineTo(-22, -24); ctx.closePath(); ctx.fillStyle = '#6FA8DC'; ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.moveTo(-22, -62); ctx.lineTo(18, -62); ctx.lineTo(18, 8); ctx.quadraticCurveTo(18, 22, 42, 28); ctx.quadraticCurveTo(62, 36, 54, 56); ctx.lineTo(-22, 56); ctx.closePath(); fs(null, 6); }
}
function sockProp(wet = 0, T = 0) { return a => { ctx.save(); ctx.translate(0, -40); ctx.rotate(wet ? 0.35 : -0.25); ctx.scale(0.9, 0.9); sockShape(wet); ctx.restore(); if (wet) drops(0, -10, T, 3, 70); }; }
function drops(x, y, T, n = 3, h = 80) { ctx.save(); for (let i = 0; i < n; i++) { const u = (T * 1.5 + i / n) % 1; ell(x + (i - n / 2) * 14, y + u * h, 5.5, 8.5); fs('#9FD9FF', 3, '#fff'); } ctx.restore(); }
function wipeShape() { rrect(-30, -34, 60, 70, 10); fs('#F3F7FB', 6); ctx.fillStyle = '#4BA8E8'; ctx.fillRect(-26, -8, 52, 20); rrect(-17, -44, 34, 16, 6); fs('#4BA8E8', 5); }
function wipeProp(a) { ctx.save(); ctx.translate(0, -30); ctx.rotate(-0.2); ctx.scale(0.95, 0.95); wipeShape(); ctx.restore(); }

// ── 발 (위에서 본 모습 · 발끝이 위) ──
function footTop(cx, cy, s, o = {}) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); if (o.rot) ctx.rotate(o.rot); ctx.lineJoin = 'round';
  // 발 윤곽
  const body = () => { ctx.beginPath(); ctx.moveTo(-40, -90); ctx.bezierCurveTo(-62, -40, -58, 40, -40, 100); ctx.bezierCurveTo(-30, 138, 30, 138, 40, 100); ctx.bezierCurveTo(54, 40, 60, -40, 44, -92); ctx.bezierCurveTo(30, -112, -22, -112, -40, -90); ctx.closePath(); };
  body(); fs('#F2C9A5', 7);
  ctx.save(); body(); ctx.clip(); const g = ctx.createLinearGradient(-60, 0, 60, 0); g.addColorStop(0, 'rgba(255,255,255,.2)'); g.addColorStop(1, 'rgba(180,110,70,.22)'); ctx.fillStyle = g; ctx.fillRect(-70, -120, 140, 270); ctx.restore();
  // 발가락
  for (const [tx, ty, r] of [[-36, -104, 19], [-10, -124, 15], [14, -126, 14], [34, -116, 12], [50, -98, 10]]) { ell(tx, ty, r, r * 1.05); fs('#F2C9A5', 5); }
  body(); fs(null, 7);
  // 물집
  const b = o.blister == null ? 0 : o.blister;
  if (b > 0) {
    const g2 = ctx.createRadialGradient(24, 86, 4, 24, 86, 74); g2.addColorStop(0, `rgba(235,80,70,${0.5 * b})`); g2.addColorStop(1, 'rgba(235,80,70,0)'); ctx.fillStyle = g2; ctx.fillRect(-40, 20, 130, 150);
    ctx.save(); ctx.translate(24, 88); ctx.scale(b, b);
    if (o.burst) { ell(0, 0, 28, 34); fs('#E86A62', 5, '#A8322D'); ell(0, 2, 15, 20); ctx.fillStyle = '#C94843'; ctx.fill(); }
    else { ell(0, 0, 26, 32); fs('rgba(214,236,255,.85)', 5, '#C4605A'); ell(-8, -10, 7, 11, -0.4); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); }
    ctx.restore();
  }
  ctx.restore();
}
function sockOn(cx, cy, s, o = {}) { // 발 위에 신은 양말 (위에서 본 모습)
  ctx.save(); ctx.translate(cx, cy + (o.dy || 0)); ctx.scale(s, s); ctx.lineJoin = 'round';
  const body = () => { ctx.beginPath(); ctx.moveTo(-44, -96); ctx.bezierCurveTo(-68, -40, -64, 50, -46, 108); ctx.bezierCurveTo(-34, 146, 34, 146, 46, 108); ctx.bezierCurveTo(60, 50, 66, -40, 50, -98); ctx.bezierCurveTo(34, -120, -26, -120, -44, -96); ctx.closePath(); };
  body(); fs(o.wet ? '#D6D9DF' : '#F7F7F2', 7);
  if (o.wet) { ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(80,115,160,.3)'; ctx.fillRect(-80, -40, 160, 200); ctx.restore(); body(); fs(null, 7); }
  else { ctx.save(); body(); ctx.clip(); ctx.fillStyle = '#EA4A3D'; ctx.fillRect(-80, 96, 160, 16); ctx.fillStyle = '#6FA8DC'; ctx.fillRect(-80, 118, 160, 10); ctx.restore(); body(); fs(null, 7); }
  // 발가락 윤곽 + 발목
  ctx.strokeStyle = o.wet ? 'rgba(70,95,135,.55)' : 'rgba(120,125,135,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (const [tx, ty, r] of [[-36, -88, 17], [-10, -106, 14], [14, -108, 13], [34, -98, 11]]) { ctx.beginPath(); ctx.arc(tx, ty + 6, r, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  ctx.restore();
}
function germ(x, y, s, T, o = {}) {
  ctx.save(); ctx.translate(x + Math.sin(T * 4 + (o.ph || 0)) * 4, y + Math.cos(T * 5 + (o.ph || 0)) * 4); ctx.scale(s, s); ctx.rotate(Math.sin(T * 3 + (o.ph || 0)) * 0.2);
  ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 20, Math.sin(a) * 20); ctx.lineTo(Math.cos(a) * 30, Math.sin(a) * 30); ctx.stroke(); ell(Math.cos(a) * 32, Math.sin(a) * 32, 4, 4); ctx.fillStyle = '#6AAE3E'; ctx.fill(); }
  ell(0, 0, 21, 21); fs('#8BCB4E', 5);
  ell(-7, -3, 4.5, 5.5); ctx.fillStyle = '#fff'; ctx.fill(); ell(7, -3, 4.5, 5.5); ctx.fill(); ell(-7, -2, 2, 3); ctx.fillStyle = OL; ctx.fill(); ell(7, -2, 2, 3); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-8, 8); ctx.quadraticCurveTo(0, 3, 8, 8); ctx.lineWidth = 3.5; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
function checkMark(x, y, s, col = '#3DCB74') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 46, 46); fs(col, 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-20, 2); ctx.lineTo(-6, 18); ctx.lineTo(22, -16); ctx.stroke(); ctx.restore(); }
function crossMark(x, y, s, col = '#EA4A3D') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 46, 46); fs(col, 7); ctx.strokeStyle = '#fff'; ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-18, -18); ctx.lineTo(18, 18); ctx.moveTo(18, -18); ctx.lineTo(-18, 18); ctx.stroke(); ctx.restore(); }

// ── 지열 연못 (온천) ──
function hotPool(x, y, w, h, T, o = {}) {
  ctx.save(); ctx.translate(x, y);
  ell(0, 8, w * 0.56, h * 0.62); ctx.fillStyle = 'rgba(60,40,24,.35)'; ctx.fill();
  ell(0, 0, w * 0.54, h * 0.58); fs('#E9C79A', 7, '#7A5636');
  ell(0, 0, w * 0.5, h * 0.5); const wg = ctx.createLinearGradient(0, -h * 0.5, 0, h * 0.5); wg.addColorStop(0, '#9BEBE0'); wg.addColorStop(1, '#3DB7C7'); ctx.fillStyle = wg; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,240,200,.9)'; ctx.stroke();
  ctx.save(); ell(0, 0, w * 0.5, h * 0.5); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4;
  for (let i = 0; i < 5; i++) { const u = (T * 0.35 + i * 0.2) % 1; ell((i - 2) * w * 0.12, 0, w * 0.04 + u * w * 0.14, h * 0.03 + u * h * 0.14); ctx.stroke(); }
  for (let i = 0; i < 7; i++) { const ph = (T * 1.5 + i * 0.43) % 1, bx = (i - 3) * w * 0.1 + Math.sin(i * 2.3) * 12; ell(bx, Math.sin(i) * h * 0.1 - ph * 6, 5 + ph * 9, 3 + ph * 5); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 3.5; ctx.stroke(); }
  ctx.restore(); ctx.restore();
  steamPuffs(x - w * 0.15, y - 6, T, 6, o.steamH || 300, w * 0.4, o.steamA == null ? 0.6 : o.steamA, 3);
  steamPuffs(x + w * 0.18, y - 6, T + 0.4, 5, (o.steamH || 300) * 0.8, w * 0.3, o.steamA == null ? 0.5 : o.steamA * 0.85, 8);
}
function stickRack(x, y, h, w) { // 양말 널이 막대 (Y자 기둥 두 개 + 가로대)
  ctx.save(); ctx.lineCap = 'round';
  for (const sx of [x - w / 2, x + w / 2]) { ctx.strokeStyle = OL; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(sx, y); ctx.lineTo(sx, y - h); ctx.stroke(); ctx.strokeStyle = '#B07A42'; ctx.lineWidth = 12; ctx.stroke(); }
  ctx.strokeStyle = OL; ctx.lineWidth = 20; ctx.beginPath(); ctx.moveTo(x - w / 2 - 20, y - h + 4); ctx.lineTo(x + w / 2 + 20, y - h + 4); ctx.stroke(); ctx.strokeStyle = '#B07A42'; ctx.lineWidth = 12; ctx.stroke();
  ctx.restore();
}
function hangSock(x, y, T, ph = 0, wet = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(T * 2 + ph) * 0.06); ctx.scale(0.75, 0.75); ctx.translate(0, 56); sockShape(wet); ctx.restore(); }
