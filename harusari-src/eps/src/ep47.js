'use strict';
// ───────── 사막 DAY 8 (통산 47일째) · 모래 언덕 넘기 ─────────
const CARDV = ['하나, 오르막은 지그재그로 올라요', '둘, 단단한 모래를 밟아요', '셋, 꼭대기에선 멀리 살펴요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[언덕]]이다!', size: 100, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '저걸 [[넘어야]] 하나…', size: 76, v: 'HC' },
  { t0: 5.9, t1: 7.9, txt: '[[곧장]] 오르자!', size: 84, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '오르막은\n[[지그재그]]로 올라요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[푹푹]]… 빠진다…', size: 76, v: 'HC' },
  { t0: 13.4, t1: 15.2, txt: '[[지그재그]]로!', size: 86, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[한 걸음]] 한 걸음…', size: 72, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[힘]]들다…', size: 96, v: 'HC' }, { t0: 20.0, t1: 22.3, txt: '[[단단한]] 모래를\n밟아요', size: 56, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[능선]]이 보여!', size: 82, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[바람]] 쪽이 단단하네!', size: 66, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[조금만]] 더!', size: 90, v: 'HS' }, { t0: 29.6, t1: 31.0, txt: '[[꼭대기]]다!', size: 90, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[꿀꺽]]… 살겠다!', size: 76, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '꼭대기에선\n[[멀리]] 살펴요', size: 56, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '저기 [[마른 강바닥]]!', size: 70, v: 'HS' },
  { t0: 40.4, t1: 42.4, txt: '내려갈 땐 [[슝]]~!', size: 80, v: 'HS' }, { t0: 42.8, t1: 44.4, txt: '[[모래]] 썰매 최고!', size: 72, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '내려갈 때도\n[[천천히]] 내딛어요', size: 54, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[물]]이 얼마 안 남았네.', size: 64, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.0, txt: '우우웅', x: 760, y: 760, size: 84, fill: '#DDEBFF', rot: -0.05 },
  { t0: 6.2, t1: 7.4, txt: '다다다', x: 560, y: 1160, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 6 },
  { t0: 7.4, t1: 8.6, txt: '주르륵', x: 420, y: 1300, size: 80, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 11.1, t1: 12.6, txt: '푹푹', x: 480, y: 1280, size: 90, fill: '#FFD08A', rot: 0.05, shake: 6 },
  { t0: 17.9, t1: 19.3, txt: '헉헉', x: 560, y: 1000, size: 86, fill: '#FFFFFF', rot: -0.05 },
  { t0: 25.1, t1: 26.4, txt: '휘이잉', x: 780, y: 860, size: 84, fill: '#FFFFFF', rot: -0.05 },
  { t0: 29.7, t1: 30.9, txt: '반짝', x: 860, y: 780, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 31.5, t1: 33.0, txt: '꿀꺽', x: 460, y: 780, size: 90, fill: '#BFE3FF', rot: -0.05, shake: 4 },
  { t0: 40.5, t1: 41.7, txt: '휙', x: 920, y: 1100, size: 100, fill: '#FFFFFF', rot: 0.05, shake: 5 },
  { t0: 47.6, t1: 48.8, txt: '달그락', x: 700, y: 1000, size: 80, fill: '#DDEBFF', rot: -0.05, shake: 4 },
];
const HX = 250, CAM0 = 520;
const tri = u => { const f = u - Math.floor(u); return f < 0.5 ? f * 2 : 2 - f * 2; };
function kfi(K, T) { if (T <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (T <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], (T - K[i][0]) / (K[i + 1][0] - K[i][0])); return K[K.length - 1][1]; }
function stg(T, o = {}) { stageD('day', T, CAM0 + 40, Object.assign({ sunX: 260, sunY: 520, sunR: 1.1, dusk: 0, heat: 0.7, wind: 0.2 }, o)); dDuneHill(T); }
const zy = x => (tri(x / 70) - 0.5) * 40, FY = (x, z) => duneSurf(x) + (z ? zy(x) : 0);
function trail(T, x1) { for (let x = 290; x < x1; x += 35) { const y = FY(x, x > 290) + 16; ell(x - 4, y, 12, 5); ctx.fillStyle = 'rgba(140,90,45,.55)'; ctx.fill(); } }
function puff(x, y, T, t0) { const u = (T - t0) / 0.9; if (u < 0 || u > 1) return; ctx.save(); for (let i = 0; i < 5; i++) { ell(x + (i - 2) * 26 * (0.6 + u), y - u * 40 - (i % 2) * 14, 20 + u * 26, 14 + u * 18); ctx.globalAlpha = (1 - u) * 0.6; ctx.fillStyle = '#EBCB96'; ctx.fill(); } ctx.restore(); }
const PX = T => kfi([[0, HX], [5.9, HX], [7.0, 350], [8.2, 270], [13, 270], [22.4, 500], [30.0, 700], [40.4, 700], [43.6, 830]], T);
function HP(T, x, z, o, sy = 1) { const y = FY(x, z); if (sy < 1) HDc(T, x, y, sy, o); else HD(T, x, y, o, 1.1); }
// ── A (0–5.4) ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); HP(T, HX, false, { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [0.8, -1], tilt: -3, armL: [-8, -8], armR: [8, 8] }); if (T >= 2.6) { HP(T, HX, false, {}); }
  camEnd(); vignette(0.45); exclaim(HX, 740, T, 0.9, 2.3, 0.9, '!'); exclaim(HX, 740, T, 3.0, 4.6, 0.9, '…');
});
// ── B (5.4–13.0): 곧장 오르다 주르륵 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const x = PX(T), run = T >= 5.9 && T < 7.0, slide = T >= 7.0 && T < 8.2, slow = T >= 11.0;
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.3], armL: [-8, -8], armR: [8, 8], lean: 6 };
  if (run) Object.assign(o, walkP(T, 8, 24, 20), { mouth: 'big', lean: 12 });
  if (slide) Object.assign(o, { eyes: 'wide', mouth: 'wobble', armL: [-110, 40], armR: [110, 40], lean: -8 });
  if (T >= 8.3 && !slow) Object.assign(o, { eyes: 'tired', mouth: 'flat', lean: 4, sweat: 1, look: [-0.2, 0.6] });
  if (slow) Object.assign(o, walkP(T, 2.2, 10, 8), { eyes: 'tired', mouth: 'wobble', sweat: 1, lean: 12, look: [1, 0.2] });
  if (T >= 6.3 && T < 7.2) puff(x - 40, FY(x) + 6, T, 6.3); if (slide) puff(x + 20, FY(x) + 6, T, 7.2);
  HP(T, slow ? 270 + Math.min(1, (T - 11) / 1.9) * 24 + Math.sin(T * 2) * 3 : x, false, o); camEnd(); vignette(0.45);
  inset(790, 700, 420, 420, T, 8.3, 10.6, (w2, h2) => zigDia(w2, h2, T, seg(T, 8.4, 10.3)), '#FFF4DC');
  exclaim(x, 760, T, 7.0, 8.0, 1.0, '!!');
});
// ── C (13.0–22.4): 지그재그 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const x = PX(T); trail(T, x); const wipe = T >= 15.6 && T < 16.8, cloth = T >= 16.8;
  let o = Object.assign({ eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.3], lean: 10 }, walkP(T, 3.0, 16, 12));
  if (T >= 17.8) Object.assign(o, { eyes: 'tired', mouth: 'wobble', sweat: 1 });
  if (wipe) Object.assign(o, { holdR: hankyHold, armR: [120, 140], mouth: 'flat' });
  const y = FY(x, true); HP(T, x, true, o); if (cloth) neckCloth(x, y, 1.1);
  camEnd(); vignette(0.45);
  inset(790, 700, 420, 330, T, 20.0, 22.3, (w2, h2) => ridgeDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
});
// ── D (22.4–31.0): 능선 · 꼭대기 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T, { wind: 0.5 }); const x = PX(T), top = T >= 30.0; trail(T, Math.min(x, 700));
  let o = Object.assign({ eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.4], lean: 12 }, walkP(T, 3.4, 16, 12));
  if (T >= 27.4) Object.assign(o, { mouth: 'big', eyes: 'determined' });
  if (top) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-130, 40], armR: [130, 40], lean: 0, legL: [3, 0], legR: [-3, 0] });
  const y = FY(x, !top); HP(T, x, !top, o); neckCloth(x, y, 1.1);
  camEnd(); vignette(0.4); if (top) sparkleBurst(x + 60, y - 440, T, 29.8, 9);
});
// ── E (31.0–40.0): 꿀꺽 · 전망 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, { wind: 0.5 }); const x = 700, y = FY(x, false), drink = T >= 31.4 && T < 33.4;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.2], armL: [-8, -8], armR: [8, 8] };
  if (T >= 31.2 && T < 31.6) Object.assign(o, { holdR: tumblerHoldD(T, 0, -0.1), armR: [100, 100] });
  if (drink && T >= 31.6) { const k = eio(seg(T, 31.6, 32.0)) * (1 - eio(seg(T, 33.0, 33.4))); Object.assign(o, { holdR: tumblerHoldD(T, 0, -0.1 - 1.9 * k), armR: [lerp(100, 120, k), lerp(100, 150, k)], eyes: 'closed', mouth: 'o', tilt: -8 * k }); }
  if (T >= 33.8) Object.assign(o, { eyes: 'squint', mouth: 'smile', look: [1, -0.1], armR: [8, 8], holdR: undefined });
  if (T >= 36.6) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [-1, 0.3], armR: [-100, 40] });
  HP(T, x, false, o); neckCloth(x, y, 1.1); camEnd(); vignette(0.4);
  inset(320, 690, 420, 300, T, 33.8, 36.3, (w2, h2) => lookDia(w2, h2, T, seg(T, 33.9, 36.1)), '#FFF4DC');
  if (T >= 36.7 && T < 38.6) exclaim(x, 760, T, 36.7, 38.6, 1.0, '!');
});
// ── F (40.0–50.5): 모래 썰매 · 빈 텀블러 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, { wind: 0.3 }); const x = PX(T), sl = T >= 40.4 && T < 43.6, y = FY(x, false);
  let o = { eyes: 'happy', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-110, 40], armR: [110, 40], lean: sl ? -10 : 0 };
  if (T >= 43.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8], lean: 0 });
  if (T >= 44.8) Object.assign(o, { eyes: 'squint', look: [0.4, 0.4] });
  if (T >= 47.0) { const sh = T >= 47.4 ? Math.sin(T * 16) * 10 : 0; Object.assign(o, { eyes: 'wide', mouth: 'wobble', holdR: tumblerHoldD(T, 0, -0.1), armR: [100 + sh, 110], look: [0, 0.6], antStiff: 0.3 }); }
  if (sl) puff(x + 40, y + 4, T, 40.4 + Math.floor((T - 40.4) / 0.9) * 0.9);
  if (sl) HDc(T, x, y, 0.82, o); else HD(T, x, y, o, 1.1); neckCloth(x, y, 1.1, { sy: sl ? 0.82 : 1 });
  camEnd(); vignette(0.45); exclaim(x, y - 440, T, 47.5, 48.9, 0.9, '…');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { wind: 0.2 }); const x = 830, y = FY(x, false); HD(T, x, y, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, armL: [-8, -8], armR: [8, 8] }, 1.1); neckCloth(x, y, 1.1);
  camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 300, sunY: 500, sunR: 1.1, heat: 0.8 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, 1400, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1);
  neckCloth(540, 1400, 1.1); camEnd(); vignette(0.85); drawNext(t, 3.3);
});
