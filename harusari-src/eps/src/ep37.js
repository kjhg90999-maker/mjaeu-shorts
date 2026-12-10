'use strict';
// ───────── 남극 DAY 7 (통산 37일째) · 해가 안 지는 밤 ─────────
const CARDV = ['하나, 선글라스로 눈 보호', '둘, 쉬는 시간을 정해요', '셋, 배터리는 안주머니에'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '으음… [[아침]]인가?', size: 70, v: 'H' }, { t0: 2.6, t1: 5.2, txt: '시계는 [[새벽 2시]]?!', size: 70, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '근데 [[해]]가 떴어!', size: 72, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '해가 안 져도\n[[쉬는 시간]]을 정해요', size: 56, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '이게 [[백야]]구나!', size: 74, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '눈이 [[따가워]]!', size: 78, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '눈물이 [[줄줄]]!', size: 80, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '앞이 [[하얘]]!', size: 82, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '눈부심은 눈을 다쳐요\n[[선글라스]]로 막아요', size: 54, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[선글라스]]가 있었지!', size: 66, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '이제 [[편하다]]!', size: 82, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[보조배터리]]도 볼까?', size: 66, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '…[[0%]]네?!', rd: '…영 퍼센트네?!', size: 86, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '충전을 [[깜빡]]했어!', size: 70, v: 'HS' }, { t0: 33.8, t1: 36.2, txt: '배터리는 [[안주머니]]에서\n따뜻하게 보관해요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[안주머니]]에 쏙!', size: 76, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '이제 [[눈]] 좀 붙이자!', size: 68, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[푹]] 잤다!', size: 86, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '[[따뜻한 거]] 한 모금!', size: 66, v: 'H' }, { t0: 47.4, t1: 50.3, txt: '어? [[안 열려]]?!', size: 78, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '꿈틀', x: 700, y: 940, size: 86, fill: '#FFD08A', rot: 0.05 },
  { t0: 6.1, t1: 7.4, txt: '반짝', x: 760, y: 980, size: 88, fill: '#FFF08A', rot: -0.05 },
  { t0: 13.6, t1: 14.8, txt: '따끔', x: 610, y: 1000, size: 90, fill: '#FF9A8A', rot: 0.05, shake: 8 },
  { t0: 17.9, t1: 19.1, txt: '번쩍', x: 610, y: 980, size: 96, fill: '#FFF08A', rot: -0.05, shake: 8 },
  { t0: 25.3, t1: 26.4, txt: '착', x: 620, y: 1010, size: 94, fill: '#9CC4E4', rot: 0.05 },
  { t0: 29.7, t1: 30.9, txt: '삑', x: 800, y: 900, size: 100, fill: '#FF9A8A', rot: -0.05, shake: 8 },
  { t0: 37.1, t1: 38.2, txt: '쏙', x: 640, y: 1070, size: 90, fill: '#FFB07A', rot: 0.05 },
  { t0: 40.7, t1: 42.2, txt: '쿨쿨', x: 640, y: 1000, size: 88, fill: '#9CC4E4', rot: -0.05 },
  { t0: 47.6, t1: 48.8, txt: '끙끙', x: 640, y: 960, size: 100, fill: '#FF9A8A', rot: 0.05, shake: 10 },
];
const HX = 330, GY = 1380;
function stg(T, o = {}) { stageA('plain', T, 520, Object.assign({ sunX: 760, sunY: 640, sunR: 1.3, wind: 0.08 }, o)); }
const flyI = (T, t0, t1, x0, y0, x1, y1, drawF) => { if (T < t0 || T > t1) return; const k = eio(seg(T, t0, t1)); ctx.save(); ctx.translate(lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 120); ctx.rotate(k * 2); drawF(); ctx.restore(); };
// ── A (0–5.4): 눈을 뜨니 환하다 / 시계는 새벽 2시 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T, { glare: 0.15 });
  const sw = Math.sin(T * 8);
  let o = { eyes: 'closed', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.8, 0.2], armL: [-8, -8], armR: [8, 8], gloveR: true };
  if (T >= 0.45 && T < 2.6) Object.assign(o, { eyes: 'squint', mouth: 'flat', armR: [100, 130] });
  if (T >= 2.6) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-100, 100], armR: [100, 100], tilt: sw * 2 });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.5);
  timeCard('새벽 2시', T, 2.8, 5.2, 620);
  exclaim(HX, 740, T, 3.0, 4.4, 0.9, '?!');
});
// ── B (5.4–13.0): 해가 떠 있다 / 시간표 / 백야 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T, { sunX: 560, sunY: 760, sunR: 1.5, glare: 0.1 });
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [0.9, -0.2], armL: [-8, -8], armR: [8, 8], gloveR: true };
  if (T >= 5.9 && T < 8.3) Object.assign(o, { armR: [100, 100], armL: [-30, 50], tilt: -3 });
  if (T >= 8.3 && T < 11.0) Object.assign(o, { eyes: 'normal', mouth: 'flat', armL: [-8, -8], armR: [8, 8] });
  if (T >= 11.0) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [100, 100] });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 5.9, 7.2, 0.9, '!');
  inset(790, 740, 470, 420, T, 8.3, 10.6, (w2, h2) => schedDia(w2, h2, T, seg(T, 8.4, 10.2)), '#EAF5FD');
});
// ── C (13.0–22.4): 눈부심 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T, { sunX: 700, sunY: 700, sunR: 1.7, glare: 0.35 + 0.25 * seg(T, 15, 18) });
  const sw = Math.sin(T * 12);
  let o = { eyes: 'squint', mouth: 'frown', open: 0.8, antStiff: 1, look: [0.5, 0.3], armL: [-100, 130], armR: [100, 130], gloveR: true, tilt: sw * 2 };
  if (T >= 15.6 && T < 17.8) Object.assign(o, { eyes: 'closed', mouth: 'wobble', armL: [-60, 120], armR: [60, 120], cry: 1 });
  if (T >= 17.8 && T < 20.0) Object.assign(o, { eyes: 'closed', mouth: 'o', armL: [-100, 100], armR: [100, 100], lean: sw * 2 });
  if (T >= 20.0) Object.assign(o, { eyes: 'squint', mouth: 'flat', armL: [-80, 130], armR: [80, 130] });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 13.4, 14.6, 0.9, '!'); exclaim(HX, 740, T, 17.8, 19.2, 1.0, '!!');
  inset(790, 740, 470, 420, T, 20.0, 22.3, (w2, h2) => glareDia(w2, h2, T, seg(T, 20.1, 22.1)), '#EAF5FD');
});
// ── D (22.4–31.0): 선글라스 · 보조배터리 0% ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T, { sunX: 700, sunY: 700, sunR: 1.7, glare: T < 25.2 ? 0.55 : 0.2 });
  const wearing = T >= 25.2, bat = T >= 27.4;
  let o = { eyes: 'squint', mouth: 'flat', open: 0.8, antStiff: 1, look: [0.9, 0.1], armL: [-8, -8], armR: [8, 8], gloveR: true, shades: wearing ? 1 : 0 };
  if (T >= 22.8 && T < 25.2) { const u = eio(seg(T, 23.2, 24.3)); Object.assign(o, { eyes: 'sparkle', mouth: 'big', holdR: shadesHold, armR: [lerp(30, 100, u), lerp(60, 110, u)] }); }
  if (T >= 25.2 && T < 27.4) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4 });
  if (bat) { const u = eio(seg(T, 27.5, 28.4)); Object.assign(o, { eyes: 'normal', mouth: 'smile', holdR: xBattHold, armR: [lerp(30, 100, u), lerp(60, 110, u)] }); }
  if (T >= 29.6) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-100, 100], tilt: Math.sin(T * 12) * 3 });
  HA(T, HX, GY, o);
  if (T >= 25.2 && T < 26.0) sparkleBurst(HX, GY - 330, T, 25.25, 8);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 29.6, 30.8, 1.0, '!!');
});
// ── E (31.0–40.0): 충전 깜빡 · 안주머니 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, { sunX: 700, sunY: 700, sunR: 1.7, glare: 0.2 });
  const stow = eio(seg(T, 36.7, 37.7));
  let o = { eyes: 'tired', mouth: 'frown', open: 0.8, antStiff: 1, look: [0.9, 0.3], armL: [-8, -8], armR: [8, 8], gloveR: true, shades: 1 };
  if (T >= 31.4 && T < 33.8) Object.assign(o, { eyes: 'wide', mouth: 'wobble', holdR: xBattHold, armR: [100, 110], tilt: Math.sin(T * 9) * 2 });
  if (T >= 33.8 && T < 36.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', holdR: xBattHold, armR: [100, 110] });
  if (T >= 36.6) Object.assign(o, { eyes: 'closed', mouth: 'smile', holdR: stow < 0.6 ? xBattHold : null, armR: [lerp(100, 20, stow), lerp(110, 40, stow)], cheeks: 0.35 });
  if (T >= 38.0) Object.assign(o, { eyes: 'happy', mouth: 'big' });
  HA(T, HX, GY, o);
  if (T >= 37.7 && T < 38.7) sparkleBurst(HX, GY - 200, T, 37.7, 7);
  camEnd(); vignette(0.5);
  inset(790, 740, 470, 420, T, 33.8, 36.3, (w2, h2) => battDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 낮잠 → 푹 잤다 → 텀블러가 안 열린다 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, { sunX: 700, sunY: 700, sunR: 1.7, glare: 0.2 });
  const nap = T >= 40.4 && T < 42.8, sw = Math.sin(T * 10);
  let o = { eyes: 'sparkle', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.9, 0.1], armL: [-8, -8], armR: [8, 8], gloveR: true, shades: 1 };
  if (nap) Object.assign(o, { eyes: 'closed', mouth: 'smile', tilt: -4 + Math.sin(T * 2) * 1 });
  if (T >= 42.8 && T < 44.8) Object.assign(o, { eyes: 'happy', mouth: 'big', armL: [-120, -60], armR: [120, 60], cheeks: 0.4 });
  if (T >= 44.8) { const u = eio(seg(T, 44.9, 45.8)); Object.assign(o, { eyes: 'normal', mouth: 'smile', holdR: xFrozenTumblerHold(T, u), armR: [lerp(30, 100, u), lerp(60, 110, u)] }); }
  if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'wobble', holdR: xFrozenTumblerHold(T, 1), armR: [100 + sw * 5, 110], armL: [-100, 100], tilt: sw * 3, sweat: 1 });
  if (nap) { const z = Math.sin(T * 2.2) * 0.02; haCr(T, HX, GY, 0.84 + z, Object.assign(o, { armL: [-30, 150], armR: [30, -150], eyes: 'closed', mouth: 'smile' })); for (let i = 0; i < 3; i++) { const ph = (T * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(ph * Math.PI); txt('Z', HX + 150 + ph * 80 + i * 14, 880 - ph * 150, 54 + i * 10, '#2F7FC0', { stroke: null }); ctx.restore(); } } else HA(T, HX, GY, o);
  camEnd(); vignette(0.55);
  if (T >= 40.4 && T < 42.8) timeCard('6시간 뒤', T, 41.4, 42.8, 620);
  exclaim(HX, 740, T, 47.4, 48.8, 1.0, '!!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { sunX: 700, sunY: 700, sunR: 1.7, glare: 0.1 });
  HA(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, gloveR: true, shades: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 780, sunY: 700, sunR: 1.7, wind: 0.08 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1, gloveR: true, shades: 1 });
  camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
