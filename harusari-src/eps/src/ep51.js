'use strict';
// ───────── 사막 DAY 12 (통산 51일째) · 시즌 피날레: 구조대를 만났다 ─────────
const CARDV = ['하나, 두 팔을 크게 흔들어요', '둘, 구조대를 기다리며 자리를 지켜요', '셋, 구조된 뒤에도 천천히 쉬어요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[밤새]] 깜빡였는데…', size: 74, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '…아무도 [[안 오네]].', size: 78, v: 'HC' },
  { t0: 5.9, t1: 7.9, txt: '[[어?]] 이 소리는?!', size: 80, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '구조대가 보이면\n[[두 팔]]을 크게 흔들어요', size: 50, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[헬기]]다!!', size: 104, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[여기예요]]!!', size: 96, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '[[여기요]], 여기요!', size: 82, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[손거울]]도 반짝!', size: 76, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '구조대가 올 때까지\n[[자리]]를 지켜요', size: 50, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[착륙]]한다!', size: 96, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[가만히]] 있자…', size: 82, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[괜찮으세요]]?!', size: 82, v: 'R' }, { t0: 29.6, t1: 31.0, txt: '[[살았다]]!!', size: 104, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[물]]부터 드세요.', size: 78, v: 'R' }, { t0: 33.8, t1: 36.2, txt: '구조된 뒤에도\n[[천천히]] 쉬어요', size: 54, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[꿀꺽]]… 살겠다!', size: 84, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[며칠]]이나 계셨어요?', size: 68, v: 'R' }, { t0: 42.8, t1: 44.4, txt: '[[한 달]] 넘게요.', size: 82, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '[[한 달]]이나요?!\n대단하세요!', size: 62, v: 'R' }, { t0: 47.4, t1: 50.3, txt: '…[[야근]]보단 짧아요.', size: 72, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 5.6, t1: 7.2, txt: '두두두', x: 760, y: 780, size: 96, fill: '#DDEBFF', rot: 0.05, shake: 5 },
  { t0: 18.0, t1: 19.2, txt: '반짝', x: 150, y: 860, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 23.0, t1: 24.6, txt: '휘이잉', x: 520, y: 760, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 29.7, t1: 30.9, txt: '탁탁', x: 760, y: 780, size: 90, fill: '#BFFFC8', rot: 0.05, shake: 6 },
  { t0: 36.8, t1: 38.4, txt: '꿀꺽', x: 330, y: 790, size: 90, fill: '#BFE3FF', rot: -0.05, shake: 4 },
  { t0: 47.6, t1: 48.8, txt: '띵', x: 560, y: 770, size: 110, fill: '#9CC4E4', rot: -0.05, shake: 6 },
];
const GY = 1400, HX = 330, HLX = 770, RX = 590;
const rTalk = T => SUBS.some(s => s.v === 'R' && T >= s.t0 && T <= s.t1);
const nOf = T => night(T);
function stg(T, o = {}) { stageD('day', T, 300, Object.assign({ night: nOf(T), dusk: kf(T, EP.dusk), sunX: 230, sunY: lerp(930, 600, eio(seg(T, 0, 30))), sunR: 1.2, heat: 0, wind: 0.25 }, o)); }
const HN = (T, x, f, o, s = 1.1) => nc(T, () => HD(T, x, f, o, s));
const HNc = (T, x, f, sy, o) => nc(T, () => HDc(T, x, f, sy, o));
function sosLetters(T) { dSOS(540, 1900, 1.2, 1, T); }
function heliPos(T) {
  if (T < 11.0) return null;
  const a = eio(seg(T, 11.0, 13.2)), b = eio(seg(T, 13.0, 19.0)), c = eio(seg(T, 22.4, 26.0));
  let x = lerp(1500, 740, a), y = lerp(760, 700, b), s = lerp(0.4, 0.9, b);
  y = y + Math.sin(T * 2.2) * 6 * (1 - c);
  x = lerp(x, HLX, c); s = lerp(s, 1.1, c); y = lerp(y, 1400 - 88 * 1.1, c);
  return { x, y, s };
}
function heli(T) { const h = heliPos(T); if (!h) return null; dHeli(h.x, h.y, h.s, T, { flip: -1, tilt: T < 13 ? -0.08 : 0 }); return h; }
function wash(T) { const h = heliPos(T); if (!h) return; const a = T < 22.4 ? 0.25 * seg(T, 13, 18) : (T < 40 ? 1 : 1 - seg(T, 48, 50)); rotorWash(h.x, 1420, T, a, 760); }
const bottleHold = a => { ctx.save(); ctx.translate(0, -34); ctx.rotate(0.15); rrect(-16, -48, 32, 90, 12); fs('#6EC6F0', 5); rrect(-12, -62, 24, 20, 6); fs('#FFFFFF', 4); ctx.restore(); };
// ── A (0–5.4): 밤샘 후 새벽 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); sosLetters(T);
  const o = { eyes: T < 2.6 ? 'tired' : 'normal', mouth: 'wobble', open: 0.8, antStiff: T < 2.6 ? 0.2 : 0.7, antDroop: T < 2.6 ? 1 : 0, look: [1, -0.1], armL: [-8, -8], armR: [8, 8], shiver: 0.3 };
  HNc(T, HX, 1426, 0.92, o); camEnd(); vignette(0.4);
});
// ── B (5.4–13.0): 이 소리는? · 헬기 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); sosLetters(T); wash(T);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, -0.4], armL: [-8, -8], armR: [8, 8] };
  if (T >= 8.3) Object.assign(o, { eyes: 'normal', mouth: 'smile', look: [1, -0.2] });
  if (T >= 11.0) Object.assign(o, { eyes: 'sparkle', mouth: 'big', look: [1, -0.6] });
  HN(T, HX, GY, o); heli(T); camEnd(); vignette(0.35);
  inset(330, 700, 420, 300, T, 8.3, 10.6, (w2, h2) => waveDia(w2, h2, T, seg(T, 8.4, 10.4)), '#FFF4DC');
  exclaim(HX, 740, T, 6.0, 7.4, 1.0, '!');
});
// ── C (13.0–22.4): 두 팔 · 손거울 · 자리 지키기 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); sosLetters(T); wash(T); const mir = T >= 17.8 && T < 20.0;
  let o = { eyes: 'determined', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, -0.6], armL: [-150 - Math.sin(T * 9) * 16, 30], armR: [150 + Math.sin(T * 9 + 1) * 16, 30] };
  if (mir) Object.assign(o, { armL: [-8, -8], armR: [125 + Math.sin(T * 12) * 8, 30], holdR: mirrorHold(T, 0, -0.2), eyes: 'sparkle' });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8], holdR: undefined, look: [0.8, -0.5] });
  HN(T, HX, GY, o); const h = heli(T); camEnd(); vignette(0.3);
  if (mir && h) { const k = 0.5 + 0.5 * Math.sin(T * 14); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = `rgba(255,250,200,${0.25 + 0.4 * k})`; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(HX + 170, 940); ctx.lineTo(h.x - 100, h.y + 30); ctx.stroke(); ell(HX + 170, 940, 30 + 14 * k, 30 + 14 * k); ctx.fillStyle = `rgba(255,252,220,${0.5 + 0.4 * k})`; ctx.fill(); ctx.restore(); }
  inset(330, 640, 420, 300, T, 20.0, 22.3, (w2, h2) => stayDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
});
// ── D (22.4–31.0): 착륙 · 구조대원 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); sosLetters(T); const shield = T >= 23.4 && T < 27.2, rx = lerp(HLX - 20, RX, eio(seg(T, 25.6, 27.4))), walkR = T >= 25.6 && T < 27.4;
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, -0.3], armL: [-8, -8], armR: [8, 8] };
  if (shield) Object.assign(o, { eyes: 'squint', mouth: 'flat', armL: [-110, 110], armR: [110, 110], lean: -6, look: [0.8, 0] });
  if (T >= 27.4) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-8, -8], armR: [8, 8], lean: 0 });
  if (T >= 29.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], cheeks: 0.4 });
  const jump = T >= 29.6 ? Math.abs(Math.sin((T - 29.6) * 6)) * 28 : 0;
  HN(T, HX, GY - jump, o); heli(T); wash(T);
  if (T >= 25.6) dRanger(rx, GY, 1.35, T, { flip: -1, talk: rTalk(T), eyes: T >= 27.4 ? 'wide' : 'normal', walk: walkR ? { legL: Math.sin(T * 9) * 30, legR: -Math.sin(T * 9) * 30 } : undefined, armL: 0.12, armR: -0.12 });
  camEnd(); vignette(0.3); if (T >= 29.6 && T < 30.9) sparkleBurst(HX, 1000, T, 29.7, 12);
});
// ── E (31.0–40.0): 물부터 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); sosLetters(T); const sip = T >= 36.6 && T < 38.8;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [100, 110], holdR: tumblerHoldD(T, 0, -0.1), cheeks: 0.3 };
  if (T >= 36.6) { const k = eio(seg(T, 36.6, 37.1)) * (1 - eio(seg(T, 38.2, 38.8))); Object.assign(o, { holdR: tumblerHoldD(T, 0, -0.1 - 1.9 * k), armR: [lerp(100, 120, k), lerp(110, 150, k)], eyes: 'closed', mouth: 'o', tilt: -8 * k }); }
  if (T >= 38.8) Object.assign(o, { eyes: 'happy', mouth: 'big', holdR: tumblerHoldD(T, 0, -0.1), tilt: 0 });
  HN(T, HX, GY, o); heli(T); wash(T);
  dRanger(RX, GY, 1.35, T, { flip: -1, talk: rTalk(T), eyes: 'normal', armL: T < 33.4 ? 0.6 : 0.12, armR: -0.12, holdL: T < 33.4 ? bottleHold : undefined });
  camEnd(); vignette(0.3);
  inset(750, 690, 560, 300, T, 33.8, 36.3, (w2, h2) => restDia(w2, h2, T, seg(T, 33.9, 36.1)), '#FFF4DC');
});
// ── F (40.0–50.5): 며칠이나 계셨어요? ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); sosLetters(T);
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8], holdR: tumblerHoldD(T, 0, -0.1), armR: [100, 110] };
  if (T >= 47.4) Object.assign(o, { eyes: 'tired', mouth: 'smirk', look: [0.6, 0.3] });
  HN(T, HX, GY, o); heli(T); wash(T);
  const sh = T >= 44.8;
  dRanger(RX, GY, 1.35, T, { flip: -1, talk: rTalk(T), eyes: (T >= 47.4 || sh) ? 'wide' : 'normal', armL: sh ? -0.5 : 0.12, armR: -0.12 });
  camEnd(); vignette(0.3); if (T >= 47.6 && T < 48.9) exclaim(RX, 640, T, 47.6, 48.9, 1.0, '!');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); sosLetters(T); HN(T, HX, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, armL: [-8, -8], armR: [8, 8], look: [1, 0] }); heli(T);
  dRanger(RX, GY, 1.35, T, { flip: -1, eyes: 'normal' });
  camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { night: 0, dusk: 0.05, sunX: 260, sunY: 560, sunR: 1.1, heat: 0 });
  const take = eio(seg(T, 56.6, 59.6)); dHeli(lerp(1000, 1500, take), lerp(520, 330, take), lerp(0.7, 0.34, take), T, { flip: -1 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1);
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
