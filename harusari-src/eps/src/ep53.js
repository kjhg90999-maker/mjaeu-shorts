'use strict';
// ───────── 고조선 DAY 2 (통산 53일째) · 불씨를 지켜요 ─────────
const CARDV = ['하나, 마른 재료를 순서대로 쌓아요', '둘, 바람을 등지고 막아요', '셋, 물과 흙으로 불을 꺼요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[해]]가 졌어!', size: 98, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '밤엔 [[너무]] 추워!', size: 86, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[불]]을 피우자!', size: 84, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '불은 마른 재료를\n[[순서]]대로 쌓아요', size: 52, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[마른]] 가지부터!', size: 80, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[풀]]부터 놓고…', size: 84, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[가지]]는 가는 것부터!', size: 70, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '앗, [[바람]]이다!', size: 88, v: 'HS', rd: '앗, 바람이 불어요!' }, { t0: 20.0, t1: 22.3, txt: '[[바람]]을 등지고\n돌로 막아요', size: 52, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[돌]]로 둘러막자!', size: 78, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[라이터]], 딸깍!', size: 80, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '불이 [[붙었다]]!', size: 84, v: 'HS' }, { t0: 29.6, t1: 31.0, txt: '[[따뜻]]해!!', size: 104, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[포근]]하다…', size: 88, v: 'HC' }, { t0: 33.8, t1: 36.2, txt: '떠날 땐 [[물]]과 [[흙]]으로\n꼭 꺼요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[불조심]], 또 불조심!', size: 68, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '별이 [[진짜]] 많네.', size: 78, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[조용]]하다…', size: 86, v: 'HC' },
  { t0: 44.8, t1: 47.0, txt: '불 곁에선 [[자리]]를\n비우지 않아요', size: 52, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[야근]]하는 불꽃이네.', size: 70, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '덜덜', x: 600, y: 940, size: 84, fill: '#BFD8FF', rot: -0.05, shake: 6 },
  { t0: 11.4, t1: 12.4, txt: '톡톡', x: 620, y: 1040, size: 80, fill: '#FFE3A0', rot: 0.05 },
  { t0: 17.9, t1: 19.3, txt: '휘이잉', x: 540, y: 780, size: 90, fill: '#CFE6FF', rot: -0.05, shake: 5 },
  { t0: 23.0, t1: 24.0, txt: '탁탁', x: 640, y: 1130, size: 84, fill: '#E8E8E0', rot: 0.05, shake: 4 },
  { t0: 25.2, t1: 26.5, txt: '딸깍', x: 640, y: 1040, size: 96, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 27.6, t1: 29.2, txt: '타닥타닥', x: 700, y: 960, size: 80, fill: '#FFB07A', rot: -0.05, shake: 5 },
  { t0: 31.8, t1: 33.8, txt: '타닥', x: 720, y: 960, size: 76, fill: '#FFB07A', rot: 0.05, shake: 4 },
  { t0: 42.9, t1: 44.3, txt: '타닥', x: 720, y: 960, size: 72, fill: '#FFB07A', rot: -0.05, shake: 4 },
];
const GY = 1400, HX = 360, FX = 640;
const nOf = T => night(T);
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ night: nOf(T), dusk: kf(T, EP.dusk), sunX: 220, sunY: lerp(900, 1010, seg(T, 0, 14)), sunR: 1.1, wind: 0, noFar: false }, o)); }
const HN = (T, x, f, o, s = 1.1) => nc(T, () => HD(T, x, f, o, s));
const HNc = (T, x, f, sy, o) => nc(T, () => HDc(T, x, f, sy, o));
// 모닥불 자리: 시간에 따라 쌓이는 재료
function pit(T) {
  const FY = GY + 10; if (T >= 22.8) gStones(FX, FY, 1.0, -1, seg(T, 22.8, 24.6));
  if (T >= 17.2) { const k = eoBack(seg(T, 17.2, 17.8)); ctx.save(); ctx.translate(FX, FY); ctx.scale(k, k); gLogs(0, 0, 0.9); ctx.restore(); }
  if (T >= 13.6 && T < 30) { const k = eoBack(seg(T, 13.6, 14.2)); ctx.save(); ctx.translate(FX, FY); ctx.scale(k, k); gGrassTuft(0, 0, 1.15, '#D9C27A'); ctx.restore(); }
  if (T >= 15.8 && T < 30) { const k = eoBack(seg(T, 15.8, 16.4)); ctx.save(); ctx.translate(FX, FY); ctx.scale(k, k); ctx.lineCap = 'round'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 26, 0); ctx.lineTo(i * 5, -112); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6.5; ctx.strokeStyle = '#B07A46'; ctx.stroke(); } ctx.restore(); }
  const fk = seg(T, 27.2, 31.0); if (fk > 0) { gFire(FX, FY - 6, 1.1, T, 0.25 + 0.75 * eio(fk)); gSmoke(FX + 30, FY - 220, T, 1.2, clamp(fk * 1.5) * 0.7); }
  if (T >= 22.8) { ctx.save(); ctx.beginPath(); ctx.rect(0, FY - 4, W, 200); ctx.clip(); gStones(FX, FY, 1.0, 1, seg(T, 23.2, 24.8) * 0.5); ctx.restore(); }
}
function windGust(T, a) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = '#DDEBFF'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const ph = (T * 1.6 + i * 0.17) % 1, y = 1050 + i * 60, x = -100 + ph * 1300; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 60, y - 18, x + 120, y + 18, x + 190, y); ctx.stroke(); } ctx.restore(); }
// ── A (0–5.4): 해 질 녘 오들오들 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const shake = Math.sin(T * 40) * 3;
  HN(T, HX + 80, GY, { eyes: t < 2.4 ? 'wide' : 'tired', mouth: 'wobble', open: 0.8, antStiff: 0.5, look: [0.9, 0], armL: [-8, -8], armR: [8, 8], shiver: 1, tilt: shake * 0.3 });
  camEnd(); vignette(0.5); exclaim(HX + 80, 740, T, 0.45, 1.8, 0.9, '!');
});
// ── B (5.4–13.0): 불을 피우자 · 마른 가지 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const pick = T >= 11.0, cold = T < 11.0;
  if (T < 11.0) gSticks(HX + 300, GY - 4, 1.3, 6);
  let o = { eyes: pick ? 'determined' : 'tired', mouth: pick ? 'big' : 'wobble', open: 0.8, antStiff: 0.6, look: [0.9, 0.2], armL: [-8, -8], armR: [8, 8], shiver: cold ? 0.8 : 0.2 };
  if (T >= 5.9 && T < 8.3) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [140, 40] });
  if (pick) Object.assign(o, { armR: [100, 112], holdR: stickHold });
  const dipk = pick ? Math.abs(Math.sin((T - 11.0) * 5)) * 0.1 : 0;
  HNc(T, HX, GY, 1 - dipk, o); camEnd(); vignette(0.5);
  inset(760, 800, 520, 340, T, 8.3, 10.6, (w2, h2) => fireDia(w2, h2, T, seg(T, 8.4, 10.2)));
  exclaim(HX, 740, T, 5.95, 7.0, 0.9, '!');
});
// ── C (13.0–22.4): 풀 · 가지 · 바람 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); pit(T); const wind = T >= 17.8 && T < 22.0, k = 0.5 + 0.5 * Math.sin(T * 9);
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 0.8, look: [1, 0.5], armL: [-8, -8], armR: [100, 112], shiver: 0.5 };
  if (T >= 13.4 && T < 15.4) Object.assign(o, { armR: [70, 60 + Math.sin(T * 6) * 8], holdR: undefined });
  if (T >= 15.6 && T < 17.6) Object.assign(o, { armR: [78, 50 + Math.sin(T * 7) * 8], holdR: stickHold });
  if (T >= 17.8) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-30, 60], armR: [30, 60], lean: -8, antStiff: 0.1, antDroop: 0, holdR: undefined });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'flat', lean: -4 });
  HNc(T, HX, GY, T >= 13.4 && T < 17.6 ? 0.88 : 1, o); windGust(T, wind ? 0.8 : 0); camEnd(); vignette(0.5);
  inset(760, 800, 480, 330, T, 20.0, 22.3, (w2, h2) => windDia(w2, h2, T, seg(T, 20.1, 22.0)));
  exclaim(HX, 740, T, 17.8, 19.0, 0.9, '!');
});
// ── D (22.4–31.0): 돌 · 라이터 · 불 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); pit(T); const light = T >= 25.0 && T < 27.4, fire = T >= 27.4, joy = T >= 29.6;
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 0.8, look: [1, 0.4], armL: [-8, -8], armR: [100, 112], shiver: fire ? 0 : 0.5 };
  if (T >= 22.8 && T < 24.8) Object.assign(o, { armR: [80, 70 + Math.sin(T * 8) * 8] });
  if (light) Object.assign(o, { armR: [88, 100], holdR: lighterHold, eyes: 'determined', mouth: 'flat', look: [1, 0.6] });
  if (fire) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [8, 8], holdR: undefined, shiver: 0 });
  if (joy) Object.assign(o, { armL: [-140, 40], armR: [140, 40], cheeks: 0.5 });
  const jump = joy ? Math.abs(Math.sin((T - 29.6) * 6)) * 22 : 0;
  HNc(T, HX, GY - jump, T >= 22.8 && T < 24.8 ? 0.88 : 1, o); camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 27.4, 28.6, 0.9, '!'); if (T >= 29.7 && T < 30.9) sparkleBurst(HX + 40, 1000, T, 29.7, 12);
});
// ── E (31.0–40.0): 포근 · 불 끄는 법 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); pit(T); const warn = T >= 36.6 && T < 39.4;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [100, 100], cheeks: 0.4 };
  if (warn) Object.assign(o, { eyes: 'determined', mouth: 'big', armR: [150, 30 + Math.sin(T * 8) * 6], cheeks: 0.2 });
  HNc(T, HX, GY, 0.94, o); camEnd(); vignette(0.5);
  inset(760, 800, 440, 340, T, 33.8, 36.3, (w2, h2) => outDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 밤하늘 · 불멍 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); shootStar(T, 41.0, 900, 520); pit(T);
  let o = { eyes: T >= 42.8 ? 'happy' : 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.6, -0.5], armL: [-8, -8], armR: [8, 8], cheeks: 0.3 };
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [1, 0.1] });
  HNc(T, HX, GY, 0.92, o); camEnd(); vignette(0.55);
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); pit(T); HNc(T, HX, GY, 0.94, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2] });
  camEnd(); dim(0.4, '20,20,60'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stg(T); pit(T);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HN(T, HX, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.2], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
