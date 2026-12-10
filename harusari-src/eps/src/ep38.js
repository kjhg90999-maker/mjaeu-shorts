'use strict';
// ───────── 남극 DAY 8 (통산 38일째) · 얼어붙은 텀블러 ─────────
const CARDV = ['하나, 얼면 핫팩으로 녹여요', '둘, 물병은 거꾸로 보관', '셋, 목마르지 않아도 마셔요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '끄응… [[안 열려]]!', size: 74, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '[[힘]]을 더 줘 볼까?', size: 70, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '목이 [[바싹]] 말라!', size: 74, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '목마르지 않아도\n[[자주]] 마셔요', size: 60, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[한 모금]]만 줘!', size: 76, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[핫팩]]이 있었지!', size: 72, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '뚜껑에 [[꼬옥]]!', size: 78, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[스르르]] 녹는다!', size: 74, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '얼면 힘 대신\n[[핫팩]]으로 녹여요', size: 58, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[열렸다]]!', size: 92, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[꿀꺽]], 꿀꺽!', size: 82, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[따뜻]]해!', size: 92, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[살았다]]!', size: 90, v: 'H' },
  { t0: 31.4, t1: 33.4, txt: '또 [[얼면]] 어떡하지?', size: 66, v: 'HS' }, { t0: 33.8, t1: 36.2, txt: '물병은 [[거꾸로]]\n세워 보관해요', size: 58, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[거꾸로]] 쏙!', size: 84, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '이제 [[든든]]해!', size: 82, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '어? [[저기]]…', size: 84, v: 'HS' },
  { t0: 44.8, t1: 47.0, txt: '[[빨간 점]]이 보여!', size: 70, v: 'HS' }, { t0: 47.4, t1: 50.3, txt: '[[깃발]]이다?!', size: 90, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '끙끙', x: 650, y: 980, size: 96, fill: '#FF9A8A', rot: 0.05, shake: 10 },
  { t0: 6.1, t1: 7.4, txt: '꼴깍', x: 640, y: 1000, size: 90, fill: '#9CC4E4', rot: -0.05 },
  { t0: 11.1, t1: 12.2, txt: '덜덜', x: 650, y: 960, size: 90, fill: '#9CC4E4', rot: 0.05, shake: 8 },
  { t0: 15.8, t1: 16.9, txt: '탁', x: 660, y: 1000, size: 96, fill: '#FFB07A', rot: -0.05 },
  { t0: 18.0, t1: 19.2, txt: '지직', x: 660, y: 960, size: 88, fill: '#FFD08A', rot: 0.05 },
  { t0: 22.9, t1: 24.1, txt: '뽁!', x: 660, y: 940, size: 110, fill: '#FFF08A', rot: -0.05, shake: 6 },
  { t0: 25.3, t1: 26.7, txt: '꿀꺽', x: 830, y: 920, size: 92, fill: '#FFB07A', rot: 0.05 },
  { t0: 37.0, t1: 38.2, txt: '쏙', x: 650, y: 1070, size: 90, fill: '#FFB07A', rot: 0.05 },
  { t0: 42.9, t1: 44.1, txt: '두리번', x: 640, y: 900, size: 80, fill: '#FFF08A', rot: -0.05 },
];
const HX = 330, GY = 1380;
function stg(T, o = {}) { stageA('plain', T, 520, Object.assign({ sunX: 760, sunY: 660, sunR: 1.3, wind: 0.1 }, o)); }
const flyI = (T, t0, t1, x0, y0, x1, y1, drawF) => { if (T < t0 || T > t1) return; const k = eio(seg(T, t0, t1)); ctx.save(); ctx.translate(lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 120); ctx.rotate(k * 2); drawF(); ctx.restore(); };
// ── A (0–5.4): 뚜껑이 안 열린다 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T);
  const sw = Math.sin(T * 14);
  let o = { eyes: 'closed', mouth: 'chatter', open: 0.8, antStiff: 1, look: [0.8, 0.3], armL: [-30, 110], armR: [100 + sw * 6, 110], holdR: xFrozenTumblerHold(T, 1, -0.1 + sw * 0.05), shades: 1, gloveR: true, tilt: sw * 2 };
  if (T >= 2.6) Object.assign(o, { eyes: 'determined', mouth: 'frown', armL: [-40 + sw * 6, 130], tilt: sw * 4, lean: sw * 2, sweat: 1 });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 0.6, 1.8, 0.9, '!'); exclaim(HX, 740, T, 2.8, 4.2, 0.9, '!!');
});
// ── B (5.4–13.0): 목이 마르다 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T);
  let o = { eyes: 'tired', mouth: 'wobble', open: 0.8, antStiff: 1, look: [0.8, 0.6], armL: [-8, -8], armR: [100, 110], holdR: xFrozenTumblerHold(T, 1), shades: 1, gloveR: true, tilt: Math.sin(T * 3) * 2 };
  if (T >= 8.3 && T < 11.0) Object.assign(o, { eyes: 'normal', mouth: 'flat' });
  if (T >= 11.0) Object.assign(o, { eyes: 'closed', mouth: 'wobble', tilt: Math.sin(T * 12) * 3, shiver: 0.3 });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 5.9, 7.0, 0.9, '!');
  inset(790, 740, 470, 420, T, 8.3, 10.6, (w2, h2) => hydDia(w2, h2, T, seg(T, 8.4, 10.2)), '#EAF5FD');
});
// ── C (13.0–22.4): 핫팩으로 녹이기 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T);
  const hot = T >= 15.6;
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [0.8, 0.3], armL: [-8, -8], armR: [100, 110], holdR: xFrozenTumblerHold(T, 1 - 0.6 * eio(seg(T, 17.8, 20.0))), shades: 1, gloveR: true };
  if (T >= 13.4 && T < 15.6) Object.assign(o, { armL: [-100, 120], eyes: 'sparkle' });
  if (hot) Object.assign(o, { eyes: 'closed', mouth: 'smile', armL: [-30, 130], cheeks: 0.3 });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'smile' });
  HA(T, HX, GY, o);
  flyI(T, 13.5, 15.5, HX + 160, GY - 120, HX - 130, GY - 230, () => { ctx.scale(1.5, 1.5); drawItemIconA(1, 0); });
  if (T >= 15.6 && T < 20.0) { ctx.save(); ctx.globalAlpha = 0.75; rrect(HX - 134, GY - 305, 76, 46, 9); fs('#E8423B', 5); txt('HOT', HX - 96, GY - 281, 20, '#fff', { stroke: null }); ctx.restore(); }
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 13.4, 14.6, 0.9, '!');
  inset(790, 740, 470, 420, T, 20.0, 22.3, (w2, h2) => lidDia(w2, h2, T, seg(T, 20.1, 22.0)), '#EAF5FD');
});
// ── D (22.4–31.0): 열렸다 · 꿀꺽 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T);
  const pop = T >= 22.8, sip = T >= 25.0 && T < 29.6;
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, 0.2], armL: [-8, -8], armR: [100, 110], holdR: xTumblerHold(T, 0.9, -0.1), shades: 1, gloveR: true };
  if (T >= 22.8 && T < 25.0) Object.assign(o, { armL: [-120, -60], armR: [120, 60], holdR: xTumblerHold(T, 0.9, -0.1) });
  if (sip) { const k = eio(seg(T, 25.2, 25.9)), k2 = 1 - eio(seg(T, 28.8, 29.4)); Object.assign(o, { holdR: xTumblerHold(T, 0.9, -0.1 - 0.9 * k * k2), armR: [lerp(40, 110, k * k2), lerp(70, 140, k * k2)], eyes: 'closed', mouth: 'sip', armL: [-8, -8] }); }
  if (T >= 27.4 && T < 29.6) Object.assign(o, { cheeks: 0.5 });
  if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'big', holdR: xTumblerHold(T, 0.9, -0.1), armR: [100, 110], cheeks: 0.5 });
  HA(T, HX, GY, o);
  if (T >= 22.8 && T < 23.8) sparkleBurst(HX + 140, GY - 330, T, 22.85, 8);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 22.8, 23.8, 1.0, '!');
});
// ── E (31.0–40.0): 거꾸로 세워 보관 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T);
  const put = eio(seg(T, 36.8, 37.9));
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [0.9, 0.3], armL: [-8, -8], armR: [100, 110], holdR: xTumblerHold(T, 0.5, -0.1), shades: 1, gloveR: true };
  if (T >= 31.4 && T < 33.8) Object.assign(o, { mouth: 'wobble', tilt: Math.sin(T * 9) * 2 });
  if (T >= 33.8 && T < 36.6) Object.assign(o, { eyes: 'normal', mouth: 'smile' });
  if (T >= 36.6) Object.assign(o, { eyes: 'happy', mouth: 'big', holdR: put < 0.9 ? xTumblerHold(T, 0, -0.1 + Math.PI * put) : null, armR: [lerp(100, 40, put), lerp(110, 80, put)] });
  HA(T, HX, GY, o);
  if (T >= 37.8) drawTumbler(HX + 190, GY - 52, Math.PI, 1.5, 0, T);
  if (T >= 37.8 && T < 38.8) sparkleBurst(HX + 190, GY - 120, T, 37.85, 7);
  camEnd(); vignette(0.5);
  inset(790, 740, 470, 420, T, 33.8, 36.3, (w2, h2) => flipDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 든든 → 저 멀리 빨간 점 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T);
  const tx = 0.9 * eio(seg(T, 42.8, 43.4));
  let o = { eyes: 'happy', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, 0], armL: [-8, -8], armR: [8, 8], shades: 1, gloveR: true, cheeks: 0.4 };
  if (T >= 42.8 && T < 44.8) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, -0.3] });
  if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, -0.3], armR: [100, 40], tilt: -3 });
  if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, -0.3], armR: [100, 40], armL: [-100, 100], tilt: Math.sin(T * 12) * 3 });
  HA(T, HX, GY, o);
  // 먼 곳의 깃발 (지평선)
  xFlagPole(860, 905, T, 0.22, eio(seg(T, 43.4, 44.4)), 'red');
  camEnd(); vignette(0.55);
  exclaim(HX, 740, T, 42.8, 44.2, 0.9, '?'); exclaim(HX, 740, T, 47.4, 48.8, 1.0, '!!');
  inset(790, 690, 420, 270, T, 47.4, 50.3, (w2, h2) => distFlagDia(w2, h2, T, seg(T, 47.5, 49.6)), '#DFF0FB');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { glare: 0.1 });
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
