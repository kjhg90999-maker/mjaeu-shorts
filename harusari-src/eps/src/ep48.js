'use strict';
// ───────── 사막 DAY 9 (통산 48일째) · 새벽 이슬 모으기 ─────────
const CARDV = ['하나, 새벽 이슬을 찾아요', '둘, 천으로 닦아 모아요', '셋, 해 뜨기 전에 서둘러요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[물]]… 물…', size: 100, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '[[텀블러]]가 거의 비었어!', size: 66, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '어? [[물방울]]!', size: 90, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '새벽엔 찬 표면에\n[[이슬]]이 맺혀요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[손수건]] 꺼내자!', size: 72, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[쓱쓱]] 닦아서…', size: 84, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[쭈욱]] 짜면…', size: 86, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[물]]이다!', size: 104, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '천으로 닦아\n[[모아요]]', size: 58, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[쇼핑백]]도 펼치자!', size: 72, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[한 방울]] 한 방울…', size: 74, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[조금]]밖에 안 나오네…', size: 66, v: 'HC' }, { t0: 29.6, t1: 31.0, txt: '그래도 [[소중해]]!', size: 74, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[해]]가 뜬다!', size: 90, v: 'HS' }, { t0: 33.8, t1: 36.2, txt: '해 뜨기 전에\n[[서둘러요]]', size: 56, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[빨리빨리]]!', size: 96, v: 'HS' },
  { t0: 40.4, t1: 42.4, txt: '[[한 모금]]만…', size: 90, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[꿀맛]]이다…', size: 90, v: 'HC' },
  { t0: 44.8, t1: 47.0, txt: '모은 물은 [[조금씩]]\n나눠 마셔요', size: 52, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[하늘]]이 이상한데?', size: 68, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '으슬으슬', x: 780, y: 900, size: 76, fill: '#BFE3FF', rot: 0.05, shake: 5 },
  { t0: 3.0, t1: 4.4, txt: '달그락', x: 720, y: 980, size: 80, fill: '#DDEBFF', rot: -0.05, shake: 5 },
  { t0: 6.0, t1: 7.3, txt: '반짝', x: 800, y: 940, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 13.5, t1: 14.8, txt: '쓱쓱', x: 700, y: 1060, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 4 },
  { t0: 16.0, t1: 17.4, txt: '쪼르륵', x: 760, y: 1180, size: 82, fill: '#BFE3FF', rot: 0.05 },
  { t0: 22.9, t1: 24.2, txt: '탁!', x: 700, y: 1340, size: 100, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 31.6, t1: 32.8, txt: '반짝', x: 800, y: 700, size: 100, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 36.8, t1: 38.2, txt: '쓱쓱', x: 640, y: 1260, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 5 },
  { t0: 40.6, t1: 41.8, txt: '꿀꺽', x: 560, y: 840, size: 90, fill: '#BFE3FF', rot: -0.05, shake: 4 },
  { t0: 47.6, t1: 48.8, txt: '우우웅', x: 740, y: 820, size: 90, fill: '#DDEBFF', rot: 0.05 },
];
const HX = 420, GY = 1400, CAM0 = 520, RX = 800;
const nOf = T => night(T);
function stg(T, o = {}) { stageD('day', T, CAM0, Object.assign({ night: nOf(T), dusk: kf(T, EP.dusk), sunX: 300, sunY: lerp(940, 560, eio(seg(T, 8, 40))), sunR: 1.0, heat: 0, wind: 0.05 }, o)); }
const HN = (T, x, f, o, s = 1.1) => nc(T, () => HD(T, x, f, o, s));
const HNc = (T, x, f, sy, o) => nc(T, () => HDc(T, x, f, sy, o));
const cold = (T, x, y) => breath(x, y, T, 0.7);
const dewK1 = T => seg(T, 4.5, 6.0) * (1 - seg(T, 14.0, 17.0));
const dewK2 = T => seg(T, 23.6, 25.6) * (1 - seg(T, 31.6, 38.0)) * (1 - seg(T, 36.6, 38.4) * 0);
function rockDew(T) { nc(T, () => dRock(RX, 1400, 1.6, { col: '#A8754F' })); const k = dewK1(T); if (k > 0.01) dDew(600, 1130, 340, 210, T, k, 8); }
function matDew(T) { if (T < 22.9) return; const a = eoBack(seg(T, 23.0, 23.6)); bagMat(RX - 300, 1440, 1.3, clamp(a)); const k = dewK2(T); if (k > 0.01) dDew(RX - 300 - 110, 1448, 220, 24, T, k, 12); }
// ── A (0–5.4): 추운 새벽 · 빈 텀블러 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); rockDew(T); const dr = T >= 2.6;
  let o = { eyes: T < 1.0 ? 'closed' : 'tired', mouth: T < 1.0 ? 'chatter' : 'wobble', open: 0.8, antStiff: 0.3, look: [1, 0.2], shiver: 0.8, armL: [-30, 70], armR: [30, 70] };
  if (dr) Object.assign(o, { eyes: 'wide', mouth: 'o', holdR: tumblerHoldD(T, 0, 2.6), armR: [110 + Math.sin(T * 14) * 8, 120], shiver: 0.3, look: [0.4, 0.5] });
  HNc(T, HX, 1426, 0.84, o); cold(T, HX + 70, 1120); camEnd(); vignette(0.5); exclaim(HX, 760, T, 3.0, 4.6, 0.9, '!');
});
// ── B (5.4–13.0): 물방울 발견 · 이슬 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); rockDew(T); const up = T >= 5.9, hk = T >= 11.0;
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8], shiver: 0.4 };
  if (T >= 8.3) Object.assign(o, { eyes: 'normal', mouth: 'smile', shiver: 0.3 });
  if (hk) Object.assign(o, { eyes: 'sparkle', mouth: 'big', holdR: hankyHold, armR: [100, 100], shiver: 0 });
  const jump = T >= 5.9 && T < 7.0 ? Math.abs(Math.sin((T - 5.9) * 5)) * 22 : 0;
  HN(T, HX, GY - jump, o); cold(T, HX + 70, 1100); camEnd(); vignette(0.5);
  inset(330, 640, 420, 300, T, 8.3, 10.6, (w2, h2) => dewDia(w2, h2, T, seg(T, 8.4, 10.3)), '#FFF4DC');
  exclaim(HX, 740, T, 5.9, 7.2, 1.0, '!'); if (hk && T < 12.9) sparkleBurst(HX + 200, 1000, T, 11.2, 6);
});
// ── C (13.0–22.4): 닦고 · 짜고 · 물! ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); rockDew(T); const wipe = T >= 13.4 && T < 15.6, wring = T >= 15.6 && T < 20.0, hx = lerp(HX, 560, eio(seg(T, 13.0, 13.8)));
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  if (wipe) Object.assign(o, { holdR: hankyHold, armR: [110 + Math.sin(T * 12) * 14, 100 + Math.sin(T * 12) * 10], look: [1, -0.1] });
  if (wring) Object.assign(o, { holdR: hankyHold, armR: [60, 150], holdL: tumblerHoldD(T, 0, -0.1), armL: [-60, 130], look: [0, 0.5], eyes: 'normal' });
  if (T >= 17.8) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-120, 40], armR: [120, 40], holdR: undefined, holdL: undefined });
  if (T >= 20.0) Object.assign(o, { eyes: 'happy', mouth: 'smile', armL: [-8, -8], armR: [8, 8] });
  HN(T, hx, GY, o);
  if (wring && T < 19.6) { for (let i = 0; i < 3; i++) { const ph = (T * 1.6 + i * 0.33) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); iconDrop(hx + 118 - ph * 28, 1040 + ph * 120, 11, '#3AA7F0'); ctx.restore(); } }
  camEnd(); vignette(0.45);
  inset(330, 700, 420, 300, T, 20.0, 22.3, (w2, h2) => wipeDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
  if (T >= 17.9 && T < 19.2) sparkleBurst(hx + 100, 960, T, 17.9, 8);
});
// ── D (22.4–31.0): 쇼핑백에도 · 한 방울씩 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); rockDew(T); matDew(T); const hx = 560, bag = T >= 22.8 && T < 23.8;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.2, 0.6], armL: [-8, -8], armR: [8, 8], shiver: 0 };
  if (bag) Object.assign(o, { holdR: bagHoldD(1), armR: [100, 100] });
  if (T >= 25.0) Object.assign(o, { eyes: 'determined', holdR: hankyHold, armR: [95 + Math.sin(T * 12) * 14, 120], look: [0.2, 0.7] });
  if (T >= 27.4) Object.assign(o, { eyes: 'tired', mouth: 'wobble', armR: [60, 150], holdL: tumblerHoldD(T, 0, -0.1), armL: [-60, 130] });
  if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'smile', holdR: undefined, holdL: undefined, armR: [8, 8], armL: [-8, -8], look: [0.5, 0.2] });
  HNc(T, hx, 1426, T >= 24.0 ? 0.84 : 1, o); camEnd(); vignette(0.45); if (T >= 29.7 && T < 30.9) sparkleBurst(hx + 60, 1000, T, 29.7, 6);
});
// ── E (31.0–40.0): 해가 뜬다 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); rockDew(T); matDew(T); const hx = 560;
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [-1, -0.5], armL: [-8, -8], armR: [8, 8] };
  if (T >= 33.8) Object.assign(o, { eyes: 'normal', mouth: 'flat', look: [0.2, 0.6] });
  if (T >= 36.6) Object.assign(o, { eyes: 'determined', mouth: 'big', holdR: hankyHold, armR: [95 + Math.sin(T * 18) * 16, 120], look: [0.2, 0.7], sweat: 1 });
  HNc(T, hx, 1426, T >= 36.6 ? 0.84 : 1, o); camEnd(); vignette(0.35);
  inset(330, 700, 420, 300, T, 33.8, 36.3, (w2, h2) => sunDia(w2, h2, T, seg(T, 33.9, 36.1)), '#FFF4DC');
  exclaim(hx, 740, T, 31.5, 32.9, 1.0, '!');
});
// ── F (40.0–50.5): 한 모금 · 이상한 하늘 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, { sunY: 560 }); rockDew(T); const sip = T >= 40.4 && T < 42.6;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.1], armL: [-8, -8], armR: [8, 8] };
  if (sip) { const k = eio(seg(T, 40.4, 40.9)) * (1 - eio(seg(T, 42.0, 42.6))); Object.assign(o, { holdR: tumblerHoldD(T, 0, -0.1 - 1.9 * k), armR: [lerp(100, 120, k), lerp(100, 150, k)], eyes: 'closed', mouth: 'o', tilt: -8 * k }); }
  if (T >= 42.8) Object.assign(o, { eyes: 'closed', mouth: 'smile', cheeks: 0.4 });
  if (T >= 44.8) Object.assign(o, { eyes: 'normal', mouth: 'smile', cheeks: 0, look: [-0.2, 0.2] });
  if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, -0.6], tilt: 3 });
  dRainCloud(840, 620, 0.46, T, eio(seg(T, 46.6, 48.8)) * 0.95);
  HN(T, HX, GY, o); camEnd(); vignette(0.4); exclaim(HX, 740, T, 47.5, 48.9, 1.0, '?');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { sunY: 560 }); rockDew(T); dRainCloud(840, 620, 0.46, T, 0.95); HN(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, armL: [-8, -8], armR: [8, 8] });
  camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 300, sunY: 540, sunR: 1.0, heat: 0.4 }); dRainCloud(850, 600, 0.52, T, 0.98);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1);
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
