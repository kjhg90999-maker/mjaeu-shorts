'use strict';
// ───────── 고조선 DAY 10 (통산 61일째) · 별로 방향 찾기 ─────────
const CARDV = ['하나, 북두칠성으로 북극성', '둘, 북극성은 늘 북쪽', '셋, 해 뜨는 쪽이 동쪽'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[길]]을 잃었네…', size: 84, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '[[어디]]가 북쪽이지?', size: 78, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[하늘]]을 보시오.', size: 76, v: 'E' }, { t0: 8.3, t1: 10.6, txt: '[[북두칠성]]으로\n북극성을 찾아요', size: 50, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[국자]] 모양 별이다!', size: 70, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[끝 두 별]]을 이어서…', size: 66, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[다섯 배]]만큼 가면!', size: 68, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[저기]]가 북극성!', size: 80, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '북극성은 [[늘 북쪽]]에\n있어요', size: 50, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[밤새]] 길을 알았네.', size: 70, v: 'HC' }, { t0: 25.0, t1: 27.0, txt: '[[아침]]이 밝아 와요!', size: 72, v: 'K' },
  { t0: 27.4, t1: 29.4, txt: '[[해]]가 뜨고 있어!', size: 76, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[동쪽]]이다!!', size: 100, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[해]] 뜨는 쪽이…', size: 80, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '해 뜨는 쪽이 [[동쪽]]\n아침엔 해로 찾아요', size: 48, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[왼쪽]]이 북쪽이구나!', size: 66, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[길]]을 아는구려.', size: 78, v: 'E' }, { t0: 42.8, t1: 44.4, txt: '[[별]]이 길잡이네!', size: 80, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '별과 해로 [[방향]]을\n찾을 수 있어요', size: 50, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[내비]]보다 정확하네.', size: 70, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '휘이잉', x: 760, y: 1060, size: 84, fill: '#BFD8FF', rot: -0.05 },
  { t0: 5.9, t1: 7.2, txt: '반짝', x: 930, y: 700, size: 92, fill: '#FFF08A', rot: 0.05, shake: 4 },
  { t0: 13.9, t1: 15.3, txt: '슥슥', x: 600, y: 1060, size: 76, fill: '#F5ECD2', rot: -0.05 },
  { t0: 17.9, t1: 19.3, txt: '반짝', x: 930, y: 640, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 29.7, t1: 30.9, txt: '반짝', x: 800, y: 760, size: 92, fill: '#FFE08A', rot: 0.05, shake: 4 },
  { t0: 42.9, t1: 44.3, txt: '반짝', x: 700, y: 760, size: 90, fill: '#FFF08A', rot: -0.05, shake: 4 },
];
const GY = 1430, HX = 330, KX = 640, EX = 860;
const tk = c => T => SUBS.some(s => s.v === c && T >= s.t0 && T <= s.t1), kTalk = tk('K'), eTalk = tk('E');
const nOf = T => kf(T, EP.night);
function stg(T, o = {}) { const n = nOf(T), p = (T - 24) / 7; stageG('village', T, 300, Object.assign({ night: n, dusk: kf(T, EP.dusk), moonX: 930, moonY: 420, sunX: 940, sunY: lerp(1000, 640, eio(clamp(p))), sunR: 1.2, smoke: 1 }, o)); }
function shade(T) { const n = nOf(T); if (n > 0.02) { ctx.save(); ctx.fillStyle = `rgba(8,14,52,${0.3 * n})`; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); } }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
function elder(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, hair: '#D8D8D8', beard: true, cloth: '#F3E7C8', talk: eTalk(T) }, o)); }
const DX = 760, DY = 815, DS = 0.78;
function dip(T, a, lines, ptr) { if (a > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gx = DX - 80 * DS, gy = DY - 120 * DS, g = ctx.createRadialGradient(gx, gy, 10, gx, gy, 300); g.addColorStop(0, `rgba(150,180,255,${0.22 * a})`); g.addColorStop(1, 'rgba(150,180,255,0)'); ctx.fillStyle = g; ctx.fillRect(gx - 300, gy - 300, 600, 600); ctx.restore(); } gDipper(DX, DY, DS, T, a, { lines, ptr }); }
const POINT = [135, 10];
// ── A (0–5.4): 길을 잃음 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); const lost = T >= 2.6, hx = lerp(100, HX + 80, eio(seg(T, 0.2, 2.2))), mv = T < 2.4;
  const o = Object.assign(mv ? walkP(T, 3.0, 12, 8) : {}, { eyes: lost ? 'wide' : 'tired', mouth: lost ? 'o' : 'wobble', open: 0.8, antStiff: lost ? 1 : 0.4, antDroop: lost ? 0 : 0.7, look: [Math.sin(T * 2) * 0.8, 0.1], shiver: 0.8 });
  if (!mv) Object.assign(o, { armL: [-8, -8], armR: lost ? [90, 100] : [8, 8], tilt: lost ? Math.sin(T * 3) * 4 : 0 });
  HD(T, hx, GY, o); shade(T); camEnd(); vignette(0.45); if (lost && T < 4.4) exclaim(hx, 760, T, 2.7, 4.4, 0.9, '?');
});
// ── B (5.4–13.0): 북두칠성 발견 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); dip(T, eio(seg(T, 6.0, 7.4)), eio(seg(T, 10.8, 12.6)) * 0.0 + (T >= 11 ? 1 : 0), 0);
  elder(T, EX, { armR: T >= 5.9 && T < 7.9 ? -2.5 : -0.12 });
  const sees = T >= 11.0, o = { eyes: sees ? 'sparkle' : 'normal', mouth: sees ? 'big' : 'smile', open: 0.8, antStiff: 1, look: [0.2, -0.9], armL: [-8, -8], armR: sees ? POINT : [8, 8], cheeks: sees ? 0.4 : 0, lean: -4 };
  HD(T, HX, GY, o); shade(T); camEnd(); vignette(0.45);
  inset(540, 700, 480, 340, T, 8.3, 10.6, (w2, h2) => dipperDia(w2, h2, T, seg(T, 8.4, 10.2)));
});
// ── C (13.0–22.4): 북극성 찾기 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const ptr = eio(seg(T, 15.6, 17.8)); dip(T, 1, 1, ptr);
  elder(T, EX, { armR: T >= 17.8 && T < 19.6 ? -2.5 : -0.12 });
  const write = T < 19.8; let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.2, -0.8], armL: [-8, -8], armR: write ? [100, 100] : POINT, holdR: write ? notebookHold : undefined };
  if (T >= 17.8) Object.assign(o, { eyes: 'sparkle', mouth: 'big', cheeks: 0.4 });
  HD(T, HX, GY, o); shade(T); camEnd(); vignette(0.45);
  inset(540, 700, 480, 340, T, 20.0, 22.3, (w2, h2) => northDia(w2, h2, T, seg(T, 20.1, 22.0)));
  if (T >= 18.0 && T < 19.2) sparkleBurst(830, 570, T, 18.0, 10);
});
// ── D (22.4–31.0): 새벽 · 해가 뜸 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); dip(T, 1 - seg(T, 24.5, 28.0), 1, 1); kid(T, KX + 40, { armR: T >= 25.0 && T < 27.0 ? -1.1 : -0.12 });
  const sun = T >= 27.4; let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [sun ? 1 : 0.2, sun ? -0.1 : -0.7], armL: [-8, -8], armR: sun ? [100, 80] : [8, 8] };
  if (T >= 29.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], cheeks: 0.4 });
  const jump = T >= 29.6 ? Math.abs(Math.sin((T - 29.6) * 6)) * 24 : 0;
  HD(T, HX, GY - jump, o); shade(T); camEnd(); vignette(0.35);
  if (T >= 29.7 && T < 30.9) sparkleBurst(HX, 1000, T, 29.7, 10);
});
// ── E (31.0–40.0): 해 뜨는 쪽은 동쪽 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); kid(T, KX + 40, { armR: -0.12 }); elder(T, EX, {});
  const east = T < 36.6; let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.1], armL: east ? [-8, -8] : [100, 100], armR: east ? [100, 80] : [-8, -8], tilt: 0 };
  if (T >= 36.6) Object.assign(o, { look: [-1, -0.1], eyes: 'sparkle', mouth: 'big', armL: [100, 100], armR: [8, 8], cheeks: 0.3 });
  HD(T, HX, GY, o); camEnd(); vignette(0.3);
  inset(540, 700, 480, 340, T, 33.8, 36.3, (w2, h2) => eastDia(w2, h2, T, seg(T, 33.9, 36.1)));
  if (T >= 36.6 && T < 39.0) { ctx.save(); ctx.globalAlpha = eio(seg(T, 36.6, 37.4)); txt('북', 130, 760, 64, '#E8574A', { stroke: OL }); txt('동', 940, 760, 64, '#E8912B', { stroke: OL }); ctx.restore(); }
});
// ── F (40.0–50.5): 방향을 알았다 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); kid(T, KX + 40, { armR: -0.12 }); elder(T, EX, { armR: T >= 40.4 && T < 42.4 ? -1.1 : -0.12 });
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.6, -0.4], armL: [-8, -8], armR: [8, 8] };
  if (T >= 42.8 && T < 44.4) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: POINT, cheeks: 0.4 });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [0.6, 0.2], armR: [8, 8] });
  HD(T, HX, GY, o); camEnd(); vignette(0.35);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); kid(T, KX + 40, {}); HD(T, HX, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1] });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { dusk: 0.3 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
