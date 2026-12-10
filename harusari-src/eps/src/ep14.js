'use strict';
// ───────── 쥬라기 DAY 2 (통산 14일째) · 과일이 없다? ─────────
const SY = 1290; // 개울 속 발 위치
const SWO = { waterY: 1130, waterY1: 1470 };
const VT = [130, 1210, 700, 1302], VB = [130, 1430, 700, 1348]; // V자 돌담 윗팔/아랫팔 (x0,y0,x1,y1)
const vTop = x => lerp(VT[1], VT[3], (x - VT[0]) / (VT[2] - VT[0])), vBot = x => lerp(VB[1], VB[3], (x - VB[0]) / (VB[2] - VB[0]));
const NST = 9;
function growl(T, ts, x = 540, y = 1170) {
  ctx.save(); ctx.lineWidth = 8; ctx.lineCap = 'round';
  for (const t0 of ts) { const u = (T - t0) / 0.75; if (u < 0 || u > 1) continue; ctx.strokeStyle = `rgba(255,140,90,${0.85 * (1 - u)})`; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.arc(x + sd * 10, y, 60 + 150 * eo3(u), sd > 0 ? -0.7 : Math.PI - 0.7, sd > 0 ? 0.7 : Math.PI + 0.7); ctx.stroke(); } }
  ctx.restore();
}
function ripple(x, y, T, t0, r = 70) { const u = (T - t0) / 0.9; if (u < 0 || u > 1) return; ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${0.9 * (1 - u)})`; ctx.lineWidth = 5; ell(x, y, r * eo3(u), r * 0.28 * eo3(u)); ctx.stroke(); ctx.restore(); }
function crumbs(x, y, T, t0, n = 10, seed = 4) { const u = T - t0; if (u < 0 || u > 0.8) return; const r = rng(seed); ctx.save(); for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.4, sp = 160 + r() * 200; const px = x + Math.cos(a) * sp * u, py = y + Math.sin(a) * sp * u + 900 * u * u; ell(px, py, 8 * (1 - u), 6 * (1 - u)); ctx.fillStyle = i % 2 ? '#F28A2E' : '#FFD08A'; ctx.fill(); } ctx.restore(); }
function aroma(x0, y0, x1, y1, T, a = 1) {
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const u = (T * 0.9 + i / 3) % 1; ctx.strokeStyle = `rgba(255,236,170,${0.85 * a * Math.sin(u * Math.PI)})`; ctx.lineWidth = 7; ctx.beginPath();
    for (let k = 0; k <= 12; k++) { const f = k / 12, px = lerp(x0, x1, f) + Math.sin(f * 9 + T * 6 + i) * 14, py = lerp(y0, y1, f) - Math.sin(f * Math.PI) * 120 - i * 18; k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); }
    ctx.stroke();
  }
  ctx.restore();
}
function chev(x, y, s, a) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-14, -22); ctx.lineTo(10, 0); ctx.lineTo(-14, 22); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.restore(); }

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[아무것도]] 못 먹었어!', size: 92 }, { t0: 2.45, t1: 3.6, txt: '[[배고파]] 죽겠다!', size: 96 },
  { t0: 3.85, t1: 6.55, txt: '쥬라기엔 [[꽃]]도 [[과일]]도 없어요', size: 64 }, { t0: 6.8, t1: 8.75, txt: '[[과일]]이 하나도 없다고?', size: 76 }, { t0: 9.0, t1: 10.9, txt: '온통 [[고사리]]뿐이네…', size: 80 },
  { t0: 11.3, t1: 13.0, txt: '어? [[주황색 열매]]다!', size: 78 }, { t0: 13.3, t1: 15.2, txt: '이거 [[먹어도]] 되나?', size: 84 }, { t0: 15.4, t1: 17.0, txt: '일단 [[한 입만]]!', size: 96 },
  { t0: 17.9, t1: 19.8, txt: '으엑… [[어지러워]]…', size: 88 }, { t0: 20.1, t1: 21.8, txt: '[[모르는 건]] 먹지 말자…', size: 74 },
  { t0: 22.1, t1: 23.9, txt: '그럼 [[물고기]]다!', size: 92 }, { t0: 24.4, t1: 26.3, txt: '잡았… 아, [[놓쳤다]]!', size: 80 }, { t0: 27.1, t1: 29.6, txt: '[[맨손]]으론 어림도 없네…', size: 70 },
  { t0: 30.3, t1: 32.3, txt: '돌을 [[브이자]]로 쌓으면?', size: 74 }, { t0: 33.0, t1: 35.6, txt: '물고기가 [[좁은 쪽]]으로 몰려요!', size: 62 },
  { t0: 36.6, t1: 38.2, txt: '[[우비]]로 쓱, 받친다!', size: 78 }, { t0: 38.8, t1: 40.3, txt: '[[잡았다]]!', size: 112 },
  { t0: 41.2, t1: 43.9, txt: '불 피우는 건 이제 [[눈 감고도]]…', size: 62 }, { t0: 44.6, t1: 46.6, txt: '와, [[냄새]] 최고!', size: 92 },
  { t0: 47.2, t1: 50.2, txt: '과일 없어도 [[물고기]]가 있었네!', size: 64 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.5, t1: 1.4, txt: '꼬르륵~', x: 760, y: 1180, size: 84, fill: '#FFD1A8', rot: 0.05, shake: 5 },
  { t0: 2.5, t1: 3.4, txt: '꼬르르륵!!', x: 330, y: 1160, size: 82, fill: '#FFB38A', rot: -0.05, shake: 8 },
  { t0: 6.9, t1: 7.9, txt: '두리번', x: 300, y: 840, size: 66, fill: '#fff', rot: -0.05 },
  { t0: 11.35, t1: 12.2, txt: '반짝!', x: 820, y: 1100, size: 92, fill: '#FFE08A', rot: 0.06 },
  { t0: 16.45, t1: 17.4, txt: '와작!', x: 880, y: 760, size: 120, fill: '#FFC28A', rot: 0.05, shake: 6 },
  { t0: 18.0, t1: 19.0, txt: '빙글빙글', x: 760, y: 700, size: 84, fill: '#FFF', rot: -0.05 },
  { t0: 22.15, t1: 23.0, txt: '철퍽 철퍽', x: 760, y: 1060, size: 74, fill: '#BFEFFF', rot: 0.05 },
  { t0: 25.4, t1: 26.3, txt: '파닥!', x: 800, y: 960, size: 100, fill: '#FFFFFF', rot: 0.06, shake: 5 },
  { t0: 28.2, t1: 29.1, txt: '찰박', x: 330, y: 1110, size: 72, fill: '#BFEFFF', rot: -0.05 },
  { t0: 31.0, t1: 32.4, txt: '툭 툭 툭', x: 760, y: 1010, size: 74, fill: '#E9E4D2', rot: 0.04 },
  { t0: 33.9, t1: 34.9, txt: '쏴아', x: 250, y: 1010, size: 72, fill: '#BFEFFF', rot: -0.04 },
  { t0: 38.75, t1: 39.6, txt: '철퍼덕!', x: 300, y: 860, size: 100, fill: '#FFF2A0', rot: -0.05, shake: 6 },
  { t0: 41.45, t1: 42.4, txt: '화르륵!', x: 800, y: 1140, size: 100, fill: '#FFC27A', rot: 0.05, shake: 6 },
  { t0: 43.7, t1: 44.6, txt: '지글지글', x: 820, y: 1100, size: 78, fill: '#FFD7A0', rot: 0.04 },
  { t0: 48.0, t1: 48.9, txt: '냠냠', x: 760, y: 1000, size: 88, fill: '#FFE08A', rot: 0.05 },
  { t0: 58.55, t1: 59.5, txt: '쿠웅…', x: 790, y: 700, size: 110, fill: '#FF9A8A', rot: 0.04, shake: 8 },
];

// ── A (0–3.6): 배고픈 아침 ──
defScene('A', 0, 3.6, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('valley', T, 300);
  const sit = eio(seg(T, 2.45, 2.95)), sy = lerp(1, 0.8, sit);
  growl(T, [0.55, 1.1, 2.55, 3.0], 540, lerp(1170, 1240, sit));
  groundShadow(540, 1446, 105, 0.28);
  jch(540, 1440, 1.1, sy, { t: T, eyes: T < 2.45 ? 'tired' : 'squint', mouth: 'frown', open: 0.6, cup: 'none', antDroop: 1, armL: [-20, 80], armR: [20, -80], tilt: T < 2.45 ? 4 : 9, look: [0, 0.4] });
  jFore('valley', T, 300); camEnd(); vignette();
});

// ── B (3.6–11): 고사리 숲에서 열매를 찾는다 ──
defScene('B', 3.6, 11, (T, t) => {
  const camX = 300 + 260 * eio(seg(T, 3.6, 7.0)), walking = T < 6.8, w = walkP(T, 6.5, 22, 16);
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('fern', T, camX);
  ptero(lerp(-150, 1250, seg(T, 7.0, 10.9)), 520 + Math.sin(T * 2) * 12, 0.62, T);
  const shrug = T >= 8.9, wide = T >= 6.8 && T < 8.9;
  if (walking) HR(T, 440, 1440 - w.bob * 0.4, Object.assign({ eyes: 'normal', mouth: 'flat', antWave: 0.4, look: [0.2, -0.7], cup: 'none' }, w));
  else HR(T, 440, 1440, { eyes: wide ? 'wide' : 'tired', mouth: wide ? 'o' : 'frown', open: 0.6, antWave: 0.2, antDroop: shrug ? 1 : 0, armL: wide ? [-100, -165] : [-65, -95], armR: wide ? [100, 165] : [65, 95], look: wide ? [0, -0.5] : [0, 0.2], tilt: shrug ? 6 : 0 });
  jFore('fern', T, camX); camEnd(); vignette();
  timeCard('쥬라기 · 꽃도 과일도 없음', T, 4.15, 6.45, 640);
  pin('고사리 천지', '먹을 만한 게 안 보여요', 780, 640, 660, 940, T, 9.1, 10.95);
});

// ── C (11–17.5): 주황색 열매 발견 → 한 입 ──
defScene('C', 11, 17.5, (T, t) => {
  const camX = 300 + Math.min(T - 11, 3) * 40;
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('cycad', T, camX);
  const run1 = seg(T, 11.0, 12.7), run2 = seg(T, 12.9, 13.55), x = T < 12.8 ? lerp(-120, 380, eo3(run1)) : lerp(380, 690, eio(run2));
  const walking = (T < 12.7) || (T >= 12.9 && T < 13.55), w = walkP(T, 8, 24, 18), pick = T >= 13.55 && T < 14.0;
  if (T < 13.7) { const sh = T > 11.3 ? 1 : 0; cycadCone(800, 1450, 1.0, -0.12); ctx.save(); ctx.globalAlpha = 0.35 * sh; fireGlow(800, 1360, 160, 0.4, T); ctx.restore(); }
  const hold = T >= 13.8, bite = T >= 16.5 ? eoBack(seg(T, 16.5, 16.8)) : 0, mouth = T >= 15.4 && T < 16.5;
  const sy = pick ? 0.74 : 1;
  const o = { t: T, eyes: T < 11.3 ? 'normal' : (hold ? (mouth ? 'wide' : (T >= 16.5 ? 'sparkle' : 'squint')) : 'sparkle'), mouth: T < 11.3 ? 'smile' : (hold ? (mouth ? 'big' : (T >= 16.5 ? 'chatter' : 'flat')) : 'big'), open: 0.8, antWave: 0.5, look: [0.9, 0.1],
    armL: [-8, -8], armR: hold ? (T >= 15.4 ? [145, 176] : [20, -80]) : [10, 20], tilt: mouth ? -6 : 0 };
  if (hold) o.holdR = coneHold(bite);
  if (walking) { groundShadow(x, 1446, 105, 0.28); jh(x, 1440 - w.bob * 0.4, 1.1, Object.assign(o, w, hold ? {} : { armR: w.armR })); }
  else { groundShadow(x, 1446, 105, 0.28); jch(x, 1440, 1.1, sy, o); }
  crumbs(x + 120, 1030, T, 16.5, 12, 4);
  jFore('cycad', T, camX); camEnd(); vignette();
  exclaim(380, 760, T, 11.45, 12.5, 0.9, '!');
  pin('소철 열매?', '독이 있을지도 몰라요', 800, 660, 760, 1060, T, 13.9, 15.35);
});

// ── D (17.5–22): 어지럼 → 먹으면 안 되는 식물 ──
defScene('D', 17.5, 22, (T, t) => {
  const dz = T < 19.8, rot = dz ? 0.05 * Math.sin(T * 3.1) * (1 - seg(T, 19.2, 19.8)) : 0;
  camBegin(1.0 + (dz ? 0.04 : 0), 540, 1100, 540, 1100, rot, shakeXY(T, dz ? 3 : 0.05)); jStage('cycad', T, 640);
  const down = eio(seg(T, 19.8, 20.3)), sy = lerp(1, 0.7, down), sw = dz ? 14 * Math.sin(T * 3.4) : 0;
  cycadCone(820, 1450, 1.0, 0.3, 1);
  const xx = 480 + (dz ? 22 * Math.sin(T * 2.4) : 0);
  groundShadow(xx, 1446, 105, 0.28);
  jch(xx, 1440, 1.1, sy, { t: T, eyes: dz ? 'spiral' : 'tired', mouth: dz ? 'wobble' : 'frown', open: 0.6, antWave: 0.1, antDroop: dz ? 0.6 : 1, tilt: dz ? sw : 8, look: [0, 0.3], armL: dz ? [-60, -100] : [-20, 80], armR: dz ? [60, 100] : [150, 176] });
  if (dz) dizzyStars(xx, 920, 130, 34, T, 4, 24);
  const k = eoBack(seg(T, 20.3, 20.6)) * (1 - seg(T, 21.7, 21.95)); if (k > 0) txt('✕', 820, 1230, 130, '#EA4A3D', { sw: 22, sc: k, rot: 0.08 });
  jFore('cycad', T, 640); camEnd(); vignette();
  pin('소철은 독이 있어요', '처리 없이 먹으면 위험해요', 700, 640, 820, 1360, T, 20.35, 21.95, '#FFE3DE');
});

// ── E (22–30): 개울에서 물고기 사냥 실패 ──
defScene('E', 22, 30, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('stream', T, 300, SWO);
  const run = seg(T, 22.1, 23.8), x = lerp(-150, 430, eo3(run)), running = run > 0 && run < 1, w = walkP(T, 11, 28, 24);
  const scoop = T >= 24.4 && T < 26.45, lose = T >= 26.45;
  // 물고기들
  for (let i = 0; i < 4; i++) { const u = mod((T * 0.18 + i * 0.27), 1.3), fx = lerp(1250, -200, u / 1.3), fy = SY - 100 + (i % 3) * 90 + Math.sin(T * 1.6 + i) * 10; ctx.save(); ctx.globalAlpha = 0.85; fish(fx, fy, 0.72, Math.PI + Math.sin(T * 3 + i) * 0.06, T, { ph: i }); ctx.restore(); }
  splash(760, SY + 20, T, 26.35, 9, 3, 100); ripple(760, SY + 40, T, 26.35, 90);
  const o = { eyes: lose ? 'tired' : (scoop ? 'determined' : 'wide'), mouth: lose ? 'frown' : (scoop ? 'flat' : 'big'), open: 0.8, cup: 'hand', cupAng: scoop ? 70 : 0, antWave: 0.4, antDroop: lose ? 1 : 0,
    armR: scoop ? [lerp(40, 70, Math.sin(T * 5) * 0.5 + 0.5), 20] : (lose ? [8, 20] : [10, 20]), armL: scoop ? [-40, -50] : [-8, -8], tilt: lose ? 6 : 0, look: [0.7, 0.4] };
  const sy = scoop ? 0.78 : (lose ? 0.92 : 1);
  if (running) HR(T, x, SY - w.bob * 0.5, Object.assign(o, w, { cup: 'none' })); else { groundShadow(x, SY + 6, 105, 0.28); jch(x, SY, 1.1, sy, Object.assign({ t: T }, o)); }
  splash(x - 60, SY - 10, T, 22.6, 8, 4, 90); splash(x + 60, SY - 10, T, 23.2, 8, 5, 90);
  jWaterOver(T, SY - 14, SY + 60, 0.5);
  const jf = (T - 25.4) / 1.0; if (jf > 0 && jf < 1) { const fx = lerp(620, 830, jf), fy = lerp(SY - 190, SY + 20, jf * jf) - Math.sin(jf * Math.PI) * 240; fish(fx, fy, 0.95, -1.0 + jf * 2.4, T, { ph: 2 }); }
  if (scoop) rings(T, 560, SY - 30, [24.7, 25.2], 120, 0.9);
  jFore('stream', T, 300); camEnd(); vignette();
  exclaim(430, 700, T, 22.2, 22.9, 0.7, '!'); exclaim(520, 700, T, 25.5, 26.4, 0.9, '!?');
  pin('컵으로도 안 돼요', '물고기는 정말 빨라요', 790, 760, 700, SY - 20, T, 27.4, 29.8);
});

// ── F (30–36.3): 돌을 V자로 쌓는다 → 물고기가 몰린다 ──
defScene('F', 30, 36.3, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('stream', T, 300, SWO);
  const bt = [], b0 = 30.75, db = 0.28;
  for (let i = 0; i < NST; i++) bt.push(b0 + i * db);
  const hx = T < 30.75 ? 160 : (T < b0 + (NST - 1) * db + 0.3 ? lerp(160, 760, (T - b0) / ((NST - 1) * db + 0.3)) : lerp(760, 870, eio(seg(T, 33.1, 33.9)))), building = T >= 30.75 && T < b0 + (NST - 1) * db + 0.3, w = walkP(T, 11, 22, 16);
  // 물고기 (돌담 뒤쪽 = 물 속)
  if (T > 32.9) for (let i = 0; i < 6; i++) { const t0 = 33.0 + i * 0.28, u = clamp((T - t0) / 2.3), fxp = lerp(30, 640 + (i % 2) * 18, eio(u)); const kf = [0.22, 0.4, 0.55, 0.7, 0.3, 0.62][i]; const fy = lerp(vTop(fxp) + 26, vBot(fxp) - 26, kf) + Math.sin(T * 4 + i) * 3; if (u > 0) { ctx.save(); ctx.globalAlpha = 0.9; fish(fxp, fy, 0.74, Math.sin(T * 5 + i) * 0.08, T, { ph: i }); ctx.restore(); } }
  // 돌담
  for (let i = 0; i < NST; i++) { const u = i / (NST - 1), x = lerp(VT[0], VT[2], u), pop = eoBack(seg(T, bt[i], bt[i] + 0.22));
    stoneP(x, vTop(x) + 8, 60, 38, 11 + i, pop); stoneP(x + 12, vBot(x) + 14, 72, 46, 31 + i, eoBack(seg(T, bt[i] + 0.1, bt[i] + 0.32)));
    splash(x, vTop(x), T, bt[i], 5, 2 + i, 60); }
  // 하루
  const sy = building ? 0.8 + 0.1 * Math.sin(T * 14) : (T < 30.75 ? 1 : 0.88);
  const idea = T >= 30.35 && T < 31.1;
  const o = { t: T, eyes: idea ? 'sparkle' : (T >= 33.1 ? 'determined' : 'normal'), mouth: idea ? 'big' : (T >= 33.1 ? 'smirk' : 'smile'), open: 0.7, cup: 'none', antWave: 0.5, look: [0.8, 0.4], armL: building ? [-45, -30] : [-8, -8], armR: building ? [50, 30] : [10, 20], tilt: building ? 5 : 0 };
  groundShadow(hx, SY + 36, 105, 0.28); jch(hx, SY + 30, 1.1, sy, o);
  jWaterOver(T, SY + 14, SY + 90, 0.5);
  if (T > 33.2 && T < 35.9) for (let i = 0; i < 4; i++) { const u = mod(T * 0.9 + i * 0.25, 1); chev(lerp(180, 640, u), (vTop(lerp(180, 640, u)) + vBot(lerp(180, 640, u))) / 2 + 4, 0.8, Math.sin(u * Math.PI) * 0.95 * seg(T, 33.2, 33.6) * (1 - seg(T, 35.5, 35.9))); }
  jFore('stream', T, 300); camEnd(); vignette();
  exclaim(160, 760, T, 30.4, 31.1, 0.9, '!');
  pin('V자 돌담', '넓은 입구 → 좁은 끝', 780, 800, 400, 1320, T, 33.4, 35.9);
});

// ── G (36.3–41): 우비로 받쳐서 잡는다 ──
defScene('G', 36.3, 41, (T, t) => {
  const lift = eio(seg(T, 38.8, 39.4)), zoom = 1 + 0.1 * lift;
  const base = ctx.getTransform();
  camBegin(zoom, 640, 1300, 540, 1300, 0, shakeXY(T, T > 38.8 && T < 39.5 ? 5 : 0.05)); jStage('stream', T, 300, SWO);
  const base2 = ctx.getTransform();
  // 돌담 (완성)
  for (let i = 0; i < NST; i++) { const u = i / (NST - 1), x = lerp(VT[0], VT[2], u); stoneP(x, vTop(x) + 8, 60, 38, 11 + i, 1); stoneP(x + 12, vBot(x) + 14, 72, 46, 31 + i, 1); }
  // 물고기들 좁은 끝으로 모임
  const nIn = T < 37.4 ? 0 : (T < 38.5 ? 1 : 2);
  if (T < 38.8) for (let i = 0; i < 6; i++) { const q = i % 3, fxp = 640 - (i >> 1) * 56 - (i % 2) * 20 + Math.sin(T * 5 + i) * 6, fy = lerp(vTop(fxp) + 22, vBot(fxp) - 22, [0.3, 0.5, 0.7, 0.4, 0.62, 0.52][i]); ctx.save(); ctx.globalAlpha = 0.9; fish(fxp + (T > 37.3 + i * 0.1 ? (i < 3 ? 70 : 0) * seg(T, 37.3 + i * 0.1, 38.2) : 0), fy, 0.74, Math.sin(T * 5 + i) * 0.1, T, { ph: i }); ctx.restore(); }
  const cap = {}, hc = handCap(cap, base2);
  const crouch = T < 38.8, sy = crouch ? 0.8 : lerp(0.8, 1, eoBack(seg(T, 38.8, 39.2)));
  const hx = 840, hf = SY + 34;
  groundShadow(hx, hf + 6, 105, 0.28);
  const o = { t: T, eyes: T >= 38.8 ? 'sparkle' : 'determined', mouth: T >= 38.8 ? 'big' : 'flat', open: 0.8, cup: 'none', antWave: 0.5, look: T >= 38.8 ? [0, 0.7] : [-0.8, 0.5],
    armL: crouch ? [-85, -80] : [-52, -22], armR: crouch ? [-30, 10] : [52, 22], holdL: hc.L, holdR: hc.R, tilt: crouch ? 3 : 0 };
  jch(hx, hf, 1.1, sy, o);
  jWaterOver(T, hf - 14, hf + 70, 0.5);
  if (T < 38.8 && cap.L) rainNet(cap.L[0] - 2, 1256, 1396, T);
  if (T >= 38.8 && cap.L && cap.R) { rainPouch(cap.L, cap.R, 100 - 14 * Math.sin(T * 9), T, 3); splash(cap.L[0] - 40, hf - 10, T, 38.8, 12, 7, 130); for (let k = 0; k < 8; k++) { const u = mod(T * 1.5 + k * 0.13, 1); ell((cap.L[0] + cap.R[0]) / 2 + Math.sin(k * 3) * 40, (cap.L[1] + cap.R[1]) / 2 + 120 + u * 180, 6, 9); ctx.fillStyle = `rgba(160,225,255,${0.8 * (1 - u)})`; ctx.fill(); } }
  jFore('stream', T, 300); camEnd(); vignette();
  if (T > 39.3 && T < 40.9) { ctx.save(); ctx.globalAlpha = seg(T, 39.3, 39.6) * (1 - seg(T, 40.6, 40.9)); jSparkle(300, 900, T, 0, 2.4); jSparkle(780, 760, T, 1, 2.0); jSparkle(540, 1000, T, 2, 2.2); ctx.restore(); }
  exclaim(840, 700, T, 36.7, 37.5, 0.8, '!'); exclaim(840, 700, T, 38.85, 39.8, 1.0, '!!');
});

// ── 공통: 해질녘 모닥불 장면 ──
function campScene(T, camZ, camPX, camPY, o = {}) {
  camBegin(camZ, camPX, camPY, 540, 1100, 0, o.sh || shakeXY(T, 0.05)); jStage('conifer', T, 300);
  const lvl = o.lvl == null ? 1 : o.lvl;
  if (lvl > 0.02) campFire(700, 1470, 1.1, T, lvl, 0.55); else drawCampfire(700, 1470, 1.1, T, 0);
}
// ── H (41–47): 불 피우고 굽는다 ──
defScene('H', 41, 47, (T, t) => {
  const lvl = 0.25 * seg(T, 41.3, 41.7) + 0.75 * eio(seg(T, 42.0, 42.8));
  campScene(T, 1.0, 540, 1100, { lvl });
  const dn = seg(T, 44.0, 46.5);
  for (const [sx, rot, dl] of [[620, 0.28, 43.15], [790, -0.22, 43.35]]) { const k = eoBack(seg(T, dl, dl + 0.3)); if (k > 0) fishStickGround(sx, 1500, rot, T, k, dn); }
  steamPuffs(700, 1180, T, 4, 200, 90, 0.5 * seg(T, 43.8, 44.4), 6);
  const smug = T < 44.5;
  HR(T, 300, 1440, { eyes: smug ? 'closed' : 'sparkle', mouth: smug ? 'smirk' : 'big', open: 0.7, cup: 'none', antWave: smug ? 0.2 : 0.8, armL: smug ? [-45, 40] : [-10, -10], armR: smug ? [45, -40] : [10, 10], tilt: smug ? -5 : 0, cheeks: smug ? 0 : 0.6, look: [0.9, 0.2] });
  if (T > 44.6 && T < 47) aroma(560, 1200, 380, 880, T, seg(T, 44.6, 45.0));
  jFore('conifer', T, 300); camEnd(); vignette();
  stepTracker(T, t, ['① 모르면 패스', '② V자 돌담', '③ 좁은 쪽 몰이'], [0.0, 0.2, 0.4], 560);
  pin('노릇노릇', '단백질 보충 완료!', 800, 860, 690, 1200, T, 44.8, 46.9);
});

// ── I (47–50.5): 한 입 ──
defScene('I', 47, 50.5, (T, t) => {
  const zk = eio(seg(T, 47.0, 47.9));
  campScene(T, 1.0 + 0.32 * zk, lerp(540, 440, zk), lerp(1100, 1250, zk), {});
  const bt = [48.2, 49.1, 49.9], eat = bt.some(b => T > b && T < b + 0.45);
  fishStickGround(790, 1500, -0.22, T, 1, 1);
  const cap = {}, hc = handCap(cap, ctx.getTransform());
  HR(T, 340, 1440, { eyes: eat ? 'closed' : 'sparkle', mouth: eat ? 'chatter' : 'big', open: 0.9, cup: 'none', antWave: 0.9, armR: [100, 140], armL: [-10, -10], holdR: hc.R, cheeks: 0.7, tilt: -5, look: [0.6, 0.1] });
  if (cap.R) stickAt(cap.R[0] - 6, cap.R[1] + 34, -1.25 + (eat ? 0.12 * Math.sin(T * 30) : 0), T, 1);
  for (const b of bt) crumbs(400, 1000, T, b, 5, b * 3);
  jFore('conifer', T, 300); camEnd(); vignette();
  if (T > 49.3) for (const [px, py, ph] of [[300, 700, 0], [800, 640, 1.4]]) { ctx.save(); ctx.globalAlpha = seg(T, 49.3, 49.7); jSparkle(px, py, T, ph, 1.6); ctx.restore(); }
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  campScene(T, 1.0, 540, 1100, {}); fishStickGround(790, 1500, -0.22, T, 1, 1);
  HR(T, 340, 1440, { eyes: 'happy', mouth: 'smile', cup: 'none', armR: [10, 20] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 거대한 그림자 ──
defScene('K', 55.5, 60, (T, t) => {
  const sh = T > 58.5 ? shakeXY(T, 2.4) : shakeXY(T, 0.05);
  campScene(T, 1.0, 540, 1100, { sh }); fishStickGround(790, 1500, -0.22, T, 1, 1);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), see = T > 58.9;
  // 거대 포식자 (실루엣 + 눈)
  const hk = eio(seg(T, 58.0, 59.7)); if (hk > 0) { const gl = seg(T, 58.6, 59.1); bigShadow(300, 1480, 120 + 560 * hk, 120 + 90 * hk, 0.55 * hk); theroSil(lerp(1500, 840, hk), lerp(-300, 520, hk), 1.25, 0.28, T, { flip: -1, open: 0.2 + 0.2 * Math.sin(T * 3), glow: gl }); }
  HR(T, 300, 1440, { eyes: see ? 'wide' : (salute ? 'determined' : 'happy'), mouth: see ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, cup: 'none', armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: see ? [0.9, -0.8] : [0, 0.1], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.6 : 0, antWave: see ? 0 : 0.4 }, 1.2);
  jFore('conifer', T, 300); camEnd(); vignette(0.8);
  if (see) exclaim(330, 680, T, 59.1, 60, 1.0, '!!');
  drawNext(t, 3.3);
});
