'use strict';
// ───────── 6~10편 공유 ─────────
const HF = { shoeR: false, wrapR: true };
function hh(x, feet, s, o) { haru(x, feet, s, Object.assign({}, HF, o)); }
function chh(x, feet, s, sy, o) { hh(x, feet, s, Object.assign({ sy, sx: 1 + (1 - sy) * 0.25, y: feet - FEET_Y * s * sy }, o)); }
function camp5(T, a = 1, x = 170) { drawStones(x, 1450, 0.9); drawLogs(x, 1454, 0.7); drawFlame(x, 1440, 30 * a, T); embers(x, 1420, T, 4, 60, 120); }
function stump5(x, top, w) {
  ctx.save(); ctx.translate(x, top); rrect(-w / 2, 0, w, 1470 - top, 22); fs('#8B5A33', 7);
  ctx.save(); rrect(-w / 2, 0, w, 1470 - top, 22); ctx.clip(); ctx.strokeStyle = 'rgba(60,35,15,.38)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * w / 7, 24); ctx.lineTo(i * w / 7 + 8, 1470 - top); ctx.stroke(); } ctx.restore();
  ell(0, 0, w / 2, 24); fs('#D9B27C', 7); ell(0, 0, w / 4, 11); ctx.strokeStyle = 'rgba(120,80,40,.55)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
}
function panel5(x, y, w, h, k, a = 0.94) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rrect(-w / 2, -h / 2, w, h, 40); fs(`rgba(236,244,255,${a})`, 8, '#fff'); ctx.restore(); }
function hammerProp(sc = 0.9) { return a => { ctx.save(); drawHammerStone(14, -10, sc, 0.3); ctx.restore(); }; }
function tumblerL(ang = -1.9) { return a => { ctx.save(); ctx.rotate(ang); drawTumbler(0, -14, 0, 1.0, 0, 0); ctx.restore(); }; }
function acornHeld(sc = 0.9, o = {}) { return a => { ctx.save(); drawAcorn(0, -8, sc, 0.2, o); ctx.restore(); }; }
function sourLines(x, y, T, a = 1) { // 신맛/쓴맛 집중선
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#7ED957'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 10; i++) { const ang = i / 10 * TAU + 0.2, r0 = 120 + Math.sin(T * 24 + i) * 12, r1 = r0 + 36; ctx.beginPath(); ctx.moveTo(x + Math.cos(ang) * r0, y + Math.sin(ang) * r0 * 0.9); ctx.lineTo(x + Math.cos(ang) * r1, y + Math.sin(ang) * r1 * 0.9); ctx.stroke(); }
  ctx.restore();
}
function tears(x, y, T, a = 1, side = 1) { // 눈물
  ctx.save(); ctx.globalAlpha = a;
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const k = (T * 1.6 + i * 0.34 + (sx > 0 ? 0.15 : 0)) % 1; ell(x + sx * (46 + k * 18), y + k * 90, 6, 9); ctx.fillStyle = '#7FC8FF'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke(); }
  ctx.restore();
}
function bigNum(s, x, y, T, t0, t1, col = '#FF9A3D') {
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.3)) * (1 - seg(T, t1 - 0.15, t1));
  txt(s, x, y, 130, col, { sw: 22, sc: k, rot: Math.sin(T * 8) * 0.05 });
}
