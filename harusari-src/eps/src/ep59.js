'use strict';
// ───────── 고조선 DAY 8 (통산 59일째) · 물고기 잡기 ─────────
const CARDV = ['하나, 미끄러운 돌은 피해요', '둘, 먹을 만큼만 잡아요', '셋, 속까지 익혀 먹어요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[배]]가 또 고프네.', size: 80, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '[[강]]에 물고기가 있다!', size: 70, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[물고기]] 잡으러 가요!', size: 66, v: 'K' }, { t0: 8.3, t1: 10.6, txt: '강가 돌은 [[미끄러워요]]\n발 디딜 곳을 살펴요', size: 48, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[이끼]] 낀 돌은 위험해!', size: 66, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[가위]]로 가지를 다듬자!', size: 62, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[작살]] 완성!', size: 92, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[조용]]히, 살살이요!', size: 76, v: 'K' }, { t0: 20.0, t1: 22.3, txt: '물고기는 [[먹을 만큼]]만\n잡아요', size: 50, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[조용]]히… 지금이다!', size: 72, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '와, 드디어 [[잡았다]]!', size: 72, v: 'HS' },
  { t0: 27.4, t1: 29.4, txt: '[[큰 것]] 하나면 충분해요!', size: 62, v: 'K' }, { t0: 29.6, t1: 31.0, txt: '[[작은 건]] 놓아줘요!', size: 74, v: 'H' },
  { t0: 31.4, t1: 33.4, txt: '[[냄비]]에 푹 끓이자!', size: 76, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '물고기는 [[속까지]]\n충분히 익혀 먹어요', size: 50, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[보글보글]] 맛있겠다!', size: 70, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '와, [[정말]] 맛있다!', size: 80, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[많이]] 드세요!', size: 80, v: 'K' },
  { t0: 44.8, t1: 47.0, txt: '먹을 만큼만 잡고\n[[자리]]를 정리해요', size: 50, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[점심]]시간은 항상 짧았는데.', size: 62, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '꼬르륵', x: 560, y: 1010, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 11.0, t1: 12.4, txt: '미끌휙!', x: 620, y: 1010, size: 92, fill: '#BFE3FF', rot: 0.06, shake: 7 },
  { t0: 14.0, t1: 15.2, txt: '쓱쓱', x: 600, y: 1000, size: 80, fill: '#E8F8C8', rot: -0.05 },
  { t0: 24.6, t1: 25.8, txt: '첨벙!', x: 800, y: 1090, size: 100, fill: '#CFE9FF', rot: -0.06, shake: 7 },
  { t0: 25.6, t1: 27.0, txt: '파닥파닥', x: 800, y: 1000, size: 76, fill: '#FFB28A', rot: 0.05, shake: 5 },
  { t0: 31.8, t1: 33.2, txt: '보글보글', x: 620, y: 1000, size: 78, fill: '#E6F6FF', rot: -0.05 },
  { t0: 41.0, t1: 42.2, txt: '냠냠', x: 520, y: 960, size: 84, fill: '#FFD08A', rot: -0.05 },
  { t0: 42.9, t1: 44.3, txt: '반짝', x: 700, y: 940, size: 90, fill: '#FFF08A', rot: 0.05, shake: 4 },
];
const GY = 1430, HX = 330, KX = 880, FX = 640, RY = 1130, RH = 180;
const kTalk = T => SUBS.some(s => s.v === 'K' && T >= s.t0 && T <= s.t1);
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: kf(T, EP.dusk), sunX: 780, sunY: 560, sunR: 1.15, smoke: 1 }, o)); gRiver(T, RY, RH, 60); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
const scissorHold = iconHold(4, 1.9, 0.1, -34);
function spearAt(T, ang, fish) { return a => { ctx.save(); ctx.rotate(ang - 0.12); spearHold(a); if (fish) { ctx.save(); ctx.rotate(0.12); ctx.translate(0, -400); gFish(0, 0, 0.5, T, { rot: Math.PI / 2 + Math.sin(T * 14) * 0.2 }); ctx.restore(); } ctx.restore(); }; }
function fishes(T, n = 4) { for (let i = 0; i < n; i++) { const dir = i % 2 ? -1 : 1, x = (((T * 40 * dir + i * 330) % 1500) + 1500) % 1500 - 200, y = RY + 56 + (i % 3) * 38 + Math.sin(T * 2 + i) * 6; gFish(x, y, 0.42 + (i % 2) * 0.12, T, { flip: -dir, col: ['#F28A4A', '#6EA8E8', '#F2C14A', '#8FD16A'][i % 4], ph: i }); } }
// ── A (0–5.4): 배고픔 · 강 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); fishes(T); const see = T >= 2.6;
  HD(T, HX + 40, GY, { eyes: see ? 'wide' : 'tired', mouth: see ? 'o' : 'wobble', open: 0.8, antStiff: see ? 1 : 0.3, antDroop: see ? 0 : 1, look: [1, 0.2], armL: [-8, -8], armR: see ? [100, 96] : [8, 8], tilt: see ? 0 : 2 });
  camEnd(); vignette(0.35); if (see) exclaim(HX + 40, 760, T, 3.2, 4.6, 0.9, '!');
});
// ── B (5.4–13.0): 아이 · 미끄러운 돌 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); fishes(T); gRock(640, GY + 6, 1.0, true); gRock(930, GY + 10, 0.9, false);
  const kx = lerp(1300, KX - 140, eio(seg(T, 5.4, 6.9)));
  const slip = T >= 11.0, sx = slip ? Math.sin((T - 11.0) * 12) * 0.12 * (1 - seg(T, 11.0, 12.9)) : 0;
  kid(T, kx, T < 6.9 ? { walk: { legL: Math.sin(T * 12) * 32, legR: -Math.sin(T * 12) * 32 } } : { armR: -0.9 });
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8] };
  if (T >= 8.3 && T < 11.0) Object.assign(o, { look: [1, 0.5] });
  if (slip) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-110, 80], armR: [110, 80], tilt: sx * 40 });
  HD(T, HX + 200 + (slip ? sx * 80 : 0), GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 8.3, 10.6, (w2, h2) => slipDia(w2, h2, T, seg(T, 8.4, 10.2)));
  exclaim(HX + 200, 740, T, 11.1, 12.4, 0.9, '!');
});
// ── C (13.0–22.4): 가위로 작살 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); fishes(T); const cut = T >= 13.4 && T < 15.6, done = T >= 15.6;
  if (T < 15.6) gSticks(660, GY - 4, 1.4, 6);
  kid(T, KX - 140, { armR: T >= 17.8 && T < 19.6 ? -1.0 : -0.12 });
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [100, 112], holdR: cut ? scissorHold : undefined };
  if (done) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [100, 100], holdR: spearAt(T, 2.0, false), cheeks: 0.4 });
  if (T >= 17.8) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [100, 100], holdR: spearAt(T, 2.0, false) });
  HD(T, HX + 40, GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 20.0, 22.3, (w2, h2) => enoughDia(w2, h2, T, seg(T, 20.1, 22.0)));
  if (T >= 15.6 && T < 16.9) sparkleBurst(HX + 160, 1000, T, 15.7, 10);
});
// ── D (22.4–31.0): 첨벙! 잡았다 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); fishes(T, 3); const catchT = 24.6, hit = T >= catchT, up = eio(seg(T, 24.8, 25.6)), ang = lerp(2.0, 0.25, up);
  if (!hit) gFish(HX + 470, RY + 84, 0.55, T, { flip: -1 }); if (T < catchT) { /* 노리는 중 */ }
  kid(T, KX - 140, { armR: T >= 27.4 && T < 29.4 ? -1.1 : -0.12 });
  let o = { eyes: 'determined', mouth: 'flat', open: 0.8, antStiff: 1, look: [1, 0.4], armL: [-8, -8], armR: [100, 100], holdR: spearAt(T, 2.0, false), lean: T < catchT ? 6 : 0 };
  if (hit) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [lerp(100, 150, up), 100], holdR: spearAt(T, ang, true), cheeks: 0.4 });
  if (T >= 29.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [110, 96], holdR: spearAt(T, ang, true) });
  HD(T, HX + 40, GY, o); camEnd(); vignette(0.35);
  if (T >= 29.6) gFish(HX + 560, RY + 110, 0.4, T, { flip: -1, col: '#8FD16A' });
  if (hit && T < 26.4) sparkleBurst(HX + 500, RY + 40, T, 24.7, 10);
});
// ── E (31.0–40.0): 냄비에 끓이기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); const fk = eio(seg(T, 31.0, 32.0)); gFire(FX, GY + 4, 1.0, T, fk); gPot(FX, GY - 24, 1.0, T, { kind: 'steel', bubbles: fk, steam: fk });
  kid(T, KX - 100, { armR: -0.12 });
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [100, 112], holdR: T < 33.8 ? potIconHold : stickHold };
  if (T >= 36.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', cheeks: 0.4 });
  HD(T, HX + 20, GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 33.8, 36.3, (w2, h2) => cookDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 맛있는 식사 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); gFire(FX, GY + 4, 0.8, T, 0.7); gPot(FX, GY - 24, 0.85, T, { kind: 'steel', bubbles: 0.6, steam: 0.6 }); kid(T, KX - 100, { armR: T >= 42.8 && T < 44.4 ? -1.0 : -0.12 });
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [100, 112], cheeks: 0.4, holdR: potIconHold };
  if (T >= 44.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [8, 8], holdR: undefined, cheeks: 0 });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [0.6, 0.3] });
  HD(T, HX + 20, GY, o); camEnd(); vignette(0.4);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.3 }); gFire(FX, GY + 4, 0.6, T, 0.5); kid(T, KX - 100, {}); HD(T, HX + 20, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1] });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { dusk: 0.35 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
