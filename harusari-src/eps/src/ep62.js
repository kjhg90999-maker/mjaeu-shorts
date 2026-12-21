'use strict';
// ───────── 고조선 DAY 11 (통산 62일째) · 불어난 강 ─────────
const CARDV = ['하나, 불어난 강은 건너지 않아요', '둘, 높은 곳으로 피해요', '셋, 지팡이로 깊이 재요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[밤새]] 비가 내렸군.', size: 70, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '[[강]]이 엄청 불었어!', size: 76, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[건너]]가 봐요!', size: 84, v: 'K' }, { t0: 8.3, t1: 10.6, txt: '불어난 강은\n[[건너지 않아요]]', size: 50, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[위험]]해, 멈춰!', size: 84, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[높은 곳]]으로 가자!', size: 72, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[지퍼백]]에 짐을 넣고!', size: 66, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[이리]] 오시오!', size: 80, v: 'E' }, { t0: 20.0, t1: 22.3, txt: '물이 차오르면\n[[높은 곳]]으로 피해요', size: 48, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[물]]이 줄 때까지 기다리자.', size: 62, v: 'HC' }, { t0: 25.0, t1: 27.0, txt: '[[언제]]쯤 줄어요?', size: 76, v: 'K' },
  { t0: 27.4, t1: 29.4, txt: '[[조금]]씩 줄어드네!', size: 74, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[얕아졌다]]!!', size: 96, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[지팡이]]로 재 보자!', size: 74, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '얕은 곳에서 [[지팡이]]로\n깊이를 재요', size: 48, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[허리]] 아래만 건너요!', size: 66, v: 'K' },
  { t0: 40.4, t1: 42.4, txt: '[[무사]]히 건넜구려.', size: 76, v: 'E' }, { t0: 42.8, t1: 44.4, txt: '[[만세]]!', size: 100, v: 'K' },
  { t0: 44.8, t1: 47.0, txt: '물이 불면 [[기다리고]]\n안전을 지켜요', size: 48, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[출근]]길은 늘 험했지.', size: 68, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.3, txt: '콸콸', x: 780, y: 1010, size: 86, fill: '#E3C79A', rot: -0.05 },
  { t0: 2.7, t1: 3.9, txt: '우르릉', x: 560, y: 930, size: 84, fill: '#E7C894', rot: 0.05, shake: 6 },
  { t0: 6.0, t1: 7.5, txt: '쏴아', x: 800, y: 1000, size: 86, fill: '#E3C79A', rot: -0.05 },
  { t0: 13.9, t1: 15.2, txt: '터벅터벅', x: 600, y: 1520, size: 70, fill: '#FFE3A0', rot: -0.04 },
  { t0: 16.0, t1: 17.2, txt: '꾹', x: 500, y: 1000, size: 92, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 27.5, t1: 29.0, txt: '졸졸', x: 780, y: 900, size: 80, fill: '#CFE9FF', rot: 0.05 },
  { t0: 34.0, t1: 35.2, txt: '첨벙', x: 680, y: 1130, size: 84, fill: '#CFE9FF', rot: -0.05, shake: 5 },
  { t0: 42.9, t1: 44.3, txt: '와아', x: 700, y: 930, size: 84, fill: '#FFF08A', rot: 0.05, shake: 4 },
];
const GY = 1430, HX = 330, KX = 640, EX = 860;
const tk = c => T => SUBS.some(s => s.v === c && T >= s.t0 && T <= s.t1), kTalk = tk('K'), eTalk = tk('E');
function mixc(a, b, t) { return blH(a, b, t); }
// 강: lv 0 = 평소 / 1 = 최대 홍수  (y, h, 색)
function stg(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: 0, sunX: 780, sunY: 560, sunR: 1.0, smoke: 1 }, o)); }
function flood(T, lv, o = {}) { const y = o.y == null ? 1010 : o.y, h = (o.h || 300) * (0.45 + 0.55 * lv); gRiver(T, y, h, 60, { c0: mixc('#8ED2F0', '#C9A26B', lv), c1: mixc('#4C9FD6', '#9C7440', lv) }); if (lv > 0.5 && !o.noDeb) gDebris(T, y + 20, clamp((lv - 0.5) * 3)); }
function kid(T, x, o = {}) { gVillager(x, GY, 1.05, T, Object.assign({ kind: 'kid', flip: -1, talk: kTalk(T) }, o)); }
function elder(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, hair: '#D8D8D8', beard: true, cloth: '#F3E7C8', talk: eTalk(T) }, o)); }
const staffHold = a => { ctx.save(); ctx.rotate(0.1); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 150); ctx.lineTo(0, -250); ctx.lineWidth = 17; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#B07A45'; ctx.stroke(); ctx.restore(); };
function rain(T, a) { if (a > 0.01) gRainFx(T, a, 0.2); }
// ── A (0–5.4): 불어난 강 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); flood(T, 1, { y: 1050, h: 320 }); const see = T >= 2.6, hx = lerp(80, HX + 40, eio(seg(T, 0.2, 2.2))), mv = T < 2.4;
  const o = Object.assign(mv ? walkP(T, 4.0, 14, 8) : {}, { eyes: see ? 'wide' : 'normal', mouth: see ? 'o' : 'flat', open: 0.8, antStiff: 1, look: [1, 0.3] });
  if (!mv) Object.assign(o, { armL: [-8, -8], armR: see ? [100, 96] : [8, 8], tilt: see ? Math.sin(T * 12) * 2 : 0 });
  HD(T, hx, GY, o); rain(T, 0.25 * (1 - seg(T, 2, 5))); camEnd(); vignette(0.4); if (see && T < 4.4) exclaim(hx, 760, T, 2.7, 4.4, 0.9, '!');
});
// ── B (5.4–13.0): 건너가자는 아이를 말림 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); flood(T, 1, { y: 1050, h: 320 });
  const kk = T < 11.0 ? lerp(1300, KX + 220, eio(seg(T, 5.4, 6.9))) : lerp(KX + 220, KX - 80, eio(seg(T, 11.2, 12.6)));
  kid(T, kk, T < 6.9 ? { walk: { legL: Math.sin(T * 12) * 32, legR: -Math.sin(T * 12) * 32 } } : { armR: T >= 5.9 && T < 7.9 ? -1.0 : -0.12, flip: T < 11.1 ? -1 : -1 });
  const stop = T >= 11.0, o = { eyes: stop ? 'wide' : 'normal', mouth: stop ? 'big' : 'flat', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: stop ? [100, 100] : [8, 8] };
  if (stop) Object.assign(o, { armL: [100, 100] });
  HD(T, HX + 20, GY, o); camEnd(); vignette(0.4);
  inset(540, 700, 480, 340, T, 8.3, 10.6, (w2, h2) => floodDia(w2, h2, T, seg(T, 8.4, 10.2)));
  if (stop && T < 12.4) exclaim(HX + 20, 760, T, 11.1, 12.4, 0.9, '!');
});
// ── C (13.0–22.4): 짐 싸기 · 높은 곳으로 ──
defScene('C', 13.0, 22.4, (T, t) => {
  const lv = lerp(1, 1, 0), up = eio(seg(T, 17.8, 21.0)), ry = lerp(1050, 880, up);
  stg(T, { camX: 300 }); flood(T, 1, { y: ry, h: lerp(320, 260, up) });
  const zip = T < 17.4; kid(T, KX + 60, { armR: T >= 17.8 ? -1.0 : -0.12 }); elder(T, EX + 40, { armR: T >= 17.8 && T < 19.6 ? -2.4 : -0.12 });
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [100, 112], holdR: zip && T >= 13.8 ? zipHold : undefined };
  if (T >= 15.6) Object.assign(o, { eyes: 'normal', armR: [100, 100], holdR: zipHold });
  if (T >= 17.8) Object.assign(o, { eyes: 'happy', armR: [8, 8], holdR: undefined });
  HD(T, HX + 20, GY, o); camEnd(); vignette(0.4);
  inset(540, 700, 480, 340, T, 20.0, 22.3, (w2, h2) => highDia(w2, h2, T, seg(T, 20.1, 22.0)));
});
// ── D (22.4–31.0): 높은 곳에서 기다림 · 물이 줄어듦 ──
defScene('D', 22.4, 31.0, (T, t) => {
  const lv = 1 - 0.78 * eio(seg(T, 24.0, 30.0)); stg(T); flood(T, lv, { y: 940, h: 220 });
  kid(T, KX + 60, { armR: T >= 25.0 && T < 27.0 ? -1.0 : -0.12 }); elder(T, EX + 40, {});
  const done = T >= 29.6; let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.4], armL: [-8, -8], armR: T >= 27.4 ? [100, 90] : [8, 8], lean: 4 };
  if (done) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], cheeks: 0.4, lean: 0 });
  const jump = done ? Math.abs(Math.sin((T - 29.6) * 6)) * 24 : 0; HD(T, HX + 20, GY - jump, o); camEnd(); vignette(0.35);
  if (T >= 29.7 && T < 30.9) sparkleBurst(HX + 20, 1000, T, 29.7, 10);
});
// ── E (31.0–40.0): 지팡이로 깊이 재기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); flood(T, 0.22, { y: 1190, h: 240, noDeb: true });
  kid(T, KX - 160, { armR: T >= 36.6 && T < 39.0 ? -1.0 : -0.12 }); elder(T, KX + 10, {});
  const hx = 640 + Math.sin(T * 3) * 0; let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.6, 0.4], armL: [-8, -8], armR: [100, 100], holdR: staffHold };
  HD(T, 840, 1290, o);
  // 허리 아래 물 + 물결
  ctx.save(); ctx.beginPath(); ctx.ellipse(840, 1262, 130, 56, 0, 0, Math.PI * 2); ctx.clip(); ctx.globalAlpha = 0.7; const wg = ctx.createLinearGradient(0, 1206, 0, 1318); wg.addColorStop(0, '#B7D8EA'); wg.addColorStop(1, '#6FA9CC'); ctx.fillStyle = wg; ctx.beginPath(); for (let x = 700; x <= 980; x += 20) { const yy = 1226 + Math.sin(x / 26 + T * 4) * 5; x === 700 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.lineTo(980, 1330); ctx.lineTo(700, 1330); ctx.closePath(); ctx.fill(); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (T * 0.9 + i / 3) % 1; ctx.globalAlpha = 1 - ph; ctx.beginPath(); ctx.ellipse(840, 1298, 50 + ph * 80, 10 + ph * 16, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore();
  camEnd(); vignette(0.35);
  inset(540, 640, 480, 340, T, 33.8, 36.3, (w2, h2) => crossDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 무사히 건넘 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); flood(T, 0.15, { y: 960, h: 200, noDeb: true });
  kid(T, KX + 60, { armR: T >= 42.8 && T < 44.4 ? -2.4 : -0.12, armL: T >= 42.8 && T < 44.4 ? 2.4 : 0.12 }); elder(T, EX + 40, { armR: T >= 40.4 && T < 42.4 ? -1.1 : -0.12 });
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8] };
  if (T >= 42.8 && T < 44.4) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], cheeks: 0.4 });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', look: [0.6, 0.3] });
  HD(T, HX + 20, GY, o); camEnd(); vignette(0.35);
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); flood(T, 0.15, { y: 960, h: 200, noDeb: true }); kid(T, KX + 60, {}); HD(T, HX + 20, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1] });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { dusk: 0.3 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
