'use strict';
// ───────── 남극 DAY 9 (통산 39일째) · 피날레: 기지를 만났다 ─────────
const CARDV = ['하나, 표지를 따라가요', '둘, 짧고 정확하게 요청', '셋, 체온은 천천히 올려요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '저 [[깃발]] 쪽으로 가보자!', size: 62, v: 'H' }, { t0: 2.6, t1: 5.2, txt: '[[사람]]이 있을지도!', size: 74, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[기지]]다!', size: 94, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '눈에 띄는 [[표지]]를\n따라 안전하게 가요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[사람]]이다!', size: 90, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '저기요! [[저기요]]!', size: 78, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '어? [[사람]]이다!', size: 76, v: 'R' },
  { t0: 17.8, t1: 19.6, txt: '[[하루]]입니다!', size: 82, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '[[이름]]·[[위치]]·[[상태]]를\n짧게 말해요', size: 54, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '일단 [[들어와요]]!', size: 72, v: 'R' }, { t0: 25.0, t1: 27.0, txt: '[[선글라스]]도 벗고!', size: 70, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[충전]]해 드릴까요?', size: 64, v: 'R' }, { t0: 29.6, t1: 31.0, txt: '[[100%]]?!', rd: '백 퍼센트?!', size: 96, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '따뜻한 [[물]] 드세요.', size: 66, v: 'R' }, { t0: 33.8, t1: 36.2, txt: '몸이 데워질 땐\n[[천천히]] 마셔요', size: 58, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[후루룩]]… 따뜻해!', size: 70, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[어디서]] 오셨어요?', size: 70, v: 'R' }, { t0: 42.8, t1: 44.4, txt: '[[회사]]요.', size: 90, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '그 회사, [[아직도]]\n야근해요?', size: 60, v: 'R' }, { t0: 47.4, t1: 50.3, txt: '…[[매일]]이요.', size: 88, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '뚜벅', x: 650, y: 1100, size: 80, fill: '#9CC4E4', rot: 0.05 },
  { t0: 6.0, t1: 7.4, txt: '두둥', x: 620, y: 700, size: 96, fill: '#FFF08A', rot: -0.05, shake: 8 },
  { t0: 11.1, t1: 12.4, txt: '휙', x: 560, y: 760, size: 100, fill: '#FFB07A', rot: 0.05 },
  { t0: 13.5, t1: 14.8, txt: '붕붕', x: 560, y: 960, size: 80, fill: '#FFD08A', rot: -0.05 },
  { t0: 22.9, t1: 24.1, txt: '끼익', x: 520, y: 800, size: 84, fill: '#9CC4E4', rot: 0.05 },
  { t0: 29.7, t1: 30.9, txt: '삐빅', x: 860, y: 780, size: 96, fill: '#7BE0A0', rot: -0.05, shake: 6 },
  { t0: 36.8, t1: 38.4, txt: '후루룩', x: 560, y: 740, size: 84, fill: '#FFB07A', rot: 0.05 },
  { t0: 47.6, t1: 48.8, txt: '띵', x: 530, y: 760, size: 110, fill: '#9CC4E4', rot: -0.05, shake: 6 },
];
const HX = 330, GY = 1380;
const rTalk = T => SUBS.some(s => s.v === 'R' && T >= s.t0 && T <= s.t1);
function stg(T, o = {}) { stageA('plain', T, 520 + camWalk(T, [[0.4, 11.0]], 60), Object.assign({ sunX: 560, sunY: 660, sunR: 1.3, wind: 0.08 }, o)); }
const flyI = (T, t0, t1, x0, y0, x1, y1, drawF) => { if (T < t0 || T > t1) return; const k = eio(seg(T, t0, t1)); ctx.save(); ctx.translate(lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 120); ctx.rotate(k * 2); drawF(); ctx.restore(); };
const prog = T => eio(seg(T, 0.3, 11.0));
function baseAt(T) { const p = prog(T); xBase(lerp(900, 980, p), lerp(905, 1340, p), lerp(0.2, 1.4, p), T); }
const RX0 = 700;
// 연구원이 문에서 나와 걸어오는 위치
const rPos = T => { const k = eio(seg(T, 10.8, 13.4)); return [lerp(790, RX0, k), 1380]; };
// ── A (0–5.4): 깃발을 향해 걷는다 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); baseAt(T);
  const wk = walkP(T, 3.6, 16, 12);
  let o = Object.assign({ eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], shades: 1, gloveR: true }, wk);
  if (T >= 2.6) Object.assign(o, { eyes: 'wide', mouth: 'big' });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 2.7, 4.0, 0.9, '!');
});
// ── B (5.4–13.0): 기지 발견 · 표지 · 사람 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); baseAt(T);
  const walking = T < 11.0, wk = walkP(T, 3.6, 16, 12);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], shades: 1, gloveR: true };
  if (walking) Object.assign(o, wk, { eyes: T < 8.3 ? 'wide' : 'normal', mouth: T < 8.3 ? 'o' : 'smile' });
  if (T >= 5.9 && T < 7.9) Object.assign(o, { armL: [-100, 100], armR: [100, 100] });
  if (T >= 11.0) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-100, 80], armR: [100, 80] });
  HA(T, HX, GY, o);
  if (T >= 10.8) { const [rx, ry] = rPos(T); xResearcher(rx, ry, 1.4, T, { flip: -1, wave: T < 13.4 }); }
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 5.9, 7.2, 0.9, '!'); exclaim(HX, 740, T, 11.0, 12.4, 1.0, '!!');
  inset(790, 700, 420, 260, T, 8.3, 10.6, (w2, h2) => distFlagDia(w2, h2, T, seg(T, 8.4, 10.2)), '#DFF0FB');
});
// ── C (13.0–22.4): 인사 · 도움 요청 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); baseAt(T);
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [100 + Math.sin(T * 9) * 10, 60], shades: 1, gloveR: true };
  if (T >= 15.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [8, 8] });
  if (T >= 17.8 && T < 19.8) Object.assign(o, { eyes: 'happy', mouth: 'big' });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'smile' });
  HA(T, HX, GY, o);
  xResearcher(RX0, 1380, 1.4, T, { flip: -1, talk: rTalk(T), eyes: T >= 15.6 && T < 17.8 ? 'wide' : 'normal', wave: T < 15.6 });
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 13.4, 14.6, 0.9, '!');
  inset(790, 700, 420, 420, T, 20.0, 22.3, (w2, h2) => infoDia(w2, h2, T, seg(T, 20.1, 22.0)), '#EAF5FD');
});
// ── D (22.4–31.0): 안으로 · 선글라스 · 충전 100% ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); baseAt(T);
  const shadesOff = T >= 25.3;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], shades: shadesOff ? 0 : 1, gloveR: true };
  if (T >= 25.0 && T < 25.8) Object.assign(o, { armR: [lerp(30, 140, eio(seg(T, 25.0, 25.5))), 120] });
  if (T >= 27.4 && T < 29.6) Object.assign(o, { eyes: 'normal', mouth: 'o', holdR: xBattHold, armR: [100, 110] });
  if (T >= 29.6) Object.assign(o, { eyes: 'wide', mouth: 'big', holdR: xBattFullHold, armR: [100, 110], armL: [-100, 100], tilt: Math.sin(T * 12) * 3 });
  xResearcher(RX0, 1380, 1.4, T, { flip: -1, talk: rTalk(T), mug: false });
  HA(T, HX, GY, o);
  flyI(T, 25.3, 26.2, HX + 70, GY - 460, HX + 300, GY - 100, () => shadesProp(0.9));
  if (T >= 29.7 && T < 30.7) sparkleBurst(HX + 120, GY - 250, T, 29.7, 8);
  camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 29.7, 30.9, 1.0, '!!');
});
// ── E (31.0–40.0): 따뜻한 물 · 천천히 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); baseAt(T);
  const sip = T >= 36.8 && T < 39.4;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [100, 110], holdR: xTumblerHold(T, 0.9, -0.1), gloveR: true, cheeks: 0.3 };
  if (sip) { const k = eio(seg(T, 37.0, 37.7)), k2 = 1 - eio(seg(T, 38.9, 39.4)); Object.assign(o, { holdR: xTumblerHold(T, 0.9, -0.1 - 0.9 * k * k2), armR: [lerp(40, 110, k * k2), lerp(70, 140, k * k2)], eyes: 'closed', mouth: 'sip', cheeks: 0.5 }); }
  HA(T, HX, GY, o);
  xResearcher(RX0, 1380, 1.4, T, { flip: -1, talk: rTalk(T), mug: T < 36.6 });
  camEnd(); vignette(0.5);
  inset(790, 700, 420, 420, T, 33.8, 36.3, (w2, h2) => sipDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 어디서 오셨어요? → 회사요 → 야근 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); baseAt(T);
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], gloveR: true };
  if (T >= 42.8 && T < 44.8) Object.assign(o, { eyes: 'dot', mouth: 'flat' });
  if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'normal', mouth: 'wobble', sweat: 1, tilt: 2 });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'flat', look: [0.5, 0.7], tilt: 4, sweat: 1, shiver: 0 });
  HA(T, HX, GY, o);
  xResearcher(RX0, 1380, 1.4, T, { flip: -1, talk: rTalk(T), eyes: T >= 44.8 ? 'wide' : 'normal', worry: T >= 44.8 });
  camEnd(); vignette(0.55);
  exclaim(HX, 740, T, 42.8, 44.0, 0.9, '…');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); baseAt(T);
  HA(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, gloveR: true });
  xResearcher(RX0, 1380, 1.4, T, { flip: -1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 780, sunY: 700, sunR: 1.7, wind: 0.08 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1, gloveR: true });
  camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
