'use strict';
// ───────── 사막 DAY 2 (통산 41일째) · 모래폭풍 ─────────
const CARDV = ['하나, 손수건으로 코와 입을 가려요', '둘, 바람을 등지고 웅크려요', '셋, 눈은 비비지 말고 물로 헹궈요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '저게 [[뭐야]]?', size: 90, v: 'H' }, { t0: 2.6, t1: 5.2, txt: '[[모래]] 벽이다!', size: 84, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[도망]]쳐!', size: 100, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '달려서는\n[[못 피해요]]', size: 62, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[숨을 곳]]이 없어!', size: 70, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '[[손수건]]!', rd: '이 손수건으로!', size: 100, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '코랑 입을 [[가리자]]!', size: 66, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '[[눈]]이 따가워!', size: 76, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '[[등]]을 돌리고\n[[웅크려요]]', size: 62, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[웅크리자]]…!', size: 80, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[쿨럭]]쿨럭!', size: 84, v: 'HS' },
  { t0: 27.4, t1: 29.4, txt: '바람이 [[너무 세]]…', size: 66, v: 'HC' }, { t0: 29.6, t1: 31.0, txt: '[[버텨]]라!', size: 100, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '…[[조용]]해졌다.', size: 78, v: 'HC' }, { t0: 33.8, t1: 36.2, txt: '눈은 비비지 말고\n[[물로]] 헹궈요', size: 56, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[퉤퉤]]! 모래 먹었다…', size: 64, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[발자국]]이 다 지워졌네.', size: 62, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[방향]]은…?', size: 88, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '[[해]]의 위치로\n[[방향]]을 잡아요', size: 58, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[출근길]]보다 낫네.', size: 70, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.9, t1: 2.0, txt: '우우웅…', x: 800, y: 900, size: 84, fill: '#E8C48A', rot: 0.04, shake: 5 },
  { t0: 6.0, t1: 7.4, txt: '다다다', x: 640, y: 1130, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 6 },
  { t0: 13.5, t1: 14.8, txt: '휘이잉', x: 820, y: 800, size: 90, fill: '#F2D4A0', rot: -0.05, shake: 6 },
  { t0: 17.9, t1: 19.3, txt: '따끔', x: 760, y: 900, size: 84, fill: '#FFB07A', rot: 0.05, shake: 5 },
  { t0: 23.0, t1: 24.6, txt: '휘이잉', x: 780, y: 760, size: 100, fill: '#F2D4A0', rot: -0.05, shake: 8 },
  { t0: 25.1, t1: 26.5, txt: '쿨럭', x: 560, y: 1010, size: 92, fill: '#FFD08A', rot: 0.05, shake: 6 },
  { t0: 29.7, t1: 30.9, txt: '쿵', x: 600, y: 700, size: 120, fill: '#FFF08A', rot: -0.05, shake: 9 },
  { t0: 32.0, t1: 33.2, txt: '고요…', x: 700, y: 900, size: 84, fill: '#BFE9FF', rot: 0.04 },
  { t0: 36.8, t1: 38.2, txt: '퉤퉤', x: 700, y: 1000, size: 90, fill: '#FFB07A', rot: 0.05, shake: 5 },
  { t0: 47.6, t1: 48.8, txt: '휴우', x: 640, y: 760, size: 100, fill: '#BFE9FF', rot: -0.05 },
];
const HX = 420, GY = 1400;
let _stormK = 0;
function stg(T, o = {}, cx = 520) { stageD('day', T, cx, Object.assign({ sunX: 780, sunY: 520, sunR: 1.2, heat: 0.6 }, o)); }
const sandFall = (x, y, T, t0, t1, n = 22, seed = 9) => { if (T < t0 || T > t1) return; const r = rng(seed); ctx.save(); for (let i = 0; i < n; i++) { const ph = clamp((T - t0 - r() * 0.8) / 1.1); if (ph <= 0 || ph >= 1) continue; ctx.globalAlpha = 1 - ph; ell(x + (r() - 0.5) * 220 + Math.sin(ph * 6 + i) * 8, y + (r() - 0.5) * 60 + ph * 320, 3 + r() * 4, 3 + r() * 4); ctx.fillStyle = '#D9A860'; ctx.fill(); } ctx.restore(); };
function compassChip(x, y, T, t0, t1) { if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.3)) * (1 - seg(T, t1 - 0.2, t1)); ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ell(0, 0, 84, 84); fs('#fff', 7); ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(10, 0); ctx.lineTo(0, 60); ctx.lineTo(-10, 0); ctx.closePath(); ctx.fillStyle = '#EAD9FF'; ctx.fill(); for (const [t2, dx, dy] of [['북', 0, -62], ['동', 62, 2], ['남', 0, 66], ['서', -62, 2]]) txt(t2, dx * 0.66, dy * 0.66, 30, '#4B2FA0', { stroke: null, sw: 0 }); ell(0, 0, 8, 8); fs('#7A4DD8', 3); ctx.restore(); }
// ── A (0–5.4): 지평선에 모래 벽 ──
defScene('A', 0, 5.4, (T, t) => {
  const wk = walkP(T, 3.6, 14, 10), stop = T >= 2.0;
  stg(T, { storm: 0.08 * seg(T, 0, 5.4) }, 520 + camWalk(T, [[0, 2.0]], 70));
  dSandWall(T, lerp(0.08, 0.3, seg(T, 0.4, 5.2)), { top: 560, cover: 0.95 });
  HD(T, HX, GY - (stop ? 0 : wk.bob * 0.4), Object.assign({ eyes: stop ? 'wide' : 'normal', mouth: stop ? 'o' : 'smile', open: 0.8, antStiff: 1, look: [1, 0], wind: 0.15 }, stop ? { armL: [-8, -8], armR: [8, 8] } : wk));
  camEnd(); vignette(0.5); exclaim(HX, 740, T, 0.5, 1.9, 0.9, '?'); exclaim(HX, 740, T, 2.7, 4.2, 1.0, '!!');
});
// ── B (5.4–13.0): 도망 ──
defScene('B', 5.4, 13.0, (T, t) => {
  const run = walkP(T, 8.0, 32, 26); const kS = seg(T, 5.4, 13.0);
  stg(T, { storm: 0.15 + 0.5 * kS }, 700 - camWalk(T, [[5.9, 11.5]], 160));
  dSandWall(T, lerp(0.3, 1.0, eio(kS)), { top: 380 - 120 * kS, cover: 0.97 });
  const rn = T < 11.4; HD(T, HX + 160, GY - run.bob * 0.4, Object.assign({ flip: -1, eyes: 'wide', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0], wind: 0.6 }, rn ? run : { armL: [-30, 60], armR: [30, 60], eyes: 'tired', mouth: 'wobble' }));
  camEnd(); vignette(0.55);
  inset(790, 700, 420, 260, T, 8.3, 10.6, (w2, h2) => stormSpeedDia(w2, h2, T, seg(T, 8.4, 10.2)), '#FFF4DC');
  exclaim(HX + 160, 760, T, 11.0, 12.4, 0.9, '!');
});
// ── C (13.0–22.4): 손수건으로 입·코 가리기 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T, { storm: 0.7 }, 520); dStormFx(T, 0.35); const mask = T >= 15.8, hold = T >= 13.4 && T < 15.8;
  let o = { flip: -1, eyes: T >= 17.8 ? 'closed' : 'wide', mouth: mask ? 'flat' : 'o', open: 0.8, antStiff: 1, look: [1, 0], wind: 0.9, lean: -6, armL: [-8, -8], armR: [8, 8] };
  if (hold) Object.assign(o, { holdR: hankyHold, armR: [100, 110] });
  if (mask) Object.assign(o, { armL: [-40, 150], armR: [40, 150], tilt: -3 });
  HD(T, HX + 40, GY, o); if (mask) maskCloth(HX + 40, GY, 1.1, T, { flip: -1, tilt: -3 });
  camEnd(); vignette(0.6); inset(790, 700, 420, 420, T, 20.0, 22.3, (w2, h2) => crouchDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
  exclaim(HX + 40, 740, T, 13.4, 14.6, 1.0, '!'); exclaim(HX + 40, 740, T, 17.9, 19.0, 0.9, '!');
});
// ── D (22.4–31.0): 폭풍 한가운데 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T, { storm: 1 }, 520); const sh = shakeXY(T, 4);
  const cr = 0.74 + 0.04 * Math.sin(T * 9);
  HDc(T, HX + 40, GY + 30, cr, { flip: -1, eyes: T >= 29.6 ? 'determined' : 'closed', mouth: T >= 25 && T < 27 ? 'o' : 'flat', open: 0.8, antStiff: 1, look: [1, 0], wind: 1, lean: -14, armL: [-40, 150], armR: [40, 150], tilt: -6 });
  maskCloth(HX + 40, GY + 30, 1.1, T, { flip: -1, tilt: -6, sy: cr, sx: 1 + (1 - cr) * 0.25 });
  camEnd(); dStormFx(T, 1); vignette(0.75);
  exclaim(HX + 40, 760, T, 25.1, 26.2, 0.9, '!?'); exclaim(HX + 40, 760, T, 29.7, 30.9, 1.0, '!!');
});
// ── E (31.0–40.0): 지나간 뒤 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, { storm: 0.8 * (1 - eio(seg(T, 31.0, 34.0))) }, 520); const rinse = T >= 33.8 && T < 36.4, spit = T >= 36.6;
  let o = { flip: -1, eyes: T < 33.0 ? 'tired' : 'normal', mouth: 'flat', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  if (T >= 31.2 && T < 33.6) Object.assign(o, { armL: [-30 + Math.sin(T * 14) * 18, 40], armR: [30 - Math.sin(T * 14) * 18, 40] });
  if (rinse) Object.assign(o, { eyes: 'closed', mouth: 'o', holdR: tumblerHoldD(T, 0, -1.9), armR: [120, 150], tilt: -8 });
  if (spit) Object.assign(o, { eyes: 'wide', mouth: 'o', tilt: 0, cheeks: 0.3 });
  HD(T, HX + 40, GY, o); sandFall(HX + 40, 1030, T, 31.2, 33.8);
  if (rinse) { ctx.save(); for (let i = 0; i < 5; i++) { const ph = (T * 2 + i * 0.2) % 1; iconDrop(HX - 60, 1060 + ph * 100, 10, '#4AA8F0'); } ctx.restore(); }
  camEnd(); vignette(0.5); inset(790, 735, 420, 420, T, 33.8, 36.3, (w2, h2) => eyeDia(w2, h2, T, seg(T, 34.0, 36.0)), '#FFF4DC');
  exclaim(HX + 40, 740, T, 36.7, 37.9, 0.9, '!');
});
// ── F (40.0–50.5): 방향을 잃었다 · 해로 방향 잡기 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, { sunX: 780, sunY: 520 }, 520 + 40 * Math.sin(T * 0.3));
  const lk = T < 42.8 ? [Math.sin(T * 2.5), 0.2] : [1, -0.2]; let o = { eyes: 'normal', mouth: 'wobble', open: 0.8, antStiff: 1, look: lk, armL: [-8, -8], armR: [8, 8] };
  if (T >= 44.8) Object.assign(o, { eyes: 'sparkle', mouth: 'smile', armR: [120, 20], look: [1, -0.5] });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', armR: [8, 8], look: [0.6, 0.3], tilt: 3 });
  HD(T, HX + 40, GY, o); sandFall(HX + 40, 1030, T, 40.0, 41.5, 10, 4);
  if (T >= 44.8 && T < 47.2) { ctx.save(); ctx.strokeStyle = '#7A4DD8'; ctx.lineWidth = 8; ctx.setLineDash([16, 14]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(HX + 130, 1000); ctx.quadraticCurveTo(620, 700, 740, 580); ctx.stroke(); ctx.restore(); }
  camEnd(); vignette(0.5); compassChip(850, 760, T, 44.8, 47.2); exclaim(HX + 40, 740, T, 42.8, 44.0, 0.9, '?');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { sunX: 780, sunY: 520 }); HD(T, HX + 40, GY, { flip: -1, eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '30,20,60'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 780, sunY: 700, sunR: 1.5, heat: 0.4 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
