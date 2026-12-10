'use strict';
// ───────── 사막 DAY 3 (통산 42일째) · 신기루 ─────────
const CARDV = ['하나, 신기루는 쫓아가지 않아요', '둘, 새와 초록 식물을 찾아요', '셋, 돌아올 길에 표식을 남겨요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '앗! [[물]]이다!', size: 94, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '[[오아시스]]다!!', size: 88, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[달려가자]]!', size: 92, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '멀리 [[반짝]]이는 건\n[[신기루]]일 수 있어요', size: 52, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[어?]] 멀어지네?', size: 78, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '가도 가도 [[그대로]]…', size: 66, v: 'HC' }, { t0: 15.6, t1: 17.4, txt: '[[없어졌다]]!', size: 92, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[속았어]]…', size: 90, v: 'HC' }, { t0: 20.0, t1: 22.3, txt: '[[새]]와 [[초록 식물]]이\n물의 [[단서]]예요', size: 52, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '저기 [[새]]가 날아!', size: 74, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[초록]]색 풀이다!', size: 74, v: 'HS' },
  { t0: 27.4, t1: 29.4, txt: '[[발자국]]도 있어!', size: 74, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[진짜]]다!', size: 100, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[표식]]을 남기고 가자.', size: 62, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '돌아올 길에\n[[표식]]을 남겨요', size: 58, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '쇼핑백 [[깃발]]이다!', size: 68, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[풀]] 쪽으로 가자!', size: 76, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[축축]]하다!', size: 92, v: 'HS' },
  { t0: 44.8, t1: 47.0, txt: '땅이 촉촉하면\n[[물]]이 가까워요', size: 56, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[내일]] 파보자.', size: 80, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.9, t1: 2.0, txt: '반짝', x: 800, y: 860, size: 96, fill: '#BFE9FF', rot: 0.05, shake: 4 },
  { t0: 6.0, t1: 7.4, txt: '다다다', x: 560, y: 1130, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 6 },
  { t0: 11.1, t1: 12.4, txt: '헉헉', x: 360, y: 900, size: 84, fill: '#FFB07A', rot: -0.05 },
  { t0: 15.7, t1: 17.0, txt: '휘익', x: 700, y: 840, size: 96, fill: '#FFFFFF', rot: 0.05, shake: 5 },
  { t0: 17.9, t1: 19.3, txt: '풀썩', x: 420, y: 1230, size: 88, fill: '#FFD08A', rot: 0.05, shake: 5 },
  { t0: 22.9, t1: 24.2, txt: '푸드덕', x: 780, y: 760, size: 84, fill: '#BFD4FF', rot: -0.06 },
  { t0: 25.1, t1: 26.4, txt: '파릇', x: 760, y: 1180, size: 84, fill: '#9BEFA0', rot: 0.05 },
  { t0: 29.7, t1: 30.9, txt: '반짝', x: 800, y: 780, size: 100, fill: '#FFF08A', rot: -0.05, shake: 6 },
  { t0: 36.8, t1: 38.2, txt: '콕!', x: 760, y: 1000, size: 104, fill: '#FFE3A0', rot: 0.05, shake: 5 },
  { t0: 42.9, t1: 44.1, txt: '촉촉', x: 620, y: 1260, size: 90, fill: '#9BD4FF', rot: -0.04 },
];
const HX = 420, GY = 1400;
const CAM0 = 520;
function stg(T, o = {}, cx = CAM0) { stageD('day', T, cx, Object.assign({ sunX: 700, sunY: 480, sunR: 1.2, heat: 1.2 }, o)); }
const walkCam = T => CAM0 + camWalk(T, [[5.9, 12.0], [13.0, 22.0], [31.0, 40.0], [40.0, 50.0]], 70);
const mirX = (T) => 760;
// ── A (0–5.4): 지평선에 호수 ──
defScene('A', 0, 5.4, (T, t) => {
  const wk = walkP(T, 3.2, 12, 10), stop = T >= 1.8;
  stg(T, {}, CAM0 + camWalk(T, [[0, 1.8]], 50)); dMirage(T, DHZ, 780, eio(seg(T, 0.8, 1.8)), { w: 560 });
  HD(T, HX, GY - (stop ? 0 : wk.bob * 0.4), Object.assign({ eyes: stop ? 'sparkle' : 'tired', mouth: stop ? 'big' : 'wobble', open: 0.8, antStiff: 1, look: [1, -0.1], sweat: 1 }, stop ? { armL: [-100, 80], armR: [100, 80] } : wk));
  dSweat(HX - 60, 1180, T, stop ? 0 : 0.8); camEnd(); vignette(0.5); exclaim(HX, 740, T, 1.9, 3.2, 1.0, '!!');
});
// ── B (5.4–13.0): 달려간다 · 멀어지는 호수 ──
defScene('B', 5.4, 13.0, (T, t) => {
  const run = walkP(T, 7.0, 28, 22), rn = T < 11.0;
  stg(T, {}, 520 + camWalk(T, [[5.9, 11.0]], 130)); dMirage(T, DHZ, 780 + (rn ? 0 : 10), 1 - 0.6 * seg(T, 11.0, 13.0), { w: 560, s: 1 - 0.3 * seg(T, 11.0, 13.0) });
  HD(T, HX, GY - run.bob * 0.4, Object.assign({ eyes: rn ? 'sparkle' : 'wide', mouth: rn ? 'big' : 'o', open: 0.8, antStiff: 1, look: [1, 0], sweat: 1 }, rn ? run : { armL: [-8, -8], armR: [8, 8], tilt: 4 }));
  dFore(T, 520 + camWalk(T, [[5.9, 11.0]], 130)); camEnd(); vignette(0.5);
  inset(790, 700, 420, 260, T, 8.3, 10.6, (w2, h2) => mirageDia(w2, h2, T, seg(T, 8.4, 10.2)), '#FFF4DC');
  exclaim(HX, 760, T, 11.0, 12.4, 0.9, '?');
});
// ── C (13.0–22.4): 사라진 호수 · 속았다 ──
defScene('C', 13.0, 22.4, (T, t) => {
  const wk = walkP(T, 3.0, 12, 10), moving = T < 15.6, slump = T >= 17.8;
  stg(T, {}, 520 + camWalk(T, [[13.0, 15.6]], 60)); const ka = 1 - eio(seg(T, 15.0, 15.9)); dMirage(T, DHZ, 780, ka * 0.9, { w: 480, s: 0.7 });
  if (T >= 15.6 && T < 16.8) { ctx.save(); for (let i = 0; i < 8; i++) { const ph = clamp((T - 15.6) / 1.1); ctx.globalAlpha = 1 - ph; ell(780 + (i - 3.5) * 46, DHZ + 20 - ph * 60, 20, 12); ctx.fillStyle = '#FFF4D0'; ctx.fill(); } ctx.restore(); }
  HD(T, HX, GY - (moving ? wk.bob * 0.3 : 0), Object.assign({ eyes: slump ? 'closed' : (T >= 15.6 ? 'wide' : 'tired'), mouth: slump ? 'wobble' : (T >= 15.6 ? 'o' : 'flat'), open: 0.8, antStiff: 0.3, antDroop: slump ? 1 : 0, look: [1, 0.1], sweat: 1, tilt: slump ? 6 : 0, lean: slump ? 8 : 0 }, moving ? wk : { armL: [-8, -8], armR: [8, 8] }));
  dSweat(HX - 60, 1180, T, 0.8); dFore(T, 520); camEnd(); vignette(0.55);
  inset(790, 700, 420, 420, T, 20.0, 22.3, (w2, h2) => clueDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
  exclaim(HX, 740, T, 15.7, 16.9, 1.0, '!?');
});
// ── D (22.4–31.0): 단서 발견 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T, {}, 560 + camWalk(T, [[27.4, 31.0]], 40));
  const bw = Math.min(1, seg(T, 22.8, 23.4)); for (let i = 0; i < 3; i++) { const u = (T - 22.8) * 160 + i * 60; dBird(lerp(1200, -200, clamp(u / 1500)) + i * 40, 640 + i * 40 + Math.sin(T * 2 + i) * 14, 0.9 - i * 0.1, T, i); }
  const gk = eoBack(seg(T, 25.0, 25.6)); ctx.save(); ctx.translate(780, 1330); ctx.scale(gk, gk); dGrass(0, 0, 1.1); dGrass(-90, 14, 0.8, { seed: 8 }); dGrass(80, 20, 0.7, { seed: 5 }); ctx.restore();
  for (let i = 0; i < 5; i++) { const pk = seg(T, 27.4 + i * 0.15, 27.8 + i * 0.15); dHoof(620 + i * 70, 1320 + (i % 2 ? 22 : -4), 1.0, 0.1, pk); }
  const pt = T >= 22.8 && T < 24.6, pt2 = T >= 27.4 && T < 29.4;
  HD(T, HX, GY, { eyes: T >= 29.6 ? 'sparkle' : 'wide', mouth: T >= 29.6 ? 'big' : 'smile', open: 0.8, antStiff: 1, look: pt ? [0.6, -0.9] : [1, 0.2], armL: [-8, -8], armR: pt ? [160, 20] : (pt2 || (T >= 25 && T < 27) ? [100, 60] : [8, 8]) });
  if (T >= 29.6 && T < 30.8) sparkleBurst(HX + 150, 1000, T, 29.6, 8);
  dFore(T, 520); camEnd(); vignette(0.5);
  exclaim(HX, 740, T, 22.8, 24.0, 0.9, '!'); exclaim(HX, 740, T, 25.1, 26.3, 0.9, '!'); exclaim(HX, 740, T, 29.7, 30.9, 1.0, '!!');
});
// ── E (31.0–40.0): 표식 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, {}, 640); const plant = T >= 36.6, fk = eoBack(seg(T, 37.0, 37.6));
  dCairn(1000, 1340, 0.9, 3); dFlagPole(760, 1390, T, 1.0, fk);
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [8, 8] };
  if (T >= 31.4 && T < 33.4) Object.assign(o, { armR: [100, 60], holdR: bagHoldD(1) });
  if (T >= 36.0 && T < 36.6) Object.assign(o, { holdR: bagHoldD(1), armR: [100, 100] });
  if (plant) Object.assign(o, { eyes: 'happy', mouth: 'big', armR: [30, 40] });
  HD(T, 520, GY, o); camEnd(); vignette(0.5);
  inset(800, 735, 420, 420, T, 33.8, 36.3, (w2, h2) => markDia(w2, h2, T, seg(T, 34.0, 36.0)), '#FFF4DC');
  if (T >= 37.0 && T < 38.4) sparkleBurst(760, 1190, T, 37.0, 8);
});
// ── F (40.0–50.5): 촉촉한 땅 · 해가 진다 ──
defScene('F', 40.0, 50.5, (T, t) => {
  const d = 0.8 * eio(seg(T, 40.0, 50.5));
  stg(T, { sunX: 780, sunY: lerp(560, 800, seg(T, 40, 50.5)), dusk: d, heat: 0.4 }, 640 + camWalk(T, [[40.4, 42.6]], 80));
  dGrass(900, 1330, 1.1); dGrass(820, 1360, 0.8, { seed: 8 }); dGrass(980, 1370, 0.8, { seed: 5 });
  const wlk = walkP(T, 4.0, 14, 10), mv = T < 42.6, tch = T >= 42.8 && T < 44.8;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [8, 8] };
  if (mv) Object.assign(o, wlk);
  const cr = tch ? 0.82 : 1;
  if (tch) Object.assign(o, { eyes: 'wide', mouth: 'o', armR: [60, 20], lean: 14 });
  if (T >= 47.4) Object.assign(o, { eyes: 'dot', mouth: 'smirk', tilt: 3 });
  if (cr < 1) HDc(T, 520, GY, cr, o); else HD(T, 520, GY - (mv ? wlk.bob * 0.4 : 0), o);
  if (tch) { ctx.save(); ctx.globalAlpha = 0.8; ell(670, 1412, 60, 12); ctx.fillStyle = 'rgba(100,70,40,.55)'; ctx.fill(); ctx.restore(); }
  camEnd(); vignette(0.55); exclaim(520, 740, T, 42.8, 44.0, 1.0, '!');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.8, sunY: 800, heat: 0.3 }, 640); dGrass(900, 1330, 1.1); HD(T, 520, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '30,20,60'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 780, sunY: 800, sunR: 1.5, dusk: 0.8, heat: 0.3 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
