'use strict';
// ───────── 사막 DAY 4 (통산 43일째) · 사막의 밤 ─────────
const CARDV = ['하나, 해가 지면 기온이 뚝 떨어져요', '둘, 바람을 피해 자리를 잡아요', '셋, 땅의 냉기를 막아요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[추워]]?!', size: 100, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '낮엔 [[더웠는데]]!', size: 78, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[덜덜덜]]…', size: 94, v: 'HC' }, { t0: 8.3, t1: 10.6, txt: '사막은 밤에\n[[급격히]] 추워져요', size: 56, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[일교차]]가 이렇게?!', size: 68, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[바람]]부터 피하자!', size: 72, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[바위]] 뒤로!', size: 90, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[모래]]도 차갑네…', size: 72, v: 'HC' }, { t0: 20.0, t1: 22.3, txt: '땅의 [[냉기]]를\n막아요', size: 60, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[쇼핑백]]을 깔자!', size: 74, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[손수건]]은 목에!', size: 74, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '오… [[따뜻]]해!', size: 82, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[별]]이다…!', size: 96, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[별]]이 엄청 많아!', size: 70, v: 'HS' }, { t0: 33.8, t1: 36.2, txt: '북두칠성으로\n[[북극성]]을 찾아요', size: 54, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[길]]은 안 잃겠다!', size: 70, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[불]]은… 못 피우겠다.', size: 66, v: 'HC' }, { t0: 42.8, t1: 44.4, txt: '[[달빛]]이 예쁘네.', size: 72, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '밤엔 [[움직이지]] 말고\n체온을 [[아껴요]]', size: 52, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[야근]]이 더 따뜻했어.', size: 62, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '으슬으슬', x: 800, y: 900, size: 76, fill: '#BFE3FF', rot: 0.05, shake: 5 },
  { t0: 6.0, t1: 7.4, txt: '덜덜덜', x: 240, y: 1000, size: 92, fill: '#BFE3FF', rot: -0.05, shake: 8 },
  { t0: 11.1, t1: 12.4, txt: '휘이잉', x: 760, y: 800, size: 84, fill: '#FFFFFF', rot: -0.05 },
  { t0: 15.7, t1: 17.0, txt: '다다다', x: 560, y: 1130, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 6 },
  { t0: 17.9, t1: 19.3, txt: '차가워', x: 700, y: 1300, size: 80, fill: '#BFE3FF', rot: 0.05 },
  { t0: 22.9, t1: 24.2, txt: '탁!', x: 700, y: 1300, size: 104, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 29.7, t1: 30.9, txt: '반짝', x: 700, y: 640, size: 100, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 36.8, t1: 38.2, txt: '쓱쓱', x: 700, y: 760, size: 84, fill: '#FFE48A', rot: -0.05 },
  { t0: 47.6, t1: 48.8, txt: '후우', x: 640, y: 780, size: 100, fill: '#BFE3FF', rot: 0.05 },
];
const HX = 440, GY = 1400;
const nOf = T => night(T);
function stg(T, o = {}, cx = 520) { stageD('night', T, cx, Object.assign({ night: nOf(T), dusk: 0.9 * (1 - seg(T, 0, 6)) * (1 - nOf(T) * 0.4), sunX: 780, sunY: 780 + 260 * seg(T, 0, 4.5), sun: T < 4.6, moonX: 800, moonY: 560, clouds: false, heat: 0 }, o)); }
const HN = (T, x, f, o, s = 1.1) => nc(T, () => HD(T, x, f, o, s));
const HNc = (T, x, f, sy, o) => nc(T, () => HDc(T, x, f, sy, o));
const cold = (T, x, y) => breath(x, y, T, 0.7);
// ── A (0–5.4): 해가 졌다 · 으슬으슬 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const wk = walkP(T, 3.4, 12, 10), mv = T < 1.9;
  HN(T, HX, GY - (mv ? wk.bob * 0.4 : 0), Object.assign({ eyes: mv ? 'normal' : 'wide', mouth: mv ? 'smile' : 'chatter', open: 0.8, antStiff: 1, look: [1, 0], shiver: mv ? 0 : 1 }, mv ? wk : { armL: [-30, 70], armR: [30, 70] }));
  if (!mv) cold(T, HX + 70, 1100); camEnd(); vignette(0.55); exclaim(HX, 740, T, 0.5, 1.9, 0.9, '!');
});
// ── B (5.4–13.0): 일교차 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); HN(T, HX, GY, { eyes: 'closed', mouth: 'chatter', open: 0.8, antStiff: 1, look: [1, 0], shiver: 1, armL: [-30, 70], armR: [30, 70], fog: 0.15 });
  cold(T, HX + 70, 1100); camEnd(); vignette(0.55);
  inset(790, 700, 420, 260, T, 8.3, 10.6, (w2, h2) => dayNightDia(w2, h2, T, seg(T, 8.4, 10.2)), '#FFF4DC');
  exclaim(HX, 740, T, 11.0, 12.2, 0.9, '!');
});
// ── C (13.0–22.4): 바람 피하기 · 바위 뒤 ──
defScene('C', 13.0, 22.4, (T, t) => {
  const rk = eio(seg(T, 15.6, 17.4)), hx = lerp(HX, 700, rk);
  stg(T, {}, 520); dRock(900, 1400, 1.5, { col: '#A8754F' });
  const run = walkP(T, 7.0, 26, 20), mv = T >= 15.6 && T < 17.4;
  let o = { eyes: T >= 17.8 ? 'tired' : 'wide', mouth: T >= 17.8 ? 'wobble' : 'o', open: 0.8, antStiff: 1, look: [1, 0.1], shiver: 1, armL: [-30, 70], armR: [30, 70] };
  if (T < 15.6) Object.assign(o, { look: [Math.sin(T * 3), 0] });
  if (mv) Object.assign(o, run, { shiver: 0.5 });
  HNc(T, hx, GY, T >= 17.8 ? 0.84 : 1, o);
  if (T >= 17.9 && T < 19.6) { ctx.save(); ctx.globalAlpha = 0.9; for (let i = 0; i < 3; i++) { const ph = (T * 1.4 + i * 0.3) % 1; ctx.strokeStyle = '#8FC8F5'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.globalAlpha = (1 - ph) * 0.8; ctx.beginPath(); ctx.moveTo(hx - 80 + i * 70, 1440 - ph * 50); ctx.lineTo(hx - 80 + i * 70, 1420 - ph * 70); ctx.stroke(); } ctx.restore(); }
  cold(T, hx + 70, 1100); camEnd(); vignette(0.55);
  inset(790, 700, 420, 420, T, 20.0, 22.3, (w2, h2) => insulateDia(w2, h2, T, seg(T, 20.1, 22.0)), '#EAF0FF');
  exclaim(hx, 740, T, 15.7, 16.9, 0.9, '!');
});
// ── D (22.4–31.0): 쇼핑백 깔고 · 손수건 · 따뜻 · 별 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T, {}, 520); dRock(900, 1400, 1.5, { col: '#A8754F' });
  const mat = eoBack(seg(T, 23.0, 23.6)), warm = T >= 27.4, sit = T >= 23.4;
  bagMat(700, 1432, 1.1, clamp(mat));
  let o = { eyes: warm ? 'happy' : 'normal', mouth: warm ? 'smile' : 'wobble', open: 0.8, antStiff: 1, look: [1, 0], shiver: warm ? 0 : 0.8, armL: [-30, 70], armR: [30, 70], cheeks: warm ? 0.4 : 0 };
  if (T >= 22.8 && T < 23.4) Object.assign(o, { holdR: bagHoldD(1), armR: [100, 100], armL: [-8, -8], shiver: 0.4 });
  if (T >= 29.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', look: [0.4, -1], tilt: -6, armL: [-8, -8], armR: [8, 8] });
  HNc(T, 700, 1426, sit ? 0.8 : 1, o);
  if (T >= 25.5) neckCloth(700, 1426, 1.1, { sy: sit ? 0.8 : 1, sx: sit ? 1.05 : 1 });
  if (!warm) cold(T, 770, 1130); camEnd(); vignette(0.55); exclaim(700, 760, T, 29.7, 30.9, 1.0, '!!');
});
// ── E (31.0–40.0): 별 · 북극성 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, { night: 0.95 }, 520); dRock(900, 1400, 1.5, { col: '#A8754F' }); bagMat(700, 1432, 1.1);
  shootStar(T, 32.4); shootStar(T, 38.0, 700, 500);
  HNc(T, 700, 1426, 0.8, { eyes: T >= 36.6 ? 'happy' : 'sparkle', mouth: T >= 36.6 ? 'smile' : 'big', open: 0.8, antStiff: 1, look: [0.5, -1], tilt: -6, armL: [-30, 70], armR: [30, 70] });
  neckCloth(700, 1426, 1.1, { sy: 0.8, sx: 1.05 }); camEnd(); vignette(0.5);
  inset(800, 735, 420, 420, T, 33.8, 36.3, (w2, h2) => starDia(w2, h2, T, seg(T, 34.0, 36.0)), '#10194A');
});
// ── F (40.0–50.5): 불 없이 · 달빛 · 야근 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, { night: 1, moonX: 760, moonY: 600 }, 520); dRock(900, 1400, 1.5, { col: '#A8754F' }); bagMat(700, 1432, 1.1);
  const x = ((T * 40) % 1600); dTumble(1300 - ((T - 40) * 90) % 1700, 1480, 48, -T * 4);
  HNc(T, 700, 1426, 0.8, { eyes: T >= 47.4 ? 'dot' : (T >= 42.8 ? 'happy' : 'normal'), mouth: T >= 47.4 ? 'smirk' : 'smile', open: 0.8, antStiff: 1, look: T < 42.8 ? [1, 0.3] : [0.4, -0.8], armL: [-30, 70], armR: [30, 70], tilt: T >= 42.8 ? -4 : 0 });
  neckCloth(700, 1426, 1.1, { sy: 0.8, sx: 1.05 }); if (T >= 47.4) cold(T, 770, 1130); camEnd(); vignette(0.6);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { night: 1 }, 520); dRock(900, 1400, 1.5, { col: '#A8754F' }); bagMat(700, 1432, 1.1); HNc(T, 700, 1426, 0.8, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, armL: [-30, 70], armR: [30, 70] }); neckCloth(700, 1426, 1.1, { sy: 0.8, sx: 1.05 });
  camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('night', T, 740, { night: 0.9, sunX: 780, sunY: 780, moonX: 760, moonY: 640, clouds: false, heat: 0 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  nc(T, () => HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 }));
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
