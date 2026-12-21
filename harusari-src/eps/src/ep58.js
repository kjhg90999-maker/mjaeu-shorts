'use strict';
// ───────── 고조선 DAY 7 (통산 58일째) · 움집에서 자는 밤 ─────────
const CARDV = ['하나, 마른 풀을 바닥에 깔아요', '둘, 불을 피우면 환기해요', '셋, 자기 전에 불씨를 확인해요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[이 움집]]에서 쉬시오.', size: 66, v: 'E' }, { t0: 2.6, t1: 5.2, txt: '[[잘 곳]]이 생겼다!', size: 80, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[바닥]]이 너무 차가워!', size: 70, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '바닥에 [[마른 풀]]을 깔면\n한기를 막아요', size: 48, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[풀]]을 모아 올게요!', size: 72, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[두툼]]하게 깔자!', size: 80, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[포근]]하다!', size: 100, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[불]]도 피워 드리지요.', size: 68, v: 'V' }, { t0: 20.0, t1: 22.3, txt: '집 안에서 불을 피우면\n[[환기구]]를 열어요', size: 48, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[연기]]가 너무 매워요!', size: 70, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[연기]] 구멍을 여시오!', size: 70, v: 'V' },
  { t0: 27.4, t1: 29.4, txt: '[[이제]] 숨 쉴 만해요!', size: 70, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[따뜻]]하다!!', size: 100, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[자기]] 전에 불부터!', size: 76, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '자기 전엔 [[불씨]]를\n재로 덮어 확인해요', size: 48, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[손전등]]으로 구석까지!', size: 66, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[이불]] 없이도 포근하네.', size: 64, v: 'HC' }, { t0: 42.8, t1: 44.4, txt: '[[잘 자요]]…', size: 84, v: 'HC' },
  { t0: 44.8, t1: 47.0, txt: '[[환기]]와 불씨 확인만\n지키면 안전해요', size: 48, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[알람]] 없이 자는 건 처음이야.', size: 62, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '터벅터벅', x: 560, y: 1500, size: 70, fill: '#FFE3A0', rot: -0.04 },
  { t0: 6.0, t1: 7.6, txt: '덜덜', x: 640, y: 990, size: 84, fill: '#BFD8FF', rot: -0.05, shake: 6 },
  { t0: 14.0, t1: 15.2, txt: '바스락', x: 640, y: 1130, size: 78, fill: '#F2E2A0', rot: 0.05 },
  { t0: 22.9, t1: 24.3, txt: '콜록콜록', x: 440, y: 900, size: 76, fill: '#DDDDD6', rot: -0.05, shake: 5 },
  { t0: 27.6, t1: 29.2, txt: '타닥', x: 820, y: 1130, size: 76, fill: '#FFB07A', rot: 0.05, shake: 4 },
  { t0: 36.7, t1: 37.9, txt: '딸깍', x: 440, y: 1000, size: 90, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 41.6, t1: 43.4, txt: '쿨쿨', x: 400, y: 1180, size: 84, fill: '#CFE0FF', rot: -0.04 },
  { t0: 47.6, t1: 49.2, txt: '쿨쿨', x: 400, y: 1180, size: 84, fill: '#CFE0FF', rot: 0.04 },
];
const GY = 1470, HX = 300, EX = 520;
const tk = c => T => SUBS.some(s => s.v === c && T >= s.t0 && T <= s.t1), eTalk = tk('E'), vTalk = tk('V');
function outStage(T, o = {}) { stageG('village', T, 300, Object.assign({ dusk: kf(T, EP.dusk), sunX: 800, sunY: 940, sunR: 1.1, smoke: 1 }, o)); }
const isNight = T => T >= 31.0;
const ventOf = T => T < 20.5 ? 0.15 : (T < 25.4 ? 0.15 : eio(seg(T, 25.4, 26.6)) * 0.85 + 0.15);
const hazeOf = T => clamp(seg(T, 21.4, 23.4) * (1 - seg(T, 26.0, 29.0)));
function inside(T) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.03)); gHutIn(T, { gy: GY, vent: ventOf(T), day: !isNight(T) }); }
function strawHold(a) { ctx.save(); ctx.translate(0, -10); gGrassTuft(0, 40, 1.1, '#E2C777'); ctx.restore(); }
function hearth(T, k) { if (k <= 0.01) return; gStones(760, GY + 12, 1.0, 0, 1); gFire(760, GY + 4, 0.95, T, k); }
function glow(T, k) { if (k <= 0.01) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(760, GY - 120, 20, 760, GY - 120, 560); g.addColorStop(0, `rgba(255,170,70,${0.42 * k})`); g.addColorStop(1, 'rgba(255,140,40,0)'); ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); }
function nightTint(a) { ctx.save(); ctx.fillStyle = `rgba(8,12,44,${a})`; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); }
function haze(T) { const a = hazeOf(T); if (a <= 0.01) return; ctx.save(); ctx.fillStyle = `rgba(150,150,146,${0.5 * a})`; ctx.fillRect(-W, -H, 3 * W, 3 * H); for (let i = 0; i < 6; i++) { const ph = (T * 0.4 + i / 6) % 1; ctx.globalAlpha = a * 0.7 * (1 - ph); ell(700 + Math.sin(ph * 6 + i) * 60, GY - 200 - ph * 760, 70 + ph * 80, 56 + ph * 50); ctx.fillStyle = '#E4E4DE'; ctx.fill(); } ctx.restore(); }
function lieHaru(T, o) { ctx.save(); ctx.translate(670, GY - 104); ctx.rotate(-Math.PI / 2); HD(T, 0, 0, o, 0.95); ctx.restore(); }
function adultIn(T, x, o = {}) { gVillager(x, GY, 1.15, T, Object.assign({ flip: -1, cloth: '#E3D6F0', talk: vTalk(T) }, o)); }
// ── A (0–5.4): 해 질 녘 움집 앞 ──
defScene('A', 0, 5.4, (T, t) => {
  outStage(T); gHut(860, GY - 10, 1.35, { T, smoke: 1 });
  const hx = lerp(80, HX, eio(seg(T, 0.2, 2.2))), mv = T < 2.4;
  gVillager(EX + 120, GY, 1.15, T, { flip: -1, hair: '#D8D8D8', beard: true, cloth: '#F3E7C8', talk: eTalk(T), armR: T >= 0.45 && T < 2.3 ? -1.3 : -0.12 });
  const o = Object.assign(mv ? walkP(T, 4.0, 14, 8) : { armL: [-8, -8], armR: [8, 8] }, { eyes: T >= 2.6 ? 'happy' : 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1] });
  HD(T, hx, GY, o); camEnd(); vignette(0.4); if (T >= 3.0 && T < 4.6) sparkleBurst(hx, 1000, T, 3.0, 8);
});
// ── B (5.4–13.0): 맨바닥은 차가워 ──
defScene('B', 5.4, 13.0, (T, t) => {
  inside(T); const go = T >= 11.0, hx = go ? lerp(HX + 120, -160, eio(seg(T, 11.3, 12.9))) : HX + 120;
  let o = { eyes: 'closed', mouth: 'wobble', open: 0.8, antStiff: 0.5, antDroop: 0.8, look: [1, 0.3], armL: [-60, 90], armR: [60, 90], shiver: 1 };
  if (T >= 8.3) Object.assign(o, { eyes: 'normal', shiver: 0.7 });
  if (go) Object.assign(o, walkP(T, 5.0, 16, 8), { eyes: 'determined', mouth: 'big', shiver: 0 });
  HD(T, hx, GY, o); camEnd(); vignette(0.4);
  inset(720, 760, 480, 340, T, 8.3, 10.6, (w2, h2) => floorDia(w2, h2, T, seg(T, 8.4, 10.2)));
});
// ── C (13.0–22.4): 풀 깔기 · 불 ──
defScene('C', 13.0, 22.4, (T, t) => {
  inside(T); const sk = eoBack(seg(T, 14.0, 15.4)), hk = seg(T, 19.8, 21.6), enter = T < 13.9;
  if (sk > 0.01) { ctx.save(); ctx.translate(420, GY + 30); ctx.scale(sk, sk); ctx.translate(-420, -(GY + 30)); gStrawBed(420, GY + 30, 0.95); ctx.restore(); }
  hearth(T, eio(hk));
  let o = { eyes: 'determined', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [100, 112], holdR: T < 14.2 ? strawHold : undefined };
  if (enter) Object.assign(o, walkP(T, 5.0, 16, 8), { armR: [100, 112], holdR: strawHold });
  if (T >= 15.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [140, 40], armL: [-140, 40], holdR: undefined, cheeks: 0.4 });
  const hx = enter ? lerp(-100, 330, eio(seg(T, 13.0, 13.9))) : 330;
  HD(T, hx, GY, o);
  if (T >= 17.4) adultIn(T, lerp(1400, 930, eio(seg(T, 17.4, 18.8))), { armR: T >= 17.8 && T < 19.6 ? -1.2 : -0.12 });
  glow(T, eio(hk)); camEnd(); vignette(0.4);
  inset(540, 700, 480, 340, T, 20.0, 22.3, (w2, h2) => ventDia(w2, h2, T, seg(T, 20.1, 22.0)));
});
// ── D (22.4–31.0): 연기 · 환기 ──
defScene('D', 22.4, 31.0, (T, t) => {
  inside(T); gStrawBed(420, GY + 30, 0.95); hearth(T, 1);
  adultIn(T, 930, { armR: T >= 25.0 && T < 27.0 ? -2.4 : -0.12 });
  let o = { eyes: 'closed', mouth: 'wobble', open: 0.8, antStiff: 0.6, look: [1, 0.2], armL: [-8, -8], armR: [100, 40], tilt: Math.sin(T * 14) * 2 };
  if (T >= 25.0 && T < 27.4) Object.assign(o, { eyes: 'squint', mouth: 'wobble' });
  if (T >= 27.4) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [8, 8], tilt: 0 });
  if (T >= 29.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armL: [-140, 40], armR: [140, 40], cheeks: 0.4 });
  const jump = T >= 29.6 ? Math.abs(Math.sin((T - 29.6) * 6)) * 24 : 0;
  HD(T, 330, GY - jump, o); glow(T, 1); haze(T); camEnd(); vignette(0.4);
  if (T >= 29.7 && T < 30.9) sparkleBurst(330, 1000, T, 29.7, 10);
});
// ── E (31.0–40.0): 밤 · 불씨 확인 ──
defScene('E', 31.0, 40.0, (T, t) => {
  inside(T); nightTint(0.5); gStrawBed(420, GY + 30, 0.95); const fk = 1 - 0.8 * eio(seg(T, 34.0, 38.0)); hearth(T, fk); glow(T, fk);
  adultIn(T, 930, { armR: T >= 33.8 && T < 36.2 ? -1.0 : -0.12, armL: T >= 33.8 && T < 36.2 ? 0.8 : 0.12 });
  const torch = T >= 36.4; let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8] };
  if (torch) Object.assign(o, { armR: [100, 112], holdR: torchHold, eyes: 'determined', look: [0.6, 0.4] });
  HD(T, 330, GY, o);
  if (torch) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createLinearGradient(430, 1060, 160, 1480); g.addColorStop(0, 'rgba(255,246,170,.55)'); g.addColorStop(1, 'rgba(255,246,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(430, 1060); ctx.lineTo(60, 1360); ctx.lineTo(380, 1540); ctx.closePath(); ctx.fill(); ctx.restore(); }
  camEnd(); vignette(0.5);
  inset(540, 700, 480, 340, T, 33.8, 36.3, (w2, h2) => hearthDia(w2, h2, T, seg(T, 33.9, 36.1)));
});
// ── F (40.0–50.5): 꿀잠 ──
defScene('F', 40.0, 50.5, (T, t) => {
  inside(T); nightTint(0.55); gStrawBed(420, GY + 30, 0.95); const fk = 0.2; hearth(T, fk); glow(T, 0.5);
  const lie = T >= 40.6, k = eio(seg(T, 40.0, 40.9));
  if (!lie) HD(T, 330, GY, { eyes: 'tired', mouth: 'smile', open: 0.8, antStiff: 0.3, antDroop: 1, look: [1, 0.2], armL: [-8, -8], armR: [8, 8] });
  else lieHaru(T, { eyes: 'closed', mouth: T >= 47.4 ? 'smile' : 'flat', open: 0.8, antStiff: 0.2, antDroop: 1, armL: [-8, -8], armR: [8, 8] });
  camEnd(); vignette(0.5);
  ctx.save(); ctx.globalAlpha = lie ? 1 : 0; for (let i = 0; i < 3; i++) { const ph = (T * 0.5 + i / 3) % 1; ctx.globalAlpha = (1 - ph) * Math.min(1, ph * 6); txt('Z', 250 + ph * 90 + i * 18, 1060 - ph * 220, 46 + i * 12, '#CFE0FF', { stroke: OL }); } ctx.restore();
});
defScene('J', 50.5, 55.5, (T, t) => {
  inside(T); nightTint(0.55); gStrawBed(420, GY + 30, 0.95); hearth(T, 0.2); glow(T, 0.5); lieHaru(T, { eyes: 'closed', mouth: 'smile', open: 0.8, antStiff: 0.2, antDroop: 1, armL: [-8, -8], armR: [8, 8] });
  camEnd(); dim(0.4, '40,20,50'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  outStage(T, { dusk: 0.55 }); gHut(860, GY - 10, 1.35, { T, smoke: 1 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 440, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
