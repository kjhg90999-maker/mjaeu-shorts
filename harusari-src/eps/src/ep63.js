'use strict';
// ───────── 고조선 DAY 12 (통산 63일째, 시즌 5 피날레) · 봉화로 구조 신호 ─────────
const CARDV = ['하나, 신호는 세 번씩', '둘, 낮엔 연기 밤엔 불빛', '셋, 그 자리에서 기다려요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[봉수대]]에 오르시오.', size: 70, v: 'E' }, { t0: 2.6, t1: 5.2, txt: '[[신호]]를 보내면 되겠네!', size: 66, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[불]]을 크게 피워요!', size: 72, v: 'K' }, { t0: 8.3, t1: 10.6, txt: '구조 신호는\n[[세 번씩]] 보내요', size: 50, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[라이터]]로 불을 붙일게요!', size: 62, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[하나]], 불이 붙었다!', size: 72, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[둘]], 연기가 솟는다!', size: 72, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[셋]], 멀리서 보여요!', size: 72, v: 'K' }, { t0: 20.0, t1: 22.3, txt: '낮엔 [[연기]], 밤엔 [[불빛]]으로\n신호해요', size: 46, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[누가]] 봐 줄까?', size: 80, v: 'HC' }, { t0: 25.0, t1: 27.0, txt: '[[곧]] 올 것이오.', size: 80, v: 'E' },
  { t0: 27.4, t1: 29.4, txt: '[[기다려]] 보자!', size: 84, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[저기]] 좀 봐요!', size: 86, v: 'K' },
  { t0: 31.4, t1: 33.4, txt: '[[저게]] 뭐지?!', size: 96, v: 'HS' }, { t0: 33.8, t1: 36.2, txt: '신호를 보낸 뒤엔\n[[그 자리]]에서 기다려요', size: 48, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[침착]]하게 기다리자!', size: 70, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[잘 가시오]], 하루여.', size: 70, v: 'E' }, { t0: 42.8, t1: 44.4, txt: '[[또]] 만나요!', size: 90, v: 'K' },
  { t0: 44.8, t1: 47.0, txt: '신호는 [[세 번씩]]\n그 자리에서 기다려요', size: 48, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[퇴근]] 엘리베이터가 왔네.', size: 62, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '터벅터벅', x: 560, y: 1520, size: 70, fill: '#FFE3A0', rot: -0.04 },
  { t0: 11.1, t1: 12.4, txt: '딸깍', x: 560, y: 1000, size: 92, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 13.5, t1: 14.9, txt: '타닥', x: 520, y: 900, size: 90, fill: '#FFB07A', rot: -0.05, shake: 5 },
  { t0: 15.8, t1: 17.2, txt: '펑', x: 900, y: 800, size: 100, fill: '#FFD08A', rot: 0.05, shake: 7 },
  { t0: 18.0, t1: 19.4, txt: '휘이잉', x: 400, y: 900, size: 84, fill: '#E6F2FF', rot: -0.05 },
  { t0: 31.0, t1: 32.4, txt: '띵', x: 900, y: 900, size: 120, fill: '#FFF08A', rot: 0.05, shake: 6 },
  { t0: 32.0, t1: 33.3, txt: '반짝', x: 660, y: 900, size: 88, fill: '#FFF08A', rot: -0.05, shake: 4 },
  { t0: 42.9, t1: 44.3, txt: '와아', x: 600, y: 900, size: 88, fill: '#FFE08A', rot: 0.05, shake: 4 },
  { t0: 43.0, t1: 44.3, txt: '짝짝', x: 400, y: 1010, size: 76, fill: '#FFD08A', rot: -0.05, shake: 4 },
];
const GY = 1430, HX = 170, KX = 320, EX = 450, BX = 700, BY = 1240, BS = 0.95, DXE = 975;
const tk = c => T => SUBS.some(s => s.v === c && T >= s.t0 && T <= s.t1), kTalk = tk('K'), eTalk = tk('E');
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: kf(T, EP.dusk), sunX: 800, sunY: 520, sunR: 1.1, smoke: 1 }, o)); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
function elder(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, hair: '#D8D8D8', beard: true, cloth: '#F3E7C8', talk: eTalk(T) }, o)); }
const FT = [13.4, 15.6, 17.8];
function fires(T) { return FT.map(t => eio(seg(T, t, t + 0.8))); }
function smokes(T) { return FT.map(t => eio(seg(T, t + 0.4, t + 2.2))); }
function beacon(T, o = {}) { const f = o.f || fires(T), s = o.s || smokes(T); gBeacon(BX, BY, BS, T, { fire: f, smoke: s, col: '#DAD7CF' }); }
function elevator(T, t0, x = DXE) { if (T < t0) return; const k = eoBack(seg(T, t0, t0 + 0.5)), open = eio(seg(T, t0 + 0.2, t0 + 1.5)); gElevDoor(x, 1340, 0.68 * Math.max(0.01, k), T, open); }
// ── A (0–5.4): 봉수대로 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); beacon(T, { f: [0, 0, 0], s: [0, 0, 0] }); const hx = lerp(60, HX, eio(seg(T, 0.2, 2.2))), mv = T < 2.4;
  elder(T, EX + 20, { armR: T >= 0.45 && T < 2.3 ? -2.3 : -0.12 }); kid(T, KX + 20, {});
  const o = Object.assign(mv ? walkP(T, 4.0, 14, 8) : {}, { eyes: T >= 2.6 ? 'sparkle' : 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.2] });
  if (!mv) Object.assign(o, { armL: [-8, -8], armR: T >= 2.6 ? [135, 20] : [8, 8], cheeks: 0.3 });
  HD(T, hx, GY, o); camEnd(); vignette(0.35);
});
// ── B (5.4–13.0): 불 피우기 준비 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); beacon(T, { f: [0, 0, 0], s: [0, 0, 0] }); kid(T, KX + 20, { armR: T >= 5.9 && T < 7.9 ? -1.0 : -0.12 }); elder(T, EX + 20, {});
  const li = T >= 11.0; let o = { eyes: li ? 'determined' : 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.2], armL: [-8, -8], armR: li ? [100, 112] : [8, 8], holdR: li ? lighterHold : undefined };
  HD(T, HX, GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 8.3, 10.6, (w2, h2) => threeDia(w2, h2, T, seg(T, 8.4, 10.2)));
  if (li && T < 12.4) sparkleBurst(HX + 160, 1000, T, 11.1, 6);
});
// ── C (13.0–22.4): 불 셋, 연기 셋 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); beacon(T); kid(T, KX + 20, { armR: T >= 17.8 && T < 19.6 ? -1.0 : -0.12 }); elder(T, EX + 20, {});
  const li = T < 14.4; let o = { eyes: 'determined', mouth: 'big', open: 0.8, antStiff: 1, look: [1, -0.3], armL: [-8, -8], armR: li ? [100, 112] : [135, 20], holdR: li ? lighterHold : undefined, cheeks: 0.3 };
  if (T >= 15.6) Object.assign(o, { eyes: 'sparkle', armL: [-140, 40], armR: [140, 40] });
  const jump = T >= 15.6 && T < 19.8 ? Math.abs(Math.sin((T - 15.6) * 5)) * 16 : 0;
  HD(T, HX, GY - jump, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 20.0, 22.3, (w2, h2) => dayNightDia(w2, h2, T, seg(T, 20.1, 22.0)));
  for (let i = 0; i < 3; i++) if (T >= FT[i] && T < FT[i] + 1.0) sparkleBurst(BX + (i - 1) * 72, 880, T, FT[i], 6);
});
// ── D (22.4–31.0): 기다림 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); beacon(T); kid(T, KX + 20, { armR: T >= 29.6 ? -1.0 : -0.12 }); elder(T, EX + 20, { armR: T >= 25.0 && T < 27.0 ? -1.2 : -0.12 });
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.4], armL: [-8, -8], armR: [8, 8], lean: 3 };
  if (T >= 22.8 && T < 24.6) Object.assign(o, { armR: [110, 90], eyes: 'squint' });
  if (T >= 27.4) Object.assign(o, { eyes: 'determined', armR: [8, 8], armL: [100, 100] });
  HD(T, HX, GY, o); camEnd(); vignette(0.35);
  if (T >= 29.7) exclaim(KX + 20, 760, T, 29.7, 31.0, 0.9, '!');
});
// ── E (31.0–40.0): 엘리베이터 문 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); beacon(T); elevator(T, 31.0); kid(T, KX + 20, { armR: -1.0 }); elder(T, EX + 20, {});
  const so = T >= 31.4 && T < 33.4, wait = T >= 36.6;
  let o = { eyes: so ? 'wide' : 'normal', mouth: so ? 'o' : 'smile', open: 0.8, antStiff: 1, look: [1, -0.1], armL: [-8, -8], armR: so ? [100, 100] : [8, 8], shiver: so ? 0.5 : 0 };
  if (wait) Object.assign(o, { eyes: 'determined', mouth: 'smile', armL: [-8, -8], armR: [8, 8], shiver: 0 });
  HD(T, HX, GY, o); camEnd(); vignette(0.35);
  inset(540, 700, 480, 340, T, 33.8, 36.3, (w2, h2) => waitDia(w2, h2, T, seg(T, 33.9, 36.1)));
  if (T >= 31.0 && T < 32.0) { ctx.save(); ctx.globalAlpha = 0.5 * (1 - seg(T, 31.0, 32.0)); ctx.fillStyle = '#FFF8D0'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
});
// ── F (40.0–50.5): 작별 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); beacon(T); elevator(T, 0, DXE); kid(T, KX + 20, { armR: T >= 42.8 && T < 44.4 ? -2.4 : -0.12, armL: T >= 42.8 && T < 44.4 ? 2.4 : 0.12 }); elder(T, EX + 20, { armR: T >= 40.4 && T < 42.4 ? -1.1 : -0.12 });
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  let hx = HX;
  if (T >= 40.4 && T < 42.4) Object.assign(o, { armR: [150, 30] });
  if (T >= 42.8 && T < 44.4) Object.assign(o, { eyes: 'closed', lean: 20 });
  if (T >= 44.6) Object.assign(o, { eyes: 'normal' });
  if (T >= 47.4) { Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [1, 0.1] }); hx = lerp(HX, 780, eio(seg(T, 47.6, 50.3))); if (T < 50.2) Object.assign(o, walkP(T, 3.2, 12, 8)); }
  HD(T, hx, GY, o); camEnd(); vignette(0.35);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); beacon(T); elevator(T, 0, DXE); kid(T, KX + 20, {}); HD(T, 780, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1] });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T); beacon(T); elevator(T, 0, DXE); kid(T, KX + 20, {}); elder(T, EX + 20, {});
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 780, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
