'use strict';
// ───────── 사막 DAY 5 (통산 44일째) · 거울 신호 ─────────
const CARDV = ['하나, 거울로 햇빛을 반사해요', '둘, 세 번 짧게 계속 반복해요', '셋, 날개를 흔들면 확인된 거예요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[소리]]?', size: 100, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '하늘에서 [[소리]]가…!', size: 70, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[비행기]]다!', size: 98, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '구조 신호는\n[[거울]]이 멀리 가요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[손거울]]! 있어!', size: 74, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[햇빛]]을 반사하자!', size: 66, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[못 봤나]]…?', size: 84, v: 'HC' },
  { t0: 17.8, t1: 19.6, txt: '다시 [[겨냥]]!', size: 82, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '[[세 번]] 짧게,\n[[계속]] 반복해요', size: 58, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[하나]], [[둘]], [[셋]]!', size: 76, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[깜빡]]깜빡!', size: 84, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '제발… [[봐줘]]!', size: 76, v: 'HC' }, { t0: 29.6, t1: 31.0, txt: '[[어]]?!', size: 110, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[날개]]를 흔든다!', size: 72, v: 'HS' }, { t0: 33.8, t1: 36.2, txt: '날개를 [[흔들면]]\n[[알았다]]는 뜻이에요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[봤다]]! [[봤어]]!', size: 82, v: 'HS' },
  { t0: 40.4, t1: 42.4, txt: '[[살았다]]…!', size: 90, v: 'HS' }, { t0: 42.8, t1: 44.4, txt: '이제 [[집]]에…', size: 84, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '신호는 [[끝까지]]\n멈추지 마세요', size: 54, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[어]]? [[먼지구름]]?!', size: 68, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '우우웅', x: 760, y: 700, size: 88, fill: '#DDEBFF', rot: -0.05 },
  { t0: 6.0, t1: 7.4, txt: '휘익', x: 640, y: 820, size: 90, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 13.5, t1: 14.8, txt: '반짝', x: 780, y: 860, size: 96, fill: '#FFF08A', rot: -0.05, shake: 5 },
  { t0: 15.7, t1: 17.0, txt: '풀썩', x: 380, y: 1210, size: 86, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 22.9, t1: 24.2, txt: '반짝', x: 780, y: 880, size: 100, fill: '#FFF08A', rot: 0.05, shake: 6 },
  { t0: 25.1, t1: 26.4, txt: '반짝', x: 800, y: 780, size: 90, fill: '#FFF08A', rot: -0.05, shake: 5 },
  { t0: 29.7, t1: 30.9, txt: '우우웅', x: 700, y: 760, size: 92, fill: '#DDEBFF', rot: 0.04 },
  { t0: 36.8, t1: 38.2, txt: '쿵', x: 480, y: 1250, size: 100, fill: '#FFE3A0', rot: -0.05, shake: 8 },
  { t0: 47.6, t1: 48.8, txt: '헉', x: 430, y: 860, size: 100, fill: '#FFFFFF', rot: 0.05, shake: 6 },
];
const HX = 420, GY = 1400, CAM0 = 520;
function stg(T, o = {}, cx = CAM0) { stageD('day', T, cx, Object.assign({ sunX: 300, sunY: 640 - 140 * seg(T, 0, 30), sunR: 1.1, dusk: 0.5 * (1 - seg(T, 0, 12)), heat: 0.3 + 0.7 * seg(T, 0, 20) }, o)); }
const HNd = (T, x, f, o, s = 1.1) => HD(T, x, f, o, s);
// 반사 빛줄기의 시작점(거울 위치) — 오른손을 들었을 때
const MX = HX + 222, MY = 985;
function plane(T) { const p = planeAt(T); if (T < 2.3 || T > 48.5) return p; dPlane(p.x, p.y, p.s, p.fx, wingRoll(T), T); return p; }
function signal(T, ts, tgt) { const a = ts.reduce((m, t0) => Math.max(m, flashOn(T, [t0])), 0); if (a > 0) dBeam(MX, MY, tgt.x, tgt.y, a, 12); return a; }
// ── A (0–5.4): 하늘의 소리 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const p = plane(T);
  HNd(T, HX, GY, { eyes: T < 1.0 ? 'tired' : 'wide', mouth: T < 1.0 ? 'flat' : 'o', open: 0.8, antStiff: 1, look: [0.8, -1], tilt: -3, armL: [-8, -8], armR: [8, 8] });
  camEnd(); vignette(0.45); exclaim(HX, 740, T, 0.9, 2.2, 0.9, '?'); exclaim(HX, 740, T, 3.0, 4.4, 0.9, '!');
});
// ── B (5.4–13.0): 비행기다! · 거울 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const p = plane(T); const jump = T >= 5.9 && T < 7.9 ? Math.abs(Math.sin((T - 5.9) * 7)) * 24 : 0, pick = T >= 11.0;
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [0.8, -1], armL: [-120, 40], armR: [120, 40] };
  if (T >= 8.3) Object.assign(o, { eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8] });
  if (pick) Object.assign(o, { eyes: 'sparkle', mouth: 'big', look: [0.9, -0.4], armR: [100, 100], holdR: mirrorHold(T, 0, -0.2) });
  HNd(T, HX, GY - jump, o); camEnd(); vignette(0.45);
  inset(790, 700, 420, 260, T, 8.3, 10.6, (w2, h2) => reflectDia(w2, h2, T, seg(T, 8.4, 10.3)), '#CFEAFF');
  exclaim(HX, 740, T, 5.9, 7.2, 1.0, '!!'); if (pick && T < 12.9) sparkleBurst(MX + 10, MY - 20, T, 11.0, 8);
});
// ── C (13.0–22.4): 반사 · 못 봤나 · 다시 겨냥 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const p = plane(T); const missed = T >= 15.6 && T < 17.8;
  let o = { eyes: missed ? 'tired' : 'determined', mouth: missed ? 'wobble' : 'smile', open: 0.8, antStiff: missed ? 0 : 1, look: [0.9, -0.5], armR: [100, 100], armL: [-8, -8], holdR: mirrorHold(T, 0, -0.2) };
  if (missed) Object.assign(o, { armR: [40, 70], look: [0.6, 0.3], antDroop: 1, holdR: mirrorHold(T, 0, 0.4) });
  const aimed = !missed ? 1 : 0; signal(T, [14.0, 14.5, 15.0, 18.4, 18.9, 19.4, 19.9], p);
  HNd(T, HX, GY, o); camEnd(); vignette(0.45);
  inset(790, 700, 420, 260, T, 20.0, 22.3, (w2, h2) => patternDia(w2, h2, T, seg(T, 20.1, 22.0)), '#0F1B3D');
  exclaim(HX, 740, T, 13.5, 14.7, 0.9, '!'); if (T >= 17.8 && T < 18.4) exclaim(HX, 740, T, 17.8, 18.4, 0.9, '!');
});
// ── D (22.4–31.0): 세 번 짧게 반복 → 비행기가 돈다 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); const p = plane(T);
  const looks = T >= 29.6;
  let o = { eyes: looks ? 'sparkle' : 'determined', mouth: looks ? 'big' : 'smile', open: 0.8, antStiff: 1, look: [0.9, -0.6], armR: [100, 100], armL: [-8, -8], holdR: mirrorHold(T, 0, -0.2) };
  if (T >= 27.4 && T < 29.4) Object.assign(o, { mouth: 'wobble', eyes: 'wide' });
  if (looks) Object.assign(o, { armL: [-120, 40], armR: [120, 40], holdR: undefined });
  signal(T, [22.9, 23.4, 23.9, 25.2, 25.7, 26.2, 27.6, 28.1, 28.6], p);
  HNd(T, HX, GY, o); camEnd(); vignette(0.45); exclaim(HX, 740, T, 29.7, 30.9, 1.0, '!!');
  if (looks && T < 30.8) sparkleBurst(HX + 150, 1000, T, 29.6, 8);
});
// ── E (31.0–40.0): 날개를 흔든다 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); const p = plane(T); const jump = T >= 36.6 && T < 39.0 ? Math.abs(Math.sin((T - 36.6) * 6)) * 30 : 0;
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, -1], armL: [-8, -8], armR: [8, 8] };
  if (T >= 31.4 && T < 36.4) Object.assign(o, { armR: [150, 30], armL: [-8, -8] });
  if (T >= 36.6) Object.assign(o, { eyes: 'happy', armL: [-130, 40], armR: [130, 40] });
  HNd(T, HX, GY - jump, o); camEnd(); vignette(0.4);
  inset(860, 735, 400, 330, T, 33.8, 36.3, (w2, h2) => wingDia(w2, h2, T, seg(T, 34.0, 36.0)), '#DDF0FF');
  if (T >= 36.6 && T < 38.0) sparkleBurst(HX + 40, 760, T, 36.6, 8);
});
// ── F (40.0–50.5): 비행기가 떠난다 · 먼지구름 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); const p = plane(T); const k = eio(seg(T, 46.6, 49.2));
  if (T >= 46.4) dDustCloud(900, DHZ + 4, 1.45, T, k);
  const hasCloud = T >= 47.4;
  let o = { eyes: hasCloud ? 'wide' : (T >= 42.8 ? 'happy' : 'sparkle'), mouth: hasCloud ? 'o' : (T >= 42.8 ? 'smile' : 'big'), open: 0.8, antStiff: 1, look: hasCloud ? [1, 0] : [0.9, -0.8], armL: [-8, -8], armR: [8, 8] };
  if (T < 42.4) Object.assign(o, { armL: [-130, 40], armR: [130, 40] });
  HNd(T, HX, GY, o); camEnd(); vignette(0.45); exclaim(HX, 740, T, 47.5, 48.9, 1.0, '!');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { sunY: 500 }); HNd(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, armL: [-8, -8], armR: [8, 8] });
  dDustCloud(900, DHZ + 4, 1.45, T, 1); camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 300, sunY: 500, sunR: 1.1, heat: 0.8 }); dDustCloud(1160, DHZ + 4, 1.5, T, 1);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1);
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
