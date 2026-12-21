'use strict';
// ───────── 고조선 DAY 9 (통산 60일째) · 다쳤을 때 응급처치 ─────────
const CARDV = ['하나, 흐르는 물에 씻어요', '둘, 천으로 꾹 눌러요', '셋, 감싸고 도움을 청해요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[풀숲]]을 헤치고 가자.', size: 68, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '앗, [[따가워]]!!', size: 90, v: 'HS', rd: '앗, 너무 따가워요!' },
  { t0: 5.9, t1: 7.9, txt: '[[손]]에 피가 나요!', size: 76, v: 'K' }, { t0: 8.3, t1: 10.6, txt: '상처는 [[흐르는 물]]에\n깨끗이 씻어요', size: 48, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[강물]]에 씻을게요!', size: 72, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[가위]]로 천을 자르자!', size: 66, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[꾹]] 눌러야지!', size: 90, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[깨끗]]한 천이오.', size: 80, v: 'V' }, { t0: 20.0, t1: 22.3, txt: '깨끗한 천으로\n[[꾹 눌러]] 지혈해요', size: 48, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[아야]], 아파요!', size: 80, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[조금]]만 참으시오.', size: 76, v: 'V' },
  { t0: 27.4, t1: 29.4, txt: '[[피]]가 멎어 간다!', size: 72, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[멈췄다]]!!', size: 100, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[천]]으로 감싸자!', size: 76, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '천으로 감싸고\n손을 [[높이]] 들어요', size: 48, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[깊으면]] 어른께 말해요!', size: 66, v: 'K' },
  { t0: 40.4, t1: 42.4, txt: '[[이제]] 안심하시오.', size: 72, v: 'E' }, { t0: 42.8, t1: 44.4, txt: '[[고맙]]습니다!', size: 84, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '상처가 깊으면\n[[도움]]을 꼭 청해요', size: 48, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…이거 [[산재]] 되나?', size: 70, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '바스락', x: 520, y: 1010, size: 76, fill: '#E8F8C8', rot: -0.05 },
  { t0: 2.7, t1: 4.0, txt: '따끔!', x: 620, y: 880, size: 100, fill: '#FF9A8A', rot: 0.06, shake: 8 },
  { t0: 11.0, t1: 12.4, txt: '쏴아', x: 720, y: 1080, size: 84, fill: '#CFE9FF', rot: -0.05 },
  { t0: 11.8, t1: 12.9, txt: '촤악', x: 520, y: 1000, size: 80, fill: '#BFE3FF', rot: 0.05, shake: 5 },
  { t0: 13.8, t1: 15.2, txt: '싹둑', x: 560, y: 1000, size: 92, fill: '#FFE3A0', rot: -0.06, shake: 6 },
  { t0: 16.0, t1: 17.2, txt: '꾹', x: 600, y: 960, size: 96, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 29.7, t1: 30.9, txt: '반짝', x: 560, y: 880, size: 90, fill: '#FFF08A', rot: 0.05, shake: 4 },
  { t0: 32.0, t1: 33.2, txt: '슥슥', x: 600, y: 1000, size: 78, fill: '#F5ECD2', rot: -0.05 },
  { t0: 42.9, t1: 44.3, txt: '반짝', x: 700, y: 930, size: 90, fill: '#FFF08A', rot: 0.05, shake: 4 },
];
const GY = 1430, HX = 330, KX = 640, VX = 820, EX = 930;
const tk = c => T => SUBS.some(s => s.v === c && T >= s.t0 && T <= s.t1), kTalk = tk('K'), vTalk = tk('V'), eTalk = tk('E');
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: 0, sunX: 780, sunY: 560, sunR: 1.15, smoke: 1 }, o)); }
function riv(T) { gRiver(T, 1130, 180, 60); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
function adult(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, cloth: '#E3D6F0', talk: vTalk(T) }, o)); }
function elder(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, hair: '#D8D8D8', beard: true, cloth: '#F3E7C8', talk: eTalk(T) }, o)); }
const scissorHold = iconHold(4, 1.9, 0.1, -34);
// ── A (0–5.4): 풀숲 · 앗 따가워 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); gGrassTuft(700, GY + 6, 1.6, '#7FB860'); gGrassTuft(860, GY + 8, 1.4, '#6FA850');
  const hurt = T >= 2.6, hx = lerp(80, HX + 60, eio(seg(T, 0.2, 2.2))), mv = T < 2.4;
  const o = Object.assign(mv ? walkP(T, 4.0, 14, 8) : {}, { eyes: hurt ? 'squint' : 'normal', mouth: hurt ? 'wobble' : 'smile', open: 0.8, antStiff: 1, look: [1, 0.2] });
  if (!mv) Object.assign(o, { armL: [-8, -8], armR: hurt ? [100, 100] : [8, 8], holdR: hurt ? cutHold : undefined, tilt: hurt ? Math.sin(T * 16) * 3 : 0, shiver: hurt ? 0.6 : 0 });
  HD(T, hx, GY, o); camEnd(); vignette(0.35); if (hurt && T < 4.2) exclaim(hx, 760, T, 2.7, 4.2, 0.9, '!');
});
// ── B (5.4–13.0): 강물로 씻기 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); riv(T); const kx = lerp(1300, KX, eio(seg(T, 5.4, 6.8)));
  kid(T, kx, T < 6.8 ? { walk: { legL: Math.sin(T * 12) * 32, legR: -Math.sin(T * 12) * 32 } } : { armR: T < 7.9 ? -1.0 : -0.12 });
  const wash = T >= 11.0, hx = wash ? lerp(HX + 60, 480, eio(seg(T, 11.0, 12.0))) : HX + 60;
  const o = { eyes: wash ? 'determined' : 'squint', mouth: wash ? 'big' : 'wobble', open: 0.8, antStiff: wash ? 1 : 0.6, look: [1, 0.3], armL: [-8, -8], armR: wash ? [40, 20] : [100, 100], holdR: wash ? undefined : cutHold, lean: wash ? 8 : 0 };
  HD(T, hx, GY, o);
  if (wash) { ctx.save(); ctx.fillStyle = '#9AD6FF'; for (let i = 0; i < 7; i++) { const ph = (T * 1.6 + i / 7) % 1; ctx.globalAlpha = 1 - ph; ell(hx + 150 + (i % 3 - 1) * 20, 1130 + 70 + ph * 60, 8, 11); ctx.fill(); } ctx.restore(); }
  camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 8.3, 10.6, (w2, h2) => washDia(w2, h2, T, seg(T, 8.4, 10.2)));
});
// ── C (13.0–22.4): 천 자르기 · 지혈 준비 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const cut = T >= 13.4 && T < 15.6, strip = T >= 15.6;
  adult(T, lerp(1400, VX, eio(seg(T, 17.0, 17.9))), { armR: T >= 17.8 && T < 19.6 ? -1.1 : -0.12 });
  const clothL = a => { ctx.save(); ctx.translate(0, 2); rrect(-34, -30, 68, 54, 14); fs('#FAF6EA', 5); ctx.restore(); };
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [100, 100], holdL: clothL, armR: [100, 112], holdR: cut ? scissorHold : undefined };
  if (strip) Object.assign(o, { eyes: 'normal', armL: [-8, -8], holdL: undefined, armR: [100, 100], holdR: wrapHold });
  if (T >= 17.8) Object.assign(o, { mouth: 'smile', eyes: 'happy' });
  HD(T, HX + 40, GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 20.0, 22.3, (w2, h2) => pressDia(w2, h2, T, seg(T, 20.1, 22.0)));
  if (T >= 13.8 && T < 15.4) sparkleBurst(HX + 160, 1000, T, 13.9, 6);
});
// ── D (22.4–31.0): 꾹 누르기 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); adult(T, VX, { armR: T >= 25.0 && T < 27.0 ? -1.0 : -0.12 });
  const stop = T >= 27.4;
  let o = { eyes: stop ? 'normal' : 'squint', mouth: stop ? 'smile' : 'wobble', open: 0.8, antStiff: 0.8, look: [1, 0.2], armL: [100, 100], armR: [100, 100], holdR: wrapHold, tilt: stop ? 0 : Math.sin(T * 14) * 2 };
  if (T >= 29.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], holdR: undefined, cheeks: 0.4 });
  const jump = T >= 29.6 ? Math.abs(Math.sin((T - 29.6) * 6)) * 24 : 0;
  HD(T, HX + 40, GY - jump, o); camEnd(); vignette(0.35);
  if (T >= 29.7 && T < 30.9) sparkleBurst(HX + 40, 1000, T, 29.7, 10);
});
// ── E (31.0–40.0): 감싸기 · 높이 들기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); kid(T, KX + 40, { armR: T >= 36.6 && T < 39.0 ? -1.0 : -0.12 }); elder(T, EX, {});
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [100, 100], armR: [100, 100], holdR: T < 33.8 ? stripHold : wrapHold };
  if (T >= 33.8) Object.assign(o, { eyes: 'normal', armL: [-8, -8], armR: [150, 30], holdR: wrapHold });
  HD(T, HX + 20, GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 33.8, 36.3, (w2, h2) => wrapDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 안심 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); kid(T, KX + 40, { armR: -0.12 }); elder(T, EX, { armR: T >= 40.4 && T < 42.4 ? -1.1 : -0.12 });
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [100, 100], holdR: wrapHold };
  if (T >= 42.8 && T < 44.4) Object.assign(o, { lean: 20, eyes: 'closed' });
  if (T >= 44.6) Object.assign(o, { lean: 0, eyes: 'normal', armR: [8, 8], holdR: undefined });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [0.6, 0.3] });
  HD(T, HX + 20, GY, o); camEnd(); vignette(0.35);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.2 }); kid(T, KX + 40, {}); HD(T, HX + 20, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armR: [100, 100], holdR: wrapHold });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { dusk: 0.3 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
