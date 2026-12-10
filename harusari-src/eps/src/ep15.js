'use strict';
// ───────── 쥬라기 DAY 3 (통산 15일째) · 발자국 읽기 ─────────
const MPX = 660, MPY = 1230, MPS = 2.4, MSQ = 0.62; // 큰 발자국(분석용)
function pr(x, y, s, rot, o, pop = 1) { if (pop <= 0) return; print3(x, y, s * pop, rot, Object.assign({ sq: MSQ }, o)); }
function bigArrow(x0, x1, y, T, t0, col, label, t1 = 99) {
  const k = eio(seg(T, t0, t0 + 0.6)), fo = 1 - seg(T, t1, t1 + 0.25); if (k <= 0 || fo <= 0) return; const dir = Math.sign(x1 - x0), xe = lerp(x0, x1, k);
  ctx.save(); ctx.globalAlpha = fo; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(x0, y); ctx.lineTo(xe, y); ctx.moveTo(xe - dir * 46, y - 40); ctx.lineTo(xe, y); ctx.lineTo(xe - dir * 46, y + 40);
  ctx.strokeStyle = OL; ctx.lineWidth = 30; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 16; ctx.stroke();
  if (label && k > 0.6) { ctx.globalAlpha = fo * seg(k, 0.6, 1); ctx.translate((x0 + x1) / 2, y - 62); ctx.font = `900 42px ${FONT}`; const w = ctx.measureText(label).width + 52; rrect(-w / 2, -32, w, 64, 18); fs('#fff', 6); txt(label, 0, 3, 42, OL, { stroke: null }); }
  ctx.restore();
}
function postFly(T, tp, from, to, pitch = 0) { // 포스트잇이 손에서 발자국으로 날아가 붙는다
  const u = seg(T, tp, tp + 0.2); if (u <= 0) return [0, 0];
  const e = eo3(u); return [lerp(from[0], to[0], e), lerp(from[1], to[1], e) - Math.sin(u * Math.PI) * 70];
}

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '여기도 [[발자국]]이야?!', size: 84 }, { t0: 2.45, t1: 3.6, txt: '온통 [[발자국]]이잖아!', size: 82 },
  { t0: 3.85, t1: 6.55, txt: '[[발자국]]을 읽으면 많은 걸 알 수 있어요', size: 54 }, { t0: 6.8, t1: 8.75, txt: '[[포스트잇]]으로 재볼까?', size: 80 }, { t0: 9.0, t1: 10.9, txt: '[[열 장]]이나 된다고?!', size: 86 },
  { t0: 11.3, t1: 13.0, txt: '[[가장자리]]가 뾰족한데?', size: 80 }, { t0: 13.3, t1: 15.2, txt: '[[물]]도 안 고였어!', size: 92 }, { t0: 15.4, t1: 17.0, txt: '[[방금]] 지나간 거야!', size: 88 },
  { t0: 17.9, t1: 19.8, txt: '아직 [[근처]]에 있겠네…', size: 80 }, { t0: 20.1, t1: 22.0, txt: '이건 가장자리가 [[뭉개졌네]]', size: 68 }, { t0: 22.3, t1: 24.2, txt: '[[물]]도 가득, [[오래된]] 거네!', size: 68 },
  { t0: 24.7, t1: 27.0, txt: '[[발가락]]은 가는 방향을 가리켜요', size: 60 }, { t0: 27.4, t1: 29.6, txt: '[[저쪽]]으로 갔다는 거네!', size: 76 }, { t0: 30.0, t1: 31.5, txt: '[[반대쪽]]으로 가자!', size: 90 },
  { t0: 32.3, t1: 34.7, txt: '발자국 [[반대로]] 걷는다…', size: 74 }, { t0: 35.2, t1: 37.2, txt: '한결 마음이 [[놓이네]]!', size: 78 },
  { t0: 38.2, t1: 40.4, txt: '여기에 [[포스트잇]] 한 장!', size: 76 }, { t0: 41.3, t1: 44.0, txt: '돌아올 때 [[길]]도 안 잃겠지?', size: 64 },
  { t0: 44.6, t1: 46.8, txt: '역시 생존은 [[관찰]]이야!', size: 78 }, { t0: 47.2, t1: 50.2, txt: '발자국은 [[읽는 사람]]이 산다!', size: 64 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.55, t1: 1.3, txt: '쿵!', x: 230, y: 1500, size: 110, fill: '#FF9A8A', rot: -0.05, shake: 6 },
  { t0: 1.0, t1: 1.8, txt: '쿵!', x: 850, y: 1420, size: 100, fill: '#FF9A8A', rot: 0.05, shake: 6 },
  { t0: 1.45, t1: 2.3, txt: '쿵!!', x: 760, y: 1640, size: 120, fill: '#FF9A8A', rot: -0.04, shake: 8 },
  { t0: 2.5, t1: 3.4, txt: '두리번', x: 790, y: 880, size: 66, fill: '#fff', rot: 0.05 },
  { t0: 7.4, t1: 9.2, txt: '톡 톡 톡', x: 880, y: 1080, size: 70, fill: '#FFE45E', rot: 0.04 },
  { t0: 11.35, t1: 12.2, txt: '번쩍', x: 330, y: 800, size: 84, fill: '#FFE08A', rot: -0.05 },
  { t0: 15.45, t1: 16.3, txt: '쿵…!', x: 880, y: 990, size: 100, fill: '#FF9A8A', rot: 0.05, shake: 6 },
  { t0: 18.0, t1: 19.0, txt: '두리번', x: 330, y: 840, size: 66, fill: '#fff', rot: -0.05 },
  { t0: 20.2, t1: 21.2, txt: '흐물…', x: 830, y: 1100, size: 72, fill: '#D8C8B0', rot: 0.04 },
  { t0: 22.4, t1: 23.4, txt: '찰랑', x: 830, y: 1130, size: 72, fill: '#BFEFFF', rot: 0.05 },
  { t0: 27.45, t1: 28.4, txt: '앗!', x: 340, y: 760, size: 110, fill: '#FFE08A', rot: -0.05, shake: 5 },
  { t0: 30.05, t1: 30.9, txt: '휙!', x: 560, y: 840, size: 100, fill: '#FFFFFF', rot: 0.05 },
  { t0: 32.4, t1: 33.4, txt: '뚜벅 뚜벅', x: 740, y: 1000, size: 66, fill: '#fff', rot: 0.04 },
  { t0: 39.5, t1: 40.4, txt: '착!', x: 860, y: 1050, size: 110, fill: '#FFE45E', rot: 0.05, shake: 4 },
  { t0: 44.7, t1: 45.6, txt: '뿌듯', x: 840, y: 880, size: 82, fill: '#FFE08A', rot: 0.05 },
  { t0: 58.25, t1: 59.0, txt: '쿵…', x: 860, y: 1120, size: 110, fill: '#FF9A8A', rot: 0.04, shake: 8 },
  { t0: 58.75, t1: 59.5, txt: '쿵…!', x: 620, y: 1160, size: 120, fill: '#FF9A8A', rot: -0.04, shake: 9 },
  { t0: 59.25, t1: 59.95, txt: '쿵!!', x: 470, y: 1180, size: 130, fill: '#FF9A8A', rot: 0.04, shake: 10 },
];

// ── A (0–3.6): 발자국 천지 ──
defScene('A', 0, 3.6, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('mud', T, 300);
  for (const [x, y, s, rot, tt] of [[190, 1640, 2.0, 0.3, 0.55], [880, 1560, 1.8, -0.25, 1.0], [560, 1790, 2.6, 0.08, 1.45]]) { const k = eoBack(seg(T, tt, tt + 0.3)); if (k > 0) { pr(x, y, s, rot, {}, k); stompRings(x, y, T, tt, 2, 300); dustPuff(x, y - 40, T, tt, 6, 3 + tt * 3, 1.0); } }
  const lk = T < 1.3 ? [-0.9, 0.6] : T < 2.3 ? [0.9, 0.6] : [0, 0.9];
  HR(T, 540, 1440, { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: lk, armL: T > 2.45 ? [-70, -60] : [-8, -8], armR: T > 2.45 ? [70, 60] : [8, 8], sweat: T > 0.6 ? 1 : 0 });
  jFore('mud', T, 300); camEnd(); vignette();
  exclaim(540, 780, T, 0.6, 1.9, 0.9, '!?'); exclaim(540, 780, T, 2.55, 3.55, 1.0, '!!');
});

// ── B (3.6–11): 포스트잇으로 길이 재기 ──
defScene('B', 3.6, 11, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('mud', T, 300);
  pr(MPX, MPY, MPS, 0, { crisp: 1 });
  // 포스트잇 10장 (뒤꿈치→발가락 끝)
  const top = MPY - 110 * MPS * MSQ, bot = MPY + 80 * MPS * MSQ, pitch = (bot - top) / 10, hand = [440, 1150];
  let nPlaced = 0;
  for (let i = 0; i < 10; i++) { const tp = 7.35 + i * 0.19, to = [MPX - 6 + (i % 2) * 8, bot - pitch * (i + 0.5)]; const u = seg(T, tp, tp + 0.2); if (u <= 0) continue; nPlaced++; const p = u < 1 ? postFly(T, tp, hand, to) : to; postItFlat(p[0], p[1], 0.98, (i % 2 ? 0.06 : -0.05), 1); }
  const w = walkP(T, 7, 22, 16), walk = T < 5.4, x = lerp(-120, 420, eo3(seg(T, 3.6, 5.4)));
  const toss = T >= 7.2 && T < 9.3;
  const o = { eyes: T >= 9.3 ? 'wide' : 'normal', mouth: T >= 9.3 ? 'o' : (toss ? 'smile' : 'flat'), open: 0.7, cup: 'none', antWave: 0.4, antStiff: T >= 9.3 ? 1 : 0, look: T >= 9.3 ? [0.4, 0.5] : [0.8, 0.6],
    armR: toss ? [60 + 35 * Math.sin(T * 16), 20] : (T >= 6.85 ? [60, 15] : [10, 20]), armL: [-8, -8] };
  if (T >= 6.85 && T < 9.4) o.holdR = () => { ctx.save(); ctx.translate(0, 6); postItProp(0); ctx.restore(); };
  if (walk) HR(T, x, 1440 - w.bob * 0.4, Object.assign(o, w, { armR: w.armR })); else HR(T, 420, 1440, o);
  if (nPlaced > 0) txt(String(nPlaced), 900, MPY + 20, 120, '#FFE45E', { sw: 20, sc: 0.8 + 0.2 * Math.sin(T * 20) * (nPlaced < 10 ? 1 : 0) });
  jFore('mud', T, 300); camEnd(); vignette();
  pin('발자국 읽기', '크기 · 모양 · 방향', 800, 780, 720, 1080, T, 4.2, 6.6);
  pin('포스트잇 10장', '내 키의 절반이 넘어요', 800, 800, MPX, 1090, T, 9.45, 10.95);
  exclaim(420, 760, T, 9.3, 10.2, 0.9, '!?');
});

// ── C (11–17.5): 새 발자국 판별 ──
defScene('C', 11, 17.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('mud', T, 300);
  pr(MPX, MPY, MPS, 0, { crisp: 1 });
  const g1 = seg(T, 11.3, 11.6) * (1 - seg(T, 12.9, 13.1)), g2 = seg(T, 13.3, 13.6) * (1 - seg(T, 15.0, 15.2));
  printGlow(MPX, MPY, MPS, 0, MSQ, T, g1);
  if (g2 > 0) { ctx.save(); ctx.globalAlpha = g2; iconDrop(MPX, MPY - 10, 62, '#3AA7F0'); ctx.strokeStyle = OL; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(MPX - 74, MPY - 86); ctx.lineTo(MPX + 74, MPY + 66); ctx.moveTo(MPX + 74, MPY - 86); ctx.lineTo(MPX - 74, MPY + 66); ctx.stroke(); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 14; ctx.stroke(); ctx.restore(); }
  const fresh = T >= 15.4, sy = fresh ? 1 : 0.8;
  groundShadow(230, 1446, 105, 0.28);
  jch(230, 1440, 1.1, sy, { t: T, eyes: fresh ? 'wide' : (T < 11.3 ? 'normal' : 'squint'), mouth: fresh ? 'o' : (T < 11.3 ? 'flat' : 'smirk'), open: 0.7, cup: 'none', antStiff: fresh ? 1 : 0, antWave: 0.3, look: fresh ? [0.4, -0.3] : [0.9, 0.5], armL: [-20, 80], armR: fresh ? [60, 100] : [30, -70], tilt: fresh ? 0 : -4, sweat: fresh ? 1 : 0 });
  jFore('mud', T, 300); camEnd(); vignette();
  pin('가장자리 뾰족', '모서리가 선명해요', 800, 800, MPX + 90, MPY - 40, T, 11.4, 13.1);
  pin('물이 없어요', '고인 물이 하나도 없어요', 820, 760, MPX, MPY + 20, T, 13.4, 15.25);
  pin('새 발자국!', '방금 찍힌 흔적이에요', 780, 760, MPX, MPY - 20, T, 15.5, 17.25);
  exclaim(230, 780, T, 15.5, 16.8, 0.9, '!!');
  if (T > 15.4 && T < 16.0) stompRings(MPX, MPY + 60, T, 15.4, 3, 420);
});

// ── D (17.5–24): 오래된 발자국과 비교 ──
defScene('D', 17.5, 24, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('mud', T, 300);
  const AX = 290, BX = 830, PY = 1250, PS = 1.7;
  pr(AX, PY, PS, 0, { crisp: 1 }); pr(BX, PY, PS, 0, { crisp: 0, water: 0.9 });
  printGlow(BX, PY, PS, 0, MSQ, T, seg(T, 20.2, 20.5) * (1 - seg(T, 21.9, 22.1)));
  printGlow(BX, PY, PS * 0.82, 0, MSQ, T, seg(T, 22.4, 22.7) * (1 - seg(T, 24.0, 24.2)), '#9FE4FF');
  const look = T < 19.8, lk = T < 18.6 ? [-0.9, 0.2] : (T < 19.4 ? [0.9, 0.2] : [0, 0.5]);
  const pt = T >= 20.1;
  groundShadow(560, 1446, 105, 0.28);
  jch(560, 1440, 1.1, pt ? 0.84 : 1, { t: T, eyes: look ? 'wide' : 'squint', mouth: look ? 'frown' : 'flat', open: 0.6, cup: 'none', antStiff: look ? 1 : 0, sweat: look ? 1 : 0, shiver: look ? 0.4 : 0, look: look ? lk : [0.9, 0.4], armL: [-8, -8], armR: pt ? [100, 100] : [10, 20], tilt: pt ? 4 : 0 });
  jFore('mud', T, 300); camEnd(); vignette();
  tagBelow(AX, 1395, 'A · 새 발자국', '#D6F5DD', T, 18.0, 24.0);
  tagBelow(BX, 1395, T < 22.3 ? 'B · 가장자리 뭉개짐' : 'B · 물이 고여 있음', '#EDE6D8', T, 20.1, 24.0);
});

// ── E (24–31): 발가락은 가는 방향 ──
defScene('E', 24, 31, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('canyon', T, 300);
  const TR = [[700, 1300, 1.6, 25.0], [470, 1262, 1.45, 25.5], [260, 1232, 1.3, 26.0], [70, 1208, 1.18, 26.5]];
  for (const [x, y, s, tt] of TR) { const k = eoBack(seg(T, tt, tt + 0.3)); pr(x, y, s, -Math.PI / 2, { crisp: 1 }, k); }
  bigArrow(760, 120, 1100, T, 26.7, '#FFD23F', '가는 방향', 29.9);
  if (T >= 30.1) bigArrow(120, 700, 1060, T, 30.1, '#3DCB74', '나는 이쪽!');
  const turn = T >= 30.0, pL = T >= 27.4 && T < 30.0;
  groundShadow(850, 1446, 105, 0.28);
  jch(850, 1440, 1.1, T < 24.7 ? 1 : 0.9, { t: T, eyes: turn ? 'determined' : (pL ? 'wide' : 'normal'), mouth: turn ? 'smirk' : (pL ? 'o' : 'flat'), open: 0.7, cup: 'none', antWave: 0.3, look: turn ? [0.9, 0] : [-0.9, 0.4],
    armL: pL ? [-105, -115] : [-8, -8], armR: turn ? [105, 115] : [10, 20] });
  jFore('canyon', T, 300); camEnd(); vignette();
  pin('발가락 끝 = 앞', '뾰족한 쪽이 가는 방향', 700, 780, 335, 1262, T, 25.6, 27.2);
  exclaim(850, 760, T, 27.45, 28.5, 0.9, '!');
});

// ── F (31–38): 반대쪽으로 걷는다 ──
defScene('F', 31, 38, (T, t) => {
  const camX = 300 + 520 * eio(seg(T, 31.0, 38.0)), w = walkP(T, 6.5, 20, 16);
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('canyon', T, camX);
  for (const [xw, y, s] of [[1000, 1300, 1.6], [770, 1262, 1.45], [560, 1232, 1.3], [370, 1208, 1.18], [190, 1190, 1.08], [20, 1175, 1.0]]) pr(xw - camX, y, s, -Math.PI / 2, { crisp: 1 });
  const relax = T >= 35.2, back = T >= 33.2 && T < 33.9;
  HR(T, 430, 1440 - w.bob * 0.4, Object.assign({ eyes: relax ? 'happy' : (back ? 'wide' : 'normal'), mouth: relax ? 'smile' : (back ? 'o' : 'flat'), open: 0.6, cup: 'none', antWave: relax ? 0.8 : 0.3, sweat: relax ? 0 : 1, look: back ? [-0.9, 0] : [0.9, 0.1], cheeks: relax ? 0.5 : 0 }, w));
  jFore('canyon', T, camX); camEnd(); vignette();
  pin('반대 방향', '발자국에서 멀어지는 쪽', 760, 780, 520, 1060, T, 32.5, 34.6);
});

// ── 공통: 해질녘 고사리 숲 + 표지 나무 ──
const TRX = 800;
function fernTree(T) { jTreeFern(TRX, 1500, 780, 1.0, T, 1, { lean: 0, fl: 220 }); }
function duskScene(T, camZ = 1.0, px = 540, py = 1100, cy = 1100) { camBegin(camZ, px, py, 540, cy, 0, shakeXY(T, 0.05)); jStage('fern', T, 300); fernTree(T); }
// ── G (38–44.6): 포스트잇으로 길 표시 ──
defScene('G', 38, 44.6, (T, t) => {
  duskScene(T);
  const pose = { t: T, cup: 'none', antWave: 0.5, look: [0.9, 0] };
  const cap = {}, hc = handCap(cap, ctx.getTransform());
  ctx.save(); ctx.globalAlpha = 0; jh(560, 1440, 1.1, Object.assign({ armR: [100, 110], holdR: hc.R }, pose)); ctx.restore();
  const stick = T >= 39.3, press = T >= 38.2 && T < 40.4, rest = T >= 41.3;
  groundShadow(560, 1446, 105, 0.28);
  jh(560, 1440, 1.1, Object.assign({ eyes: rest ? 'sparkle' : 'determined', mouth: rest ? 'smile' : 'smirk', open: 0.7, armR: press ? [100, 110] : (rest ? [45, -40] : [10, 20]), armL: rest ? [-45, 40] : [-8, -8], tilt: rest ? -4 : 0, look: rest ? [0.6, 0] : [0.9, 0] }, pose));
  if (cap.R && stick) { const k = eoBack(seg(T, 39.3, 39.6)); postItFlat(cap.R[0] + 8, cap.R[1] - 4, 1.1 * k, -0.08 + 0.05 * Math.sin(T * 3) * seg(T, 40.6, 41.2), 1); if (T > 39.3 && T < 39.9) stompRings(cap.R[0] + 8, cap.R[1] + 4, T, 39.3, 2, 140); }
  jFore('fern', T, 300); camEnd(); vignette();
  if (T > 39.4 && T < 41.2) { ctx.save(); ctx.globalAlpha = seg(T, 39.4, 39.7) * (1 - seg(T, 40.8, 41.2)); jSparkle(cap.R ? cap.R[0] + 60 : 800, cap.R ? cap.R[1] - 60 : 1000, T, 0, 1.6); ctx.restore(); }
  pin('표시 완료', '돌아올 때 길잡이!', 880, 700, cap.R ? cap.R[0] : 780, cap.R ? cap.R[1] : 1100, T, 41.0, 44.5);
});

// ── H (44.6–50.5): 관찰은 생존 ──
defScene('H', 44.6, 50.5, (T, t) => {
  const zk = eio(seg(T, 47.0, 48.4));
  duskScene(T, 1.0 + 0.1 * zk, 640, 1100, 1100);
  const cap = {}, hc = handCap(cap, ctx.getTransform());
  ctx.save(); ctx.globalAlpha = 0; jh(560, 1440, 1.1, { armR: [100, 110], holdR: hc.R, t: T, cup: 'none' }); ctx.restore();
  postItFlat(cap.R ? cap.R[0] + 8 : 770, cap.R ? cap.R[1] - 4 : 1130, 1.1, -0.08, 1);
  const cheer = T >= 44.6 && T < 47.0;
  HR(T, 560, 1440, { eyes: cheer ? 'sparkle' : 'happy', mouth: cheer ? 'cheer' : 'smile', open: 0.8, cup: 'none', antWave: 0.9, cheeks: 0.5, armL: cheer ? [-150, -176] : [-45, 40], armR: cheer ? [150, 176] : [45, -40], tilt: T >= 47.2 ? -4 : 0, look: [0.6, 0] });
  jFore('fern', T, 300); camEnd(); vignette();
  for (const [px, py, ph] of [[300, 700, 0], [880, 620, 1.4]]) if (T > 46.8) { ctx.save(); ctx.globalAlpha = seg(T, 46.8, 47.3); jSparkle(px, py, T, ph, 1.6); ctx.restore(); }
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  duskScene(T, 1.0, 540, 1100);
  HR(T, 560, 1440, { eyes: 'happy', mouth: 'smile', cup: 'none', armR: [10, 20] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 거대한 새 발자국이 등 뒤로 ──
defScene('K', 55.5, 60, (T, t) => {
  const sh = T > 58.2 ? shakeXY(T, 2.2 + 3.5 * Math.max(0, 1 - Math.abs(T - 59.35) * 3)) : shakeXY(T, 0.05);
  camBegin(1.0, 540, 1100, 540, 1100, 0, sh); jStage('fern', T, 300); fernTree(T);
  const PS = [[1010, 1250, 1.5, 58.2], [800, 1275, 1.8, 58.65], [580, 1300, 2.1, 59.1], [320, 1335, 2.4, 59.55]];
  for (const [x, y, s, tt] of PS) { const k = eoBack(seg(T, tt, tt + 0.22)); if (k > 0) { pr(x, y, s, -Math.PI / 2, { crisp: 1 }, k); stompRings(x, y + 10, T, tt, 2, 300 * s / 1.5); dustPuff(x, y - 30, T, tt, 7, 5 + tt * 2, 1.0 + s * 0.3); } }
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), see = T > 58.35;
  HR(T, 300, 1440, { eyes: see ? 'wide' : (salute ? 'determined' : 'happy'), mouth: see ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, cup: 'none', armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: see ? [0.9, 0.5] : [0, 0.1], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.7 : 0, antWave: see ? 0 : 0.4 }, 1.2);
  jFore('fern', T, 300); camEnd(); vignette(0.8);
  if (see) exclaim(330, 680, T, 58.5, 60, 1.0, '!!');
  drawNext(t, 3.3);
});
