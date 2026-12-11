'use strict';
// ───────── 사막 DAY 7 (통산 46일째) · 바위 틈의 전갈 ─────────
const CARDV = ['하나, 신발은 신기 전에 털어요', '둘, 바위 틈엔 막대로 먼저 확인해요', '셋, 쏘이면 씻고 도움 요청해요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[그늘]]이다!', size: 100, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '[[시원]]해…', size: 100, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[쇼핑백]] 깔고 앉자!', size: 66, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '신발은 신기 전에\n[[털어요]]', size: 56, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[꿀잠]] 한숨만…', size: 74, v: 'HC' },
  { t0: 13.4, t1: 15.2, txt: '[[개운]]하다!', size: 90, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '저 [[틈]]에 뭐가?', size: 80, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[손]] 넣어 볼까…', size: 76, v: 'HC' }, { t0: 20.0, t1: 22.3, txt: '바위 틈엔 [[손]] 대신\n[[막대]]로 확인해요', size: 52, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[막대]]로 톡톡…', size: 80, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[전갈]]이다!!', size: 100, v: 'HS' },
  { t0: 27.4, t1: 29.4, txt: '[[물릴]] 뻔했다!', size: 84, v: 'HS' }, { t0: 29.6, t1: 31.0, txt: '[[후]]… 큰일 날 뻔!', size: 62, v: 'HC' },
  { t0: 31.4, t1: 33.4, txt: '[[신발]]도 털고…', size: 80, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '쏘였다면 [[씻고]]\n[[도움]]을 요청해요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '여긴 [[전갈 아파트]]야?!', size: 62, v: 'HS' },
  { t0: 40.4, t1: 42.4, txt: '[[출발]]은 [[신발]]부터!', size: 66, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[조심]]조심…', size: 90, v: 'HC' },
  { t0: 44.8, t1: 47.0, txt: '작은 생물도\n[[사막]]의 주민이에요', size: 52, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[저]] 언덕 너머엔 뭐가 있지?', size: 58, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.0, txt: '터벅', x: 720, y: 1180, size: 80, fill: '#FFE3A0', rot: -0.05 },
  { t0: 2.8, t1: 4.2, txt: '후우', x: 760, y: 840, size: 96, fill: '#DDEBFF', rot: 0.05 },
  { t0: 6.0, t1: 7.2, txt: '탁!', x: 760, y: 1320, size: 100, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 11.2, t1: 12.6, txt: '풀썩', x: 380, y: 1260, size: 84, fill: '#FFD08A', rot: 0.05 },
  { t0: 22.9, t1: 24.2, txt: '톡톡', x: 820, y: 1000, size: 90, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 25.2, t1: 26.4, txt: '헉', x: 420, y: 900, size: 110, fill: '#FFFFFF', rot: 0.05, shake: 8 },
  { t0: 26.4, t1: 27.6, txt: '휙', x: 940, y: 1280, size: 90, fill: '#FFFFFF', rot: -0.05 },
  { t0: 32.5, t1: 33.7, txt: '헉', x: 380, y: 880, size: 110, fill: '#FFFFFF', rot: -0.05, shake: 8 },
  { t0: 33.0, t1: 34.0, txt: '휙', x: 300, y: 1300, size: 84, fill: '#FFFFFF', rot: 0.05 },
  { t0: 37.0, t1: 38.4, txt: '덜덜', x: 400, y: 960, size: 92, fill: '#BFE3FF', rot: -0.05, shake: 8 },
  { t0: 42.9, t1: 44.3, txt: '터벅', x: 760, y: 1180, size: 80, fill: '#FFE3A0', rot: -0.05 },
  { t0: 47.6, t1: 48.8, txt: '반짝', x: 800, y: 760, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
];
const HX = 620, GY = 1400, CAM0 = 520, OVX = 700, OVY = 1390, OVS = 1.5;
function stg(T, o = {}, cx = CAM0) { stageD('day', T, cx, Object.assign({ sunX: 300, sunY: 580, sunR: 1.1, dusk: 0.1, heat: 0.7 }, o)); }
const HNd = (T, x, f, o, s = 1.1) => HD(T, x, f, o, s);
const HNc = (T, x, f, sy, o) => HDc(T, x, f, sy, o);
const scroll = T => 120 * clamp(T - 41.8, 0, 5.4);
const CRX = 880, CRY = 1105;
function crevice(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-34, -8); ctx.lineTo(-12, -20); ctx.lineTo(8, -12); ctx.lineTo(34, -6); ctx.lineTo(22, 6); ctx.lineTo(-4, 14); ctx.lineTo(-30, 8); ctx.closePath(); fs('#2A1B22', 5); ctx.restore(); }
function rock(T, sc = 0) { const x = OVX - sc; dOverhang(x, OVY, OVS, {}); crevice(x + 180, CRY, 1.0); }
function shoesOnGround(T, a = 1) { ctx.save(); ctx.globalAlpha = a; drawShoe(440, 1412, -1, 0.1, 0, 0); drawShoe(520, 1418, 1, -0.1, 0, 0); ctx.restore(); }
function farDune(k) { if (k <= 0.01) return; ctx.save(); ctx.translate(0, (1 - k) * 260); ctx.beginPath(); ctx.moveTo(520, 1040); ctx.quadraticCurveTo(840, 790, 1050, 780); ctx.quadraticCurveTo(1320, 790, 1560, 1040); ctx.closePath(); fs('#F1CC92', 7); ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(1050, 770); ctx.quadraticCurveTo(1200, 860, 1300, 1060); ctx.lineTo(1600, 1060); ctx.lineTo(1600, 700); ctx.closePath(); ctx.fillStyle = 'rgba(160,100,50,.3)'; ctx.fill(); ctx.restore(); ctx.restore(); }
// ── A (0–5.4): 그늘에 도착 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); rock(T); const wk = walkP(T, 3.8, 14, 10), mv = T < 2.0, x = mv ? lerp(220, HX, eio(seg(T, 0.2, 2.0))) : HX;
  HNd(T, x, GY - (mv ? wk.bob * 0.4 : 0), Object.assign({ eyes: mv ? 'tired' : 'sparkle', mouth: mv ? 'wobble' : 'big', open: 0.8, antStiff: mv ? 0.3 : 1, look: [1, 0], sweat: mv ? 1 : 0 }, mv ? wk : { armL: [-120, 40], armR: [120, 40] }));
  if (T >= 2.6) { ctx.save(); ctx.globalAlpha = 0.6 * clamp((T - 2.6) / 0.8); dShadowPool(HX, 1432, 330, 60, 0.4); ctx.restore(); }
  camEnd(); vignette(0.45); exclaim(HX, 740, T, 2.0, 3.4, 0.9, '!');
});
// ── B (5.4–13.0): 쇼핑백 깔기 · 신발 벗기 · 낮잠 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); rock(T); const mat = eoBack(seg(T, 6.0, 6.6)), sit = T >= 6.6, sleep = T >= 11.0;
  bagMat(HX, 1434, 1.1, clamp(mat)); if (T >= 6.8) shoesOnGround(T, clamp((T - 6.8) / 0.4));
  let o = { eyes: sleep ? 'closed' : 'normal', mouth: sleep ? 'smile' : 'smile', open: 0.8, antStiff: sleep ? 0 : 1, look: [0.2, 0.2], armL: [-8, -8], armR: [8, 8], shoeL: !sit, shoeR: !sit };
  if (T >= 5.9 && T < 6.6) Object.assign(o, { holdR: bagHoldD(1), armR: [100, 100] });
  if (T >= 8.3 && T < 10.6) Object.assign(o, { look: [-0.8, 0.6] });
  HNc(T, HX, sit ? 1428 : GY, sit ? 0.82 : 1, o);
  if (sleep) { const ph = (T * 0.8) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; txt('Z', HX + 120 + ph * 40, 1060 - ph * 90, 56, '#7A4DD8', { stroke: '#fff' }); ctx.restore(); }
  camEnd(); vignette(0.45);
  inset(790, 650, 420, 300, T, 8.3, 10.6, (w2, h2) => shoeDia(w2, h2, T, seg(T, 8.4, 10.3)), '#FFF4DC');
});
// ── C (13.0–22.4): 개운 · 바위 틈 · 막대 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); rock(T); const up = T >= 15.0, reach = T >= 17.8;
  bagMat(HX, 1434, 1.1, up ? clamp(1 - seg(T, 15.0, 15.6)) : 1); shoesOnGround(T);
  let o = { eyes: up ? 'happy' : 'closed', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.2], armL: [-8, -8], armR: [8, 8], shoeL: false, shoeR: false };
  if (T >= 13.4 && T < 15.0) Object.assign(o, { eyes: 'happy', armL: [-120, 40], armR: [120, 40] });
  if (T >= 15.6) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, -0.3], armL: [-8, -8], armR: [8, 8], tilt: 3 });
  if (reach) Object.assign(o, { eyes: 'normal', mouth: 'wobble', armR: [100, 100], look: [1, -0.4] });
  HNc(T, HX, up ? GY : 1428, up ? 1 : 0.82, o);
  camEnd(); vignette(0.45);
  inset(800, 700, 420, 330, T, 20.0, 22.3, (w2, h2) => stickDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
  exclaim(HX, 740, T, 15.7, 16.9, 0.9, '?');
});
// ── D (22.4–31.0): 막대로 톡톡 · 전갈! ──
function scorp1(T) {
  if (T < 24.9 || T > 30) return; const u = T - 24.9;
  if (u < 0.6) { dScorpion(CRX, CRY + 8, lerp(0.3, 0.8, eio(u / 0.6)), T); return; }
  if (u < 1.2) { const k = (u - 0.6) / 0.6; dScorpion(lerp(CRX, CRX + 70, k), lerp(CRY, 1400, k * k), 0.8, T, { rot: k * 1.2 }); return; }
  dScorpion(CRX + 70 + (u - 1.2) * 230, 1402, 0.8, T);
}
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); rock(T); shoesOnGround(T); const poke = T >= 22.8 && T < 25.0, scare = T >= 25.0;
  const back = eio(seg(T, 25.0, 25.5)) * (1 - eio(seg(T, 29.6, 30.8)));
  let o = { eyes: 'determined', mouth: 'flat', open: 0.8, antStiff: 1, look: [1, -0.3], armL: [-8, -8], armR: [100 + Math.sin(T * 14) * 8, 100], holdR: twigHeld(150, 11), shoeL: false, shoeR: false };
  if (T >= 25.0) Object.assign(o, { eyes: 'wide', mouth: 'big', armL: [-120, 40], armR: [120, 40], holdR: undefined, antStiff: 1, look: [1, 0.4] });
  if (T >= 27.4) Object.assign(o, { eyes: 'wide', mouth: 'wobble', armL: [-40, 40], armR: [40, 40], shiver: 0.5 });
  if (T >= 29.6) Object.assign(o, { eyes: 'closed', mouth: 'o', armL: [-8, -8], armR: [8, 8], shiver: 0, tilt: -2 });
  const jump = T >= 25.0 && T < 26.0 ? Math.sin((T - 25.0) * Math.PI) * 50 : 0;
  scorp1(T); HNd(T, HX - back * 220, GY - jump, o); camEnd(); vignette(0.45);
  exclaim(HX - back * 220, 740, T, 25.1, 26.4, 1.1, '!!');
});
// ── E (31.0–40.0): 신발 털기 · 두 번째 전갈 ──
function scorp2(T) {
  if (T < 32.3 || T > 38) return; const u = T - 32.3;
  if (u < 0.7) { const k = u / 0.7; dScorpion(lerp(HX + 230, HX + 190, k), lerp(1010, 1400, k * k), 0.62, T, { flip: -1, rot: -k * 1.0 }); return; }
  dScorpion(HX + 190 - (u - 0.7) * 260, 1402, 0.62, T, { flip: -1 });
}
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); rock(T); if (T < 31.4) shoesOnGround(T); else drawShoe(520, 1418, 1, -0.1, 0, 0);
  const shake = T >= 31.4 && T < 32.3, fear = T >= 32.3;
  let o = { eyes: 'normal', mouth: 'flat', open: 0.8, antStiff: 1, look: [0.6, 0.2], armL: [-8, -8], armR: [8, 8], shoeL: false, shoeR: false };
  if (T >= 31.4) Object.assign(o, { armR: [110 + (shake ? Math.sin(T * 24) * 18 : 0), 120], holdR: shoeProp, look: [1, -0.3] });
  if (fear) Object.assign(o, { eyes: 'wide', mouth: 'big', armL: [-120, 40], armR: [120, 40], holdR: undefined });
  if (T >= 33.8) Object.assign(o, { eyes: 'wide', mouth: 'wobble', armL: [-40, 40], armR: [40, 40], shiver: 0.6 });
  if (T >= 36.6) Object.assign(o, { eyes: 'wide', mouth: 'big', armL: [-120, 40], armR: [120, 40], shiver: 0 });
  const jump = T >= 32.3 && T < 33.2 ? Math.sin((T - 32.3) / 0.9 * Math.PI) * 44 : 0;
  scorp2(T); HNd(T, HX, GY - jump, o); camEnd(); vignette(0.45);
  inset(800, 700, 420, 330, T, 33.8, 36.3, (w2, h2) => stingDia(w2, h2, T, seg(T, 33.9, 36.1)), '#FFF4DC');
  exclaim(HX, 740, T, 32.4, 33.6, 1.1, '!!'); if (T >= 36.7 && T < 38.6) exclaim(HX, 740, T, 36.7, 38.6, 1.0, '?!');
});
// ── F (40.0–50.5): 신발 신고 출발 · 언덕 ──
defScene('F', 40.0, 50.5, (T, t) => {
  const sc = scroll(T); stg(T, {}, CAM0 + sc); rock(T, sc); farDune(eio(seg(T, 46.6, 48.8))); const walking = T >= 41.8 && T < 47.2;
  const bag = T >= 40.4 && T < 42.6, shoes = T >= 41.3;
  let o = { eyes: T >= 47.4 ? 'sparkle' : 'normal', mouth: T >= 47.4 ? 'big' : 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], shoeL: shoes, shoeR: shoes };
  if (bag) Object.assign(o, { holdR: bagHoldD(1), armR: [100, 100], look: [0.2, 0.5] });
  if (T >= 42.8 && !walking) Object.assign(o, { mouth: 'wobble', eyes: 'squint' });
  if (walking) Object.assign(o, walkP(T, 3.8, 14, 10), { eyes: 'squint', mouth: 'smile', look: [1, 0.2] });
  if (T >= 47.4) Object.assign(o, { look: [1, -0.5], armL: [-8, -8], armR: [8, 8] });
  HNd(T, HX, GY - (walking ? walkP(T, 3.8, 14, 10).bob * 0.4 : 0), o); camEnd(); vignette(0.45); exclaim(HX, 740, T, 47.5, 48.9, 1.0, '!');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, {}, CAM0 + scroll(50)); farDune(1); HNd(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.2], armL: [-8, -8], armR: [8, 8] });
  camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 300, sunY: 500, sunR: 1.1, heat: 0.8 }); farDune(1);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1);
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
