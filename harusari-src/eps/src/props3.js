'use strict';
// ───────── 6~10편 추가 소품 ─────────
// 도토리
function drawAcorn(x, y, s, ang = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round';
  if (o.bite) { /* 한입 베어 문 도토리 */ }
  ctx.beginPath(); ctx.moveTo(-17, -6); ctx.bezierCurveTo(-19, 22, -7, 38, 0, 46); ctx.bezierCurveTo(7, 38, 19, 22, 17, -6); ctx.closePath(); fs(o.col || '#B9793A', 5);
  ctx.fillStyle = 'rgba(255,255,255,.34)'; ell(-7, 14, 3.5, 10, 0.15); ctx.fill();
  if (o.bite) { ell(14, 26, 11, 13); ctx.fillStyle = o.biteBg || '#F6E2B8'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-23, -2); ctx.bezierCurveTo(-26, -26, 26, -26, 23, -2); ctx.quadraticCurveTo(0, 8, -23, -2); ctx.closePath(); fs('#7A5430', 5);
  ctx.strokeStyle = 'rgba(40,22,8,.45)'; ctx.lineWidth = 2.5; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 8, -14); ctx.lineTo(i * 8 + 3, -2); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, -17); ctx.lineTo(1, -27); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
function drawPouch(x, y, s, ang = 0, n = 3) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  for (let i = 0; i < n; i++) drawAcorn(-34 + i * 34, -66 - (i % 2) * 10, 0.95, (i - 1) * 0.55);
  ctx.beginPath(); ctx.moveTo(-58, -56); ctx.bezierCurveTo(-82, 0, -62, 60, 0, 68); ctx.bezierCurveTo(62, 60, 82, 0, 58, -56); ctx.quadraticCurveTo(0, -38, -58, -56); ctx.closePath(); fs('#A0693A', 6);
  ctx.fillStyle = 'rgba(255,255,255,.2)'; ell(-30, 6, 14, 30, 0.2); ctx.fill();
  ctx.setLineDash([9, 8]); ctx.strokeStyle = '#5B3A1E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -30); ctx.lineTo(0, 56); ctx.stroke(); ctx.setLineDash([]);
  ctx.beginPath(); ctx.moveTo(-60, -52); ctx.quadraticCurveTo(0, -32, 60, -52); ctx.lineWidth = 8; ctx.strokeStyle = '#5B3A1E'; ctx.stroke();
  ctx.restore();
}
function acornPile(x, y, s, n = 6, seed = 4) {
  const r = rng(seed); ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < n; i++) drawAcorn((r() - 0.5) * 120, -r() * 22, 0.85, (r() - 0.5) * 2.6);
  ctx.restore();
}
// 납작한 돌판(빻는 돌)
function drawQuern(x, y, s, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 18, 158, 40); fs('#6D7587', 7); ell(0, 0, 158, 40); fs('#A4ABB9', 7); ell(0, 3, 112, 25); fs('#8B93A3', 5);
  const m = o.meal || 0;
  if (m > 0) { ctx.beginPath(); ctx.moveTo(-86 * m, 8); ctx.quadraticCurveTo(0, -48 * m - 6, 86 * m, 8); ctx.quadraticCurveTo(0, 22, -86 * m, 8); ctx.closePath(); fs('#D9B77A', 5); ctx.fillStyle = 'rgba(255,255,255,.3)'; ell(-26 * m, -6 * m, 20 * m, 7 * m); ctx.fill(); }
  ctx.restore();
}
function bowlTint(x, y, s, col, o = {}) {
  drawBowl(x, y, s, Object.assign({ water: 0, t: 0 }, o));
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, -18, 86, 24); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(-20, -22, 40, 8, 0, 3.3, 5.8); ctx.stroke();
  if (o.sediment) { ell(0, -12, 56, 12); ctx.fillStyle = 'rgba(120,80,40,.55)'; ctx.fill(); }
  ctx.restore();
}
function drawJelly(x, y, s, T = 0, wob = 1) { // 도토리묵
  ctx.save(); ctx.translate(x, y); const w = Math.sin(T * 13) * 0.04 * wob; ctx.scale(s * (1 + w), s * (1 - w));
  ell(0, 24, 120, 28); fs('#6FA84B', 6); // 잎 접시
  ctx.beginPath(); ctx.moveTo(-70, 20); ctx.lineTo(-62, -42); ctx.quadraticCurveTo(0, -56, 62, -42); ctx.lineTo(70, 20); ctx.quadraticCurveTo(0, 36, -70, 20); ctx.closePath(); fs('#7A5538', 6);
  ctx.beginPath(); ctx.moveTo(-62, -42); ctx.quadraticCurveTo(0, -80, 62, -42); ctx.quadraticCurveTo(0, -30, -62, -42); fs('#9A7350', 5);
  ctx.fillStyle = 'rgba(255,255,255,.35)'; ell(-34, -10, 10, 22, 0.1); ctx.fill();
  ctx.restore();
}
// 토끼 (겨울털 흰 산토끼)
function drawRabbit(x, y, s, o = {}) {
  const dir = o.dir || 1, hop = o.hop || 0, nib = o.nib || 0;
  ctx.save(); ctx.translate(x, y - hop * 60); ctx.scale(s * dir, s); ctx.lineJoin = 'round';
  ell(-52, -34, 18, 18); fs('#fff', 5); // 꼬리
  ell(-6, -40, 56, 36); fs('#F4F6FA', 6);
  ell(-26, -18, 28, 26, -0.2); fs('#E6EAF2', 6); // 뒷다리
  ell(36, -86, 24, 22); fs('#F4F6FA', 6); // 머리
  ctx.save(); ctx.translate(30, -102); ctx.rotate(-0.28 + o.ear * 0.3 || -0.28); ell(0, -34, 11, 36); fs('#F4F6FA', 5); ell(0, -34, 5, 26); ctx.fillStyle = '#F6B8C4'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(44, -104); ctx.rotate(0.1 + (o.ear || 0) * 0.3); ell(0, -34, 11, 36); fs('#F4F6FA', 5); ell(0, -34, 5, 26); ctx.fillStyle = '#F6B8C4'; ctx.fill(); ctx.restore();
  ell(46, -88, 4.5, 5.5); ctx.fillStyle = OL; ctx.fill(); ell(60, -80 + nib * 2, 5, 4); ctx.fillStyle = '#F29AAB'; ctx.fill();
  ell(30, -14, 12, 8); fs('#E6EAF2', 5); ell(8, -10, 12, 8); fs('#E6EAF2', 5);
  ctx.restore();
}
// 올가미 (비닐끈)
function drawNoose(x, y, r, T = 0, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round';
  const col = o.col || '#F2F4F8';
  ctx.beginPath(); ctx.ellipse(0, 0, r, r * 0.38, 0, 0, TAU); ctx.lineWidth = 11; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 5.5; ctx.strokeStyle = col; ctx.stroke();
  ell(r, 0, 10, 10); fs('#E8912B', 4);
  ctx.restore();
}
function drawSapling(x, y, h, bend, T = 0) { // bend 0=곧음, 1=많이 휨(→ 오른쪽). 끝점 반환
  const a = bend * 1.25, tx = x + Math.sin(a) * h, ty = y - Math.cos(a) * h * (1 - bend * 0.18);
  const cx1 = x + Math.sin(a * 0.3) * h * 0.55, cy1 = y - h * 0.6;
  ctx.save(); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(cx1, cy1, tx, ty); ctx.lineWidth = 22; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 12; ctx.strokeStyle = '#8B5A33'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 4, y - 8); ctx.quadraticCurveTo(cx1 - 5, cy1, tx - 3, ty + 4); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.stroke();
  ctx.restore(); return [tx, ty];
}
function drawFootprints(x, y, s, kind = 'rabbit', n = 4, dx = 70, dir = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s);
  for (let i = 0; i < n; i++) {
    const px = i * dx, py = (i % 2 ? 10 : -10);
    if (kind === 'rabbit') {
      ell(px, py, 20, 8, 0.1); fs('#C9DAEE', 3.5, '#8FA9CB'); ell(px + 38, py - 6, 6, 6); fs('#C9DAEE', 3.5, '#8FA9CB'); ell(px + 50, py + 4, 6, 6); fs('#C9DAEE', 3.5, '#8FA9CB');
    } else { // bear
      ell(px, py, 40, 30, 0.1); fs('#C9DAEE', 4, '#8FA9CB'); for (let k = 0; k < 5; k++) { ell(px + 36 + k * 0 + 4, py - 30 + k * 15, 7, 7); fs('#C9DAEE', 3.5, '#8FA9CB'); }
    }
  }
  ctx.restore();
}
function drawPoop(x, y, s) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 0, 44, 16); fs('#5A3A22', 5); ell(0, -14, 32, 14); fs('#6A452A', 5); ell(0, -26, 20, 11); fs('#7A5233', 5);
  ctx.fillStyle = 'rgba(255,255,255,.22)'; ell(-8, -28, 6, 3); ctx.fill(); ctx.restore();
}
function drawClaw(x, y, s, ang = 0) { // 나무 껍질 할퀸 자국
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 26 - 6, -60); ctx.quadraticCurveTo(i * 26 + 4, 0, i * 26 - 4, 66); ctx.lineWidth = 10; ctx.strokeStyle = '#3A2410'; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#D9B27C'; ctx.stroke(); }
  ctx.restore();
}
// 곰 (정면)
function drawBear(x, y, s, o = {}) {
  const br = o.breath == null ? 0 : o.breath, yw = o.yawn || 0, sleep = o.sleep || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round';
  const fur = o.fur || '#6B4A32', furLt = '#8A6446', furDk = '#4E3523';
  ell(0, -120 - br * 5, 205 + br * 6, 150 + br * 8); fs(fur, 9);
  ell(0, -96, 128, 106); fs(furLt, 7);
  ell(-150, -52, 62, 54); fs(furDk, 8); ell(150, -52, 62, 54); fs(furDk, 8); // 앞발
  for (const sx of [-150, 150]) for (let k = -1; k <= 1; k++) { ctx.beginPath(); ctx.moveTo(sx + k * 22, -22); ctx.lineTo(sx + k * 22, -8); ctx.lineWidth = 8; ctx.strokeStyle = '#F4ECD8'; ctx.stroke(); }
  ell(-102, -360 + 8, 44, 44); fs(fur, 8); ell(-102, -358, 20, 20); fs(furDk, 5); ell(102, -352, 44, 44); fs(fur, 8); ell(102, -350, 20, 20); fs(furDk, 5); // 귀
  ell(0, -276, 138, 112); fs(fur, 9);
  ell(0, -246 + yw * 8, 74, 56); fs('#C69A6C', 7); // 주둥이
  ell(0, -266, 24, 17); fs('#1F1612', 5); ctx.fillStyle = 'rgba(255,255,255,.5)'; ell(-8, -271, 7, 4); ctx.fill();
  if (yw > 0.02) { // 하품: 큰 입
    const mh = 14 + yw * 92; ctx.beginPath(); ctx.moveTo(-58, -232); ctx.quadraticCurveTo(0, -222 + mh * 0.3, 58, -232); ctx.quadraticCurveTo(66, -224 + mh, 0, -214 + mh * 1.12); ctx.quadraticCurveTo(-66, -224 + mh, -58, -232); ctx.closePath(); fs('#7B1F26', 6);
    ell(0, -218 + mh * 0.78, 32, 14 + yw * 6); ctx.fillStyle = '#E8737A'; ctx.fill();
    ctx.fillStyle = '#fff'; for (const sx of [-34, 34]) { ctx.beginPath(); ctx.moveTo(sx - 9, -230); ctx.lineTo(sx, -230 + 22 + yw * 10); ctx.lineTo(sx + 9, -230); ctx.closePath(); ctx.fill(); ctx.lineWidth = 3.5; ctx.strokeStyle = OL; ctx.stroke(); }
  } else { ctx.beginPath(); ctx.moveTo(0, -249); ctx.lineTo(0, -236); ctx.moveTo(-22, -230); ctx.quadraticCurveTo(0, -218, 22, -230); ctx.lineWidth = 6; ctx.strokeStyle = '#3A2420'; ctx.lineCap = 'round'; ctx.stroke(); }
  for (const sx of [-52, 52]) { // 눈
    const ey = -308 + yw * 4;
    if (sleep > 0.5 || yw > 0.3) { ctx.beginPath(); ctx.moveTo(sx - 18, ey); ctx.quadraticCurveTo(sx, ey + 12, sx + 18, ey); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke(); }
    else { ell(sx, ey, 15, 17); fs('#fff', 5); ell(sx + (o.look || 0) * 5, ey + 2, 8, 10); ctx.fillStyle = '#1F1612'; ctx.fill(); }
  }
  ctx.restore();
}
function drawCaveMouth(x, y, w, h, T = 0, o = {}) { // 바위 절벽 + 동굴 입구
  ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-w * 0.62, 0); ctx.bezierCurveTo(-w * 0.64, -h * 0.5, -w * 0.4, -h * 1.05, -w * 0.05, -h * 1.08); ctx.bezierCurveTo(w * 0.3, -h * 1.1, w * 0.6, -h * 0.6, w * 0.62, 0); ctx.closePath(); fs('#8C8F9D', 9);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-w, -h * 1.2, w * 2, h * 0.34); ctx.strokeStyle = 'rgba(40,40,60,.28)'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-w * 0.5 + i * w * 0.2, -h * 0.9); ctx.lineTo(-w * 0.5 + i * w * 0.2 + 30, -h * 0.2); ctx.stroke(); } ctx.restore();
  drawMound(0, -h * 1.06, w * 0.7, h * 0.18, {});
  ctx.beginPath(); ctx.moveTo(-w * 0.24, 0); ctx.bezierCurveTo(-w * 0.26, -h * 0.5, -w * 0.12, -h * 0.72, 0, -h * 0.72); ctx.bezierCurveTo(w * 0.14, -h * 0.72, w * 0.26, -h * 0.5, w * 0.24, 0); ctx.closePath();
  const g = ctx.createLinearGradient(0, -h * 0.7, 0, 0); g.addColorStop(0, '#14111C'); g.addColorStop(1, '#2A2433'); fs(g, 9);
  if (o.glow) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gg = ctx.createRadialGradient(0, -h * 0.25, 10, 0, -h * 0.25, w * 0.28); gg.addColorStop(0, `rgba(255,170,80,${0.5 * o.glow})`); gg.addColorStop(1, 'rgba(255,170,80,0)'); ctx.fillStyle = gg; ctx.fillRect(-w * 0.3, -h * 0.8, w * 0.6, h * 0.85); ctx.restore(); }
  ctx.restore();
}
// 동굴/바위 쉼터 내부 배경
function caveStage(T, o = {}) {
  const tint = o.tint || 0; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2A2736'); g.addColorStop(0.55, '#3B3547'); g.addColorStop(1, '#4A4152'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rng(o.seed || 9); ctx.strokeStyle = 'rgba(0,0,0,.22)'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) { const x0 = r() * W, y0 = 160 + r() * 1100; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + (r() - 0.5) * 120, y0 + 100, x0 + (r() - 0.5) * 160, y0 + 220 + r() * 120); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,.05)'; for (let i = 0; i < 10; i++) { ell(r() * W, 120 + r() * 1100, 60 + r() * 90, 26 + r() * 40, r()); ctx.fill(); }
  // 바닥
  ctx.beginPath(); ctx.moveTo(0, 1360); ctx.quadraticCurveTo(540, 1300, W, 1360); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath(); const fg = ctx.createLinearGradient(0, 1300, 0, H); fg.addColorStop(0, '#5C5262'); fg.addColorStop(1, '#3D3544'); ctx.fillStyle = fg; ctx.fill();
  ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.beginPath(); ctx.moveTo(0, 1360); ctx.quadraticCurveTo(540, 1300, W, 1360); ctx.stroke();
  // 천장 어둠
  const cg = ctx.createLinearGradient(0, 0, 0, 520); cg.addColorStop(0, 'rgba(8,6,14,.78)'); cg.addColorStop(1, 'rgba(8,6,14,0)'); ctx.fillStyle = cg; ctx.fillRect(0, 0, W, 520);
  if (o.fire != null) { // 모닥불 빛
    const fx = o.fire[0], fy = o.fire[1], fa = o.fire[2] == null ? 1 : o.fire[2]; ctx.globalCompositeOperation = 'lighter';
    const fl = 0.85 + 0.15 * Math.sin(T * 17) * Math.sin(T * 11); const rg = ctx.createRadialGradient(fx, fy, 20, fx, fy, 900); rg.addColorStop(0, `rgba(255,150,60,${0.5 * fa * fl})`); rg.addColorStop(0.5, `rgba(255,120,40,${0.16 * fa * fl})`); rg.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
  }
  ctx.restore();
}
// 포스트잇, 사원증
function drawPostit(x, y, s, ang = 0, col = '#FFE35C') {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-34, -34); ctx.lineTo(34, -34); ctx.lineTo(34, 18); ctx.lineTo(18, 34); ctx.lineTo(-34, 34); ctx.closePath(); fs(col, 5);
  ctx.beginPath(); ctx.moveTo(18, 34); ctx.lineTo(18, 18); ctx.lineTo(34, 18); ctx.closePath(); fs('#E8C93A', 4);
  ctx.strokeStyle = 'rgba(0,0,0,.35)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-22, -16 + i * 16); ctx.lineTo(16 - i * 5, -16 + i * 16); ctx.stroke(); }
  ctx.restore();
}
function drawIDCard(x, y, s, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-14, -90); ctx.lineTo(-4, -34); ctx.moveTo(14, -90); ctx.lineTo(4, -34); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = '#3C6BD0'; ctx.stroke();
  rrect(-40, -34, 80, 108, 10); fs('#fff', 5); ctx.fillStyle = HC.orange; ctx.fillRect(-36, -30, 72, 14);
  ell(0, 6, 18, 18); fs('#F2C9A5', 4); ctx.fillStyle = '#2A2523'; ctx.fillRect(-22, 34, 44, 6); ctx.fillRect(-22, 48, 32, 6);
  ctx.restore();
}
// 길 표식
function drawCairn(x, y, s, n = 3, T = 0) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const W0 = [74, 58, 42, 30]; let yy = 0; for (let i = 0; i < n; i++) { const w = W0[i] || 26; drawStone(((i % 2) ? 4 : -4), yy - 10, w / 40, {}); yy -= 22 + i * 3; }
  ctx.restore();
}
function drawBranchArrow(x, y, s, ang = 0) { // 가지 화살표(바닥)
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  drawTwig(-60, 0, 150, Math.PI / 2, 14, '#6B4528'); drawTwig(54, 0, 70, Math.PI / 2 + 0.75, 12, '#6B4528'); drawTwig(54, 0, 70, Math.PI / 2 - 0.75, 12, '#6B4528');
  ctx.restore();
}
function drawNotchTrunk(x, y, w, h, notches = 0, T = 0) { // 자작나무 둥치 + V 흠집
  ctx.save(); ctx.translate(x, y); rrect(-w / 2, -h, w, h, 14); fs('#F2EFE8', 7);
  ctx.fillStyle = '#2B2118'; for (const [dy, dw] of [[0.22, 0.3], [0.55, 0.2], [0.8, 0.26]]) { ctx.fillRect(-w / 2 + 6, -h * (1 - dy), w * dw, 10); }
  for (let i = 0; i < notches; i++) { const ny = -h * (0.78 - i * 0.2); ctx.beginPath(); ctx.moveTo(-w * 0.34, ny - 16); ctx.lineTo(0, ny + 6); ctx.lineTo(w * 0.34, ny - 16); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#D9B27C'; ctx.stroke(); }
  ctx.restore();
}
// 거친 목탄 선
function charLine(pts, w = 9, col = '#1E1A1A', seed = 3) {
  const r = rng(seed); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = w;
  ctx.beginPath(); pts.forEach(([px, py], i) => { const jx = (r() - 0.5) * 5, jy = (r() - 0.5) * 5; i ? ctx.lineTo(px + jx, py + jy) : ctx.moveTo(px + jx, py + jy); }); ctx.stroke();
  ctx.globalAlpha = 0.5; ctx.lineWidth = w * 0.45; ctx.stroke(); ctx.restore();
}
// 동굴 벽화 사무실 (prog 0~1.0 단계적으로 그려짐). 반환: 지금 그리는 위치
function drawMuralOffice(cx, cy, s, prog, T = 0) {
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  const OC = '#C8452D', YO = '#E0A040', K = '#1E1A1A';
  const steps = 6, P = i => clamp(prog * steps - i);
  let cur = [0, 0];
  // 0 책상
  if (P(0) > 0) { const k = P(0); ctx.save(); ctx.beginPath(); ctx.rect(-330, -40, 660 * k, 200); ctx.clip(); charLine([[-320, 20], [320, 20]], 12, K, 1); charLine([[-290, 20], [-290, 150]], 12, K, 2); charLine([[290, 20], [290, 150]], 12, K, 3); ctx.fillStyle = YO; ctx.globalAlpha = 0.55; ctx.fillRect(-320, 8, 640, 22); ctx.restore(); cur = [-330 + 660 * k, 20]; }
  // 1 모니터
  if (P(1) > 0) { const k = P(1); ctx.save(); ctx.globalAlpha = clamp(k * 2); charLine([[-120, -230], [160, -230], [160, -30], [-120, -30], [-120, -230]], 11, K, 4); charLine([[20, -30], [20, 10]], 11, K, 5); charLine([[-40, 10], [80, 10]], 11, K, 6); ctx.fillStyle = OC; ctx.globalAlpha = 0.28 * clamp(k * 2); ctx.fillRect(-108, -218, 256, 176); ctx.restore(); cur = [160, -130]; }
  // 2 화면 속 그래프
  if (P(2) > 0) { const k = P(2); ctx.save(); ctx.beginPath(); ctx.rect(-110, -220, 260 * k, 180); ctx.clip(); charLine([[-90, -80], [-40, -130], [0, -100], [50, -170], [110, -190]], 9, OC, 7); for (let i = 0; i < 4; i++) charLine([[-80 + i * 55, -50], [-80 + i * 55, -50 - 30 - i * 14]], 14, K, 8 + i); ctx.restore(); cur = [-110 + 260 * k, -150]; }
  // 3 머그컵 + 김
  if (P(3) > 0) { const k = P(3); ctx.save(); ctx.globalAlpha = clamp(k * 2); charLine([[-250, -40], [-250, 10], [-200, 10], [-200, -40], [-250, -40]], 9, K, 12); charLine([[-200, -28], [-178, -28], [-178, -6], [-200, -6]], 8, K, 13); charLine([[-232, -60], [-222, -90], [-232, -112]], 7, YO, 14); charLine([[-214, -64], [-206, -94], [-216, -116]], 7, YO, 15); ctx.restore(); cur = [-225, -40]; }
  // 4 의자 / 화분
  if (P(4) > 0) { const k = P(4); ctx.save(); ctx.globalAlpha = clamp(k * 2); charLine([[230, -20], [270, -140], [330, -140]], 10, K, 16); charLine([[250, -20], [250, 160]], 10, K, 17); charLine([[190, 160], [310, 160]], 10, K, 18); ctx.restore(); cur = [260, -80]; }
  // 5 시계 + 사원증 + 포스트잇
  if (P(5) > 0) { const k = P(5); ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.beginPath(); ctx.arc(-20, -330, 52, 0, TAU); ctx.lineWidth = 11; ctx.strokeStyle = K; ctx.stroke(); charLine([[-20, -330], [-20, -366]], 9, K, 19); charLine([[-20, -330], [10, -318]], 9, K, 20);
    ctx.fillStyle = YO; ctx.globalAlpha = 0.8 * clamp(k * 2); ctx.fillRect(-170, -200, 36, 36); ctx.fillRect(176, -224, 36, 36); ctx.restore(); cur = [-20, -330]; }
  ctx.restore(); return [cx + cur[0] * s, cy + cur[1] * s];
}
function withSolPal(p, fn) { const keep = Object.assign({}, SC); Object.assign(SC, p); try { fn(); } finally { Object.assign(SC, keep); } }
function dropsInside(x, y, w, h, T, n = 10, a = 1) { // 비닐 안쪽 맺힌 땀방울
  const r = rng(11); ctx.save(); ctx.globalAlpha = a;
  for (let i = 0; i < n; i++) { const px = x + (r() - 0.5) * w, py = y + (r() - 0.5) * h + ((T * 20 + i * 13) % 14); ell(px, py, 4.5, 6.5); ctx.fillStyle = 'rgba(160,215,255,.85)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 1.5; ctx.stroke(); }
  ctx.restore();
}
