'use strict';
// ───────── 쥬라기 공통 헬퍼 (DAY 2~) ─────────
function HR(T, x, feet, o, s = 1.1) { groundShadow(x, feet + 6, 105 * s / 1.1, 0.28); jh(x, feet, s, Object.assign({ t: T }, o)); }
function rings(T, cx, cy, ts, maxR = 360, dur = 1.7) {
  ctx.save(); ctx.lineWidth = 6;
  for (const t0 of ts) { const u = (T - t0) / dur; if (u < 0 || u > 1) continue; const r = maxR * eo3(u); ctx.strokeStyle = `rgba(255,255,255,${0.85 * (1 - u)})`; ell(cx, cy, r, r * 0.2); ctx.stroke(); ctx.strokeStyle = `rgba(40,110,120,${0.4 * (1 - u)})`; ctx.lineWidth = 3; ell(cx, cy + 5, r * 0.96, r * 0.2); ctx.stroke(); ctx.lineWidth = 6; }
  ctx.restore();
}
// 소철 열매(주황 구과): 땅에 놓인 것
function cycadCone(x, y, s = 1, rot = 0, bite = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-8, 10); ctx.lineTo(-6, 34); ctx.lineTo(8, 34); ctx.lineTo(10, 10); ctx.closePath(); fs('#8A5A32', 5);
  ctx.beginPath(); ctx.moveTo(0, -116); ctx.bezierCurveTo(46, -100, 58, -30, 44, 8); ctx.quadraticCurveTo(0, 28, -44, 8); ctx.bezierCurveTo(-58, -30, -46, -100, 0, -116); ctx.closePath(); fs('#F28A2E', 6);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(150,60,10,.45)'; ctx.lineWidth = 4;
  for (let r = 0; r < 6; r++) for (let c = -2; c <= 2; c++) { const px = c * 22 + (r % 2) * 11, py = -92 + r * 22; ctx.beginPath(); ctx.moveTo(px - 11, py); ctx.lineTo(px, py + 13); ctx.lineTo(px + 11, py); ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,225,150,.5)'; ell(-20, -60, 9, 36); ctx.fill();
  ctx.restore();
  if (bite > 0) { ctx.save(); ctx.translate(34, -88); ctx.scale(bite, bite); ell(0, 0, 30, 30); fs('#FFE9A8', 5); ell(-12, 12, 14, 14); ctx.fillStyle = '#F28A2E'; ctx.fill(); ctx.restore(); }
  ctx.restore();
}
// 손에 쥐는 용 (holdR/holdL 콜백)
function coneHold(bite = 0) { return (ang) => { ctx.save(); ctx.translate(2, -18); ctx.rotate(0.15); cycadCone(0, 0, 0.78, 0, bite); ctx.restore(); }; }
// 작은 돌
function stoneP(x, y, w, h, seed = 1, pop = 1) {
  if (pop <= 0) return; const k = pop; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  jRock(0, 0, w, h, seed, { c0: '#BEB9A6' }); ctx.restore();
}
// 꼬치 구이용 막대 (holdR/L 콜백 · 손에서 위로)
function fishStickHold(T, rot = 0.35, fishAlpha = 1) {
  return () => {
    ctx.save(); ctx.rotate(rot);
    ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(0, -270); ctx.stroke(); ctx.strokeStyle = '#A9743E'; ctx.lineWidth = 7; ctx.stroke();
    ctx.globalAlpha = fishAlpha; fish(0, -140, 1.25, -Math.PI / 2, T, { col: '#E0A458', fin: '#C47A30' });
    ctx.restore();
  };
}
// 손 위치(월드)에 직접 그리는 꼬치 (캐릭터 앞)
function stickAt(x, y, rot, T, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fishStickHold(T, rot)(); ctx.restore(); }
// 땅에 꽂힌 꼬치 (불 옆)
function fishStickGround(x, y, rot, T, s = 1, doneK = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -300); ctx.stroke(); ctx.strokeStyle = '#A9743E'; ctx.lineWidth = 7; ctx.stroke();
  fish(0, -200, 1.2, -Math.PI / 2, T, { col: mixh('#8EC4D8', '#E0A458', doneK), fin: mixh('#F2A24B', '#C47A30', doneK) });
  ctx.restore();
}
// 개울 위에 펼친 우비(그물)
function rainNet(x, y0, y1, T, a = 0.62) {
  const w = 54 + Math.sin(T * 5) * 3;
  ctx.save(); ctx.beginPath(); ctx.moveTo(x - w, y0); ctx.quadraticCurveTo(x + w * 0.5, (y0 + y1) / 2 - 10, x - w, y1); ctx.lineTo(x + w, y1 + 24); ctx.quadraticCurveTo(x + w * 2, (y0 + y1) / 2 + 14, x + w, y0 + 24); ctx.closePath();
  fs(`rgba(255,226,80,${a})`, 5); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x - w * 0.2, y0 + 12); ctx.lineTo(x - w * 0.2, y1 - 6); ctx.stroke(); ctx.restore();
}
// 손에서 늘어진 우비 주머니 (두 손 위치 L, R = 월드 좌표)
function rainPouch(L, R, sag, T, fishN = 3) {
  const cx = (L[0] + R[0]) / 2, y0 = (L[1] + R[1]) / 2, w = Math.abs(R[0] - L[0]) / 2 + 18;
  ctx.save(); ctx.beginPath(); ctx.moveTo(L[0], L[1]); ctx.bezierCurveTo(L[0] - 24, L[1] + sag * 0.9, cx - w * 0.6, y0 + sag * 1.25, cx, y0 + sag * 1.25); ctx.bezierCurveTo(cx + w * 0.6, y0 + sag * 1.25, R[0] + 24, R[1] + sag * 0.9, R[0], R[1]); ctx.quadraticCurveTo(cx, y0 + 12, L[0], L[1]); ctx.closePath();
  fs('rgba(255,226,80,.5)', 5);
  ctx.save(); ctx.clip();
  for (let i = 0; i < fishN; i++) { const ph = T * 11 + i * 2.1; fish(cx + (i - 1) * 34 + Math.sin(ph) * 8, y0 + sag * 0.72 + Math.cos(ph * 0.8) * 10 - (i === 1 ? 14 : 0), 0.62, -0.7 + Math.sin(ph) * 0.9 + i * 0.8, T, { ph: i }); }
  ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(L[0] + 14, L[1] + 12); ctx.bezierCurveTo(L[0] + 6, L[1] + sag * 0.6, cx - w * 0.4, y0 + sag * 0.95, cx - 10, y0 + sag * 1.1); ctx.stroke();
  ctx.restore();
}
// 손 위치 월드좌표 캡쳐: capture 객체에 L/R 저장
function handCap(cap, base) {
  const inv = base.inverse();
  const f = k => () => { const m = ctx.getTransform(); const p = inv.transformPoint(new DOMPoint(m.e, m.f)); cap[k] = [p.x, p.y]; };
  return { L: f('L'), R: f('R') };
}
// 거대한 포식자 실루엣 + 노란 눈 (그림자 속에서)
function theroSil(x, y, s, rot, T, o = {}) {
  const col = o.col || '#0E1914';
  theroHead(x, y, s, rot, T, { sil: col, flip: o.flip || 1, open: o.open || 0 });
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * (o.flip || 1), s);
  const gl = (o.glow == null ? 1 : o.glow); ctx.globalAlpha = gl; ell(62, -40, 25, 25); ctx.fillStyle = '#FFD84A'; ctx.fill(); ell(66, -40, 6, 19); ctx.fillStyle = '#10140E'; ctx.fill();
  ctx.restore();
}
// ── 발자국 보조 (DAY 3) ──
function print3Path(x, y, s, rot, sq, g) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s * sq); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(26 * g, 58); ctx.ellipse(0, 58, 26 * g, 22 * g, 0, 0, TAU); _toePath(0, 132, 19, g); _toePath(-0.8, 106, 17, g); _toePath(0.8, 106, 17, g); ctx.restore();
}
function printGlow(x, y, s, rot, sq, T, a = 1, col = '#FFE45E') {
  if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; print3Path(x, y, s, rot, sq, 1.16);
  ctx.lineJoin = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 15; ctx.stroke(); ctx.setLineDash([26, 18]); ctx.lineDashOffset = -T * 60; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.stroke(); ctx.restore();
}
function tagBelow(x, y, label, col, T, t0, t1) {
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.28)) * (1 - seg(T, t1 - 0.2, t1));
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.font = `900 40px ${FONT}`; const w = ctx.measureText(label).width + 56; rrect(-w / 2, -34, w, 68, 20); fs(col, 6); txt(label, 0, 3, 40, OL, { stroke: null }); ctx.restore();
}
function postItFlat(x, y, s = 1, rot = 0, pop = 1) {
  if (pop <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * pop, s * pop); rrect(-17, -17, 34, 34, 3); fs('#FFE45E', 4); ctx.strokeStyle = 'rgba(160,120,10,.5)'; ctx.lineWidth = 2; for (const yy of [-6, 1, 8]) { ctx.beginPath(); ctx.moveTo(-9, yy); ctx.lineTo(9, yy); ctx.stroke(); } ctx.restore();
}
// ── DAY 4 보조: 이어폰/음표/소리 호/마른 가지/발 디딤 도해/잠든 포식자 ──
function earbudsOn(x, feet, s = 1.1, sy = 1, tilt = 0) {
  const cy = feet - 418 * s * sy; ctx.save(); ctx.translate(x, cy); ctx.rotate(tilt * Math.PI / 180);
  ctx.lineCap = 'round';
  for (const sd of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sd * 86 * s, 24 * s); ctx.quadraticCurveTo(sd * 98 * s, 130 * s, sd * 34 * s, 196 * s * sy); ctx.strokeStyle = OL; ctx.lineWidth = 8 * s; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.6 * s; ctx.stroke();
    ell(sd * 86 * s, 12 * s, 11 * s, 15 * s); fs('#fff', 4 * s);
  }
  ctx.restore();
}
function notes(x, y, T, n = 4, a = 1) { for (let i = 0; i < n; i++) { const u = (T * 0.7 + i / n) % 1; ctx.save(); ctx.globalAlpha = a * Math.sin(u * Math.PI); txt(i % 2 ? '♪' : '♬', x + Math.sin(u * 6 + i * 2) * 50 + (i - n / 2) * 40, y - u * 240, 64 + (i % 2) * 14, '#FFE45E', { sw: 12 }); ctx.restore(); } }
function soundArcs(x, y, T, t0, dir = 1, n = 3, col = '255,255,255', R = 300) {
  const u = T - t0; if (u < 0 || u > 1.6) return; ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const k = u - i * 0.22; if (k < 0 || k > 1.2) continue; ctx.strokeStyle = `rgba(${col},${0.85 * (1 - k / 1.2)})`; ctx.lineWidth = 12 * (1 - k / 1.6); ctx.beginPath(); ctx.arc(x, y, 50 + R * k, dir > 0 ? -0.8 : Math.PI - 0.8, dir > 0 ? 0.8 : Math.PI + 0.8); ctx.stroke(); }
  ctx.restore();
}
function twigP(x, y, s = 1, rot = 0, crack = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  const seg1 = (x0, y0, x1, y1) => { ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.strokeStyle = OL; ctx.lineWidth = 16; ctx.stroke(); ctx.strokeStyle = '#B58A55'; ctx.lineWidth = 9; ctx.stroke(); };
  const g = crack * 14;
  seg1(-130, 4, -8 - g, -2 - g * 0.3); seg1(8 + g, 2 + g * 0.3, 130, -6); seg1(-70, 0, -100, -34); seg1(60, 0, 96, -28); seg1(90, -4, 120, 24);
  if (crack > 0) { ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 7; for (const sd of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(sd * 18, -10); ctx.lineTo(sd * (50 + i * 26), -40 - i * 26 - crack * 30); ctx.stroke(); } }
  ctx.restore();
}
function solePath(x, y, s) { ctx.beginPath(); for (const [ex, ey, rx, ry] of [[0, -95, 40, 28], [0, -42, 54, 52], [0, 18, 36, 36], [0, 76, 38, 42]]) { ctx.moveTo(x + (ex + rx) * s, y + ey * s); ctx.ellipse(x + ex * s, y + ey * s, rx * s, ry * s, 0, 0, TAU); } }
function footDiagram(cx, cy, T, t0, t1, sc = 1) {
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.3)) * (1 - seg(T, t1 - 0.25, t1));
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k * sc, k * sc); rrect(-440, -190, 880, 380, 34); fs('rgba(255,255,255,.96)', 7);
  const st = Math.min(2, Math.floor((T - t0) / ((t1 - t0) / 3.1)));
  const labs = ['① 바깥쪽 가장자리', '② 발바닥 앞쪽', '③ 체중 천천히'];
  for (let i = 0; i < 3; i++) {
    const sx = -290 + i * 290, on = i <= st; solePath(sx, -20, 0.95); ctx.fillStyle = '#EDEFF3'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
    if (on) { ctx.save(); solePath(sx, -20, 0.95); ctx.clip(); ctx.fillStyle = i === st ? '#13A38C' : '#8FD8C8'; if (i === 0) ctx.fillRect(sx + 18, -170, 80, 300); else if (i === 1) ctx.fillRect(sx - 80, -170, 160, 190); else ctx.fillRect(sx - 80, -170, 160, 330); ctx.restore(); solePath(sx, -20, 0.95); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); }
    txt(labs[i], sx, 142, 36, on ? '#0E7A69' : '#9AA3AE', { stroke: null });
  }
  ctx.restore();
}
function sleepHead(x, y, s, T, flip = 1, a = 1) { // 눈 감고 자는 포식자 머리
  const rot = 0.32 * flip; ctx.save(); ctx.globalAlpha = a; theroHead(x, y, s, rot, T, { open: 0, flip });
  ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * flip, s); ell(62, -40, 29, 29); ctx.fillStyle = '#B5683E'; ctx.fill(); ctx.beginPath(); ctx.moveTo(40, -36); ctx.quadraticCurveTo(62, -26, 84, -36); ctx.lineWidth = 8; ctx.strokeStyle = '#4A2A18'; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
}
function eyesGlow(x, y, T, s = 1, a = 1, gap = 70) {
  const bl = (Math.sin(T * 1.8) > 0.93) ? 0.1 : 1; ctx.save(); ctx.globalAlpha = a;
  ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(x, y, 4, x, y, 150 * s); g.addColorStop(0, 'rgba(255,220,80,.55)'); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; ctx.fillRect(x - 160 * s, y - 160 * s, 320 * s, 320 * s); ctx.globalCompositeOperation = 'source-over';
  for (const sd of [-1, 1]) { ell(x + sd * gap * s / 2, y, 17 * s, 22 * s * bl); ctx.fillStyle = '#FFD84A'; ctx.fill(); ell(x + sd * gap * s / 2, y, 5 * s, 18 * s * bl); ctx.fillStyle = '#10140E'; ctx.fill(); }
  ctx.restore();
}
