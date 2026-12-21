'use strict';
// ───────── 시즌 5 · 고조선 후반(EP57~63) 소품 + 도해 ─────────
// ── 소품 ──
function gFish(x, y, s, T, o = {}) { // 물고기
  const fl = o.flip || 1, col = o.col || '#F28A4A', wg = Math.sin(T * 9 + (o.ph || 0)) * 0.25;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s); if (o.rot) ctx.rotate(o.rot); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.save(); ctx.translate(-44, 0); ctx.rotate(wg); ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(-34, -26); ctx.lineTo(-28, 0); ctx.lineTo(-34, 26); ctx.closePath(); fs(col, 5); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-6, -26); ctx.quadraticCurveTo(8, -52, 24, -24); ctx.closePath(); fs(col, 5);
  ell(0, 0, 56, 30); fs(col, 5);
  ctx.save(); ell(0, 0, 56, 30); ctx.clip(); ell(0, 20, 62, 18); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fill(); ctx.restore();
  ell(30, -6, 6, 6); ctx.fillStyle = OL; ctx.fill(); ell(31.5, -7.5, 2, 2); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(18, 8); ctx.quadraticCurveTo(24, 12, 30, 8); ctx.lineWidth = 3.5; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
const spearHold = a => { ctx.save(); ctx.rotate(0.12); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 90); ctx.lineTo(0, -380); ctx.lineWidth = 17; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#B07A45'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-15, -372); ctx.lineTo(0, -434); ctx.lineTo(15, -372); ctx.closePath(); fs('#D6D3CB', 5); ctx.restore(); };
function gRock(x, feet, s, mossy = false) { // 강가 바위 (mossy: 이끼 낀 미끄러운 돌)
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round';
  ell(0, 6, 110, 16); ctx.fillStyle = 'rgba(30,50,40,.25)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-100, 0); ctx.quadraticCurveTo(-110, -70, -40, -86); ctx.quadraticCurveTo(30, -104, 84, -60); ctx.quadraticCurveTo(116, -26, 100, 0); ctx.closePath(); fs(mossy ? '#7F8F86' : '#A9ADB3', 6);
  if (mossy) { ctx.save(); ctx.clip(); ell(-6, -82, 82, 34); ctx.fillStyle = '#5FB04E'; ctx.fill(); ell(40, -62, 44, 20); ctx.fillStyle = '#4C9A42'; ctx.fill(); ctx.restore(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, -86); ctx.lineTo(-10, -94); ctx.moveTo(10, -90); ctx.lineTo(34, -92); ctx.stroke(); }
  else { ctx.strokeStyle = 'rgba(90,95,100,.45)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-30, -60); ctx.lineTo(10, -48); ctx.moveTo(30, -30); ctx.lineTo(62, -40); ctx.stroke(); }
  ctx.restore();
}
function gStrawBed(x, feet, s = 1) { // 마른 풀 잠자리
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-300, 0); ctx.quadraticCurveTo(-300, -64, -210, -68); ctx.lineTo(210, -68); ctx.quadraticCurveTo(300, -64, 300, 0); ctx.quadraticCurveTo(0, 44, -300, 0); ctx.closePath(); fs('#E2C777', 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(150,110,40,.6)'; ctx.lineWidth = 5; const r = rng(5); for (let i = 0; i < 26; i++) { const sx = -280 + r() * 560, sy = -56 + r() * 76; ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx + (r() - 0.5) * 80, sy - 14 + r() * 10); ctx.stroke(); } ctx.restore();
  ctx.restore();
}
function gHutIn(T, o = {}) { // 움집 안쪽 (카메라 좌표계)
  const GYI = o.gy || 1500, vt = o.vent == null ? 1 : o.vent, g = ctx.createLinearGradient(0, 300, 0, GYI + 200); g.addColorStop(0, '#3A281B'); g.addColorStop(1, '#6B4A30'); ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.save(); ctx.strokeStyle = 'rgba(20,10,5,.5)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (let i = -6; i <= 6; i++) { ctx.beginPath(); ctx.moveTo(540 + i * 12, 340); ctx.quadraticCurveTo(540 + i * 150, 900, 540 + i * 250, GYI - 20); ctx.stroke(); }
  for (const yy of [560, 800, 1040, 1280]) { ctx.beginPath(); ctx.moveTo(-40, yy + 90); ctx.quadraticCurveTo(540, yy - 100, 1120, yy + 90); ctx.stroke(); } ctx.restore();
  if (vt > 0.3 && o.day !== false) { ctx.save(); ctx.globalAlpha = 0.16 * vt; ctx.beginPath(); ctx.moveTo(430, 380); ctx.lineTo(650, 380); ctx.lineTo(820, GYI); ctx.lineTo(260, GYI); ctx.closePath(); ctx.fillStyle = '#E9F6FF'; ctx.fill(); ctx.restore(); }
  ell(540, 360, 40 + 90 * vt, 14 + 34 * vt); fs(vt > 0.3 ? (o.day === false ? '#14204A' : '#CFE9FF') : '#2A1C12', 6);
  ell(540, GYI + 30, 560, 84); fs('#8A6540', 7);
}
function gColumn(x, y, T, h, a = 1, col = '#EDEDEA') { // 높이 솟는 연기 기둥
  if (a <= 0.01) return; ctx.save();
  for (let i = 0; i < 10; i++) { const ph = (T * 0.32 + i / 10) % 1; ctx.globalAlpha = a * 0.92 * (1 - ph * 0.6) * Math.min(1, ph * 8); const r = 20 + ph * 44; ell(x + Math.sin(ph * 5 + i) * 22 * ph + ph * 40, y - ph * h, r, r * 0.9); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(90,90,90,.3)'; ctx.stroke(); }
  ctx.restore();
}
function gBeacon(x, feet, s, T, o = {}) { // 봉수대: o.fire=[a,b,c] 0~1, o.smoke=[a,b,c] 0~1
  const F = o.fire || [0, 0, 0], Sm = o.smoke || [0, 0, 0];
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 6, 240, 30); ctx.fillStyle = 'rgba(30,60,30,.22)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-170, 0); ctx.lineTo(-112, -330); ctx.lineTo(112, -330); ctx.lineTo(170, 0); ctx.closePath(); fs('#B7B1A4', 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(80,76,68,.55)'; ctx.lineWidth = 5; for (let i = 1; i < 5; i++) { const yy = -i * 66; ctx.beginPath(); ctx.moveTo(-200, yy); ctx.lineTo(200, yy); ctx.stroke(); for (let j = -3; j <= 3; j++) { const xx = j * 60 + (i % 2) * 30; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx, yy + 66); ctx.stroke(); } } ctx.restore();
  rrect(-136, -356, 272, 30, 8); fs('#8D877A', 6);
  [-84, 0, 84].forEach((cx, i) => { rrect(cx - 28, -392, 56, 40, 9); fs('#6E6A60', 6); if (F[i] > 0.02) { ctx.save(); ctx.translate(cx, -388); ctx.scale(0.78 * F[i], 0.78 * F[i]); gFlame(40, 70); ctx.fillStyle = '#FF9A2E'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); gFlame(20, 40); ctx.fillStyle = '#FFE066'; ctx.fill(); ctx.restore(); } });
  [-84, 0, 84].forEach((cx, i) => { if (Sm[i] > 0.02) gColumn(cx, -396, T + i * 0.7, 760, Sm[i], o.col || '#F0EFEA'); });
  ctx.restore();
}
function gElevDoor(x, feet, s, T, open = 0) { // 들판에 서 있는 엘리베이터 문
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round';
  ell(0, 6, 180, 20); ctx.fillStyle = 'rgba(30,60,30,.25)'; ctx.fill();
  if (open > 0.05) { ctx.save(); ctx.globalAlpha = 0.5 * open; const g = ctx.createRadialGradient(0, -200, 20, 0, -200, 360); g.addColorStop(0, 'rgba(255,248,200,.9)'); g.addColorStop(1, 'rgba(255,248,200,0)'); ctx.fillStyle = g; ctx.fillRect(-380, -560, 760, 640); ctx.restore(); }
  rrect(-136, -450, 272, 450, 16); fs('#9AA4B0', 8);
  rrect(-112, -424, 224, 424, 8); fs('#FFF3C4', 5);
  ctx.save(); rrect(-112, -424, 224, 424, 8); ctx.clip(); const pw = 112, off = open * 104;
  rrect(-112 - off, -424, pw, 424, 0); fs('#C7CED8', 5); rrect(0 + off, -424, pw, 424, 0); fs('#C7CED8', 5); ctx.restore();
  rrect(-50, -498, 100, 40, 10); fs('#1B2236', 6); txt('▲', 0, -478, 26, '#FF7A59', { stroke: null });
  ctx.restore();
}
function gDebris(T, y, a = 1) { // 떠내려오는 통나무
  ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const x = ((T * (150 + i * 40) + i * 520) % 1700) - 300, yy = y + 30 + i * 36 + Math.sin(T * 2 + i) * 6; ctx.save(); ctx.translate(x, yy); ctx.rotate(Math.sin(T + i) * 0.1 + i * 0.1); rrect(-80, -14, 160, 28, 14); fs('#8A5A32', 5); ell(80, 0, 9, 14); fs('#C79A66', 4); ctx.restore(); } ctx.restore();
}
const cutHold = a => { ctx.save(); ctx.translate(0, 2); ctx.beginPath(); ctx.moveTo(-14, -8); ctx.lineTo(12, 8); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.strokeStyle = '#D93F3F'; ctx.stroke(); ctx.restore(); };
const wrapHold = a => { ctx.save(); rrect(-28, -26, 56, 50, 14); fs('#FAF6EA', 5); ctx.strokeStyle = 'rgba(120,100,70,.5)'; ctx.lineWidth = 3; for (const yy of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(-28, yy); ctx.lineTo(28, yy - 6); ctx.stroke(); } ctx.restore(); };
const stripHold = a => { ctx.save(); ctx.rotate(0.1); rrect(-10, -26, 20, 110, 8); fs('#FAF6EA', 5); ctx.restore(); };
const gStarPts = [[-230, 40], [-160, 10], [-95, 0], [-35, 8], [-20, 70], [60, 80], [66, 10]]; // 북두칠성 (알카이드→두베)
function gStar5(x, y, r, col = '#FFF6B8') { ctx.save(); ctx.translate(x, y); ctx.beginPath(); for (let i = 0; i < 10; i++) { const rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.stroke(); ctx.restore(); }
function gDipper(cx, cy, s, T, a = 1, o = {}) { // 북두칠성 + 북극성 (o.lines, o.ptr 0~1)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(cx, cy); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const L = o.lines == null ? 1 : o.lines, P = o.ptr || 0;
  ctx.strokeStyle = 'rgba(190,220,255,.75)'; ctx.lineWidth = 6; ctx.beginPath(); const pts = gStarPts.slice(0, 4).concat([gStarPts[5], gStarPts[6], gStarPts[3]]); const n = Math.max(1, Math.floor(L * (pts.length - 1)) + 1); pts.slice(0, n + 1).forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-20, 70); ctx.lineTo(60, 80); ctx.moveTo(-35, 8); ctx.lineTo(-20, 70); if (L > 0.8) ctx.stroke();
  if (P > 0.01) { const ex = 66 + 6 / 70 * 350 * P, ey = 10 - 350 * P; ctx.setLineDash([16, 14]); ctx.strokeStyle = '#FFD25A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(60, 80); ctx.lineTo(ex, ey); ctx.stroke(); ctx.setLineDash([]); }
  gStarPts.forEach((p, i) => gStar5(p[0], p[1], 15 + (i === 5 || i === 6 ? 4 : 0) + Math.sin(T * 3 + i) * 1.5));
  if (P > 0.95) { const g = ctx.createRadialGradient(96, -340, 6, 96, -340, 70); g.addColorStop(0, 'rgba(255,220,110,.9)'); g.addColorStop(1, 'rgba(255,220,110,0)'); ctx.fillStyle = g; ctx.fillRect(26, -410, 140, 140); gStar5(96, -340, 24, '#FFD25A'); }
  ctx.restore();
}

// ── 도해: EP57 마을 ──
function greetDia(w, h, T, k) { gSteps(w, h, T, k, '낯선 마을에서는', [['먼저 인사해요', '웃으며 천천히 다가가요', '#E8574A'], ['이름을 말해요', '"저는 하루예요"', '#F5A83C'], ['도움을 청해요', '필요한 걸 쉬운 말로', '#3DCB74']]); }
function gestureDia(w, h, T, k) {
  gdBG(w, h, '말이 안 통하면'); const k1 = gdPop(k, 0.1, 0.4), k2 = gdPop(k, 0.35, 0.65);
  const bub = (cx, cy, kk, draw) => { if (kk < 0.01) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(kk, kk); ell(0, 0, 96, 78); fs('#fff', 6); ctx.beginPath(); ctx.moveTo(-18, 66); ctx.lineTo(-40, 104); ctx.lineTo(10, 74); ctx.closePath(); fs('#fff', 6); draw(); ctx.restore(); };
  bub(w * 0.28, h * 0.4, k1, () => { ctx.beginPath(); ctx.moveTo(0, -42); ctx.bezierCurveTo(34, 0, 40, 20, 24, 36); ctx.bezierCurveTo(8, 50, -26, 44, -30, 20); ctx.bezierCurveTo(-34, 0, -14, -14, 0, -42); ctx.closePath(); fs('#6EC1EE', 5); ell(-8, 14, 7, 11); ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fill(); });
  bub(w * 0.72, h * 0.4, k2, () => { gHut(0, 36, 0.17, {}); });
  gTag(w / 2, h * 0.84, '그림 · 몸짓으로 전해요', '#2F8F4E', gdPop(k, 0.65, 0.9), 28);
}
function thanksDia(w, h, T, k) { gSteps(w, h, T, k, '도움을 받으면', [['고개 숙여 인사해요', '두 손으로 받아요', '#E8574A'], ['"고맙습니다"', '웃으며 말해요', '#F5A83C'], ['받은 만큼 나눠요', '내가 줄 수 있는 걸로', '#3DCB74']]); }
// ── EP58 잠자리 ──
function floorDia(w, h, T, k) {
  gdBG(w, h, '바닥이 더 추워요'); const gy = h * 0.78, half = (cx, kk, straw) => {
    ctx.save(); ctx.translate(cx, 0); ctx.scale(kk, kk); ctx.translate(0, h * (1 - kk) * 0.3); rrect(-100, gy, 200, h - gy - 10, 8); fs('#9B7B5A', 5);
    ctx.strokeStyle = '#4AA3E8'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (const dx of [-56, 0, 56]) { const b = (T * 1.4 + dx * 0.01) % 1, top = straw ? gy - 28 : gy - 92; ctx.save(); ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.moveTo(dx, gy - 6 - b * 8); ctx.lineTo(dx, top); ctx.moveTo(dx - 12, top + 18); ctx.lineTo(dx, top); ctx.lineTo(dx + 12, top + 18); ctx.stroke(); ctx.restore(); }
    if (straw) { rrect(-100, gy - 34, 200, 30, 10); fs('#E2C777', 5); } rrect(-92, gy - (straw ? 62 : 58) - 30, 184, 30, 15); fs('#FFE0E6', 5);
    gMark(0, gy - 120, straw, 0.9, 1); ctx.restore(); };
  half(w * 0.27, gdPop(k, 0.05, 0.4), false); half(w * 0.73, gdPop(k, 0.4, 0.75), true);
  gTag(w * 0.27, 98, '맨바닥', '#E8574A', gdPop(k, 0.1, 0.4), 24); gTag(w * 0.73, 98, '풀을 깔면', '#2F8F4E', gdPop(k, 0.45, 0.8), 24);
}
function ventDia(w, h, T, k) {
  gdBG(w, h, '연기가 나갈 길'); const cx = w * 0.5, by = h * 0.9, kk = gdPop(k, 0.05, 0.35);
  ctx.save(); ctx.translate(cx, by); ctx.scale(kk * 0.78, kk * 0.78); ctx.beginPath(); ctx.moveTo(-170, 0); ctx.quadraticCurveTo(-150, -170, -34, -200); ctx.lineTo(34, -200); ctx.quadraticCurveTo(150, -170, 170, 0); ctx.closePath(); fs('#D9B86A', 7);
  ctx.beginPath(); ctx.moveTo(-134, 0); ctx.quadraticCurveTo(-120, -130, -26, -166); ctx.lineTo(26, -166); ctx.quadraticCurveTo(120, -130, 134, 0); ctx.closePath(); ctx.fillStyle = '#4A3322'; ctx.fill();
  rrect(-34, -214, 68, 26, 8); fs('#2A1C12', 5); gFire(0, -4, 0.34, T, 1); ctx.restore();
  const ak = gdPop(k, 0.4, 0.75); if (ak > 0.01) { ctx.save(); ctx.globalAlpha = ak; ctx.strokeStyle = '#8D8D88'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.setLineDash([14, 12]); ctx.lineDashOffset = -T * 40; ctx.beginPath(); ctx.moveTo(cx, by - 176); ctx.lineTo(cx, by - 226); ctx.stroke(); ctx.setLineDash([]); ctx.beginPath(); ctx.moveTo(cx - 14, by - 212); ctx.lineTo(cx, by - 230); ctx.lineTo(cx + 14, by - 212); ctx.stroke(); ctx.strokeStyle = '#4AA3E8'; ctx.beginPath(); ctx.moveTo(w * 0.9, by - 30); ctx.lineTo(w * 0.7, by - 30); ctx.moveTo(w * 0.74, by - 44); ctx.lineTo(w * 0.7, by - 30); ctx.lineTo(w * 0.74, by - 16); ctx.stroke(); ctx.restore(); }
  gTag(w * 0.24, 100, '환기구를 열어요', '#E8574A', gdPop(k, 0.7, 0.95), 26);
}
function hearthDia(w, h, T, k) { gSteps(w, h, T, k, '자기 전에 불은', [['불씨를 재로 덮어요', '바람에 날리지 않게', '#E8574A'], ['불붙은 건 치워요', '짚·옷가지는 멀리', '#F5A83C'], ['연기가 없는지 봐요', '꺼진 걸 확인해요', '#3DCB74']]); }
// ── EP59 물고기 ──
function slipDia(w, h, T, k) {
  gdBG(w, h, '발 디딜 곳을 살펴요'); const k1 = gdPop(k, 0.05, 0.4), k2 = gdPop(k, 0.4, 0.75);
  ctx.save(); ctx.translate(w * 0.27, h * 0.76); ctx.scale(k1, k1); gRock(0, 0, 1.0, true); gMark(0, -150, false, 1, 1); ctx.restore();
  ctx.save(); ctx.translate(w * 0.73, h * 0.76); ctx.scale(k2, k2); gRock(0, 0, 1.0, false); gMark(0, -150, true, 1, 1); ctx.restore();
  gTag(w * 0.27, h * 0.9, '이끼 낀 돌', '#E8574A', gdPop(k, 0.15, 0.45), 24); gTag(w * 0.73, h * 0.9, '마르고 평평한 돌', '#2F8F4E', gdPop(k, 0.5, 0.8), 24);
}
function cookDia(w, h, T, k) {
  gdBG(w, h, '꼭 익혀 먹어요'); const fk = clamp(k * 3);
  gFire(w * 0.3, h * 0.82, 0.5, T, fk); gFish(w * 0.3, h * 0.5, 0.9, T * 0.2, { rot: -0.1 });
  gTag(w * 0.74, h * 0.4, '속까지', '#E8574A', gdPop(k, 0.4, 0.65), 34); gTag(w * 0.74, h * 0.62, '노릇하게', '#F5A83C', gdPop(k, 0.55, 0.8), 30);
  gMark(w * 0.74, h * 0.82, true, 1.1, gdPop(k, 0.75, 0.95));
}
function enoughDia(w, h, T, k) { gSteps(w, h, T, k, '자연에서는', [['먹을 만큼만 잡아요', '욕심내지 않아요', '#E8574A'], ['작은 건 놓아줘요', '다시 물로 돌려보내요', '#F5A83C'], ['자리를 정리해요', '쓰레기는 가져가요', '#3DCB74']]); }
// ── EP60 응급처치 ──
function gHand(x, y, s, cut = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; for (let i = 0; i < 4; i++) { rrect(-60 + i * 31, -112 + (i === 0 || i === 3 ? 18 : 0), 26, 90, 13); fs('#F4C9A0', 6); } rrect(-70, -40, 140, 100, 34); fs('#F4C9A0', 6); if (cut) { ctx.beginPath(); ctx.moveTo(-24, 6); ctx.lineTo(24, 22); ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = '#D93F3F'; ctx.stroke(); } ctx.restore(); }
function washDia(w, h, T, k) {
  gdBG(w, h, '흐르는 물로 씻어요'); const kk = gdPop(k, 0.05, 0.35); gHand(w * 0.5, h * 0.74, 0.95 * kk, true);
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 0.3); ctx.beginPath(); ctx.moveTo(w * 0.5 - 40, 62); ctx.lineTo(w * 0.5 + 40, 62); ctx.lineTo(w * 0.5 + 30, h * 0.52); ctx.lineTo(w * 0.5 - 30, h * 0.52); ctx.closePath(); fs('rgba(110,193,238,.85)', 5); ctx.restore();
  ctx.save(); ctx.fillStyle = '#6EC1EE'; for (let i = 0; i < 6; i++) { const ph = (T * 1.4 + i / 6) % 1; ctx.globalAlpha = clamp(k * 3 - 0.3) * (1 - ph); ell(w * 0.5 + (i % 3 - 1) * 38, h * 0.52 + ph * h * 0.22, 6, 9); ctx.fill(); } ctx.restore();
  gTag(w * 0.2, h * 0.86, '깨끗한 물', '#2B8FD8', gdPop(k, 0.6, 0.85), 24);
}
function pressDia(w, h, T, k) {
  gdBG(w, h, '천으로 꾹 눌러요'); const kk = gdPop(k, 0.05, 0.35); gHand(w * 0.5, h * 0.78, 0.95 * kk, true);
  const ck = gdPop(k, 0.3, 0.55); if (ck > 0.01) { ctx.save(); ctx.translate(w * 0.5, h * 0.62 + Math.sin(T * 5) * 4 * ck); ctx.scale(ck, ck); rrect(-70, -26, 140, 52, 14); fs('#FAF6EA', 6); ctx.restore(); }
  const ak = gdPop(k, 0.5, 0.75); if (ak > 0.01) { ctx.save(); ctx.globalAlpha = ak; ctx.strokeStyle = '#E8574A'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w * 0.5, 74); ctx.lineTo(w * 0.5, h * 0.44); ctx.moveTo(w * 0.5 - 24, h * 0.44 - 24); ctx.lineTo(w * 0.5, h * 0.44); ctx.lineTo(w * 0.5 + 24, h * 0.44 - 24); ctx.stroke(); ctx.restore(); }
  gTag(w * 0.82, h * 0.3, '오래 꾹', '#E8574A', gdPop(k, 0.7, 0.95), 28);
}
function wrapDia(w, h, T, k) { gSteps(w, h, T, k, '그다음에는', [['깨끗한 천으로 감싸요', '너무 세게는 말고요', '#E8574A'], ['손을 높이 들어요', '피가 천천히 멎어요', '#F5A83C'], ['깊으면 도움을 청해요', '어른께 꼭 알려요', '#3DCB74']]); }
// ── EP61 별 ──
function skyBG(w, h) { const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#0F1A44'); g.addColorStop(1, '#27418A'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); const r = rng(77); ctx.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 26; i++) { ell(r() * w, r() * h, 2 + r() * 2, 2 + r() * 2); ctx.fill(); } }
function dipperDia(w, h, T, k) {
  skyBG(w, h); txt('북두칠성 → 북극성', w / 2, 40, 32, '#FFE9A8', { stroke: null });
  gDipper(w * 0.5, h * 0.8, Math.min(w, h) / 760, T, 1, { lines: clamp(k * 2.4), ptr: eio(seg(k, 0.5, 0.9)) });
  if (k > 0.9) gTag(w * 0.2, h * 0.9, '끝 두 별의 5배', '#F5A83C', clamp((k - 0.9) * 10), 22);
}
function northDia(w, h, T, k) {
  skyBG(w, h); txt('북극성은 늘 북쪽', w / 2, 40, 32, '#FFE9A8', { stroke: null }); const kk = gdPop(k, 0.1, 0.45), cx = w / 2, cy = h * 0.6, R = Math.min(w, h) * 0.26;
  ctx.save(); ctx.translate(cx, cy); ctx.scale(kk, kk); ell(0, 0, R, R); fs('#EEF4FF', 6); for (const [t, x, y, c] of [['북', 0, -R * 0.68, '#E8574A'], ['동', R * 0.68, 0, '#1B2236'], ['남', 0, R * 0.68, '#1B2236'], ['서', -R * 0.68, 0, '#1B2236']]) txt(t, x, y + 2, 34, c, { stroke: null });
  ctx.beginPath(); ctx.moveTo(0, -R * 0.4); ctx.lineTo(10, 0); ctx.lineTo(-10, 0); ctx.closePath(); fs('#E8574A', 4); ctx.restore();
  const sk = gdPop(k, 0.45, 0.8); if (sk > 0.01) { ctx.save(); ctx.translate(cx, cy - R - 38); ctx.scale(sk, sk); gStar5(0, 0, 24, '#FFD25A'); ctx.restore(); }
}
function eastDia(w, h, T, k) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFC27A'); g.addColorStop(0.6, '#FFE9B8'); g.addColorStop(1, '#B7DB8A'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); txt('해 뜨는 쪽이 동쪽', w / 2, 40, 32, '#9A4A12', { stroke: null });
  const gy = h * 0.72; const u = eio(seg(k, 0.1, 0.7)); ell(w * 0.74, gy + 30 - u * 110, 64, 64); fs('#FFD25A', 6); ctx.fillStyle = '#9DC965'; ctx.fillRect(0, gy, w, h - gy); ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  gTag(w * 0.74, gy + 56, '동쪽', '#E8574A', gdPop(k, 0.6, 0.85), 28); gTag(w * 0.22, gy + 56, '서쪽', '#6B7280', gdPop(k, 0.7, 0.95), 28);
}
// ── EP62 불어난 강 ──
function floodDia(w, h, T, k) {
  gdBG(w, h, '불어난 강은 건너지 않아요', '#8A4A1C'); const y = h * 0.42; ctx.save(); ctx.beginPath(); for (let x = 0; x <= w; x += 20) { const yy = y + Math.sin(x / 40 + T * 4) * 8; x ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.lineTo(w, h * 0.78); ctx.lineTo(0, h * 0.78); ctx.closePath(); fs('#C9A26B', 6); ctx.restore();
  ctx.fillStyle = '#9DC965'; ctx.fillRect(0, h * 0.78, w, h * 0.22); ctx.fillRect(0, h * 0.28, w * 0.16, h * 0.12);
  const kk = gdPop(k, 0.1, 0.4); ctx.save(); ctx.translate(w * 0.08, h * 0.28); ctx.scale(kk, kk); ell(0, -28, 16, 16); fs('#fff', 5); rrect(-14, -12, 28, 44, 10); fs('#FFE0E6', 5); ctx.restore();
  const ak = gdPop(k, 0.4, 0.7); if (ak > 0.01) { ctx.save(); ctx.globalAlpha = ak; ctx.strokeStyle = '#E8574A'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(w * 0.2, h * 0.32); ctx.lineTo(w * 0.82, h * 0.32); ctx.stroke(); ctx.setLineDash([]); ctx.restore(); gMark(w * 0.52, h * 0.32, false, 1.2, ak); }
}
function highDia(w, h, T, k) {
  gdBG(w, h, '높은 곳으로 피해요'); const wl = h * 0.78 - eio(seg(k, 0.1, 0.6)) * h * 0.12; ctx.fillStyle = '#C9A26B'; ctx.fillRect(0, wl, w, h - wl);
  ctx.beginPath(); ctx.moveTo(w * 0.3, h); ctx.quadraticCurveTo(w * 0.62, h * 0.18, w * 1.0, h * 0.62); ctx.lineTo(w, h); ctx.closePath(); fs('#9DC965', 6);
  const kk = gdPop(k, 0.45, 0.75); ctx.save(); ctx.translate(w * 0.64, h * 0.3); ctx.scale(kk, kk); ell(0, -28, 16, 16); fs('#fff', 5); rrect(-14, -12, 28, 44, 10); fs('#FFE0E6', 5); gMark(60, -20, true, 0.8, 1); ctx.restore();
  gTag(w * 0.22, h * 0.3, '물이 차올라요', '#8A4A1C', gdPop(k, 0.2, 0.5), 22);
}
function crossDia(w, h, T, k) { gSteps(w, h, T, k, '건널 수 있을 때는', [['물이 줄기를 기다려요', '높은 곳에서 쉬어요', '#E8574A'], ['지팡이로 깊이 재요', '허리 아래만 건너요', '#F5A83C'], ['발을 하나씩 옮겨요', '무리하지 않아요', '#3DCB74']]); }
// ── EP63 봉화 ──
function threeDia(w, h, T, k) {
  gdBG(w, h, '신호는 세 번씩'); for (let i = 0; i < 3; i++) { const kk = gdPop(k, 0.1 + i * 0.22, 0.35 + i * 0.22), cx = w * (0.22 + i * 0.28); if (kk < 0.01) continue; gColumn(cx, h * 0.66, T + i, h * 0.4, kk * 0.9); gFire(cx, h * 0.8, 0.4 * kk, T, 1); ctx.save(); ctx.translate(cx, h * 0.9); ell(0, 0, 22, 22); fs('#F26B21', 4); txt(String(i + 1), 0, 2, 28, '#fff', { stroke: null }); ctx.restore(); }
}
function dayNightDia(w, h, T, k) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#BFE6FA'); g.addColorStop(1, '#F1F8E6'); ctx.fillStyle = g; ctx.fillRect(0, 0, w / 2, h); const g2 = ctx.createLinearGradient(0, 0, 0, h); g2.addColorStop(0, '#0F1A44'); g2.addColorStop(1, '#27418A'); ctx.fillStyle = g2; ctx.fillRect(w / 2, 0, w / 2, h);
  const k1 = gdPop(k, 0.05, 0.35), k2 = gdPop(k, 0.35, 0.65); ctx.save(); ctx.translate(w * 0.25, h * 0.2); ctx.scale(k1, k1); ell(0, 0, 36, 36); fs('#FFD25A', 5); ctx.restore(); gColumn(w * 0.25 - 10, h * 0.9, T, h * 0.5, k1);
  ctx.save(); ctx.translate(w * 0.75, h * 0.2); ctx.scale(k2, k2); ell(0, 0, 36, 36); fs('#FFF3C4', 5); ell(14, -6, 30, 30); ctx.fillStyle = '#16245A'; ctx.fill(); ctx.restore(); gFire(w * 0.75, h * 0.9, 0.55 * k2, T, 1);
  gTag(w * 0.25, h * 0.1 + 36, '낮엔 연기', '#2F8F4E', gdPop(k, 0.5, 0.8), 24); gTag(w * 0.75, h * 0.1 + 36, '밤엔 불빛', '#F5A83C', gdPop(k, 0.65, 0.95), 24);
}
function waitDia(w, h, T, k) { gSteps(w, h, T, k, '신호를 보낸 뒤에는', [['그 자리에서 기다려요', '움직이면 찾기 어려워요', '#E8574A'], ['신호는 계속 이어가요', '불씨와 연기를 지켜요', '#F5A83C'], ['침착하게 체력을 아껴요', '물도 조금씩 마셔요', '#3DCB74']]); }
