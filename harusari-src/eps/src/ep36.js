'use strict';
// ───────── 남극 DAY 6 (통산 36일째) · 손끝이 하얗다 ─────────
const CARDV = ['하나, 감각 없으면 동상 신호', '둘, 비비지 말고 서서히', '셋, 맨살은 덮고 보호'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[감각]]이 없어!', size: 82, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '어떡하지,\n[[어떡하지]]!', size: 74, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[비비면]] 낫겠지!', size: 76, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '비비지 말고\n[[서서히]] 데워요', size: 62, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[아야야]]!', size: 90, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[더]] 하얘졌어!', size: 78, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '[[따끔]] 따끔해!', size: 76, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '이러다 [[큰일]] 나겠어!', size: 64, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '감각이 없으면\n[[동상]] 신호예요', size: 58, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[겨드랑이]]에 넣자!', size: 68, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[장갑]]부터 끼고!', size: 74, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[천천히]], 따뜻하게!', size: 64, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[감각]]이 돌아와!', size: 72, v: 'H' },
  { t0: 31.4, t1: 33.4, txt: '[[얼굴]]도 챙기자!', size: 74, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '맨살은 [[덮고]]\n[[바람]]을 막아요', size: 58, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[립밤]] 쓱쓱!', size: 80, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '휴, [[살았다]]!', size: 82, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '어느새 [[저녁]]이네!', size: 70, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '어? 근데\n[[해]]가…', size: 74, v: 'HS' }, { t0: 47.4, t1: 50.3, txt: '[[안 지네]]?!', size: 84, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '덜덜', x: 600, y: 1010, size: 90, fill: '#9CC4E4', rot: -0.06, shake: 8 },
  { t0: 6.2, t1: 7.5, txt: '슥슥', x: 640, y: 1080, size: 88, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 11.1, t1: 12.2, txt: '움찔', x: 790, y: 930, size: 96, fill: '#FF9A8A', rot: -0.05, shake: 8 },
  { t0: 15.8, t1: 16.9, txt: '찌릿', x: 600, y: 1010, size: 90, fill: '#FF9A8A', rot: 0.05, shake: 8 },
  { t0: 25.3, t1: 26.4, txt: '쏙', x: 640, y: 1070, size: 90, fill: '#FFB07A', rot: 0.05 },
  { t0: 27.7, t1: 28.8, txt: '포근', x: 650, y: 1060, size: 84, fill: '#FFD08A', rot: -0.05 },
  { t0: 37.1, t1: 38.2, txt: '쓱쓱', x: 620, y: 1000, size: 88, fill: '#F7B6C8', rot: 0.05 },
  { t0: 44.9, t1: 46.0, txt: '반짝', x: 720, y: 900, size: 84, fill: '#FFF08A', rot: 0.05 },
  { t0: 47.6, t1: 48.8, txt: '헉!', x: 200, y: 980, size: 112, fill: '#FF9A8A', rot: -0.06, shake: 10 },
];
const HX = 330, GY = 1380;
function stg(T, o = {}) { stageA('plain', T, 520, Object.assign({ sunX: 760, sunY: 500, sunR: 1.2, wind: 0.1 }, o)); }
const flyI = (T, t0, t1, x0, y0, x1, y1, drawF) => { if (T < t0 || T > t1) return; const k = eio(seg(T, t0, t1)); ctx.save(); ctx.translate(lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 120); ctx.rotate(k * 2); drawF(); ctx.restore(); };
// ── A (0–5.4): 손끝 감각이 없다 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T, { wind: 0.12 });
  const sw = Math.sin(T * 7);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [0.2, 0.7], armL: [-120, -150], armR: [8, 8], shiver: 0.3, gloveR: true };
  if (T >= 2.6) Object.assign(o, { armL: [-100 + sw * 10, 120], armR: [100 - sw * 10, 120], tilt: sw * 3, sweat: 1, look: [0.6, 0.3] });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 0.5, 1.8, 0.9, '!'); exclaim(HX, 740, T, 2.7, 4.2, 0.9, '?!');
});
// ── B (5.4–13.0): 비비면 낫겠지 · 아야야 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T);
  const rb = T >= 6.0 && T < 11.0, sw = Math.sin(T * 16);
  let o = { eyes: 'determined', mouth: 'smirk', open: 0.8, antStiff: 1, look: [0.2, 0.8], armL: [-30, 150], armR: [30, -150], gloveR: true };
  if (rb) Object.assign(o, { armL: [-30 + sw * 10, 150], armR: [30 - sw * 10, -150], lean: sw * 2 });
  if (T >= 8.3 && T < 11.0) Object.assign(o, { eyes: 'normal', mouth: 'flat' });
  if (T >= 11.0) Object.assign(o, { eyes: 'closed', mouth: 'chatter', armL: [-100 + Math.sin(T * 22) * 12, 100], armR: [100, 100], shiver: 0.5, tilt: Math.sin(T * 14) * 4 });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 5.9, 7.0, 0.9, '!'); exclaim(HX, 740, T, 11.0, 12.4, 1.0, '!!');
  inset(790, 740, 470, 420, T, 8.3, 10.6, (w2, h2) => warmDia(w2, h2, T, seg(T, 8.4, 10.2)), '#EAF5FD');
});
// ── C (13.0–22.4): 더 하얘졌다 · 동상 신호 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T);
  const sw = Math.sin(T * 12);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [0.3, 0.7], armL: [-120, -150], armR: [8, 8], shiver: 0.4, gloveR: true };
  if (T >= 15.6 && T < 17.8) Object.assign(o, { eyes: 'closed', mouth: 'chatter', armL: [-100 + sw * 14, 100], shiver: 0.6 });
  if (T >= 17.8 && T < 20.0) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-100, 100], armR: [100, 100], tilt: sw * 3, sweat: 1 });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'flat', armL: [-120, -150], shiver: 0.2 });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.65);
  exclaim(HX, 740, T, 13.4, 14.6, 0.9, '!'); exclaim(HX, 740, T, 17.8, 19.2, 1.0, '!!');
  inset(790, 740, 470, 420, T, 20.0, 22.3, (w2, h2) => handDia(w2, h2, T, 1, { title: '동상 신호!' }), '#EAF5FD');
});
// ── D (22.4–31.0): 겨드랑이 · 장갑 · 서서히 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T);
  const gloveMoved = T >= 26.0, recover = eio(seg(T, 27.4, 30.0));
  let o = { eyes: 'determined', mouth: 'smirk', open: 0.8, antStiff: 1, look: [0.9, 0.2], armL: [-20, -170], armR: [30, -150], gloveR: !gloveMoved, gloveL: gloveMoved };
  if (T >= 22.8 && T < 25.0) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-20, -170], armR: [30, -150] });
  if (T >= 27.4) Object.assign(o, { eyes: 'closed', mouth: 'smile', cheeks: 0.3 + 0.3 * recover });
  if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.5 });
  HA(T, HX, GY, o);
  flyI(T, 25.0, 26.0, HX + 90, GY - 200, HX - 80, GY - 190, () => { ctx.scale(1.5, 1.5); drawItemIconA(4, 0); });
  if (T >= 27.4 && T < 29.6) { ctx.save(); ctx.globalAlpha = 0.6 * Math.min(1, (T - 27.4) / 0.6); const g = ctx.createRadialGradient(HX - 40, GY - 150, 8, HX - 40, GY - 150, 120); g.addColorStop(0, 'rgba(255,140,100,.7)'); g.addColorStop(1, 'rgba(255,140,100,0)'); ctx.fillStyle = g; ctx.fillRect(HX - 180, GY - 290, 280, 280); ctx.restore(); }
  if (T >= 29.65 && T < 30.8) sparkleBurst(HX, GY - 330, T, 29.65, 10);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 22.8, 23.8, 0.9, '!');
});
// ── E (31.0–40.0): 얼굴도 · 립밤 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, { wind: 0.35 });
  const lip = T >= 36.7 && T < 39.4, la = eio(seg(T, 36.8, 37.4)) * (1 - eio(seg(T, 38.8, 39.3)));
  let o = { eyes: 'determined', mouth: 'smirk', open: 0.8, antStiff: 1, look: [0.9, 0.2], armL: [-8, -8], armR: [8, 8], gloveL: true, shiver: 0.2 };
  if (T >= 31.4 && T < 33.8) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-8, -8], armR: [100, 100], shiver: 0 });
  if (T >= 33.8 && T < 36.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', shiver: 0 });
  if (lip) Object.assign(o, { eyes: 'closed', mouth: 'o', armR: [lerp(10, 125, la), lerp(20, 155, la)], holdR: xBalmHold, shiver: 0 });
  if (T >= 39.4) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, shiver: 0 });
  HA(T, HX, GY, o);
  if (T >= 37.9 && T < 39.0) sparkleBurst(HX + 10, GY - 300, T, 37.9, 7);
  camEnd(); vignette(0.65);
  inset(790, 740, 470, 420, T, 33.8, 36.3, (w2, h2) => faceDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 살았다 → 저녁 → 해가 안 진다 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, { sunX: 800 - (T - 40) * 6, sunY: lerp(600, 830, eio(seg(T, 40.0, 44.5))), sunR: 1.2 + 0.4 * seg(T, 42, 46), wind: 0.1 });
  let o = { eyes: 'happy', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, 0], armL: [-8, -8], armR: [8, 8], gloveL: true, cheeks: 0.4 };
  if (T >= 42.8 && T < 44.8) Object.assign(o, { eyes: 'normal', mouth: 'smile', look: [0.8, -0.3] });
  if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.5, -0.3], armL: [-30, 50], armR: [30, 50], tilt: -3 });
  if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.5, -0.2], armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 4, shiver: 0.4 });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.65);
  timeCard('밤 11시', T, 44.6, 47.2, 620);
  exclaim(HX, 740, T, 44.8, 46.2, 0.9, '?'); exclaim(HX, 740, T, 47.4, 48.8, 1.0, '!!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { sunX: 740, sunY: 830, sunR: 1.6, wind: 0.1 });
  HA(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, gloveL: true });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 780, sunY: 830, sunR: 1.6, wind: 0.1 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1, gloveL: true });
  camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
