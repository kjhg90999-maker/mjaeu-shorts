'use strict';
// ───────── 북극 DAY 3 (통산 27일째) · 얼음 위를 걷는 법 ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '와, [[바다]]가 꽁꽁 얼었네!', size: 62 }, { t0: 2.6, t1: 5.2, txt: '건너가면 [[지름길]]이겠어!', size: 66 },
  { t0: 5.9, t1: 7.9, txt: '어? 얼음에서 [[소리]]가 나!', size: 62 }, { t0: 8.3, t1: 10.6, txt: '얼음에서 [[소리]]가 나면\n위험해요', size: 64 },
  { t0: 11.0, t1: 12.9, txt: '그래도 [[조금만]] 더 가볼까?', size: 60 },
  { t0: 13.4, t1: 15.2, txt: '앗! 얼음이 [[갈라져]]!', size: 74 }, { t0: 15.6, t1: 17.4, txt: '[[달리면]] 더 위험해!', size: 78 },
  { t0: 17.8, t1: 19.6, txt: '몸을 [[낮추자]]!', size: 84 }, { t0: 20.0, t1: 22.3, txt: '서 있지 말고\n[[엎드려요]]', size: 70 },
  { t0: 22.8, t1: 24.6, txt: '[[손]]이 너무 차가워!', size: 78 }, { t0: 25.0, t1: 27.0, txt: '[[핫팩]]을 장갑 속에!', size: 70 },
  { t0: 27.4, t1: 29.4, txt: '이제 [[기어서]] 돌아가자!', size: 62 }, { t0: 29.6, t1: 31.0, txt: '[[따뜻]]해졌어!', size: 84 },
  { t0: 31.4, t1: 33.4, txt: '[[천천히]]… 천천히…', size: 76 }, { t0: 33.8, t1: 36.2, txt: '엎드리면\n[[무게]]가 퍼져요', size: 68 },
  { t0: 36.6, t1: 39.0, txt: '내 [[발자국]] 따라가자!', size: 66 },
  { t0: 40.4, t1: 42.4, txt: '여긴 [[두꺼워]] 보여!', size: 70 }, { t0: 42.8, t1: 44.4, txt: '휴, [[살았다]]!', size: 84 },
  { t0: 44.8, t1: 47.0, txt: '다음엔 [[돌아서]] 가야지!', size: 64 }, { t0: 47.4, t1: 50.3, txt: '얼음 위에선\n[[안전]]이 먼저야!', size: 68 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 1.0, t1: 2.0, txt: '뽀득뽀득', x: 240, y: 1200, size: 74, fill: '#FFFFFF', rot: -0.04, shake: 3 },
  { t0: 6.0, t1: 7.2, txt: '끼이익…', x: 950, y: 1130, size: 84, fill: '#BFE3FF', rot: 0.05, shake: 5 },
  { t0: 9.0, t1: 10.1, txt: '끼익…', x: 250, y: 1150, size: 76, fill: '#BFE3FF', rot: -0.05, shake: 5 },
  { t0: 13.4, t1: 14.9, txt: '쩌억!!', x: 540, y: 780, size: 128, fill: '#FF9A8A', rot: -0.05, shake: 14 },
  { t0: 15.8, t1: 16.8, txt: '쩍쩍', x: 940, y: 1180, size: 80, fill: '#BFE3FF', rot: 0.05, shake: 6 },
  { t0: 19.1, t1: 20.2, txt: '털썩!', x: 330, y: 1160, size: 92, fill: '#FFFFFF', rot: -0.05, shake: 8 },
  { t0: 26.3, t1: 27.3, txt: '쏙!', x: 560, y: 1130, size: 88, fill: '#FFD08A', rot: 0.05, shake: 4 },
  { t0: 29.8, t1: 30.9, txt: '따끈~', x: 300, y: 1140, size: 80, fill: '#FFB07A', rot: -0.05 },
  { t0: 32.0, t1: 33.0, txt: '슥… 슥…', x: 800, y: 1150, size: 78, fill: '#FFFFFF', rot: 0.05, shake: 3 },
  { t0: 43.0, t1: 44.2, txt: '쩌억!', x: 930, y: 900, size: 110, fill: '#FF9A8A', rot: 0.06, shake: 10 },
  { t0: 43.5, t1: 44.7, txt: '첨벙!', x: 990, y: 1230, size: 88, fill: '#9BD4FF', rot: -0.05, shake: 6 },
];
// ── 월드 좌표 ──
const SCRX = 700;
function hxW(T) { if (T < 5.4) return 150 + 60 * T; if (T < 8.3) return 474; if (T < 13.0) return 474 + 40 * (T - 8.3); if (T < 29.6) return 662; if (T < 40) return 662 - 36 * (T - 29.6); return 288; }
function camP(T) { return hxW(T) - (T >= 55.5 ? 420 : SCRX); }
const FY = 1340;
function fpTrail(camp, maxW) { // 발자국
  for (let i = 0; i < 12; i++) { const wx = 120 + i * 50; if (wx > maxW - 18) break; const x = wx - camp, y = FY + 22 + (i % 2) * 30; if (x < -40 || x > W + 40) continue; ell(x, y, 15, 6.5, -0.1); ctx.fillStyle = 'rgba(110,150,190,.6)'; ctx.fill(); }
}
function patchE(camp, col, rim) { ell(840 - camp, 1400, 380, 96); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = rim; ctx.lineWidth = 5; ctx.stroke(); }
const CRK = [[[662, 1378], [632, 1390], [600, 1370], [566, 1394], [530, 1380], [498, 1400]], [[662, 1378], [700, 1392], [736, 1370], [784, 1398], [846, 1382], [905, 1404], [960, 1386]], [[736, 1370], [752, 1340], [790, 1330]], [[600, 1370], [588, 1346], [552, 1340]], [[846, 1382], [868, 1420], [920, 1430]]];
function crackLines(camp, k, wd = 7) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const pass of [0, 1]) {
    ctx.strokeStyle = pass ? '#EAF6FF' : '#1D4A70'; ctx.lineWidth = pass ? wd * 0.35 : wd;
    CRK.forEach((pl, bi) => { const kk = clamp(k * 1.3 - (bi > 1 ? 0.3 : 0)); if (kk <= 0) return; const n = (pl.length - 1) * kk; ctx.beginPath(); ctx.moveTo(pl[0][0] - camp, pl[0][1] - (pass ? 2 : 0));
      for (let j = 1; j <= Math.ceil(n); j++) { const f = Math.min(1, n - (j - 1)), a = pl[j - 1], b = pl[j]; ctx.lineTo(a[0] + (b[0] - a[0]) * f - camp, a[1] + (b[1] - a[1]) * f - (pass ? 2 : 0)); } ctx.stroke(); });
  }
  ctx.restore();
}
function iceScene(T, o = {}) {
  const cp = camP(T);
  stageA('edge', T, cp * 0.6, Object.assign({ sunX: 760, sunY: 460, sunR: 1.2, wind: 0.05, iceY: 1250 }, o.st || {}));
  const col = o.col || 'rgba(150,200,235,.38)';
  if (!o.noPatch) patchE(cp, col, 'rgba(110,170,215,.8)');
  return cp;
}
// 소품 · 도해
function packProp(a) { ctx.save(); ctx.translate(0, -12); ctx.scale(1.1, 1.1); drawItemIconA(1, 0); ctx.restore(); }
function pressureDiagram(w, h, T) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#F7FBFF'; ctx.fillRect(0, h * 0.62, w, h * 0.38); ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, h * 0.62); ctx.lineTo(w, h * 0.62); ctx.stroke();
  const pulse = 0.5 + 0.5 * Math.sin(T * 6);
  // 왼쪽: 서 있기
  ctx.save(); ctx.translate(w * 0.27, h * 0.62); ctx.lineCap = 'round';
  ctx.strokeStyle = OL; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, -100); ctx.lineTo(0, -34); ctx.moveTo(0, -34); ctx.lineTo(-14, 0); ctx.moveTo(0, -34); ctx.lineTo(14, 0); ctx.moveTo(0, -84); ctx.lineTo(-24, -52); ctx.moveTo(0, -84); ctx.lineTo(24, -52); ctx.stroke();
  ell(0, -122, 22, 22); fs('#FFE0B8', 6);
  ctx.fillStyle = `rgba(234,74,61,${0.7 + 0.3 * pulse})`; ell(0, 6, 28, 8); ctx.fill();
  ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 7; for (const dx of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(dx, 40 + pulse * 6); ctx.lineTo(dx, 76 + pulse * 6); ctx.moveTo(dx - 8, 66 + pulse * 6); ctx.lineTo(dx, 78 + pulse * 6); ctx.lineTo(dx + 8, 66 + pulse * 6); ctx.stroke(); }
  ctx.restore();
  // 오른쪽: 엎드리기
  ctx.save(); ctx.translate(w * 0.72, h * 0.62); ctx.lineCap = 'round';
  ctx.strokeStyle = OL; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-70, -22); ctx.lineTo(50, -22); ctx.moveTo(50, -22); ctx.lineTo(80, -6); ctx.moveTo(-70, -22); ctx.lineTo(-96, -4); ctx.stroke();
  ell(78, -34, 20, 20); fs('#FFE0B8', 6);
  ctx.fillStyle = 'rgba(70,170,110,.8)'; ell(-8, 4, 98, 8); ctx.fill();
  ctx.strokeStyle = '#46AA6E'; ctx.lineWidth = 6; for (const dx of [-60, -30, 0, 30, 60]) { ctx.beginPath(); ctx.moveTo(dx, 26); ctx.lineTo(dx, 52); ctx.moveTo(dx - 7, 44); ctx.lineTo(dx, 54); ctx.lineTo(dx + 7, 44); ctx.stroke(); }
  ctx.restore();
  txt('한 곳에 꾹', w * 0.27, 48, 38, '#C03A2E', { stroke: null }); txt('넓게 퍼져요', w * 0.72, 48, 38, '#2E8A58', { stroke: null });
}
function gloveDiagram(w, h, T, k) { // 핫팩 → 장갑 속으로
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#FFF3E6'); g.addColorStop(1, '#FFE3C8'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.translate(w * 0.55, h * 0.58); ctx.scale(3.4, 3.4); drawItemIconA(4, T); ctx.restore();
  const u = eio(clamp(k * 1.6)); ctx.save(); ctx.translate(lerp(w * 0.2, w * 0.52, u), lerp(h * 0.2, h * 0.56, u)); ctx.scale(2.0 - 0.5 * u, 2.0 - 0.5 * u); ctx.globalAlpha = 1 - 0.8 * clamp((u - 0.85) * 6); drawItemIconA(1, T); ctx.restore();
  if (k > 0.7) { ctx.save(); ctx.globalAlpha = clamp((k - 0.7) * 3); steamPuffs(w * 0.55, h * 0.3, T, 3, 120, 34, 0.8, 17); ctx.restore(); }
  txt('핫팩 + 장갑', w / 2, h - 34, 34, '#B0561E', { stroke: null });
}
// ── A (0–5.4) ──
defScene('A', 0, 5.4, (T, t) => {
  const cp = iceScene(T), wk = walkP(T, 4.2, 18, 14);
  fpTrail(cp, hxW(T));
  HA(T, SCRX, FY - wk.bob * 0.4, Object.assign({ eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, 0.1], antStiff: 1, cheeks: 0.3 }, wk));
  aFore(T, cp); camEnd(); vignette();
});
// ── B (5.4–13.0) ──
defScene('B', 5.4, 13.0, (T, t) => {
  const cp = iceScene(T), listen = T < 8.3, wk = walkP(T, 2.6, 10, 8);
  fpTrail(cp, hxW(T));
  let o = { eyes: 'wide', mouth: 'o', open: 0.6, look: [0.1, 0.9], antStiff: 1, tilt: -6 };
  if (!listen) Object.assign(o, wk, { eyes: 'normal', mouth: 'flat', look: [0.9, 0.5], tilt: 0 });
  else Object.assign(o, { armR: [40, 120], armL: [-8, -8] });
  HA(T, SCRX, FY - (listen ? 0 : wk.bob * 0.4), o);
  aFore(T, cp); camEnd(); vignette();
});
// ── C (13.0–22.4) ──
defScene('C', 13.0, 22.4, (T, t) => {
  const cp = iceScene(T), k = seg(T, 13.4, 14.2) + 0 * T;
  const cs = T < 15.6 ? 1 : 1;
  fpTrail(cp, 662);
  crackLines(cp, clamp(k * 0.8 + 0.2 * seg(T, 15.6, 16.6)));
  const lie = eio(seg(T, 17.8, 19.2)), face = T >= 17.0 ? -1 : 1;
  let o = { eyes: 'wide', mouth: 'o', open: 0.7, look: [0.5, 0.8], antStiff: 1, shiver: T > 13.4 && T < 17.8 ? 0.4 : 0, armL: [-60, 40], armR: [60, 40], tilt: Math.sin(T * 9) * 3 };
  if (T < 13.4) Object.assign(o, { eyes: 'normal', mouth: 'flat', armL: [-8, -8], armR: [8, 8], look: [0.9, 0.5], tilt: 0 });
  if (T >= 15.6 && T < 17.8) Object.assign(o, { armL: [-100, 100], armR: [100, 100], legL: [-18, 0], legR: [18, 0], eyes: 'wide' });
  if (T >= 17.8) Object.assign(o, { eyes: 'determined', mouth: 'flat', armL: [-30, -60], armR: [30, -60], shiver: 0.3, tilt: 0 });
  ctx.save(); ctx.translate(SCRX, FY - 20 * lie); ctx.rotate(-lie * Math.PI / 2 * 0.98);
  if (lie < 0.5) groundShadow(0, 6, 105, 0.28); ha(0, 0, 1.1, Object.assign({ t: T, flip: face }, o)); ctx.restore();
  if (lie > 0.5) groundShadow(SCRX - 210, FY + 46, 230, 0.22);
  if (T >= 13.4 && T < 14.4) sparkleBurst(SCRX, FY - 20, T, 13.45, 8);
  aFore(T, cp); camEnd(); vignette();
  exclaim(SCRX, 700, T, 13.45, 15.0, 1.0, '!!');
});
// ── D (22.4–31.0) ──
defScene('D', 22.4, 31.0, (T, t) => {
  const cp = iceScene(T);
  fpTrail(cp, 662); crackLines(cp, 1);
  const crawl = T >= 29.6, bob = crawl ? Math.sin((T - 29.6) * 3.4) : 0;
  let o = { eyes: 'closed', mouth: 'frown', open: 0.5, antStiff: 1, shiver: T < 25 ? 0.9 : 0.2, armL: [-30, -60], armR: [30, -60] };
  if (T >= 25.0 && T < 29.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', shiver: 0.1 });
  if (T >= 28.0) Object.assign(o, { gloveR: 1, gloveL: 1 });
  if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armL: [-30 + bob * 18, -60 + bob * 10], armR: [30 - bob * 18, -60 - bob * 10] });
  ctx.save(); ctx.translate(SCRX, FY - 20 + (crawl ? Math.abs(bob) * -4 : 0)); ctx.rotate(-Math.PI / 2 * 0.98);
  ha(0, 0, 1.1, Object.assign({ t: T, flip: -1 }, o)); ctx.restore();
  groundShadow(SCRX - 210, FY + 46, 230, 0.22);
  if (T >= 29.6 && T < 30.6) sparkleBurst(SCRX - 150, FY - 30, T, 29.65, 8);
  aFore(T, cp); camEnd(); vignette();
  inset(800, 800, 440, 380, T, 25.0, 29.4, (w2, h2) => gloveDiagram(w2, h2, T, seg(T, 25.4, 27.0)), '#FFF3E6');
});
// ── E (31.0–40.0) ──
defScene('E', 31.0, 40.0, (T, t) => {
  const cp = iceScene(T), bob = Math.sin((T - 29.6) * 3.4);
  fpTrail(cp, 662); crackLines(cp, 1);
  ctx.save(); ctx.translate(SCRX, FY - 20 - Math.abs(bob) * 4); ctx.rotate(-Math.PI / 2 * 0.98);
  ha(0, 0, 1.1, { t: T, flip: -1, eyes: 'determined', mouth: 'smile', open: 0.7, antStiff: 1, gloveR: 1, gloveL: 1, armL: [-30 + bob * 18, -60 + bob * 10], armR: [30 - bob * 18, -60 - bob * 10] }); ctx.restore();
  groundShadow(SCRX - 210, FY + 46, 230, 0.22);
  aFore(T, cp); camEnd(); vignette();
  inset(790, 790, 500, 420, T, 33.8, 36.3, (w2, h2) => pressureDiagram(w2, h2, T), '#EAF5FD');
});
// ── F (40.0–50.5) ──
defScene('F', 40.0, 50.5, (T, t) => {
  const col = T < 43.0 ? 'rgba(150,200,235,.38)' : `rgba(${lerp(150, 40, seg(T, 43.0, 43.5))},${lerp(200, 100, seg(T, 43.0, 43.5))},${lerp(235, 150, seg(T, 43.0, 43.5))},${lerp(.38, .95, seg(T, 43.0, 43.5))})`;
  const cp = iceScene(T, { col });
  fpTrail(cp, 662); if (T < 43.0) crackLines(cp, 1);
  const lie = 1 - eio(seg(T, 40.0, 41.2)), face = T >= 42.9 ? 1 : -1;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, gloveR: 1, gloveL: 1 };
  if (T >= 41.4 && T < 42.9) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armL: [-100, 60], armR: [100, 60] });
  if (T >= 42.9 && T < 44.8) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-70, 70], armR: [70, 70], look: [0.9, 0.4] });
  if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'normal', mouth: 'smile', look: [0.9, 0.2], armR: [8, 8], armL: [-8, -8], tilt: Math.sin(T * 3) * 3 });
  if (T >= 47.4) Object.assign(o, { eyes: 'happy', mouth: 'big', armR: [120, 140], armL: [-8, -8] });
  ctx.save(); ctx.translate(SCRX, FY - 20 * lie); ctx.rotate(-lie * Math.PI / 2 * 0.98);
  if (lie < 0.4) groundShadow(0, 6, 105, 0.28); ha(0, 0, 1.1, Object.assign({ t: T, flip: face }, o)); ctx.restore();
  if (T >= 43.0 && T < 44.4) { sparkleBurst(960, 1280, T, 43.05, 10); sparkleBurst(1000, 1370, T, 43.3, 8); }
  aFore(T, cp); camEnd(); vignette();
  exclaim(SCRX, 700, T, 42.95, 44.2, 1.0, '!');
});
// ── J (50.5–55.5) ──
defScene('J', 50.5, 55.5, (T, t) => {
  const cp = iceScene(T, { col: 'rgba(40,100,150,.95)' }); fpTrail(cp, 662);
  HA(T, SCRX, FY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, gloveR: 1, gloveL: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60) ──
defScene('K', 55.5, 60, (T, t) => {
  const cp = iceScene(T, { noPatch: true, st: { sunX: 300, sunY: 720, sunR: 1.2 } });
  // 사원증 모양 균열
  const bk = eio(seg(T, 56.6, 57.6)); if (bk > 0) { ctx.save(); ctx.translate(920, 1316); ctx.scale(1.1, 0.46); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    const shape = () => { rrect(-120, -170, 240, 340, 26); }; const R = rng(7);
    for (const pass of [0, 1]) { ctx.strokeStyle = pass ? '#EAF6FF' : '#1D4A70'; ctx.lineWidth = pass ? 5 : 16; ctx.setLineDash([bk * 1500, 3000]);
      shape(); ctx.stroke(); rrect(-34, -150, 68, 18, 9); ctx.stroke(); rrect(-86, -96, 172, 170, 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-70, 104); ctx.lineTo(70, 104); ctx.moveTo(-70, 134); ctx.lineTo(30, 134); ctx.stroke(); ctx.setLineDash([]); }
    ctx.restore(); }
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 420, FY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1, gloveR: 1, gloveL: 1 });
  aFore(T, cp); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
