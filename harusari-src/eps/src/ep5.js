'use strict';
// ───────── DAY 5 · 돌로 칼 만들기 ─────────
const HF = { shoeR: false, wrapR: true };
function hh(x, feet, s, o) { haru(x, feet, s, Object.assign({}, HF, o)); }
function chh(x, feet, s, sy, o) { hh(x, feet, s, Object.assign({ sy, sx: 1 + (1 - sy) * 0.25, y: feet - FEET_Y * s * sy }, o)); }
function w2s(z, px, py, cx, cy, wx, wy) { return [cx + (wx - px) * z, cy + (wy - py) * z]; }
function camp5(T, a = 1) { drawStones(170, 1450, 0.9); drawLogs(170, 1454, 0.7); drawFlame(170, 1440, 30 * a, T); embers(170, 1420, T, 4, 60, 120); }
function scissorsProp(open = 0.25, broke = 0, sc = 0.75) { return a => { ctx.save(); ctx.rotate(1.25); drawOfficeScissors(0, 8, sc, 0, open, broke); ctx.restore(); }; }
function bladeProp(sc = 0.8) { return a => { ctx.save(); ctx.rotate(-0.15); drawBlade(58 * sc, 0, sc, 0); ctx.restore(); }; }
function hammerProp(sc = 0.9) { return a => { ctx.save(); drawHammerStone(14, -10, sc, 0.3); ctx.restore(); }; }
function lumpBlade(x, y, s, ang = 0) { // 두꺼운 돌덩이 칼 (하루 작품)
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineJoin = 'round';
  const P = [[-66, 8], [-52, -34], [-6, -50], [44, -46], [78, -30], [104, -2], [78, 24], [30, 34], [-30, 34]];
  ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px, py + 20) : ctx.moveTo(px, py + 20)); ctx.closePath(); fs('#3F3D47', 7);
  ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.closePath(); fs('#6E6B76', 7);
  ctx.beginPath(); ctx.moveTo(-44, -28); ctx.lineTo(-4, -42); ctx.lineTo(48, -38); ctx.lineTo(90, -8); ctx.lineWidth = 8; ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.18)'; ell(-12, -8, 26, 12); ctx.fill(); ctx.fillStyle = 'rgba(0,0,0,.2)'; ell(40, 10, 20, 10); ctx.fill();
  ctx.fillStyle = '#8B5A33'; rrect(-92, -6, 32, 18, 6); fs('#8B5A33', 5); ctx.restore();
}
function eyeGlasses(x, y, s, k) { // 눈 + 안경 아이콘
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  ell(0, 0, 70, 46); fs('#fff', 8); ell(0, 0, 26, 26); fs('#4B7BD8', 5); ell(0, 0, 11, 11); ctx.fillStyle = '#1A1A2A'; ctx.fill();
  ell(-40, 0, 62, 62); fs('rgba(190,225,255,.45)', 9, '#16100C'); ell(40, 0, 62, 62); fs('rgba(190,225,255,.45)', 9, '#16100C');
  ctx.beginPath(); ctx.moveTo(-6, -4); ctx.lineTo(6, -4); ctx.lineWidth = 8; ctx.strokeStyle = '#16100C'; ctx.stroke();
  ctx.restore();
}
function stump5(x, top, w) {
  ctx.save(); ctx.translate(x, top); rrect(-w / 2, 0, w, 1470 - top, 22); fs('#8B5A33', 7);
  ctx.save(); rrect(-w / 2, 0, w, 1470 - top, 22); ctx.clip(); ctx.strokeStyle = 'rgba(60,35,15,.38)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * w / 7, 24); ctx.lineTo(i * w / 7 + 8, 1470 - top); ctx.stroke(); } ctx.restore();
  ell(0, 0, w / 2, 24); fs('#D9B27C', 7); ell(0, 0, w / 4, 11); ctx.strokeStyle = 'rgba(120,80,40,.55)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore();
}
function panel5(x, y, w, h, k, a = 0.94) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); rrect(-w / 2, -h / 2, w, h, 40); fs(`rgba(236,244,255,${a})`, 8, '#fff'); ctx.restore(); }

// ── A (0–4): 아침, 솔이 가죽을 들고 오다 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3)); dayStage(T, 300, 0.1); camp5(T);
  const sw = solWalkP(T, 6, 24), sx = lerp(1350, 800, eio(seg(t, 0, 2.0))), stop = t > 2.0;
  const yawn = t < 0.9;
  groundShadow(420, 1444, 120, 0.3);
  hh(420, 1440, 1.1, { t: T, wind: 0.05, snow: 0.03, cup: 'none', eyes: yawn ? 'closed' : (t < 2.3 ? 'sparkle' : 'determined'), mouth: yawn ? 'big' : (t < 2.3 ? 'big' : 'smirk'), open: 0.8,
    armR: yawn ? [-20, -150] : (t < 2.3 ? [-26, -120] : [10, 30]), armL: yawn ? [20, 150] : (t < 2.3 ? [26, 120] : [-8, -8]), antWave: 0.5, look: [0.7, 0.1] });
  groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444 - (stop ? 0 : sw.bob), 1.12, { t: T, blush: 0.5, bunWave: 0.4, legL: stop ? [3, 0] : sw.legL, legR: stop ? [-3, 0] : sw.legR, armL: stop ? [-8, -8] : sw.armL, armR: stop ? [30, 20] : sw.armR, eyes: stop ? 'smug' : 'normal', mouth: stop ? 'smile' : 'flat', look: [-0.6, 0.1],
    holdR: a => { ctx.save(); ctx.translate(10, 40); ctx.rotate(0.35 + Math.sin(T * 5) * 0.03); drawHide(0, 20, 190, 170, 3); ctx.restore(); } });
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  exclaim(420, 800, T, 0.9, 1.7, 0.9);
});
SUBS = [
  { t0: 0.5, t1: 2.3, txt: '오! [[가죽]]이다!', size: 92 }, { t0: 2.5, t1: 3.95, txt: '[[조끼]] 만들어야지!', size: 88 },
  { t0: 4.1, t1: 5.95, txt: '[[사무용 가위]] 나가신다!', size: 82 }, { t0: 6.1, t1: 7.95, txt: '가죽쯤이야… [[으으]]!', size: 84 },
  { t0: 8.2, t1: 9.6, txt: '왜 [[안 잘려]]…?', size: 88 }, { t0: 9.8, t1: 10.95, txt: '[[가위]]가 나갔다…', size: 90 },
  { t0: 11.1, t1: 12.7, txt: '영상에선 [[돌]]을 쳐서 칼을', size: 76 }, { t0: 12.9, t1: 14.7, txt: '그냥 [[세게]] 때리면 되지!', size: 78 }, { t0: 14.9, t1: 16.9, txt: '[[안경]] 덕에 눈 살았다…', size: 80 },
  { t0: 19.3, t1: 20.95, txt: '솔… [[제대로]] 알려줘요', size: 82 }, { t0: 21.05, t1: 23.2, txt: '(솔) [[단단한 돌]]!', size: 88, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 23.4, t1: 24.95, txt: '(솔) [[비스듬히]] 쳐요!', size: 82, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.2, t1: 27.9, txt: '[[단단한 돌]]을 망치로', size: 86 }, { t0: 28.0, t1: 30.9, txt: '[[비스듬히]] 쳐서 [[얇게]]', size: 86 }, { t0: 31.0, t1: 34.9, txt: '파편 조심! [[눈]]을 보호', size: 86 },
  { t0: 35.2, t1: 37.6, txt: '나도 해볼게! [[쾅]]!', size: 90 }, { t0: 37.8, t1: 40.1, txt: '(솔) [[비스듬히]]라고요!!', size: 78, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 40.3, t1: 41.95, txt: '[[내 칼]] 완성!', size: 96 },
  { t0: 42.2, t1: 44.6, txt: '솔의 [[돌날]]은 쓱~', size: 88 }, { t0: 44.8, t1: 47.2, txt: '[[가죽]]이 술술 잘려요', size: 86 }, { t0: 47.5, t1: 50.2, txt: '[[조끼]] 완성! [[따뜻해]]', size: 86 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.2, t1: 0.9, txt: '하암~', x: 420, y: 760, size: 100, fill: '#fff', rot: -0.05 },
  { t0: 0.35, t1: 1.2, txt: '터벅터벅', x: 860, y: 1000, size: 70, fill: '#E8E8F5', rot: 0.04 },
  { t0: 6.4, t1: 7.4, txt: '싹둑?', x: 640, y: 1100, size: 100, fill: '#E7ECF5', rot: -0.05, shake: 3 },
  { t0: 7.65, t1: 8.5, txt: '챙!!', x: 600, y: 1040, size: 150, fill: '#FFD23F', rot: -0.07, shake: 9 },
  { t0: 13.0, t1: 14.5, txt: '쾅! 쾅! 쾅!', x: 600, y: 1000, size: 100, fill: '#FFD23F', rot: 0.05, shake: 7 },
  { t0: 14.7, t1: 15.4, txt: '탁!', x: 330, y: 880, size: 130, fill: '#BFE3FF', rot: -0.08, shake: 6 },
  { t0: 28.7, t1: 29.4, txt: '탁!', x: 650, y: 1040, size: 100, fill: '#FFD23F', rot: 0.06 },
  { t0: 29.5, t1: 30.2, txt: '탁!', x: 650, y: 1040, size: 100, fill: '#FFD23F', rot: -0.06 },
  { t0: 36.5, t1: 37.7, txt: '쾅!!', x: 640, y: 1010, size: 140, fill: '#FF8A2B', rot: 0.05, shake: 8 },
  { t0: 43.0, t1: 44.6, txt: '쓱~', x: 700, y: 1100, size: 110, fill: '#fff', rot: -0.04 },
  { t0: 58.1, t1: 58.9, txt: '툭.', x: 640, y: 1090, size: 120, fill: '#fff', rot: 0.05, shake: 4 },
  { t0: 58.7, t1: 59.9, txt: '하아…', x: 860, y: 780, size: 110, fill: '#CFE0FF', rot: 0.04 },
];

// ── B (4–11): 가위로 가죽 ──
defScene('B', 4, 11, (T, t) => {
  const hitShake = t > 3.5 && t < 3.9 ? 1.4 : 0;
  camBegin(1.1, 620, 1250, 540, 1180, 0, shakeXY(T, 0.3 + hitShake)); dayStage(T, 300, 0.07);
  stump5(640, 1336, 400); drawHide(640, 1320, 380, 64, 3);
  const flourish = t < 1.0, snip = t >= 1.0 && t < 3.5, broke = t >= 3.5, stare = t >= 4.2;
  const open = snip ? 0.05 + 0.22 * (0.5 + 0.5 * Math.sin(t * 15)) : (flourish ? 0.25 : 0.2);
  const eff = snip ? Math.sin(t * 15) : 0;
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440, 1.1, { t: T, wind: 0.04, snow: 0.03, cup: 'none', eyes: flourish ? 'determined' : (snip ? 'squint' : (stare ? 'dot' : 'wide')), mouth: flourish ? 'smirk' : (snip ? 'chatter' : (stare ? 'wobble' : 'o')), open: 0.7,
    armR: flourish ? [lerp(10, 120, eio(seg(t, 0.1, 0.8))), lerp(10, 150, eio(seg(t, 0.1, 0.8)))] : (snip ? [46 + eff * 3, 58 + eff * 5] : [40, 55]), armL: snip ? [20, 30] : [-8, -8],
    sweat: snip ? 1 : (stare ? 1 : 0), antDroop: stare ? 0.8 : 0, shiver: snip ? 0.6 : 0, holdR: scissorsProp(open, broke ? 1 : 0), look: [0.8, 0.5], antWave: 0.3 });
  // 날 조각
  if (t > 3.5 && t < 4.6) { const u = t - 3.5; ctx.save(); ctx.translate(560 + u * 190, 1280 - 340 * u + 700 * u * u); ctx.rotate(u * 14); ctx.beginPath(); ctx.moveTo(-14, 10); ctx.lineTo(0, -16); ctx.lineTo(14, 8); ctx.closePath(); fs('#EAF0F8', 4); ctx.restore(); }
  if (snip) for (let i = 0; i < 3; i++) { const k = (t * 3 + i * 0.33) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(560 + i * 24, 1290 - k * 20); ctx.lineTo(560 + i * 24 - 10, 1310 - k * 20); ctx.stroke(); ctx.restore(); }
  groundShadow(960, 1448, 105, 0.28);
  sol(960, 1444, 1.1, { t: T, blush: 0.5, bunWave: 0.4, eyes: t < 3.5 ? 'squint' : (t < 5 ? 'wide' : 'closed'), mouth: t < 3.5 ? 'flat' : (t < 5 ? 'o' : 'flat'),
    armL: [-8, -8], armR: t > 5.0 ? [-170, -170] : (t < 3.5 ? [20, 100] : [8, 8]), look: [-0.7, 0.4], tilt: t > 5.0 ? 8 * Math.sin((t - 5) * 3) : 0 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  exclaim(300, 960, T, 7.6, 8.5, 0.9);
  if (flourish) { sparkle(520, 1250, 26 * seg(t, 0.8, 1.0), T, '#fff'); }
});

// ── C (11–17): 영상 → 마구 때리기 → 안경 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.05, 560, 1240, 540, 1200, 0, shakeXY(T, 0.4 + (t > 1.8 && t < 3.7 ? 0.9 : 0))); dayStage(T, 300, 0.07);
  const bash = t >= 1.8 && t < 3.7, hit = t >= 3.7;
  const ph = bash ? (t - 1.8) * 6.2 : 0, sw = bash ? Math.sin(ph * TAU) : 0;
  const nodJ = bash ? Math.sin(ph * TAU * 2) * 3 : 0;
  stump5(600, 1336, 380); drawNodule(560, 1296 + nodJ, 1.4, 0.05, { flaked: bash || hit });
  if (bash) for (let k = 0; k < 6; k++) shardBurst(560, 1270, T, 12.8 + 0.1 + k * 0.32, 8, 3 + k, 260);
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440, 1.1, { t: T, wind: 0.04, snow: 0.03, cup: 'none', eyes: t < 1.8 ? 'sparkle' : (bash ? 'determined' : (t < 4.0 ? 'wide' : (t < 5.6 ? 'squint' : 'happy'))), mouth: t < 1.8 ? 'smile' : (bash ? 'big' : (t < 4.0 ? 'o' : 'smile')), open: 0.8,
    armR: bash ? [lerp(48, 140, 0.5 + 0.5 * sw), lerp(58, 165, 0.5 + 0.5 * sw)] : (t < 1.8 ? [10, 10] : [30, 50]), armL: bash ? [30, 40] : [-8, -8], holdR: hammerProp(0.95),
    tilt: hit ? -12 * Math.exp(-(t - 3.7) * 2) : 0, sweat: t > 4.2 ? 1 : 0, look: t < 1.8 ? [0.2, -0.7] : [0.8, 0.6], antWave: 0.4, antStiff: t > 3.7 && t < 4.4 ? 1 : 0, shiver: bash ? 0.7 : 0 });
  if (t > 3.45 && t < 3.95) { const u = (t - 3.45) / 0.3, k = clamp(u); ctx.save(); ctx.translate(lerp(570, 340, k), lerp(1280, 990, k) - Math.sin(k * Math.PI) * 120); ctx.rotate(k * 9); ctx.beginPath(); ctx.moveTo(-9, 6); ctx.lineTo(0, -12); ctx.lineTo(10, 5); ctx.closePath(); fs('#4C4A52', 3); ctx.restore(); }
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  drawTV(540, 740, 0.85, eoBack(seg(t, 0.05, 0.45)) * (1 - seg(t, 1.5, 1.8)), '생존 영상 #113', '"돌은 세게 때려라" · LV.MAX');
  const gl = [300, 935];
  if (t > 3.7 && t < 4.4) { sparkle(gl[0], gl[1], 70 * eoBack(seg(t, 3.72, 3.95)) * (1 - seg(t, 4.2, 4.4)), T, '#fff'); }
  pin('안경 = 보호구!', '파편을 막아줬어요', 700, 800, gl[0] + 30, gl[1] + 8, T, 15.1, 16.8, '#E4F7FF');
  if (t > 4.0 && t < 4.9) exclaim(300, 790, T, 15.0, 15.9, 0.9);
});

// ── D (17–25): 솔이 돌을 보여줌 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3)); dayStage(T, 300, 0.07);
  const crouch = t > 3.0 && t < 4.6, pickup = eio(seg(t, 3.0, 4.2)), stand = t >= 4.6;
  groundShadow(330, 1444, 120, 0.3);
  hh(330, 1440, 1.1, { t: T, wind: 0.04, snow: 0.03, cup: 'none', eyes: t < 2.3 ? 'tired' : (t < 4.6 ? 'normal' : 'sparkle'), mouth: t < 2.3 ? 'wobble' : (t < 4.6 ? 'smile' : 'big'), open: 0.7, look: [0.8, 0.1],
    armL: t < 2.3 ? [-8, -8] : [-24, -118], armR: t < 2.3 ? [24, 40] : [28, 110], holdR: t < 2.3 ? scissorsProp(0.1, 1, 0.5) : null, antDroop: t < 2.3 ? 0.7 : 0, antWave: 0.4 });
  const sy = crouch ? 0.8 : 1;
  // 땅 위 돌 (솔이 집기 전)
  if (t < 3.6) { drawHammerStone(520, 1420, 1.3, 0.3); drawNodule(660, 1415, 1.5, 0.05); }
  const handsUp = t >= 4.2;
  groundShadow(800, 1448, 105, 0.28);
  crouchS(800, 1444, 1.12, sy, { t: T, blush: 0.5, bunWave: 0.4, eyes: t < 2.6 ? 'normal' : 'smug', mouth: t < 2.6 ? 'flat' : 'smile', look: [-0.7, 0.3],
    armL: handsUp ? [-20, -90] : (crouch ? [-24, -24] : [-8, -8]), armR: handsUp ? [30, 100] : (crouch ? [-20, -20] : [8, 8]),
    holdL: handsUp ? (a => { ctx.save(); drawNodule(-10, -10, 0.85, 0.1); ctx.restore(); }) : null, holdR: handsUp ? (a => { ctx.save(); drawHammerStone(10, -10, 0.9, 0.3); ctx.restore(); }) : null });
  if (stand) {
    pin('망치돌', '단단한 돌', 880, 860, 940, 1230, T, 21.3, 23.4, '#E4F0FF');
    pin('몸돌', '부싯돌 덩어리', 620, 860, 650, 1230, T, 21.6, 23.6, '#FFF1B8');
  }
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  exclaim(330, 950, T, 19.3, 19.9, 0.9);
});

// ── E (25–35): 돌 깨기 도해 ──
defScene('E', 25, 35, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.15)); dayStage(T, 300, 0.07); camEnd(); dim(0.4, '10,14,30');
  const pk = eoBack(seg(t, 0.1, 0.5));
  panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    // ① 망치돌 (t 0.2–2.9)
    if (t < 2.95) {
      const a1 = eoBack(seg(t, 0.2, 0.6));
      drawHammerStone(340, 1040, 3.0 * a1, 0.2); txt('○ 단단한 돌', 340, 1250, 52, '#2E8B4A', { sw: 11 });
      const crumble = seg(t, 1.3, 2.2);
      if (crumble < 0.12) drawStone(740, 1040, 2.4, { t: T });
      ctx.save(); ctx.translate(740, 1040); for (let i = 0; i < 7; i++) { const ang = i * 0.9, d = crumble * 120; ctx.save(); ctx.translate(Math.cos(ang) * d * 0.7, Math.sin(ang) * d * 0.4 + crumble * crumble * 140); ctx.rotate(ang + crumble * 4); ctx.globalAlpha = (crumble > 0.05 ? 1 : 0) * (1 - crumble * 0.6); ell(0, 0, 48 - i * 4, 38 - i * 3); fs('#B9B2A6', 6); ctx.restore(); } ctx.restore();
      txt('✕ 무른 돌', 740, 1250, 52, '#D83B2B', { sw: 11 });
    }
    // ② 비스듬히 (t 2.9–6.0)
    if (t >= 2.9 && t < 6.05) {
      const u = t - 2.9;
      drawNodule(540, 1120, 3.4, 0.05, { flaked: u > 2.2 });
      const per = 0.85, st = Math.floor(u / per), pp = (u % per) / per;
      const swing = pp < 0.5 ? eio(pp / 0.5) : 1 - eio((pp - 0.5) / 0.5) * 0.9;
      drawHammerStone(lerp(900, 712, swing), lerp(830, 985, swing), 2.0, 0.2 + swing * 0.8);
      ctx.save(); ctx.setLineDash([14, 12]); ctx.strokeStyle = '#E4572E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(900, 790); ctx.lineTo(710, 985); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(710, 985); ctx.lineTo(860, 985); ctx.strokeStyle = '#4B5563'; ctx.lineWidth = 6; ctx.stroke();
      ctx.beginPath(); ctx.arc(710, 985, 100, -0.78, 0); ctx.strokeStyle = '#E4572E'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
      txt('약 45°', 890, 930, 48, '#E4572E', { sw: 11 });
      for (let k = 0; k < 3; k++) { const fu = clamp((u - (k + 1) * per + per * 0.5) / 0.7); if (u < (k + 1) * per - per * 0.5) continue; if (fu < 1) drawFlake(lerp(640, 330 + k * 80, fu), lerp(960, 1290, fu * fu) - Math.sin(fu * Math.PI) * 100, 1.7, fu * 6); else drawFlake(330 + k * 90, 1300, 1.7, 0.3 + k); }
      const bl = eoBack(seg(u, 2.4, 2.9)); if (bl > 0) { drawBlade(400, 830, 1.1 * bl, -0.12); txt('얇은 날!', 400, 905, 46, '#2E5AAC', { sw: 10 }); }
    }
    // ③ 눈 보호 (t 6.0–10.0)
    if (t >= 6.0) {
      const u = t - 6.0;
      eyeGlasses(370, 1060, 2.2, eoBack(seg(u, 0.1, 0.6)));
      for (let k = 0; k < 4; k++) shardBurst(760, 1060, T, 31.2 + k * 0.9, 10, 20 + k, 340);
      drawNodule(800, 1110, 2.2, 0.05, { flaked: true });
      const arrowK = seg(u, 0.5, 1.2);
      ctx.save(); ctx.globalAlpha = arrowK; ctx.strokeStyle = '#E4572E'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(690, 990); ctx.lineTo(560, 1040); ctx.stroke(); ctx.beginPath(); ctx.moveTo(588, 1008); ctx.lineTo(554, 1042); ctx.lineTo(594, 1066); ctx.stroke(); ctx.restore();
      txt('파편 조심!', 540, 835, 64, '#D83B2B', { sw: 13, sc: eoBack(seg(u, 0.2, 0.6)) });
      if (u > 1.2) txt('안경 · 눈 가리기', 380, 1260, 46, '#2E5AAC', { sw: 10 });
    }
    ctx.restore();
  }
  stepTracker(T, t, ['① 망치돌', '② 비스듬히', '③ 눈 보호'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 하루의 시도 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.05, 600, 1240, 540, 1200, 0, shakeXY(T, 0.3 + (t > 1.2 && t < 3.0 ? 0.6 : 0))); dayStage(T, 300, 0.07);
  const bash = t >= 1.2 && t < 3.0, done = t >= 5.0;
  const ph = bash ? (t - 1.2) * 3.4 : 0, sw = bash ? Math.sin(ph * TAU) : 0;
  stump5(600, 1336, 380);
  if (!done) drawNodule(560, 1296 + (bash ? Math.sin(ph * TAU * 2) * 3 : 0), 1.4, 0.05, { flaked: t > 2.0 });
  if (bash) for (let k = 0; k < 5; k++) shardBurst(560, 1270, T, 36.3 + k * 0.38, 7, 3 + k, 220);
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: done ? 'sparkle' : 'determined', mouth: done ? 'big' : (bash ? 'big' : 'smirk'), open: 0.8,
    armR: done ? [lerp(40, 110, eio(seg(t, 5.0, 5.7))), lerp(55, 165, eio(seg(t, 5.0, 5.7)))] : (bash ? [lerp(48, 140, 0.5 + 0.5 * sw), lerp(58, 165, 0.5 + 0.5 * sw)] : [40, 55]), armL: bash ? [30, 40] : [-8, -8],
    holdR: done ? (a => { ctx.save(); lumpBlade(40, -70, 1.0, -0.5); ctx.restore(); }) : hammerProp(0.95), look: [0.8, 0.5], antWave: 0.3, sweat: t > 3 && !done ? 1 : 0 });
  groundShadow(940, 1448, 105, 0.28);
  sol(940, 1444, 1.1, { t: T, blush: 0.5, bunWave: 0.4, eyes: t < 2.4 ? 'normal' : (done ? 'squint' : 'wide'), mouth: t < 2.4 ? 'flat' : (done ? 'flat' : 'o'), look: [-0.7, 0.3],
    armL: t > 2.4 && !done ? [-30 + Math.sin(T * 14) * 12, -140] : [-8, -8], armR: done ? [-170, -170] : [8, 8], tilt: t > 2.4 && !done ? Math.sin(T * 10) * 3 : 0, sweat: t > 2.4 && !done ? 1 : 0 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  exclaim(940, 940, T, 37.4, 38.4, 1.0, '!!');
  if (done) { sparkle(430, 1000, 40 * popK(t, 5.2), T, '#fff'); }
  stepTracker(T, t, ['① 망치돌', '② 비스듬히', '③ 눈 보호'], [0.0, 99, 99], 650);
});

// ── G (42–50.5): 솔의 돌날 → 조끼 ──
defScene('G', 42, 50.5, (T, t) => {
  const part2 = t >= 4.5;
  camBegin(1.05, 640, 1240, 540, 1200, 0, shakeXY(T, 0.25)); dayStage(T, 300, 0.07);
  if (!part2) {
    const cut = eio(seg(t, 0.8, 3.2));
    const x1 = lerp(790, 440, cut);
    groundShadow(300, 1444, 120, 0.3);
    hh(300, 1440, 1.0, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: t < 3.4 ? 'sparkle' : 'happy', mouth: 'big', open: 0.8, armR: [-10, -40], armL: [-8, -8], look: [0.8, 0.5], antWave: 0.5 });
    sol(x1 + 175, 1410, 1.0, { t: T, blush: 0.5, bunWave: 0.4, eyes: 'smug', mouth: 'smile', look: [-0.7, 0.5], armR: [8, 8], armL: [-12 + Math.sin(t * 9) * 4, -10],
      holdL: a => { ctx.save(); ctx.scale(-1, 1); ctx.rotate(0.05); drawBlade(48, 0, 0.7, 0); ctx.restore(); } });
    stump5(600, 1336, 380); drawHide(600, 1322, 380, 64, 3);
    ctx.strokeStyle = '#3A2410'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(790, 1322); ctx.lineTo(x1, 1322); ctx.stroke();
    for (let i = 0; i < 4; i++) { const k = (t * 2.2 + i * 0.25) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * (cut > 0 && cut < 1 ? 1 : 0); ell(x1 + i * 12, 1310 - k * 40, 6, 3); ctx.fillStyle = '#E3B574'; ctx.fill(); ctx.restore(); }
  } else {
    flash(T, 46.5, 0.35, 0.8, '#fff');
    drawHide(860, 1440, 300, 90, 5);
    groundShadow(430, 1444, 120, 0.3);
    hh(430, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', vest: 1, eyes: 'happy', mouth: 'big', open: 0.8, armR: [100, 120 + 15 * Math.sin(T * 6)], armL: [-100, -120 - 15 * Math.sin(T * 6)], antWave: 0.6, look: [0.3, 0.1] });
    groundShadow(800, 1448, 100, 0.28);
    sol(800, 1444, 1.1, { t: T, blush: 0.6, bunWave: 0.5, eyes: 'smug', mouth: 'smile', look: [-0.7, 0.2], armL: [-8, -8], armR: [30, 90], holdR: bladeProp(0.6) });
    sparkle(480, 1020, 30 * Math.abs(Math.sin(T * 5)), T, '#fff'); sparkle(360, 1090, 22 * Math.abs(Math.sin(T * 5 + 1)), T, '#FFE9A8');
  }
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  if (!part2) pin('돌날 = 가죽도 쓱', '얇은 날이 핵심', 440, 800, 470, 1285, T, 43.3, 45.4, '#FFF1B8');
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); camp5(T, 1.3); drawHammerStone(780, 1440, 1.3, 0.3); drawNodule(900, 1436, 1.3, 0.05, { flaked: true }); drawBlade(620, 1430, 0.9, -0.1);
  dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 두부(눈 큐브)도 못 자름 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2 + (t > 2.5 && t < 2.8 ? 0.8 : 0))); dayStage(T, 300, 0.05);
  const swing = t > 1.9 && t < 3.2 ? (t < 2.6 ? eio(seg(t, 1.9, 2.6)) : 1 - eio(seg(t, 2.6, 3.2)) * 0.6) : (t >= 3.2 ? 0.4 : 0);
  const bounced = t >= 2.6;
  const sq = t > 2.6 && t < 3.0 ? 1 - 0.14 * Math.sin(seg(t, 2.6, 3.0) * Math.PI) : 1;
  stump5(600, 1336, 380); ctx.save(); ctx.translate(560, 1268); ctx.scale(1, sq); drawSnowCube(0, 0, 1.3); ctx.restore();
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', vest: 1, eyes: t < 1.9 ? 'happy' : (t < 2.6 ? 'smug' : 'wide'), mouth: t < 1.9 ? 'smile' : (t < 2.6 ? 'smirk' : 'o'), open: 0.7,
    armR: t < 1.9 ? [10, 20] : [lerp(150, 50, swing), lerp(170, 62, swing)], armL: [-8, -8], holdR: a => { ctx.save(); lumpBlade(40, 10, 0.75, 0.45); ctx.restore(); },
    sweat: t > 2.8 ? 1 : 0, antDroop: t > 2.8 ? 0.8 : 0, look: [0.8, 0.4] });
  const sigh = t > 3.0;
  groundShadow(940, 1448, 100, 0.28);
  sol(940, 1444, 1.1, { t: T, blush: 0.5, bunWave: 0.4, eyes: sigh ? 'closed' : 'normal', mouth: sigh ? 'o' : 'smile', look: [-0.7, 0.2], armL: [-8, -8], armR: sigh ? [-170, -170] : [8, 8], tilt: sigh ? 8 * Math.sin((t - 3.0) * 3) : 0 });
  if (sigh) breath(880, 1090, T, 1.6, 1.0, -1, 1);
  camEnd(); drawSnow(T, { b: 0.04 }); vignette();
  drawNext(t, 3.0);
});
