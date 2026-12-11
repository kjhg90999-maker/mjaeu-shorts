'use strict';
// ───────── 사막 DAY 10 (통산 49일째) · 마른 강바닥의 홍수 ─────────
const CARDV = ['하나, 마른 강바닥에선 야영하지 않아요', '둘, 먼 곳의 비도 위험해요', '셋, 물이 보이면 높은 곳으로 가요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[길]]이 평평하다~', size: 80, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '걷기 [[편하네]]!', size: 92, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[여기]]서 쉬어갈까?', size: 76, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '마른 강바닥에선\n[[야영]]하지 않아요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[번쩍]]거렸어?!', size: 84, v: 'HS' },
  { t0: 13.4, t1: 15.2, txt: '저기 [[먹구름]]이…', size: 76, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[멀리서]] 비가 오네?', size: 72, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '여긴 [[맑은데]]…', size: 84, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '먼 곳의 비도\n[[위험]]해요', size: 58, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '이 소리는 [[뭐지]]?', size: 78, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[물소리]]가 커져?!', size: 76, v: 'HS' },
  { t0: 27.4, t1: 29.4, txt: '설마… [[홍수]]?!', size: 84, v: 'HS' }, { t0: 29.6, t1: 31.0, txt: '[[피해야]] 해!', size: 90, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '[[물]]이다!!', size: 110, v: 'HS' }, { t0: 33.8, t1: 36.2, txt: '물이 보이면\n[[높은 곳]]으로 가요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[더 높이]]!!', size: 100, v: 'HS' },
  { t0: 40.4, t1: 42.4, txt: '일단 [[우산]]부터 펴자', size: 66, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[살았다]]…', size: 96, v: 'HC' },
  { t0: 44.8, t1: 47.0, txt: '마른 강바닥은\n[[순식간]]에 물이 차요', size: 50, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…근데 [[어디로]] 가지?', size: 68, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.0, txt: '터벅터벅', x: 700, y: 1000, size: 70, fill: '#FFE3A0', rot: 0.04 },
  { t0: 6.2, t1: 7.4, txt: '털썩', x: 760, y: 1160, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 11.1, t1: 12.4, txt: '번쩍', x: 560, y: 760, size: 100, fill: '#FFF08A', rot: 0.05, shake: 6 },
  { t0: 15.8, t1: 17.0, txt: '쿵쿵쿵', x: 520, y: 840, size: 84, fill: '#DDEBFF', rot: -0.04 },
  { t0: 23.0, t1: 24.4, txt: '우우웅', x: 560, y: 840, size: 88, fill: '#DDEBFF', rot: 0.04 },
  { t0: 27.6, t1: 29.4, txt: '쏴아아', x: 800, y: 980, size: 96, fill: '#BFE3FF', rot: -0.05, shake: 5 },
  { t0: 29.8, t1: 31.4, txt: '다다다', x: 330, y: 1040, size: 90, fill: '#FFE3A0', rot: 0.04, shake: 6 },
  { t0: 31.6, t1: 33.4, txt: '쏴아아', x: 330, y: 1040, size: 104, fill: '#BFE3FF', rot: -0.05, shake: 6 },
  { t0: 37.0, t1: 38.4, txt: '다다다', x: 560, y: 1000, size: 84, fill: '#FFE3A0', rot: 0.04, shake: 5 },
  { t0: 40.6, t1: 41.8, txt: '탁!', x: 380, y: 900, size: 96, fill: '#FFE3A0', rot: -0.05, shake: 5 },
];
function kfi(K, T) { if (T <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (T <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], (T - K[i][0]) / (K[i + 1][0] - K[i][0])); return K[K.length - 1][1]; }
const GY = 1400, BX0 = 600, BX1 = 1180, BTOP = 1200, BBOT = 1440;
const PX = T => kfi([[0, 170], [5.4, 330], [6.0, 330], [28.4, 330], [29.4, 500], [30.6, 620], [32.0, 700], [33.0, 760], [36.6, 760], [38.6, 790], [60, 790]], T);
function bankY(x) { const u = clamp((BX1 - x) / (BX1 - BX0)); return BTOP + 40 * u * (1 - u) + (BBOT - BTOP) * u * u; }
const lvlOf = T => lerp(20, 90, eio(seg(T, 28.0, 42.0)));
const floodK = T => seg(T, 27.4, 33.0);
function stg(T, o = {}) { stageD('day', T, 300, Object.assign({ sunX: 760, sunY: 430, sunR: 1.1, dusk: 0, heat: 0.45, wind: 0.2 }, o)); dBedGround(1330); }
function banks(T) { dBank(BX0, BX1, BTOP, BBOT, -1, '#EBCB92'); }
function flood(T) { const k = floodK(T); if (k > 0.001) dFlood(T, k, { y0: 1470, lvl: lvlOf(T), mirror: true }); }
function cloudL(T) { const a = eio(seg(T, 12.6, 15.6)); const g = eio(seg(T, 13.0, 31.0)); dRainCloud(lerp(280, 340, g), lerp(740, 660, g), lerp(0.5, 0.8, g), T, a, { flash: (T > 11.0 && T < 11.5 ? 0.9 : 0) }); }
function flashFX(T) { if (T < 11.0 || T > 11.6) return; const k = T < 11.2 ? 1 : (T < 11.3 ? 0.2 : (T < 11.4 ? 0.9 : 0.3 * (1 - (T - 11.4) / 0.2))); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 0.22 * k; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = k; ctx.translate(210, 760); ctx.scale(1.3, 1.3); ctx.beginPath(); ctx.moveTo(10, -40); ctx.lineTo(-30, 50); ctx.lineTo(0, 50); ctx.lineTo(-40, 150); ctx.lineTo(50, 30); ctx.lineTo(18, 30); ctx.lineTo(48, -40); ctx.closePath(); fs('#FFE95A', 5); ctx.restore(); }
function rainHere(T, a) { if (a <= 0.01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.strokeStyle = `rgba(190,215,245,${0.8 * a})`; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 42; i++) { const ph = (T * 1.7 + i * 0.173) % 1, x = (i * 97) % 1160 - 40, y = 560 + ph * 900; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 16, y + 42); ctx.stroke(); } ctx.restore(); }
const HN = (T, x, f, o, s = 1.1) => HD(T, x, f, o, s);
// ── A (0–5.4): 평평한 마른 강바닥을 걷는다 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); banks(T); const x = PX(T);
  const o = Object.assign({ eyes: T < 2.6 ? 'normal' : 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], lean: 6 }, walkP(T, 3.0, 16, 12));
  HN(T, x, GY, o); camEnd(); vignette(0.4);
});
// ── B (5.4–13.0): 쉬어갈까? · 번쩍 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); banks(T); const x = PX(T), sit = T >= 6.6; cloudL(T);
  if (T >= 6.4) bagMat(x - 10, 1440, 1.3, clamp(eoBack(seg(T, 6.4, 7.0))));
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  if (T >= 11.0) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [-1, -0.2], antStiff: 1 });
  sit ? HDc(T, x, 1426, 0.84, o) : HN(T, x, GY, Object.assign(o, walkP(T, 0, 0, 0)));
  flashFX(T); camEnd(); vignette(0.4);
  inset(740, 640, 420, 300, T, 8.3, 10.6, (w2, h2) => wadiDia(w2, h2, T, seg(T, 8.4, 10.4)), '#FFF4DC');
  exclaim(x, 760, T, 11.1, 12.6, 1.0, '!');
});
// ── C (13.0–22.4): 먼 곳 먹구름 · 여긴 맑다 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); banks(T); const x = PX(T); cloudL(T);
  bagMat(x - 10, 1440, 1.3, 1);
  let o = { eyes: 'normal', mouth: 'flat', open: 0.8, antStiff: 1, look: [-1, -0.1], armL: [-8, -8], armR: [8, 8] };
  if (T >= 17.8) Object.assign(o, { eyes: 'happy', mouth: 'smile', look: [0.6, -0.4], armR: [120 + Math.sin(T * 5) * 4, 40] });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'o', look: [-1, 0], armR: [8, 8] });
  HDc(T, x, 1426, 0.84, o); camEnd(); vignette(0.35);
  inset(740, 690, 420, 360, T, 20.0, 22.3, (w2, h2) => senseDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
});
// ── D (22.4–31.0): 물소리 · 홍수! · 달린다 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); const x = PX(T), run = T >= 28.4; cloudL(T); flood(T); banks(T);
  if (!run) bagMat(x - 10, 1440, 1.3, 1);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [-1, 0], armL: [-8, -8], armR: [8, 8], shiver: T >= 25 ? 0.6 : 0 };
  if (T >= 27.4) Object.assign(o, { eyes: 'wide', mouth: 'big', sweat: 1 });
  if (run) Object.assign(o, walkP(T, 8, 24, 20), { lean: 14, look: [0.3, -0.2], mouth: 'big', sweat: 1 });
  (run ? HN(T, x, run ? bankY(x) < 1400 && x > 600 ? bankY(x) : GY : GY, o) : HDc(T, x, 1426, T >= 24 ? 0.96 : 0.84, o));
  camEnd(); vignette(0.45);
  exclaim(x, 760, T, 22.9, 24.3, 1.0, '?'); exclaim(x, 760, T, 29.7, 30.9, 1.0, '!');
});
// ── E (31.0–40.0): 높은 곳으로 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); const x = PX(T), moving = (T < 33.0) || (T >= 36.6 && T < 38.8); cloudL(T); flood(T); banks(T);
  const fy = x > 600 ? bankY(x) : GY;
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [-1, 0.1], armL: [-8, -8], armR: [8, 8], sweat: 1 };
  if (moving) Object.assign(o, walkP(T, 8, 24, 20), { lean: 14, look: [0.6, -0.4], mouth: 'big' });
  if (T >= 33.8 && !moving) Object.assign(o, { eyes: 'normal', mouth: 'flat', look: [-1, 0.2], sweat: 0.3 });
  HN(T, x, fy, o); camEnd(); vignette(0.45);
  inset(330, 760, 420, 300, T, 33.8, 36.3, (w2, h2) => escapeDia(w2, h2, T, seg(T, 33.9, 36.1)), '#FFF4DC');
  exclaim(x, fy - 700, T, 31.5, 32.9, 1.0, '!');
});
// ── F (40.0–50.5): 우산 · 살았다 · 갈 곳이 없다 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); const x = PX(T), fy = bankY(x); cloudL(T); flood(T); banks(T);
  const op = T >= 40.4;
  let o = { eyes: 'tired', mouth: 'wobble', open: 0.8, antStiff: 1, look: [-1, 0.2], armL: [-8, -8], armR: [8, 8], sweat: 0.4 };
  if (op) Object.assign(o, { holdR: parasolHold(clamp(eio(seg(T, 40.4, 41.0))), T, -0.62), armR: [100, 130] });
  if (T >= 42.8) Object.assign(o, { eyes: 'closed', mouth: 'smile', cheeks: 0.4, look: [-0.6, 0.2] });
  if (T >= 44.8) Object.assign(o, { eyes: 'normal', mouth: 'smile', cheeks: 0, look: [-1, 0.2] });
  if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [-1, -0.3], tilt: -3 });
  HN(T, x, fy, o); rainHere(T, 0.6 * eio(seg(T, 38.0, 40.4))); camEnd(); vignette(0.45); exclaim(x, fy - 700, T, 47.5, 48.9, 1.0, '?');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); const x = PX(T), fy = bankY(x); cloudL(T); flood(T); banks(T);
  HN(T, x, fy, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, holdR: parasolHold(1, T, -0.62), armR: [100, 130], armL: [-8, -8], look: [-1, 0.1] });
  rainHere(T, 0.6); camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stg(T, { sunY: 470 }); const x = 560, fy = GY; dBank(-300, 380, 1080, 1440, 1, '#EBCB92');
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1);
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
