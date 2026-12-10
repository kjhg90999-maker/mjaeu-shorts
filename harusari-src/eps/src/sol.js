'use strict';
// ───────── 솔 (후기 구석기 부족 소녀) — 정면 컷아웃 리그 ─────────
const SC = {
  skin: '#D99A6C', skinSh: '#C0825A', hair: '#1F1A1C', hairHi: '#3A3236',
  fur: '#B97A3C', furDk: '#8A5628', furLt: '#E3B574', cream: '#F2E6CB', leather: '#8B5A33', bone: '#F4ECD8', ochre: '#C8452D',
};
const SOL_FEET = 122; // 힙 기준 발바닥 거리

function drawSolHand(x, y, side) {
  ell(x, y, 15, 15); fs(SC.skin, 5.5);
  ell(x + side * 10, y - 5, 6.5, 6.5); fs(SC.skin, 4.5);
}
function drawSolBoot(x, y, side, ang) {
  ctx.save(); ctx.translate(x + side * 6, y + 12); ctx.rotate(ang);
  ell(0, 3, 36, 20); fs(SC.cream, 5.5);
  ctx.beginPath(); for (let i = 0; i < 7; i++) { const a = Math.PI * (0.1 + i * 0.13); ctx.moveTo(-32 + i * 10.5, 14); ctx.lineTo(-34 + i * 10.5, 24); }
  ctx.lineWidth = 4.5; ctx.strokeStyle = OL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-26, -8); ctx.lineTo(26, 2); ctx.moveTo(-24, 6); ctx.lineTo(24, -6); ctx.lineWidth = 5; ctx.strokeStyle = SC.leather; ctx.stroke();
  ctx.restore();
}
function drawSolEye(p, cx, cy, sd, blinkV) {
  const E = p.eyes, lx = p.look[0] * 6, ly = p.look[1] * 5; const lid = Math.max(p.lid || 0, blinkV);
  ctx.save();
  if (E === 'happy') { ctx.beginPath(); ctx.moveTo(cx - 14, cy + 6); ctx.quadraticCurveTo(cx, cy - 14, cx + 14, cy + 6); ctx.lineWidth = 6.5; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke(); }
  else if (E === 'closed') { ctx.beginPath(); ctx.moveTo(cx - 14, cy - 2); ctx.quadraticCurveTo(cx, cy + 10, cx + 14, cy - 2); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke(); }
  else {
    let rx = 13, ry = 16; if (E === 'wide') { rx = 15; ry = 19; }
    ell(cx, cy, rx + 3, ry + 3); ctx.fillStyle = '#fff'; ctx.fill();
    ell(cx + lx, cy + ly, E === 'wide' ? 8 : 12, E === 'wide' ? 9 : 14.5); ctx.fillStyle = '#2A1B14'; ctx.fill();
    ell(cx + lx - 4, cy + ly - 5, 4, 4.5); ctx.fillStyle = '#fff'; ctx.fill(); ell(cx + lx + 4, cy + ly + 5, 2, 2); ctx.fill();
    let lv = lid; if (E === 'squint') lv = Math.max(lv, 0.5); if (E === 'smug') lv = Math.max(lv, 0.38); if (E === 'tired') lv = Math.max(lv, 0.45);
    if (lv > 0) { const edge = cy - ry - 4 + lv * (ry * 2 + 8); ctx.fillStyle = SC.skin; ctx.fillRect(cx - rx - 6, cy - ry - 8, rx * 2 + 12, edge - (cy - ry - 8)); ctx.beginPath(); ctx.moveTo(cx - rx - 3, edge); ctx.lineTo(cx + rx + 3, edge); ctx.lineWidth = 4.5; ctx.strokeStyle = OL; ctx.stroke(); }
    else { ctx.beginPath(); ctx.arc(cx, cy, rx + 3, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 4.5; ctx.strokeStyle = OL; ctx.stroke(); }
  }
  ctx.restore();
}
function drawSolMouth(p, x, y) {
  const m = p.mouth, o = p.open == null ? 0.6 : p.open; ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const dk = '#4A2222';
  if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-9, 0); ctx.lineTo(9, 0); ctx.lineWidth = 5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-14, -3); ctx.quadraticCurveTo(0, 14, 14, -3); ctx.lineWidth = 5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-10, 2); ctx.quadraticCurveTo(3, 7, 13, -4); ctx.lineWidth = 5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-12, 6); ctx.quadraticCurveTo(0, -6, 12, 6); ctx.lineWidth = 5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'o') { ell(0, 4, 7 + o * 6, 7 + o * 10); fs(dk, 5, '#3A2420'); ell(0, 4 + o * 7, 4 + o * 3, 4 + o * 3); ctx.fillStyle = '#E8737A'; ctx.fill(); }
  else if (m === 'big') { const h = 10 + o * 24; ctx.beginPath(); ctx.moveTo(-20, -4); ctx.quadraticCurveTo(0, -1, 20, -4); ctx.quadraticCurveTo(18, h + 2, 0, h + 5); ctx.quadraticCurveTo(-18, h + 2, -20, -4); ctx.closePath(); fs(dk, 5, '#3A2420'); ctx.save(); ctx.clip(); ctx.fillStyle = '#fff'; ctx.fillRect(-22, -6, 44, 8); ell(0, h + 6, 14, 11); ctx.fillStyle = '#E8737A'; ctx.fill(); ctx.restore(); }
  else if (m === 'tongue') { ctx.beginPath(); ctx.moveTo(-13, -2); ctx.quadraticCurveTo(0, 8, 13, -2); ctx.lineWidth = 5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); ell(4, 8, 6.5, 9); fs('#E8737A', 4.5, '#3A2420'); }
  ctx.restore();
}
function drawSol(P) {
  const p = Object.assign({
    x: 540, y: 1000, s: 1, flip: 1, rot: 0, sx: 1, sy: 1, lean: 0, tilt: 0, nod: 0,
    armL: [-8, -8], armR: [8, 8], legL: [3, 0], legR: [-3, 0],
    eyes: 'normal', look: [0, 0], lid: 0, mouth: 'flat', open: 0.6, blush: 0.4, blink: true, t: 0, wind: 0, bunWave: 0.3, sweat: 0,
  }, P); const t = p.t;
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot * D2R); ctx.scale(p.s * p.flip, p.s); ctx.scale(p.sx, p.sy); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // 다리
  for (const [hx, L, side] of [[-24, p.legL, -1], [24, p.legR, 1]]) {
    const x1 = hx + Math.sin(L[0] * D2R) * 48, y1 = 6 + Math.cos(L[0] * D2R) * 48, x2 = x1 + Math.sin(L[1] * D2R) * 46, y2 = y1 + Math.cos(L[1] * D2R) * 46;
    chain([[hx, 6], [x1, y1], [x2, y2]], [34, 28], SC.skin, 5.5);
    drawSolBoot(x2, y2, side, L[1] * D2R * 0.4);
  }
  // 몸통(털 튜닉)
  ctx.save(); ctx.rotate(p.lean * D2R);
  rrect(-15, -112, 30, 36, 10); fs(SC.skinSh, 5);
  const tun = () => { ctx.beginPath(); ctx.moveTo(-50, -86); ctx.bezierCurveTo(-50, -104, -26, -112, 0, -112); ctx.bezierCurveTo(26, -112, 50, -104, 50, -86); ctx.lineTo(56, -4);
    for (let i = 0; i <= 8; i++) { const xx = 56 - i * 14; ctx.lineTo(xx, 14 + (i % 2 ? 11 : 0)); } ctx.lineTo(-56, -4); ctx.closePath(); };
  tun(); fs(SC.fur, 5.5);
  ctx.save(); tun(); ctx.clip();
  ctx.fillStyle = SC.furDk; ell(-30, -36, 28, 22, 0.4); ctx.fill(); ell(34, -58, 22, 18, -0.3); ctx.fill(); ell(10, -2, 20, 14); ctx.fill();
  ctx.strokeStyle = SC.furLt; ctx.lineWidth = 3.5; for (const [a, b, c, d] of [[-34, -70, -26, -62], [30, -40, 40, -32], [-8, -20, 2, -12], [18, -88, 26, -80], [-42, -10, -34, -2]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.lineTo(c, d); ctx.stroke(); }
  ctx.restore(); tun(); fs(null, 5.5);
  // 흰 털 칼라 + 이빨 목걸이
  for (let i = 0; i < 6; i++) { ell(-40 + i * 16, -106 + Math.abs(i - 2.5) * 3.5, 14, 11); fs(SC.cream, 4.5); }
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(-30 + i * 15, -88 + Math.sin(i / 4 * Math.PI) * 10 - 6); ctx.rotate(0.2 * (i - 2) * 0.4); ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.lineTo(0, 17); ctx.closePath(); fs(SC.bone, 3.5); ctx.restore(); }
  // 허리끈 + 주머니
  ctx.beginPath(); ctx.moveTo(-54, -16); ctx.quadraticCurveTo(0, -4, 54, -16); ctx.lineWidth = 11; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = SC.leather; ctx.stroke();
  ctx.save(); ctx.translate(38, -4); ctx.rotate(0.15); rrect(-17, 0, 34, 38, 10); fs(SC.leather, 5); ctx.beginPath(); ctx.moveTo(-17, 10); ctx.quadraticCurveTo(0, 20, 17, 10); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); ctx.restore();
  ctx.restore();
  // 팔
  const hand = {};
  for (const [sx0, A, side] of [[-52, p.armL, -1], [52, p.armR, 1]]) {
    const sy0 = -88, ex = sx0 + Math.sin(A[0] * D2R) * 44, ey = sy0 + Math.cos(A[0] * D2R) * 44, hx = ex + Math.sin(A[1] * D2R) * 42, hy = ey + Math.cos(A[1] * D2R) * 42;
    chain([[sx0, sy0], [ex, ey], [hx, hy]], [26, 22], SC.skin, 5.5);
    const bx = ex + Math.sin(A[1] * D2R) * 30, by = ey + Math.cos(A[1] * D2R) * 30; ell(bx, by, 14, 8, -A[1] * D2R); fs(SC.leather, 4);
    hand[side] = [hx, hy, A[1]];
  }
  if (p.holdR) { const [hx, hy, a] = hand[1]; ctx.save(); ctx.translate(hx, hy); p.holdR(a); ctx.restore(); }
  if (p.holdL) { const [hx, hy, a] = hand[-1]; ctx.save(); ctx.translate(hx, hy); p.holdL(a); ctx.restore(); }
  drawSolHand(hand[-1][0], hand[-1][1], -1); drawSolHand(hand[1][0], hand[1][1], 1);
  if (p.holdR2) { const [hx, hy, a] = hand[1]; ctx.save(); ctx.translate(hx, hy); p.holdR2(a); ctx.restore(); }
  if (p.holdL2) { const [hx, hy, a] = hand[-1]; ctx.save(); ctx.translate(hx, hy); p.holdL2(a); ctx.restore(); }
  // 머리
  ctx.save(); ctx.translate(0, -110 + p.nod); ctx.rotate(p.tilt * D2R + p.lean * D2R * 0.5); ctx.translate(0, -58);
  // 뒷머리(양옆으로 삐죽)
  ctx.beginPath(); ctx.moveTo(-70, -10); ctx.bezierCurveTo(-92, 20, -84, 62, -64, 74); ctx.lineTo(-52, 40); ctx.lineTo(52, 40); ctx.lineTo(64, 74); ctx.bezierCurveTo(84, 62, 92, 20, 70, -10); ctx.closePath(); fs(SC.hair, 5.5);
  // 올림머리(번) + 뼈 핀
  const bw = Math.sin(t * 3) * p.bunWave * 4 + p.wind * 14;
  ell(12 + bw, -88, 34, 30); fs(SC.hair, 5.5); ell(2 + bw, -96, 10, 7, -0.5); ctx.fillStyle = SC.hairHi; ctx.fill();
  ctx.save(); ctx.translate(14 + bw, -86); ctx.rotate(-0.5); rrect(-6, -50, 12, 100, 6); fs(SC.bone, 4.5); ctx.restore();
  // 귀 + 얼굴
  for (const sd of [-1, 1]) { ell(sd * 62, 6, 12, 15); fs(SC.skin, 5.5); }
  ell(0, 0, 64, 60); fs(SC.skin, 6);
  ctx.save(); ell(0, 0, 64, 60); ctx.clip(); const fg = ctx.createRadialGradient(-14, -14, 14, 0, 8, 76); fg.addColorStop(0, 'rgba(255,255,255,.15)'); fg.addColorStop(1, 'rgba(150,80,40,.22)'); ctx.fillStyle = fg; ctx.fillRect(-70, -70, 140, 140); ctx.restore();
  ell(0, 0, 64, 60); fs(null, 6);
  // 앞머리(삐죽)
  ctx.beginPath(); ctx.moveTo(-66, 2); ctx.bezierCurveTo(-72, -52, -36, -68, 0, -68); ctx.bezierCurveTo(36, -68, 72, -52, 66, 2); ctx.lineTo(60, -14); ctx.lineTo(48, -30); ctx.lineTo(36, -12); ctx.lineTo(20, -34); ctx.lineTo(6, -14); ctx.lineTo(-10, -36); ctx.lineTo(-24, -12); ctx.lineTo(-40, -30); ctx.lineTo(-50, -10); ctx.lineTo(-60, -16); ctx.closePath(); fs(SC.hair, 5.5);
  ctx.beginPath(); ctx.moveTo(-40, -50); ctx.quadraticCurveTo(-14, -62, 14, -58); ctx.lineWidth = 5; ctx.strokeStyle = SC.hairHi; ctx.stroke();
  // 볼 + 황토 줄무늬
  for (const sd of [-1, 1]) { ell(sd * 40, 24, 15, 9); ctx.fillStyle = `rgba(235,110,90,${0.55 * Math.max(p.blush, 0.25)})`; ctx.fill(); ctx.strokeStyle = SC.ochre; ctx.lineWidth = 5; for (let k = 0; k < 2; k++) { ctx.beginPath(); ctx.moveTo(sd * (34 + k * 9), 14); ctx.lineTo(sd * (30 + k * 9), 32); ctx.stroke(); } }
  // 눈썹 · 눈 · 코 · 입
  const ph = (t * 0.29 + 0.4) % 1, blinkV = p.blink && ph > 0.94 ? Math.sin((ph - 0.94) / 0.06 * Math.PI) : 0;
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 40 - 12, -22 - (p.brow || 0)); ctx.quadraticCurveTo(sd * 40, -28 - (p.brow || 0), sd * 40 + 12, -22 - (p.brow || 0) + sd * (p.browTilt || 0)); ctx.lineWidth = 6; ctx.strokeStyle = SC.hair; ctx.stroke(); drawSolEye(p, sd * 31, 4, sd, blinkV); }
  ctx.beginPath(); ctx.moveTo(-3, 22); ctx.quadraticCurveTo(2, 27, 7, 22); ctx.lineWidth = 3.5; ctx.strokeStyle = '#A8643F'; ctx.stroke();
  drawSolMouth(p, 0, 40);
  if (p.sweat > 0) { for (let i = 0; i < 2; i++) { const q = (t * 1.2 + i * 0.5) % 1, dx = (i ? 1 : -1) * 66, dy = -30 + q * 44; ctx.save(); ctx.globalAlpha = p.sweat * (1 - q * 0.5); ctx.translate(dx, dy); ctx.beginPath(); ctx.moveTo(0, -11); ctx.quadraticCurveTo(9, 3, 0, 9); ctx.quadraticCurveTo(-9, 3, 0, -11); fs('#BFE6FF', 3.5); ctx.restore(); } }
  ctx.restore(); // head
  ctx.restore();
}
function sol(x, feet, s, o) { drawSol(Object.assign({ x, y: feet - SOL_FEET * s, s }, o)); }
