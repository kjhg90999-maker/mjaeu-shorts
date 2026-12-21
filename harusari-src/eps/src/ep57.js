'use strict';
// ───────── 고조선 DAY 6 (통산 57일째) · 마을 사람들의 초대 ─────────
const CARDV = ['하나, 먼저 인사해요', '둘, 그림과 몸짓으로 전해요', '셋, 고마움을 표현해요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[마을]]이 보인다!', size: 80, v: 'H' }, { t0: 2.6, t1: 5.2, txt: '…[[말]]이 통할까?', size: 80, v: 'HC' },
  { t0: 5.9, t1: 7.9, txt: '[[어서]] 오시오, 나그네!', size: 66, v: 'E' }, { t0: 8.3, t1: 10.6, txt: '낯선 곳에선 먼저\n[[인사]]하고 이름을 말해요', size: 48, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[저는]] 하루예요!', size: 80, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[무엇]]이 필요하시오?', size: 66, v: 'V' }, { t0: 15.6, t1: 17.4, txt: '[[이렇게]] 그려 볼게요!', size: 68, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[아하]], 물이로구나!', size: 70, v: 'V' }, { t0: 20.0, t1: 22.3, txt: '말이 안 통하면\n[[그림]]과 몸짓으로 전해요', size: 48, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[함께]] 드시구려!', size: 80, v: 'E' }, { t0: 25.0, t1: 27.0, txt: '정말 [[고맙습니다]]!', size: 74, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[많이]] 드시구려!', size: 80, v: 'V' }, { t0: 29.6, t1: 31.0, txt: '와, 정말 [[맛있다]]!!', size: 70, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[저도]] 도울게요!', size: 82, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '도움을 받으면\n[[고마움]]을 표현하고 나눠요', size: 48, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[장작]]은 제가 나를게요!', size: 64, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[아저씨]], 최고예요!', size: 70, v: 'K' }, { t0: 42.8, t1: 44.4, txt: '[[헤헤]], 별말씀을요!', size: 74, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '마을 사람들과 [[친해지면]]\n생존이 훨씬 쉬워져요', size: 46, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[회식]]보다 훨씬 낫네.', size: 68, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '터벅터벅', x: 560, y: 1500, size: 70, fill: '#FFE3A0', rot: -0.04 },
  { t0: 5.6, t1: 7.2, txt: '와아', x: 760, y: 1250, size: 84, fill: '#FFF08A', rot: 0.05, shake: 4 },
  { t0: 14.2, t1: 15.4, txt: '슥슥', x: 560, y: 870, size: 84, fill: '#E8F8C8', rot: -0.05 },
  { t0: 23.0, t1: 24.4, txt: '짝짝', x: 560, y: 1130, size: 84, fill: '#FFE3A0', rot: 0.05, shake: 5 },
  { t0: 29.9, t1: 31.2, txt: '냠냠', x: 560, y: 960, size: 84, fill: '#FFD08A', rot: -0.05 },
  { t0: 37.0, t1: 38.4, txt: '탁탁', x: 520, y: 1260, size: 80, fill: '#E8E8E0', rot: 0.05, shake: 4 },
  { t0: 42.9, t1: 44.3, txt: '반짝', x: 560, y: 940, size: 90, fill: '#FFF08A', rot: 0.05, shake: 4 },
];
const GY = 1430, HX = 330, EX = 720, VX = 880, KX = 560;
const tk = c => T => SUBS.some(s => s.v === c && T >= s.t0 && T <= s.t1), eTalk = tk('E'), vTalk = tk('V'), kTalk = tk('K');
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: kf(T, EP.dusk), sunX: 780, sunY: 560, sunR: 1.15, smoke: 1 }, o)); }
function elder(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, hair: '#D8D8D8', beard: true, cloth: '#F3E7C8', talk: eTalk(T) }, o)); }
function adult(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, cloth: '#E3D6F0', talk: vTalk(T) }, o)); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
const wave = (T, a = 0) => [140 + Math.sin(T * 9 + a) * 22, 40];
function bubble(x, y, s, k, draw) { if (k < 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ell(0, 0, 96, 78); fs('#fff', 6); ctx.beginPath(); ctx.moveTo(-18, 66); ctx.lineTo(-44, 108); ctx.lineTo(12, 74); ctx.closePath(); fs('#fff', 6); draw(); ctx.restore(); }
const dropIcon = () => { ctx.beginPath(); ctx.moveTo(0, -42); ctx.bezierCurveTo(34, 0, 40, 20, 24, 36); ctx.bezierCurveTo(8, 50, -26, 44, -30, 20); ctx.bezierCurveTo(-34, 0, -14, -14, 0, -42); ctx.closePath(); fs('#6EC1EE', 5); };
// ── A (0–5.4): 마을이 보인다 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const mv = T < 2.4, hx = lerp(110, HX + 40, eio(seg(T, 0.2, 2.4))), worry = T >= 2.6;
  const o = Object.assign(mv ? walkP(T, 4.2, 14, 8) : { armL: [-8, -8], armR: worry ? [100, 112] : [8, 8] }, { eyes: worry ? 'normal' : 'happy', mouth: worry ? 'wobble' : 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], tilt: worry ? 2 : 0 });
  HD(T, hx, GY, o); camEnd(); vignette(0.35); if (worry) exclaim(hx, 760, T, 3.2, 4.6, 0.9, '?');
});
// ── B (5.4–13.0): 촌장의 환영 · 인사 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const ex = lerp(1350, EX, eio(seg(T, 5.4, 6.9))), vx = lerp(1550, VX, eio(seg(T, 5.6, 7.2))), walkE = T < 7.0;
  const w = walkE ? { walk: { legL: Math.sin(T * 10) * 30, legR: -Math.sin(T * 10) * 30 } } : {};
  adult(T, vx, Object.assign({ armR: -0.12 }, w)); elder(T, ex, Object.assign({ armR: T >= 5.9 && T < 7.9 ? -2.5 + Math.sin(T * 8) * 0.2 : -0.12 }, w));
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  if (T >= 7.9) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: wave(T) });
  if (T >= 11.0) Object.assign(o, { eyes: 'happy', mouth: 'big', armR: [70, 100], lean: 8 });
  HD(T, HX, GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 8.3, 10.6, (w2, h2) => greetDia(w2, h2, T, seg(T, 8.4, 10.2)));
});
// ── C (13.0–22.4): 말이 안 통해요 · 그림 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const draw = T >= 14.0 && T < 17.6, show = T >= 15.6 && T < 19.6;
  adult(T, VX, { armR: T >= 17.8 && T < 19.6 ? -2.4 : -0.12, eyes: T >= 17.8 ? 'normal' : 'normal' }); elder(T, EX, { armL: 0.12, armR: -0.12 });
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8] };
  if (T >= 13.8) Object.assign(o, { armR: [100, 112], holdR: notebookHold, eyes: draw ? 'squint' : 'normal' });
  if (T >= 15.6 && T < 19.6) Object.assign(o, { armR: [118, 100], holdR: notebookHold, mouth: 'big' });
  if (T >= 19.6) Object.assign(o, { armR: [8, 8], holdR: undefined, mouth: 'smile' });
  HD(T, HX, GY, o); camEnd(); vignette(0.35);
  bubble(560, 760, 0.9, gdPop(seg(T, 15.8, 17.6), 0, 0.5) * (T < 19.6 ? 1 : 0), dropIcon); if (T >= 17.8 && T < 19.7) bubble(900, 880, 0.7, gdPop(seg(T, 17.8, 18.6), 0, 1), () => { dropIcon(); });
  inset(540, 700, 480, 340, T, 20.0, 22.3, (w2, h2) => gestureDia(w2, h2, T, seg(T, 20.1, 22.0)));
  if (T >= 13.4 && T < 14.4) exclaim(VX, 800, T, 13.4, 14.4, 0.8, '?');
});
// ── D (22.4–31.0): 잔치 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); const eat = T >= 29.0, bow = T >= 25.0 && T < 27.0;
  // 음식 상 (바닥)
  ctx.save(); ell(600, GY + 6, 330, 44); fs('#C9A45C', 7); ctx.restore(); gPot(480, GY - 6, 0.7, T, { kind: 'clay', bubbles: 1, steam: 1 }); gFish(700, GY - 40, 0.6, 0, { col: '#F2A15A', rot: 0.05 }); ell(820, GY - 30, 46, 22); fs('#9FD07A', 5);
  adult(T, VX + 60, { armR: T >= 27.4 && T < 29.4 ? -1.1 : -0.12 }); elder(T, EX + 60, { armR: T >= 22.8 && T < 24.6 ? -1.3 : -0.12, armL: 0.12 });
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [8, 8] };
  if (bow) Object.assign(o, { eyes: 'closed', mouth: 'smile', lean: 20 });
  if (T >= 27.4) Object.assign(o, { eyes: 'happy', mouth: 'smile' });
  if (eat) Object.assign(o, { eyes: 'sparkle', mouth: 'big', cheeks: 0.4, armR: [100, 120] });
  HD(T, HX - 20, GY, o); camEnd(); vignette(0.35); if (T >= 29.6 && T < 30.9) sparkleBurst(HX - 20, 1000, T, 29.7, 10);
});
// ── E (31.0–40.0): 보답하기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); const carry = T >= 36.6;
  elder(T, EX + 40, { armR: T >= 33.8 ? -0.5 : -0.12 }); adult(T, VX + 40, { armR: -0.12 });
  if (T >= 31.0 && T < 36.6) gSticks(520, GY - 4, 1.4, 6);
  let o = { eyes: 'determined', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [100, 100] };
  if (T >= 33.8) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [8, 8] });
  if (carry) Object.assign(o, { eyes: 'determined', mouth: 'big', armR: [100, 112], holdR: stickHold });
  const px = carry ? lerp(HX, HX + 120, eio(seg(T, 37.0, 39.0))) : HX;
  HD(T, px, GY, carry ? Object.assign(walkP(T, 4.5, 14, 8), o) : o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 33.8, 36.3, (w2, h2) => thanksDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 마을 사람들과 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, { dusk: kf(T, EP.dusk) }); const sit = T >= 47.4;
  elder(T, EX + 60, { armR: -0.12 }); adult(T, VX + 60, { armR: -0.12 }); kid(T, KX, { armR: T >= 40.4 && T < 42.4 ? -1.2 : -0.12 });
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  if (T >= 42.8 && T < 44.4) Object.assign(o, { eyes: 'closed', mouth: 'big', cheeks: 0.4, tilt: -3 });
  if (sit) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [0.6, 0.3] });
  HD(T, HX - 20, GY, o); camEnd(); vignette(0.4);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.35 }); elder(T, EX + 60, {}); adult(T, VX + 60, {}); kid(T, KX, {}); HD(T, HX - 20, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0] });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { dusk: 0.4 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
