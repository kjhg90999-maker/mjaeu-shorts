'use strict';
// ───────── 고조선 DAY 1 (통산 52일째) · 낯선 곳에서 길 찾기 ─────────
const CARDV = ['하나, 멈추고 숨부터 골라요', '둘, 높은 곳에서 연기와 강을 찾아요', '셋, 강을 따라 걸어요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[여긴]] 또 어디야?!', size: 82, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '건물이 [[하나도]] 없어?!', size: 76, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '일단 [[진정]]하자…', size: 80, v: 'HC' }, { t0: 8.3, t1: 10.6, txt: '낯선 곳에선 먼저\n[[멈추고]] 숨을 골라요', size: 52, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '좋아, [[높은 곳]]부터!', size: 74, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[영차]], 영차!', size: 92, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[조금]]만 더…', size: 86, v: 'HC' },
  { t0: 17.8, t1: 19.6, txt: '[[도착]]했다!', size: 98, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '높은 곳에선\n[[연기]]와 [[강]]을 찾아요', size: 50, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '저기 [[연기]]다!', size: 90, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '그 옆엔 [[강]]이 있네!', size: 74, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[마을]]이 있나 봐!', size: 76, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[찾았다]]!!', size: 104, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[수첩]]에 지도부터!', size: 76, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '[[강]]을 따라 걸으면\n마을이 나와요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '좋아, [[강]] 따라 출발!', size: 70, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[해]]가 지고 있네?', size: 78, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[슬슬]] 추워지는데…', size: 70, v: 'HC' },
  { t0: 44.8, t1: 47.0, txt: '해가 지면 [[기온]]이\n뚝 떨어져요', size: 54, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[퇴근]] 시간, 지났는데.', size: 68, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.6, t1: 1.6, txt: '띵', x: 540, y: 300, size: 100, fill: '#FFE08A', rot: -0.05, shake: 5 },
  { t0: 3.0, t1: 4.4, txt: '살랑', x: 800, y: 760, size: 84, fill: '#CFF5B8', rot: 0.05 },
  { t0: 6.1, t1: 7.5, txt: '후우', x: 640, y: 1010, size: 90, fill: '#BFE9FF', rot: 0.05 },
  { t0: 13.5, t1: 14.9, txt: '터벅', x: 700, y: 1150, size: 80, fill: '#FFE3A0', rot: -0.05 },
  { t0: 17.9, t1: 19.1, txt: '반짝', x: 700, y: 840, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 29.7, t1: 30.9, txt: '반짝', x: 720, y: 800, size: 96, fill: '#FFF08A', rot: -0.05, shake: 5 },
  { t0: 31.7, t1: 33.1, txt: '슥슥', x: 700, y: 1010, size: 84, fill: '#D9F0C0', rot: 0.05, shake: 4 },
  { t0: 42.9, t1: 44.3, txt: '으슬으슬', x: 660, y: 850, size: 76, fill: '#BFD8FF', rot: -0.05, shake: 5 },
  { t0: 47.6, t1: 48.8, txt: '뎅뎅', x: 560, y: 760, size: 100, fill: '#FFC8E8', rot: -0.05, shake: 5 },
];
const GY = 1400, HX = 420;
const CW = T => camWalk(T, [[11.0, 17.6], [40.0, 48.0]], 60);
const hzOf = T => T < 30 ? lerp(GHZ, 1010, eio(seg(T, 13.0, 17.8))) : lerp(1010, 910, eio(seg(T, 40.0, 48.0)));
function stg(T, o = {}) { const hz = hzOf(T); stageG('village', T, 300 + CW(T), Object.assign({ hz, dusk: kf(T, EP.dusk), sunX: 780, sunY: hz - 340 + 260 * seg(T, 40, 50.5), sunR: 1.15, smoke: T >= 20 ? 1 : 0, river: T >= 20 ? [36, 34] : null }, o)); }
// ── A (0–5.4): 엘리베이터 문이 열리자 초록 들판 ──
defScene('A', 0, 5.4, (T, t) => {
  const z = 1 + 0.5 * eio(seg(t, 3.2, 5.3)), sh = shakeXY(T, 1.5);
  camBegin(z, 540, 835, 540, 835, 0, sh); xElevRoom(T, 1, '고조선', gojoDoor);
  HD(T, 540, 1370, { eyes: t < 2.4 ? 'wide' : 'normal', mouth: t < 2.4 ? 'o' : 'big', open: 0.8, antStiff: 1, look: [0.3, -0.15], armL: [-8, -8], armR: [8, 8] }, 1.2);
  camEnd(); vignette(0.45); exclaim(540, 700, T, 0.45, 1.9, 1.0, '!!');
});
// ── B (5.4–13.0): 심호흡 · STOP ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const br = T >= 5.9 && T < 8.3, k = br ? Math.sin(seg(T, 5.9, 8.0) * Math.PI) : 0, go = T >= 11.0, wk = walkP(T, 4.0, 16, 12);
  const base = { eyes: br ? 'closed' : (go ? 'sparkle' : 'normal'), mouth: br ? 'o' : (go ? 'big' : 'smile'), open: 0.8, antStiff: 1, look: [0.9, 0], armL: [-8 - 110 * k, -8 - 40 * k], armR: [8 + 110 * k, 8 + 40 * k] };
  HD(T, HX, GY - (go ? wk.bob * 0.4 : 0), Object.assign(base, go ? wk : {}, go ? { armR: [100, 96] } : {}));
  gFore(T, 300 + CW(T)); camEnd(); vignette(0.4);
  inset(760, 800, 470, 400, T, 8.3, 10.6, (w2, h2) => stopDia(w2, h2, T, seg(T, 8.4, 10.2)));
  exclaim(HX, 740, T, 11.0, 12.2, 0.9, '!');
});
// ── C (13.0–22.4): 언덕 오르기 → 도착 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const wk = walkP(T, 3.6, 14, 10), tired = T >= 15.6, arr = T >= 17.8, walking = T < 17.6;
  let o = Object.assign({ eyes: tired ? 'tired' : 'determined', mouth: tired ? 'wobble' : 'big', open: 0.7, sweat: tired ? 1 : 0.4, antStiff: tired ? 0.3 : 1, antDroop: tired ? 1 : 0, look: [0.9, -0.3], lean: tired ? 6 : 10 }, walking ? wk : { armL: [-8, -8], armR: [8, 8], lean: 0 });
  if (arr) Object.assign(o, { eyes: 'sparkle', mouth: 'big', antDroop: 0, antStiff: 1, sweat: 0.3, armL: [-140, 40], armR: [140, 40], look: [0.9, -0.2] });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [100, 96], look: [1, -0.2] });
  const jump = arr && T < 19.4 ? Math.abs(Math.sin((T - 17.8) * 6)) * 26 : 0;
  HD(T, HX, GY - jump - (walking ? wk.bob * 0.3 : 0), o); if (tired && walking) dSweat(HX - 60, 1180, T, 0.9, 4);
  gFore(T, 300 + CW(T)); camEnd(); vignette(0.35); if (T >= 17.9 && T < 19.2) sparkleBurst(HX, 1000, T, 17.9, 10);
  inset(770, 800, 470, 340, T, 20.0, 22.3, (w2, h2) => viewDia(w2, h2, T, seg(T, 20.1, 22.0)));
});
// ── D (22.4–31.0): 언덕 위에서 본 풍경 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); const wide = T < 24.6, ok = T >= 29.6;
  let o = { eyes: wide ? 'wide' : (T >= 27.4 ? 'happy' : 'normal'), mouth: wide ? 'o' : 'smile', open: 0.8, antStiff: 1, look: [1, -0.2], armL: [-8, -8], armR: [100, 96] };
  if (ok) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], cheeks: 0.4 });
  const jump = ok ? Math.abs(Math.sin((T - 29.6) * 6)) * 28 : 0;
  HD(T, HX, GY - jump, o); gFore(T, 300 + CW(T)); camEnd(); vignette(0.35);
  exclaim(HX, 740, T, 22.8, 24.0, 0.9, '!'); if (T >= 29.7 && T < 30.9) sparkleBurst(HX, 1000, T, 29.7, 12);
});
// ── E (31.0–40.0): 수첩에 지도 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); const write = T >= 31.4 && T < 36.2, go = T >= 36.6;
  let o = { eyes: write ? 'normal' : 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.7, 0.3], armL: [-8, -8], armR: [100, 120], holdR: write ? notebookHold : undefined };
  if (write) Object.assign(o, { look: [0.5, 0.5], armL: [-60 + Math.sin(T * 14) * 12, 100], tilt: -3 });
  if (go) Object.assign(o, { eyes: 'determined', mouth: 'big', armL: [-8, -8], armR: [140, 40], holdR: undefined, look: [1, -0.1] });
  HD(T, HX, GY, o); gFore(T, 300 + CW(T)); camEnd(); vignette(0.35);
  inset(770, 800, 470, 330, T, 33.8, 36.3, (w2, h2) => followDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 해 질 녘 강가로 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); const wk = walkP(T, 3.8, 15, 10), walking = T < 48.0, cold = T >= 42.8, bell = T >= 47.4;
  let o = Object.assign({ eyes: cold ? 'tired' : 'normal', mouth: cold ? 'wobble' : 'smile', open: 0.8, antStiff: 1, look: [1, 0.05], shiver: cold ? 0.4 : 0 }, walking ? wk : { armL: [-8, -8], armR: [8, 8] });
  if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'normal', mouth: 'flat' });
  if (bell) Object.assign(o, { eyes: 'dot', mouth: 'flat', look: [0.6, 0.3] });
  HD(T, HX, GY - (walking ? wk.bob * 0.4 : 0), o); gFore(T, 300 + CW(T)); camEnd(); vignette(0.45);
  exclaim(HX, 740, T, 40.4, 41.6, 0.9, '?');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.75 }); HD(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0] });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageG('village', T, 740, { hz: 910, dusk: 0.75, sunX: 780, sunY: 780, sunR: 1.1, smoke: 1, river: [36, 34] });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
