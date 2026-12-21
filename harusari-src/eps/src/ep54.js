'use strict';
// ───────── 고조선 DAY 3 (통산 54일째) · 강물은 끓여 마셔요 ─────────
const CARDV = ['하나, 흐르는 물도 그냥 마시지 않아요', '둘, 팔팔 끓여서 식혀 마셔요', '셋, 맑은 윗물을 떠요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[목]]이 너무 말라…', size: 84, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '[[강물]]이다!!', size: 104, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[물]]이다, 물!', size: 90, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '흐르는 물도\n[[그냥]] 마시면 안 돼요', size: 50, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[잠깐]]만요!!', size: 104, v: 'K' },
  { t0: 13.4, t1: 15.2, txt: '[[누구]]세요?!', size: 96, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '그냥 마시면 [[배탈]] 나요.', size: 66, v: 'K' },
  { t0: 17.8, t1: 19.6, txt: '[[그럼]] 어떡하죠?', size: 84, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '물은 [[팔팔]] 끓인 뒤\n식혀서 마셔요', size: 50, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[냄비]]랑 [[라이터]]!', size: 80, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[물]]을 떠서…', size: 86, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[보글]]보글!', size: 96, v: 'HS', rd: '물이 보글보글 끓는다!' }, { t0: 29.6, t1: 31.0, txt: '[[팔팔]] 끓여요!', size: 88, v: 'K' },
  { t0: 31.4, t1: 33.4, txt: '[[일 분]] 더 끓일게!', size: 78, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '맑은 [[윗물]]을 떠야\n더 깨끗해요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[식혀]]서… 꿀꺽!', size: 80, v: 'H', rd: '충분히 식으면 마시자!' },
  { t0: 40.4, t1: 42.4, txt: '[[살아났다]]!', size: 96, v: 'HS' }, { t0: 42.8, t1: 44.4, txt: '[[우리 마을]]로 와요!', size: 70, v: 'K' },
  { t0: 44.8, t1: 47.0, txt: '물을 마신 뒤엔\n[[천천히]] 쉬어요', size: 52, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[회식]]은 아니겠지?', size: 72, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.7, t1: 2.0, txt: '쏴아', x: 700, y: 1060, size: 84, fill: '#BFE9FF', rot: 0.05 },
  { t0: 11.0, t1: 12.4, txt: '다다다', x: 860, y: 1090, size: 84, fill: '#FFE3A0', rot: -0.05 },
  { t0: 13.5, t1: 14.6, txt: '헉', x: 560, y: 940, size: 110, fill: '#FFC8C8', rot: -0.06, shake: 6 },
  { t0: 24.9, t1: 25.9, txt: '촤악', x: 620, y: 1140, size: 88, fill: '#BFE9FF', rot: 0.05, shake: 4 },
  { t0: 25.9, t1: 27.0, txt: '딸깍', x: 520, y: 1050, size: 88, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 27.6, t1: 29.4, txt: '보글보글', x: 640, y: 1080, size: 80, fill: '#CFEFFF', rot: -0.05, shake: 5 },
  { t0: 31.8, t1: 33.6, txt: '보글보글', x: 640, y: 1080, size: 76, fill: '#CFEFFF', rot: 0.05, shake: 4 },
  { t0: 36.8, t1: 37.9, txt: '후우', x: 520, y: 960, size: 86, fill: '#BFE9FF', rot: 0.05 },
  { t0: 38.2, t1: 39.6, txt: '꿀꺽', x: 560, y: 940, size: 90, fill: '#BFE3FF', rot: -0.05, shake: 4 },
];
const GY = 1430, HX = 330, KX = 780, FX = 560;
const kTalk = T => SUBS.some(s => s.v === 'K' && T >= s.t0 && T <= s.t1);
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: kf(T, EP.dusk), sunX: 780, sunY: 560, sunR: 1.15, smoke: 1 }, o)); gRiver(T, 1130, 180, 0); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
function camp(T) { // 모닥불 + 냄비
  const fk = seg(T, 25.9, 27.4), bk = seg(T, 27.4, 29.8), tank = T >= 25.0;
  if (T >= 24.8) gStones(FX, GY + 8, 0.8, 0, eoBack(seg(T, 24.8, 25.4)) > 0 ? 1 : 0);
  if (fk > 0) gFire(FX, GY + 4, 0.8, T, (0.35 + 0.65 * fk) * (T > 40 ? 0.5 : 1));
  if (tank) { const kk = eoBack(seg(T, 25.0, 25.5)); ctx.save(); ctx.translate(FX, GY - 28); ctx.scale(kk, kk); gPot(0, 0, 0.95, T, { kind: 'steel', bubbles: T > 36.4 ? 0 : bk, steam: T > 36.4 ? 0.2 : bk * 0.9 }); ctx.restore(); }
}
// ── A (0–5.4): 목마름 · 강 발견 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const see = T >= 2.6;
  HD(T, HX + 100, GY, { eyes: see ? 'sparkle' : 'tired', mouth: see ? 'big' : 'wobble', open: 0.8, antStiff: see ? 1 : 0.2, antDroop: see ? 0 : 1, look: [1, 0.1], armL: [-8, -8], armR: see ? [100, 96] : [8, 8], sweat: see ? 0 : 0.8 });
  camEnd(); vignette(0.4); exclaim(HX + 100, 760, T, 2.6, 3.8, 0.9, '!');
});
// ── B (5.4–13.0): 물가로 · 아이 등장 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const run = seg(T, 5.4, 6.6), x = lerp(HX + 100, HX, eio(run)), kneel = T >= 7.0 && T < 11.0, kx = lerp(1260, KX, eio(seg(T, 11.0, 12.9))), kw = T >= 11.0 && T < 12.9;
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0.5], armL: [-8, -8], armR: [8, 8] };
  if (kneel) Object.assign(o, { armR: [60, 40], armL: [-30, 30], eyes: 'normal', mouth: 'o' });
  if (T >= 11.0) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, 0], armR: [8, 8] });
  HDc(T, x, GY, kneel ? 0.86 : 1, o);
  if (T >= 10.6) kid(T, kx, kw ? { walk: { legL: Math.sin(T * 12) * 32, legR: -Math.sin(T * 12) * 32 } } : {});
  camEnd(); vignette(0.4);
  inset(740, 800, 440, 330, T, 8.3, 10.6, (w2, h2) => bugDia(w2, h2, T, seg(T, 8.4, 10.2)));
  exclaim(HX, 740, T, 11.6, 12.6, 0.9, '!');
});
// ── C (13.0–22.4): 아이의 말 · 끓이기 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const talk = T >= 15.6 && T < 17.4;
  let o = { eyes: T < 15.6 ? 'wide' : (T >= 17.8 ? 'normal' : 'wide'), mouth: T < 15.6 ? 'o' : (T >= 17.8 ? 'smile' : 'o'), open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  if (T >= 17.8 && T < 19.6) Object.assign(o, { armR: [120, 60], tilt: -4, eyes: 'normal', mouth: 'wobble' });
  if (T >= 20.0) Object.assign(o, { eyes: 'happy', mouth: 'smile', armR: [8, 8], tilt: 0 });
  HD(T, HX, GY, o); kid(T, KX, { armR: talk ? -0.9 : -0.12, armL: T >= 20.0 ? 0.9 : 0.12, eyes: 'normal' });
  camEnd(); vignette(0.4);
  inset(740, 800, 470, 340, T, 20.0, 22.3, (w2, h2) => boilDia(w2, h2, T, seg(T, 20.1, 22.0)));
  exclaim(HX, 740, T, 13.4, 14.6, 0.9, '?');
});
// ── D (22.4–31.0): 냄비 · 불 · 보글보글 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); camp(T); const pre = T < 25.0, lt = T >= 25.9 && T < 27.2, boil = T >= 27.4;
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.4], armL: [-8, -8], armR: pre ? [100, 112] : [78, 90], holdR: pre ? potIconHold : undefined };
  if (lt) Object.assign(o, { armR: [88, 100], holdR: lighterHold, mouth: 'flat' });
  if (boil) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [8, 8], holdR: undefined, look: [1, 0.3] });
  HDc(T, HX, GY, T >= 25.0 && T < 25.9 ? 0.9 : 1, o);
  kid(T, KX, { armL: boil ? 0.9 : 0.12, armR: -0.12, eyes: 'normal' });
  camEnd(); vignette(0.4); exclaim(HX, 740, T, 27.4, 28.6, 0.9, '!');
});
// ── E (31.0–40.0): 일 분 · 윗물 · 식혀서 꿀꺽 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); camp(T); const fan = T >= 36.4 && T < 37.9, sip = T >= 37.9 && T < 39.6;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.4], armL: [-8, -8], armR: [8, 8] };
  if (T >= 31.4 && T < 33.4) Object.assign(o, { armR: [80, 70], eyes: 'determined' });
  if (fan) Object.assign(o, { armR: [80 + Math.sin(T * 14) * 18, 60], eyes: 'closed', mouth: 'o' });
  if (sip) Object.assign(o, { armR: [130, 130], holdR: potIconHold, eyes: 'closed', mouth: 'sip', cheeks: 0.4 });
  if (T >= 39.6) Object.assign(o, { eyes: 'happy', mouth: 'big', armR: [8, 8], holdR: undefined });
  HD(T, HX, GY, o); kid(T, KX, { eyes: 'normal', armR: -0.12, armL: 0.12 });
  camEnd(); vignette(0.4);
  inset(740, 800, 470, 340, T, 33.8, 36.3, (w2, h2) => upDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 살아났다 · 마을 초대 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); camp(T); const inv = T >= 42.8;
  let o = { eyes: 'happy', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8], cheeks: 0.4 };
  if (T >= 40.4 && T < 42.4) Object.assign(o, { armL: [-140, 40], armR: [140, 40] });
  if (inv) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-8, -8], armR: [8, 8], cheeks: 0 });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'flat', look: [0.8, 0.2] });
  HD(T, HX, GY, o); kid(T, KX, { eyes: 'normal', armR: T >= 42.8 && T < 44.4 ? -1.2 : -0.12, armL: 0.12 });
  camEnd(); vignette(0.4); exclaim(HX, 740, T, 42.8, 43.8, 0.9, '?');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.3 }); camp(T); HD(T, HX, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1] }); kid(T, KX, {});
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { dusk: 0.5 }); camp(T);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, HX, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
