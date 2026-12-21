'use strict';
// ───────── 고조선 DAY 5 (통산 56일째) · 소나기와 번개 ─────────
const CARDV = ['하나, 큰 나무 밑은 피해요', '둘, 지붕 아래로 들어가요', '셋, 젖은 옷은 갈아 입어요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[오늘]]은 날씨 좋네.', size: 76, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '어? [[하늘]]이 왜 이래?', size: 74, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[소나기]]가 쏟아지네!', size: 70, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '번개가 칠 땐 큰 나무 밑을\n[[피해]]요', size: 50, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[나무]] 밑은 위험해!', size: 74, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[쇼핑백]]을 머리에!', size: 74, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[번개]]가 또 쳤어!', size: 78, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[천둥]]소리 무서워!', size: 76, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '지붕 있는 곳으로 가거나\n[[낮게]] 웅크려요', size: 48, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[저기]] 움집이다!', size: 84, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[얼른]] 들어가자!', size: 82, v: 'HS' },
  { t0: 27.4, t1: 29.4, txt: '[[후우]], 겨우 피했다.', size: 70, v: 'HC' }, { t0: 29.6, t1: 31.0, txt: '[[흠뻑]] 젖었네.', size: 90, v: 'H' },
  { t0: 31.4, t1: 33.4, txt: '[[너무]] 추워…', size: 88, v: 'HC' }, { t0: 33.8, t1: 36.2, txt: '젖은 옷은 갈아입고\n[[체온]]을 지켜요', size: 50, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[마른 옷]]이 최고야!', size: 72, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[비]]가 그쳤네!', size: 88, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[무지개]]다!!', size: 100, v: 'HS' },
  { t0: 44.8, t1: 47.0, txt: '번개가 그친 뒤에도\n[[조금]] 더 기다려요', size: 50, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[우산]]은 [[사무실]]에 뒀네.', size: 64, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '살랑', x: 700, y: 1000, size: 80, fill: '#E8F8C8', rot: 0.05 },
  { t0: 5.6, t1: 7.4, txt: '쏴아', x: 560, y: 760, size: 108, fill: '#CFE6FF', rot: -0.05, shake: 5 },
  { t0: 8.4, t1: 9.8, txt: '우르릉', x: 330, y: 560, size: 84, fill: '#D5D9F0', rot: 0.05, shake: 5 },
  { t0: 11.0, t1: 12.2, txt: '쾅!', x: 560, y: 640, size: 140, fill: '#FFF08A', rot: -0.07, shake: 10 },
  { t0: 13.8, t1: 15.0, txt: '터벅터벅', x: 520, y: 1520, size: 70, fill: '#FFE3A0', rot: -0.04 },
  { t0: 16.0, t1: 17.2, txt: '쾅!', x: 560, y: 640, size: 140, fill: '#FFF08A', rot: 0.07, shake: 10 },
  { t0: 23.3, t1: 24.5, txt: '우르릉', x: 760, y: 620, size: 84, fill: '#D5D9F0', rot: -0.05, shake: 5 },
  { t0: 29.8, t1: 30.9, txt: '톡톡', x: 650, y: 1260, size: 70, fill: '#BFE3FF', rot: 0.05 },
  { t0: 31.6, t1: 33.2, txt: '덜덜', x: 600, y: 940, size: 84, fill: '#BFD8FF', rot: -0.05, shake: 6 },
  { t0: 42.9, t1: 44.3, txt: '반짝', x: 760, y: 700, size: 90, fill: '#FFF08A', rot: 0.05, shake: 4 },
];
const GY = 1420, HX = 330, KX0 = 640;
const BAGARM = [165, 100];
const bagOver = a => { ctx.save(); ctx.translate(-86, -64); ctx.rotate(-0.28); bagHoldG(a); ctx.restore(); };
const rainP = T => eio(seg(T, 3.4, 6.6)) * (1 - eio(seg(T, 38.6, 41.0)));
const camXo = T => T < 13 ? 300 : (T < 22.8 ? 300 + 45 * (T - 13) : 741 + 900 * eio(seg(T, 22.8, 27.0)));
const SH_X = T => 420 + (1641 - camXo(T));
function stg(T, o = {}) { stageG('village', T, camXo(T), Object.assign({ rain: rainP(T), sunX: 780, sunY: 560, sunR: 1.15, smoke: 1 }, o)); }
function rainTop(T, a) { camEnd(); gRainFx(T, a * rainP(T), 0.22); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1 }, o)); }
const clothHold = a => { ctx.save(); ctx.translate(0, -30); ctx.scale(0.8, 0.8); shirtP('#F6EFD9'); ctx.restore(); };
// 처마 달린 움집 쉼터 (뒤쪽 벽 · 앞쪽 지붕)
function shBack(sx) {
  ctx.save(); ctx.lineJoin = 'round'; ell(sx, GY + 18, 430, 38); ctx.fillStyle = 'rgba(30,60,30,.25)'; ctx.fill();
  ctx.beginPath(); ctx.rect(sx - 372, 600, 744, GY - 600 + 6); fs('#7A5638', 6);
  ctx.strokeStyle = 'rgba(40,24,12,.35)'; ctx.lineWidth = 5; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(sx - 372 + i * 124, 600); ctx.lineTo(sx - 372 + i * 124, GY + 6); ctx.stroke(); }
  ctx.save(); ctx.beginPath(); ctx.rect(sx - 372, GY - 70, 744, 80); ctx.clip(); ell(sx, GY + 10, 400, 60); ctx.fillStyle = '#A9794A'; ctx.fill(); ctx.restore();
  ctx.restore();
}
function shFront(sx, T, dr) {
  ctx.save(); ctx.lineJoin = 'round';
  for (const px of [sx - 372, sx + 372]) { rrect(px - 14, 540, 28, GY - 540 + 14, 10); fs('#8B5E34', 6); }
  ctx.beginPath(); ctx.moveTo(sx - 450, 660); ctx.quadraticCurveTo(sx - 430, 520, sx - 300, 460); ctx.lineTo(sx + 300, 460); ctx.quadraticCurveTo(sx + 430, 520, sx + 450, 660);
  for (let i = 0; i < 9; i++) { const x1 = sx + 450 - (i + 1) * 100; ctx.quadraticCurveTo(sx + 450 - i * 100 - 50, 700, x1, 664); } ctx.closePath(); fs('#D9B86A', 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(120,80,30,.45)'; ctx.lineWidth = 5; for (let i = 0; i < 14; i++) { const u = sx - 430 + i * 66; ctx.beginPath(); ctx.moveTo(u, 450); ctx.lineTo(u + (u - sx) * 0.08, 700); ctx.stroke(); } ctx.restore();
  ctx.restore();
  if (dr > 0.05) for (const dx of [-330, -120, 110, 330]) gDrip(sx + dx, 680, T + dx * 0.01, dr * 0.9, 2);
}
// ── A (0–5.4): 맑은 날 → 먹구름 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const up = T >= 2.6;
  HD(T, HX + 80, GY, Object.assign(walkP(T, 4.2, T < 2.4 ? 14 : 0, 8), { eyes: up ? 'wide' : 'happy', mouth: up ? 'o' : 'smile', open: 0.8, antStiff: 1, look: up ? [0.3, -1] : [1, 0.1], armL: [-8, -8], armR: up ? [105, 150] : [10, 10], tilt: up ? -3 : 0 }));
  rainTop(T, 1); vignette(0.4); if (up) exclaim(HX + 80, 760, T, 3.4, 4.8, 0.9, '?');
});
// ── B (5.4–13.0): 소나기 · 큰 나무 · 번개 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); gTree(900, GY + 30, 1.5, 0);
  const walk = T >= 5.9 && T < 8.3, scared = T >= 11.0, hx = walk ? lerp(HX, HX + 170, eio(seg(T, 5.9, 8.0))) : (scared ? lerp(HX + 170, HX + 40, eio(seg(T, 11.3, 12.6))) : HX + 170);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: BAGARM, tilt: 2, shiver: 0.4 };
  if (walk) Object.assign(o, walkP(T, 4.8, 16, 8), { armR: BAGARM, eyes: 'squint', mouth: 'wobble' });
  if (T >= 8.3 && T < 11.0) Object.assign(o, { eyes: 'normal', mouth: 'wobble', armR: BAGARM });
  if (scared) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-120, 40], armR: [120, 40], look: [0.6, -0.4] });
  HD(T, hx, GY, o); gDrip(hx - 40, GY - 560, T, 0.9, 3);
  rainTop(T, 1); lightning(T, 11.0, 0.85); vignette(0.45);
  inset(740, 800, 480, 340, T, 8.3, 10.6, (w2, h2) => lightDia(w2, h2, T, seg(T, 8.4, 10.2)));
  exclaim(hx, 740, T, 11.2, 12.4, 0.9, '!');
});
// ── C (13.0–22.4): 쇼핑백 · 번개 · 웅크리기 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const crouch = T >= 17.8 && T < 20.0, bagOn = T < 20.0;
  let o = Object.assign(walkP(T, 4.6, 16, 8), { eyes: 'squint', mouth: 'wobble', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: bagOn ? BAGARM : [8, 8], holdR: bagOn ? bagHoldG : undefined, shiver: 0.5 });
  if (T >= 15.6 && T < 17.8) Object.assign(o, { eyes: 'wide', mouth: 'o' });
  if (crouch) { Object.assign(o, { eyes: 'closed', mouth: 'wobble', armL: [-150, 140], armR: [150, 140], holdR: undefined, shiver: 1 }); HDc(T, 540, GY, 0.82, o); }
  else HD(T, 540, GY, o);
  gDrip(500, GY - 560, T, 0.9, 3);
  rainTop(T, 1); lightning(T, 16.0, 0.85); vignette(0.45);
  inset(740, 800, 480, 340, T, 20.0, 22.3, (w2, h2) => shelterDia(w2, h2, T, seg(T, 20.1, 22.0)));
  if (T >= 15.7 && T < 17.0) exclaim(540, 740, T, 15.7, 17.0, 0.9, '!');
});
// ── D (22.4–31.0): 움집 처마로 뛰어들기 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); const sx = SH_X(T), run = T >= 22.8 && T < 27.2, inside = T >= 27.2;
  shBack(sx);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], shiver: 0.6 };
  if (run) Object.assign(o, walkP(T, 6.2, 22, 14), { eyes: 'wide', mouth: 'big', armR: T < 25.0 ? BAGARM : [20, 30], armL: [-20, 30] });
  if (T >= 27.4) Object.assign(o, { eyes: 'closed', mouth: 'wobble', look: [0.5, 0.4], tilt: -3, armR: [8, 8], shiver: 0.3 });
  if (T >= 29.6) Object.assign(o, { eyes: 'tired', mouth: 'flat', tilt: 0, look: [0.5, 0.8], armL: [-8, -8], armR: [8, 8], shiver: 0.7 });
  HD(T, 420, GY, o); if (inside) gDrip(380, GY - 520, T, 0.9, 3);
  shFront(sx, T, rainP(T)); rainTop(T, 0); gRainFx(T, rainP(T) * (sx < 900 ? 0 : 1), 0.22); lightning(T, 23.2, 0.7); vignette(0.45);
});
// ── E (31.0–40.0): 마른 옷으로 갈아입기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); const sx = SH_X(T), kx = lerp(1180, 760, eio(seg(T, 31.0, 33.4))), dry = T >= 36.6;
  shBack(sx);
  let o = { eyes: 'closed', mouth: 'wobble', open: 0.8, antStiff: 0.5, antDroop: 0.7, look: [0.8, 0.5], armL: [-60, 90], armR: [60, 90], shiver: 1, sweat: 0 };
  if (T >= 36.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', antStiff: 1, antDroop: 0, shiver: 0, armL: [-8, -8], armR: [60, 70], holdR: clothHold, cheeks: 0.4 });
  else if (T >= 33.8) Object.assign(o, { eyes: 'normal', mouth: 'wobble', shiver: 0.8, look: [1, 0.2], armR: [100, 70], holdR: clothHold });
  HD(T, 420, GY, o); if (!dry) gDrip(380, GY - 520, T, 0.9, 3);
  kid(T, kx, T >= 33.4 && T < 36.6 ? { armR: -0.9, holdR: clothHold } : { armR: -0.12 });
  shFront(sx, T, rainP(T)); rainTop(T, 0); gRainFx(T, rainP(T) * 0.7, 0.22); vignette(0.4);
  inset(740, 800, 480, 340, T, 33.8, 36.3, (w2, h2) => warmDia(w2, h2, T, seg(T, 33.9, 36.1)));
  if (dry) sparkleBurst(420, 1000, T, 36.7, 8);
});
// ── F (40.0–50.5): 그친 비 · 무지개 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); const sx = SH_X(T), ra = eio(seg(T, 42.4, 44.2)), look = T >= 42.8;
  camEnd(); camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0)); gRainbow(540, 1000, 700, ra);
  shBack(sx);
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.1], armL: [-8, -8], armR: [8, 8] };
  if (look) Object.assign(o, { eyes: 'sparkle', mouth: 'big', look: [0.7, -0.9], armL: [-140, 40], armR: [140, 40], cheeks: 0.4 });
  if (T >= 44.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8], look: [1, -0.3] });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [0.6, 0.3] });
  HD(T, 420, GY, o); kid(T, 760, { armR: -0.12 });
  shFront(sx, T, rainP(T)); camEnd(); vignette(0.4);
  if (look && T < 44.4) sparkleBurst(760, 700, T, 42.9, 10);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); const sx = SH_X(T); camEnd(); camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0)); gRainbow(540, 1000, 700, 1);
  shBack(sx); HD(T, 420, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.1] }); kid(T, 760, {}); shFront(sx, T, 0);
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T); const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  camEnd(); camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0)); gRainbow(760, 1000, 540, 1);
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
