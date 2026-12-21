'use strict';
// ───────── 고조선 DAY 4 (통산 55일째) · 쑥과 마늘, 그리고 곰 ─────────
const CARDV = ['하나, 모르는 풀은 먹지 마요', '둘, 아는 사람에게 먼저 물어요', '셋, 곰은 뛰지 말고 천천히 물러나요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[너무]] 배고파…', size: 86, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '이 [[풀]], 먹어도 되나?', size: 72, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[그건]] 안 돼요!', size: 98, v: 'K' }, { t0: 8.3, t1: 10.6, txt: '모르는 풀과 열매는\n[[먹지]] 않아요', size: 52, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[큰일]] 날 뻔!', size: 96, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[쑥]]은 이렇게 생겼어요.', size: 66, v: 'K' }, { t0: 15.6, t1: 17.4, txt: '[[냄새]]가 좋네요!', size: 80, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[어른]]께 먼저 물어봐요.', size: 66, v: 'K' }, { t0: 20.0, t1: 22.3, txt: '모를 땐 아는 사람께\n[[먼저]] 물어봐요', size: 50, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[곰]]이다, 곰!!', size: 104, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[뛰면]] 안 돼…', size: 90, v: 'HC' },
  { t0: 27.4, t1: 29.4, txt: '[[천천히]], 천천히…', size: 82, v: 'HC' }, { t0: 29.6, t1: 31.0, txt: '[[살았다]]!', size: 104, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[곰]]은 쑥을 먹네.', size: 80, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '곰과 마주치면 [[뛰지]] 말고\n천천히 [[물러나요]]', size: 50, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '쑥과 마늘로 [[사람]] 되려나?', size: 58, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[저녁]]은 같이 먹어요!', size: 70, v: 'K' }, { t0: 42.8, t1: 44.4, txt: '[[정말]]요?!', size: 96, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '낯선 음식은\n[[조금씩]] 먹어 봐요', size: 52, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…벌써 [[오십오]] 일째네.', size: 72, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.7, t1: 2.0, txt: '꼬르륵', x: 560, y: 1010, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 5.4, t1: 6.7, txt: '다다다', x: 860, y: 1090, size: 84, fill: '#FFE3A0', rot: -0.05 },
  { t0: 15.7, t1: 16.9, txt: '킁킁', x: 560, y: 1000, size: 84, fill: '#E8F8C8', rot: 0.05 },
  { t0: 22.5, t1: 24.3, txt: '쿵쿵쿵', x: 820, y: 1120, size: 92, fill: '#D9C2A0', rot: 0.05, shake: 8 },
  { t0: 25.4, t1: 26.6, txt: '킁킁', x: 700, y: 930, size: 80, fill: '#F2D9B8', rot: -0.05 },
  { t0: 27.6, t1: 29.0, txt: '터벅', x: 300, y: 1160, size: 76, fill: '#FFE3A0', rot: -0.05 },
  { t0: 31.8, t1: 33.6, txt: '냠냠', x: 700, y: 930, size: 84, fill: '#E8F8C8', rot: 0.05 },
  { t0: 36.8, t1: 38.4, txt: '냠냠', x: 700, y: 930, size: 84, fill: '#E8F8C8', rot: -0.05 },
  { t0: 43.0, t1: 44.2, txt: '반짝', x: 560, y: 940, size: 90, fill: '#FFF08A', rot: 0.05, shake: 4 },
];
const GY = 1430, HX = 330, KX = 780, BX = 800;
const kTalk = T => SUBS.some(s => s.v === 'K' && T >= s.t0 && T <= s.t1);
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: kf(T, EP.dusk), sunX: 780, sunY: 560, sunR: 1.15, smoke: 1 }, o)); gMugwort(120, GY + 40, 0.95); gMugwort(520, GY + 54, 0.8); gMugwort(940, GY + 44, 0.9); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
const plantHold = a => { ctx.save(); ctx.translate(0, -8); gMugwort(0, 24, 0.42); ctx.restore(); };
const grassBlade = a => { ctx.save(); ctx.translate(0, -10); ctx.rotate(0.3); ctx.beginPath(); ctx.moveTo(0, 20); ctx.quadraticCurveTo(10, -20, 6, -50); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4.5; ctx.strokeStyle = '#8FC27A'; ctx.stroke(); ctx.restore(); };
function bearX(T) { return T < 22.4 ? 1500 : lerp(1400, BX, eio(seg(T, 22.4, 24.4))); }
// ── A (0–5.4): 배고픔 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const see = T >= 2.6;
  HD(T, HX + 80, GY, { eyes: see ? 'normal' : 'tired', mouth: see ? 'wobble' : 'flat', open: 0.8, antStiff: see ? 1 : 0.3, antDroop: see ? 0 : 1, look: [0.9, 0.6], armL: [-8, -8], armR: see ? [110, 140] : [8, 8], holdR: see ? grassBlade : undefined, tilt: see ? 0 : 2 });
  camEnd(); vignette(0.4); if (T >= 2.6) exclaim(HX + 80, 760, T, 3.4, 4.6, 0.9, '?');
});
// ── B (5.4–13.0): 그건 안 돼요! ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const kx = lerp(1260, KX, eio(seg(T, 5.4, 6.9))), kw = T < 6.9, safe = T >= 11.0;
  let o = { eyes: 'normal', mouth: 'wobble', open: 0.8, antStiff: 1, look: [1, 0.3], armL: [-8, -8], armR: T < 7.0 ? [110, 140] : [8, 8], holdR: T < 7.0 ? grassBlade : undefined };
  if (T >= 5.9 && T < 8.3) Object.assign(o, { eyes: 'wide', mouth: 'o', armR: [8, 8], holdR: undefined, look: [1, 0] });
  if (safe) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-30, 30], armR: [30, 30], look: [0.8, 0.2] });
  HD(T, HX, GY, o); kid(T, kx, kw ? { walk: { legL: Math.sin(T * 12) * 32, legR: -Math.sin(T * 12) * 32 } } : { armR: -0.9 });
  camEnd(); vignette(0.4);
  inset(740, 800, 480, 340, T, 8.3, 10.6, (w2, h2) => plantDia(w2, h2, T, seg(T, 8.4, 10.2)));
  exclaim(HX, 740, T, 11.0, 12.2, 0.9, '!');
});
// ── C (13.0–22.4): 쑥 · 냄새 · 어른께 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const sniff = T >= 15.6 && T < 17.4;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [8, 8] };
  if (T >= 14.6 && T < 17.8) Object.assign(o, { armR: [100, 120], holdR: plantHold, eyes: sniff ? 'closed' : 'normal', mouth: sniff ? 'big' : 'smile', tilt: sniff ? -4 : 0 });
  if (T >= 17.8) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [8, 8], holdR: undefined, tilt: 0 });
  HD(T, HX, GY, o); kid(T, KX, { armR: T >= 13.4 && T < 15.4 ? -0.4 : -0.12, holdR: T >= 13.4 && T < 14.8 ? plantHold : undefined, armL: T >= 17.8 && T < 19.6 ? 1.2 : 0.12, eyes: 'normal' });
  camEnd(); vignette(0.4);
  inset(740, 800, 480, 340, T, 20.0, 22.3, (w2, h2) => askDia(w2, h2, T, seg(T, 20.1, 22.0)));
});
// ── D (22.4–31.0): 곰이다! 천천히 물러나기 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); const back = T >= 27.4 && T < 29.4, hx = lerp(HX, HX - 90, eio(seg(T, 27.4, 29.4))), bx = bearX(T), bw = T < 24.4;
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], sweat: 1 };
  if (T >= 25.0) Object.assign(o, { eyes: 'dot', mouth: 'flat', armL: [-30, 30], armR: [30, 30] });
  if (back) Object.assign(o, Object.assign(walkP(T, 2.2, 8, 6), { armL: [-30, 30], armR: [30, 30], eyes: 'dot', mouth: 'flat', sweat: 1 }));
  if (T >= 29.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], sweat: 0 });
  const jump = T >= 29.6 ? Math.abs(Math.sin((T - 29.6) * 6)) * 26 : 0;
  HD(T, hx, GY - jump, o); gBear(bx, GY, 1.05, T, { flip: 1, up: T >= 24.8 && T < 27 ? 0.35 : 0, eyes: 'wide' });
  camEnd(); vignette(0.4); exclaim(HX, 740, T, 22.8, 24.0, 1.0, '!!'); if (T >= 29.7 && T < 30.9) sparkleBurst(hx, 1000, T, 29.7, 12);
});
// ── E (31.0–40.0): 곰도 쑥을 먹는다 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); const eat = 0.5 + 0.5 * Math.sin(T * 5);
  gGarlic(930, GY + 40, 0.8); gGarlic(990, GY + 30, 0.7);
  let o = { eyes: T >= 36.6 ? 'normal' : 'happy', mouth: T >= 36.6 ? 'flat' : 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8] };
  if (T >= 36.6) Object.assign(o, { look: [1, -0.4], tilt: -3, armR: [100, 140] });
  HD(T, HX - 90, GY, o); gBear(BX, GY, 1.05, T, { dip: 0.35 + 0.25 * eat, hold: plantHold });
  camEnd(); vignette(0.4);
  inset(740, 800, 480, 340, T, 33.8, 36.3, (w2, h2) => bearDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 저녁을 같이 · 지퍼백 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); const zip = T >= 42.8 && T < 45.2, wow = T >= 42.8 && T < 44.4;
  gGarlic(930, GY + 40, 0.8); gGarlic(990, GY + 30, 0.7);
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8] };
  if (wow) Object.assign(o, { eyes: 'sparkle', mouth: 'big', cheeks: 0.4 });
  if (zip) Object.assign(o, { armR: [100, 112], holdR: zipHold });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [0.6, 0.3], holdR: undefined, armR: [8, 8] });
  HD(T, HX, GY, o); kid(T, KX - 100, { armR: T >= 40.4 && T < 42.4 ? -1.0 : -0.12, armL: 0.12, eyes: 'normal' });
  gBear(BX + 190, GY, 0.8, T, { dip: 0.35 + 0.25 * (0.5 + 0.5 * Math.sin(T * 5)), hold: plantHold });
  camEnd(); vignette(0.4);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.45 }); HD(T, HX, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1] }); kid(T, KX - 100, {});
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { dusk: 0.5 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
