'use strict';
// ───────── DAY 4 · 첫 밤, 낙엽 쉼터 ─────────
const HF = { shoeR: false, wrapR: true };
function hh(x, feet, s, o) { haru(x, feet, s, Object.assign({}, HF, o)); }
function chh(x, feet, s, sy, o) { hh(x, feet, s, Object.assign({ sy, sx: 1 + (1 - sy) * 0.25, y: feet - FEET_Y * s * sy }, o)); }
function w2s(z, px, py, cx, cy, wx, wy) { return [cx + (wx - px) * z, cy + (wy - py) * z]; }
function pines(T, camX) { for (const [x, s, dy] of [[100, 0.5, 30], [330, 0.38, 14], [900, 0.46, 24], [1080, 0.34, 10], [1280, 0.5, 30]]) drawPine(x - camX * 0.5, HZ + dy, s, 1); }
function dayStage4(T, camX = 300, wb = 0.06) { worldBG(T, HZ, camX, wb); pines(T, camX); }
function bigTent(x, y, k, T, wind = 0) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  drawTwig(-170, -150, 400, -1.12, 22, '#6B4528'); drawTwig(170, -150, 400, 1.12, 22, '#6B4528');
  drawTwig(0, -330, 340, 0.03, 20, '#6B4528');
  drawUmbrella(0, -300, 1.15, 0.0, 1);
  ctx.restore();
}
function windStreaks(T, a = 0.8, y0 = 1000, y1 = 1400) {
  ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 6; ctx.lineCap = 'round';
  for (let i = 0; i < 9; i++) { const k = (T * 1.3 + i * 0.37) % 1, y = lerp(y0, y1, (i * 0.113) % 1), x = lerp(-100, 1200, k); ctx.globalAlpha = Math.sin(k * Math.PI) * a; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 60, y - 14, x + 150, y); ctx.stroke(); }
  ctx.restore();
}
function smallShelter(x, y, k, T) { // k:{floor,frame,cover}
  ctx.save();
  if (k.floor > 0) drawLeafPile(x, y + 10, 470, 50, 3, k.floor);
  if (k.frame > 0) { ctx.save(); ctx.translate(x, y); ctx.scale(k.frame, k.frame); drawTwig(-110, -80, 230, -1.05, 16, '#6B4528'); drawTwig(110, -80, 230, 1.05, 16, '#6B4528'); drawTwig(0, -150, 190, 0.02, 16, '#6B4528'); drawUmbrella(0, -150, 0.95, 0, 1); ctx.restore(); }
  if (k.cover > 0) { drawLeafPile(x - 150, y + 10, 300, 180, 7, k.cover); drawLeafPile(x + 150, y + 10, 300, 190, 9, k.cover); drawLeafPile(x, y - 130 * k.cover + 124, 340, 80, 5, k.cover); ell(x, y - 20, 70, 62); ctx.fillStyle = '#1F1A28'; ctx.fill(); }
  ctx.restore();
}
function leafBundle(s = 1) { return a => { ctx.save(); ctx.translate(0, -10); drawLeafPile(0, 30, 130 * s, 90 * s, 4, 1); ctx.restore(); }; }
function nightFX(T, o) { nightTint(T, Object.assign({ a: 0.66 }, o)); }
function dewy(x, y, a = 1) { /* placeholder */ }

// ── A (0–4): 해질녘 걷기 ──
defScene('A', 0, 4, (T, t) => {
  const camX = 300 + t * 70;
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3)); dayStage4(T, camX, 0.08);
  const wk = walkP(T, 5, 20, 16), sw = solWalkP(T, 5, 22);
  groundShadow(380, 1444, 120, 0.3);
  hh(380, 1440 - wk.bob, 1.1, { t: T, wind: 0.08, snow: 0.05, cup: 'hand', legL: wk.legL, legR: [wk.legR[0] * 0.5, wk.legR[1] * 0.5], armL: wk.armL, armR: [8, 8], eyes: t > 2.2 ? 'wide' : 'tired', mouth: t > 2.2 ? 'o' : 'frown', look: [0.8, 0.1], tilt: Math.sin(T * 5) * 3, lean: 3, antDroop: 0.6 });
  groundShadow(760, 1448, 105, 0.28);
  sol(760, 1444 - sw.bob, 1.12, { t: T, blush: 0.5, bunWave: 0.4, legL: sw.legL, legR: sw.legR, armL: sw.armL, armR: sw.armR, eyes: 'normal', mouth: 'smile', look: [0.5, 0.1] });
  camEnd(); nightFX(T, { fx: null }); drawSnow(T, { b: 0.08 }); vignette();
});
SUBS = [
  { t0: 0.5, t1: 2.3, txt: '벌써 [[해]]가 지네…', size: 88 }, { t0: 2.5, t1: 3.95, txt: '[[동굴]]부터 찾자!', size: 92 },
  { t0: 4.1, t1: 5.95, txt: '동굴이… [[없어]]!', size: 92 }, { t0: 6.1, t1: 7.95, txt: '영상에선 [[넓은 집]]이 최고랬어', size: 70 },
  { t0: 8.2, t1: 9.6, txt: '[[우산]]을 지붕 뼈대로!', size: 78 }, { t0: 9.8, t1: 10.95, txt: '[[큰 텐트]] 완성!', size: 92 },
  { t0: 11.1, t1: 12.7, txt: '[[밤]]이 됐다… 으슬으슬', size: 82 }, { t0: 12.9, t1: 14.7, txt: '넓어서 [[바람]]이 숭숭', size: 86 }, { t0: 14.9, t1: 16.9, txt: '[[바닥]]이 얼음장이야…', size: 84 },
  { t0: 19.3, t1: 20.95, txt: '[[솔]]…? 그건 뭐예요?', size: 80 }, { t0: 21.05, t1: 23.2, txt: '(솔) [[낙엽]]! [[바닥]]!', size: 88, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 23.4, t1: 24.95, txt: '[[작게]], 더 [[작게]]!', size: 88, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.2, t1: 27.9, txt: '[[바닥]]에 낙엽부터!', size: 88 }, { t0: 28.0, t1: 30.9, txt: '우산 지붕에 [[작은 뼈대]]', size: 80 }, { t0: 31.0, t1: 34.9, txt: '낙엽 [[이불]]을 덮고!', size: 88 },
  { t0: 35.2, t1: 37.6, txt: '몸 [[아래]]도 두껍게', size: 90 }, { t0: 37.8, t1: 40.1, txt: '몸 [[위]]도 두껍게', size: 92 }, { t0: 40.3, t1: 41.95, txt: '[[딱 맞게]] 작게!', size: 92 },
  { t0: 42.2, t1: 44.6, txt: '…[[따뜻해]]', size: 100 }, { t0: 44.8, t1: 47.2, txt: '[[우산]]이 바람을 막아주네', size: 80 }, { t0: 47.5, t1: 50.2, txt: '[[첫날 밤]], 살아남았다', size: 84 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.35, t1: 1.0, txt: '뚜벅뚜벅', x: 540, y: 1050, size: 70, fill: '#E8E8F5', rot: 0 },
  { t0: 4.3, t1: 5.3, txt: '휑~', x: 560, y: 800, size: 110, fill: '#fff', rot: 0.04 },
  { t0: 9.9, t1: 10.9, txt: '짜잔!', x: 540, y: 740, size: 130, fill: '#FFD23F', rot: -0.05, shake: 4 },
  { t0: 12.9, t1: 14.3, txt: '휘이잉', x: 330, y: 840, size: 110, fill: '#BFE3FF', rot: -0.08, shake: 5 },
  { t0: 11.4, t1: 12.3, txt: '덜덜', x: 800, y: 900, size: 100, fill: '#BFE3FF', rot: 0.08, shake: 6 },
  { t0: 26.3, t1: 27.4, txt: '푹신~', x: 300, y: 1000, size: 100, fill: '#FFD7A0', rot: -0.05 },
  { t0: 32.5, t1: 33.5, txt: '사각사각', x: 760, y: 1000, size: 90, fill: '#FFD7A0', rot: 0.05 },
  { t0: 56.8, t1: 58.2, txt: '아우우~', x: 640, y: 560, size: 130, fill: '#CFE0FF', rot: 0.05 },
  { t0: 57.7, t1: 59.4, txt: '곤두~', x: 730, y: 1000, size: 100, fill: '#FFB020', rot: -0.1, shake: 4 },
];

// ── B (4–11): 동굴 없음 → 큰 텐트 ──
defScene('B', 4, 11, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3)); dayStage4(T, 480, 0.06);
  const tent = eoBack(seg(t, 4.2, 5.2)) ;
  bigTent(780, 1440, clamp(tent), T);
  if (t > 2.3 && t < 5) { drawTwig(560, 1450 - Math.sin(t * 4) * 6, 220, 0.06, 18, '#6B4528'); }
  const hO = { t: T, wind: 0.05, snow: 0.05, cup: 'hand', look: [0.7, 0.3], antWave: 0.3, eyes: 'normal', mouth: 'flat', armL: [-8, -8], armR: [8, 8] };
  if (t < 0.9) { hO.eyes = 'wide'; hO.mouth = 'o'; hO.look = [-0.5, 0.1]; hO.armL = [-40, -150]; }
  if (t >= 0.9 && t < 2.3) { hO.eyes = 'tired'; hO.mouth = 'frown'; hO.look = [0.7, 0.3]; hO.antDroop = 0.8; }
  if (t >= 2.3 && t < 4.2) { hO.eyes = 'determined'; hO.mouth = 'smirk'; hO.armR = [50, 70 + 10 * Math.sin(t * 6)]; hO.lean = 8; }
  if (t >= 4.2 && t < 5.3) { hO.eyes = 'happy'; hO.mouth = 'big'; hO.armL = [-30, -150]; hO.armR = [30, 150]; }
  if (t >= 5.3) { hO.eyes = 'happy'; hO.mouth = 'smile'; hO.armR = [20, 160 - 12 * Math.sin(t * 8)]; hO.armL = [-8, -8]; }
  groundShadow(400, 1444, 120, 0.3);
  hh(400, 1440, 1.1, hO);
  camEnd(); nightFX(T, {}); drawSnow(T, { b: 0.07 }); vignette();
  drawTV(540, 640, 0.9, eoBack(seg(t, 2.0, 2.4)) * (1 - seg(t, 3.0, 3.3)), '생존 영상 #61', '"넓고 쾌적한 쉼터가 최고!"');
});

// ── C (11–17): 밤, 넓은 텐트는 춥다 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.1, 560, 1250, 540, 1180, 0, shakeXY(T, 0.5)); dayStage4(T, 480, 0.1);
  bigTent(560, 1460, 1, T);
  windStreaks(T, 0.8, 1080, 1440);
  const lie = eio(seg(t, 0.5, 1.6));
  groundShadow(520, 1450, 160, 0.3);
  hh(560, 1440, 1.0, { t: T, wind: 0.2, snow: 0.1, cup: 'none', shiver: 1.6, rot: 90 * lie, sx: 1, eyes: t < 0.5 ? 'tired' : 'squint', mouth: 'chatter', open: 0.6, armL: [26, 112], armR: [-26, -112], antDroop: 0.8, sweat: 0,
    y: lerp(1440 - FEET_Y * 1.0, 1440 - 52, lie) });
  if (t > 1.6) breath(660, 1380, T, 0.8, 1.2, 1, 1.0);
  camEnd(); nightFX(T, { a: 0.62 }); drawSnow(T, { b: 0.1 }); vignette();
  timeCard('밤 9시', T, 11.3, 12.5, 700);
  if (t > 3.9) { const k = eoBack(seg(t, 3.9, 4.3)); ctx.save(); ctx.translate(800, 760); ctx.scale(k, k); ell(0, 0, 130, 130); fs('rgba(30,36,70,.92)', 8, '#fff'); iconThermo(0, -22, 52); txt('땅 −15°C', 0, 74, 32, '#9FD0FF', { stroke: null }); ctx.restore(); }
});

// ── D (17–25): 솔 등장 → 낙엽 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.1, 600, 1250, 540, 1150, 0, shakeXY(T, 0.3)); dayStage4(T, 480, 0.08);
  bigTent(420, 1460, 0.95, T);
  const walk = eio(seg(t, 0, 2.4)), sx = lerp(1250, 830, walk), stop = t > 2.4;
  const w = solWalkP(T, 6, 26), bob = stop ? 0 : w.bob;
  // 하루: 텐트 안에서 일어나 맞이
  const up = eio(seg(t, 0.2, 1.4));
  hh(430, 1440, 1.0, { t: T, wind: 0.1, snow: 0.08, cup: 'none', shiver: 1.2, rot: lerp(90, 0, up), y: lerp(1440 - 52, 1440 - FEET_Y * 1.0, up), eyes: t < 1.4 ? 'squint' : (t > 2.4 ? 'normal' : 'tired'), mouth: t < 1.4 ? 'chatter' : (t > 4.0 ? 'o' : 'wobble'), armL: [26, 112], armR: [-26, -112], antDroop: 0.8, look: [0.8, 0.2] });
  const so = { t: T, blush: 0.5, bunWave: 0.5 };
  if (!stop) Object.assign(so, { legL: w.legL, legR: w.legR, armL: w.armL, armR: [60, 90], eyes: 'normal', mouth: 'flat', look: [-0.6, 0.2], holdR: leafBundle(1) });
  else if (t < 4.6) Object.assign(so, { eyes: 'normal', mouth: 'flat', look: [-0.7, 0.3], armL: [-8, -8], armR: [60, 90], holdR: leafBundle(1), tilt: 6 * Math.sin((t - 2.4) * 2.5) });
  else Object.assign(so, { eyes: 'smug', mouth: 'smile', look: [-0.7, 0.3], armR: [50, 80], holdR: leafBundle(1), armL: [-70, -100 - 10 * Math.sin(T * 5)] });
  groundShadow(sx, 1452, 105, 0.28); sol(sx, 1448 - bob, 1.12, so);
  // 낙엽 깔기
  if (t > 5.2) drawLeafPile(640, 1462, 380 * clamp(seg(t, 5.2, 6.2)), 50, 3, clamp(seg(t, 5.2, 6.2)));
  camEnd(); nightFX(T, { a: 0.62 }); drawSnow(T, { b: 0.08 }); vignette();
  exclaim(430, 980, T, 19.3, 19.9, 0.9, '?');
  if (t > 6.1 && t < 7.9) { const k = eoBack(seg(t, 6.1, 6.4)) * (1 - seg(t, 7.6, 7.9)); ctx.save(); ctx.translate(540, 700); ctx.scale(k, k); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-220, 0); ctx.lineTo(-90, 0); ctx.moveTo(220, 0); ctx.lineTo(90, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-130, -30); ctx.moveTo(-90, 0); ctx.lineTo(-130, 30); ctx.moveTo(90, 0); ctx.lineTo(130, -30); ctx.moveTo(90, 0); ctx.lineTo(130, 30); ctx.stroke(); txt('↔ 작게', 0, 78, 52, '#fff', { sw: 10 }); ctx.restore(); }
});

// ── E (25–35): 작은 쉼터 짓기 ──
defScene('E', 25, 35, (T, t) => {
  camBegin(1.05, 580, 1240, 540, 1120, 0, shakeXY(T, 0.2)); dayStage4(T, 480, 0.06);
  const PX = 590, PY = 1450;
  const k = { floor: t > 0.3 ? clamp(seg(t, 0.4, 2.6)) : 0, frame: t > 3.2 ? popK(t, 3.3, 0.5) : 0, cover: t > 6.4 ? clamp(seg(t, 6.5, 9.4)) : 0 };
  smallShelter(PX, PY, k, T);
  // 하루 / 솔
  const hO = { t: T, wind: 0.05, snow: 0.05, cup: 'none', lean: 6, look: [0.7, 0.3], eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8] };
  const mv = Math.sin(t * 7);
  if (t < 3.0) { hO.armR = [40, 60 + 15 * mv]; hO.holdR = leafBundle(0.7); }
  else if (t < 6.2) { hO.armR = [50 + 10 * mv, 80]; hO.holdR = a => { ctx.save(); ctx.rotate(1.0); drawTwig(0, -4, 110, 0, 10); ctx.restore(); }; }
  else if (t < 9.4) { hO.armR = [40, 60 + 15 * mv]; hO.holdR = leafBundle(0.7); }
  else { hO.armR = [20, 150 - 10 * Math.sin(t * 10)]; hO.eyes = 'happy'; hO.mouth = 'big'; }
  groundShadow(250, 1448, 120, 0.3); hh(250, 1444, 1.05, hO);
  const so = { t: T, blush: 0.5, bunWave: 0.4, look: [-0.5, 0.3], eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8], flip: -1 };
  if (t < 3.0) { so.armR = [lerp(10, 60, Math.abs(Math.sin(t * 3.5))), 70]; so.holdR = leafBundle(0.8); }
  else if (t < 6.2) { so.armR = [50, 80 + 8 * Math.sin(t * 6)]; so.holdR = a => { ctx.save(); ctx.rotate(1.0); drawTwig(0, -4, 100, 0, 9); ctx.restore(); }; }
  else if (t < 9.4) { so.armR = [lerp(10, 60, Math.abs(Math.sin(t * 3.5))), 70]; so.holdR = leafBundle(0.8); }
  else { so.eyes = 'happy'; so.mouth = 'big'; so.armL = [-30, -140]; so.armR = [30, 140]; so.flip = 1; so.look = [0, 0.1]; }
  groundShadow(930, 1452, 105, 0.28); sol(930, 1448, 1.1, so);
  camEnd(); nightFX(T, { a: 0.6 }); drawSnow(T, { b: 0.06 }); vignette();
  stepTracker(T, t, ['① 바닥 낙엽', '② 작은 뼈대', '③ 낙엽 이불'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 단면도 ──
function cutaway(T, t) {
  const k = eoBack(seg(t, 0.0, 0.5)); ctx.save(); ctx.translate(540, 985); ctx.scale(clamp(k, 0, 1.05) * 0.8, clamp(k, 0, 1.05) * 0.8);
  rrect(-480, -520, 960, 1040, 44); fs('#1C2448', 8, '#fff');
  ctx.save(); rrect(-480, -520, 960, 1040, 44); ctx.clip();
  // 하늘/눈 땅
  ctx.fillStyle = '#26305C'; ctx.fillRect(-480, -520, 960, 600);
  ctx.fillStyle = '#EAF3FF'; ctx.fillRect(-480, 190, 960, 330); ctx.fillStyle = '#B8CCE8'; for (let i = 0; i < 14; i++) { ctx.fillRect(-460 + i * 70, 240 + (i % 3) * 50, 36, 6); }
  txt('얼음 땅  −15°C', -250, 330, 44, '#5578A8', { stroke: null });
  // 아래 낙엽층
  const lb = clamp(seg(t, 0.4, 2.2)), lt = clamp(seg(t, 2.6, 4.4));
  const lowH = 28 + 70 * lb;
  ctx.save(); ctx.beginPath(); ctx.rect(-330, 190 - lowH, 660, lowH); ctx.clip(); drawLeafPile(0, 190, 700, 140, 3, 1); ctx.restore();
  // 위 낙엽층 (아치)
  const topH = 30 + 90 * lt;
  // 몸 (누운 하루)
  ctx.save(); ctx.beginPath(); ctx.rect(-480, -520, 960, 1040); ctx.clip();
  hh(-20, 190 - lowH + 8, 0.62, { t: T, cup: 'none', rot: 90, sx: 1, y: 190 - lowH - 38, x: -20, eyes: 'closed', mouth: 'smile', wind: 0, shiver: lt > 0.9 ? 0 : 0.8, armL: [-8, -8], armR: [8, 8], noGlasses: false });
  ctx.restore();
  // 위 낙엽
  ctx.save(); ctx.beginPath(); ctx.moveTo(-340, 190 - lowH + 12); ctx.quadraticCurveTo(0, 190 - lowH - 150 - topH, 340, 190 - lowH + 12); ctx.lineTo(340, 190 - lowH + 12 - topH * 0.0 - 4); ctx.closePath(); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(-360, 190 - lowH - 190 - topH + 90, 720, 190 + topH - 90 + 0); ctx.clip();
  if (lt > 0) { drawLeafPile(-215, 190 - lowH + 8, 250, 130 + topH * 0.5, 7, lt); drawLeafPile(215, 190 - lowH + 8, 250, 130 + topH * 0.5, 9, lt); drawLeafPile(0, 190 - lowH - 100, 520, 60 + topH * 0.7, 5, lt); }
  ctx.restore();
  // 열 화살표
  const ph = (T * 0.9) % 1;
  ctx.lineWidth = 9; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { const x = -90 + i * 70, a1 = 1 - lb * 0.8, a2 = 1 - lt * 0.85; ctx.strokeStyle = `rgba(255,110,90,${0.9 * a1})`; const yy = 200 + ((ph + i * 0.3) % 1) * 90; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x, yy + 36 * a1 + 6); ctx.stroke();
    ctx.strokeStyle = `rgba(255,150,90,${0.9 * a2})`; const y2 = -200 - ((ph + i * 0.3) % 1) * 90; ctx.beginPath(); ctx.moveTo(x, y2); ctx.lineTo(x, y2 - 36 * a2 - 6); ctx.stroke(); }
  ctx.restore();
  txt(lt > 0.5 ? '열이 갇힌다!' : (lb > 0.5 ? '아래로 새는 열 ↓' : '체온이 땅으로…'), 0, -440, 58, '#FFD23F', { sw: 12 });
  ctx.restore();
}
defScene('F', 35, 42, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, [0, 0]); dayStage4(T, 480, 0.04); camEnd(); dim(0.4, '12,14,40');
  cutaway(T, t);
  drawSnow(T, { b: 0.04 });
});

// ── G (42–50.5): 따뜻한 첫 밤 ──
function shelterView(T, t, o = {}) {
  const PX = 540, PY = 1440;
  smallShelter(PX, PY, { floor: 1, frame: 1, cover: 1 }, T);
}
defScene('G', 42, 50.5, (T, t) => {
  camBegin(1.35, 540, 1300, 540, 1130, 0, shakeXY(T, 0.15)); dayStage4(T, 480, 0.04);
  shelterView(T, t);
  // 입구에서 얼굴만 빼꼼 (하루) + 솔
  groundShadow(540, 1450, 120, 0.2);
  ctx.save(); ctx.beginPath(); ctx.rect(380, 1100, 330, 360); ctx.clip();
  hh(540, 1448, 0.6, { t: T, cup: 'none', rot: 0, sy: 1, y: 1448 - FEET_Y * 0.6 + 40, eyes: t < 2.2 ? 'closed' : (t > 5.8 ? 'happy' : 'normal'), mouth: t < 2.2 ? 'smile' : (t > 5.8 ? 'big' : 'smile'), blush: 0.7, look: [0.2, 0.3], antWave: 0.2 });
  ctx.restore();
  drawLeafPile(540, 1475, 300, 70, 11, 1);
  campFire(910, 1470, 0.7, T, 0.55, 0.6);
  camEnd();
  const fs0 = w2s(1.35, 540, 1300, 540, 1130, 910, 1390);
  nightFX(T, { fx: fs0[0], fy: fs0[1], fr: 520, fa: 0.55, a: 0.8 }); drawSnow(T, { b: 0.04 }); vignette();
  if (t > 1.5) { const hk = clamp(seg(t, 1.5, 2.2)); ctx.save(); ctx.globalAlpha = hk * (1 - seg(t, 5.0, 5.8)); iconThermo(850, 740, 46); ctx.restore(); }
  if (t > 3.0 && t < 8) { for (let i = 0; i < 3; i++) { const k = (T * 0.5 + i * 0.33) % 1; txt('z', 440 + i * 36 + k * 30, 1020 - k * 160, 52 + i * 12, `rgba(255,255,255,${1 - k})`, { stroke: null }); } }
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage4(T, 480, 0.05); smallShelter(540, 1440, { floor: 1, frame: 1, cover: 1 }, T); campFire(900, 1460, 0.8, T, 0.5);
  nightFX(T, { a: 0.5, fx: 900, fy: 1380, fr: 480, fa: 0.4 });
  dim(0.3, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 늑대 울음 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.1, 540, 1160, 540, 1060, 0, shakeXY(T, 0.15 + (t > 1.3 ? 0.4 : 0))); dayStage4(T, 480, 0.04);
  const howl = clamp(seg(t, 1.0, 1.8)) * (t < 3.8 ? 1 : 0.5);
  drawWolf(850, 990, 0.95, howl, T, '#0E1226');
  smallShelter(540, 1440, { floor: 1, frame: 1, cover: 1 }, T);
  campFire(190, 1470, 0.55, T, 0.4, 0.5);
  const peek = eio(seg(t, 0.0, 0.4));
  ctx.save(); ctx.beginPath(); ctx.rect(380, 1100, 330, 360); ctx.clip();
  const alert = t > 1.3;
  hh(540, 1448, 0.6, { t: T, cup: 'none', y: 1448 - FEET_Y * 0.6 + 40, eyes: t < 0.5 ? 'tired' : (alert ? 'wide' : 'determined'), mouth: alert ? 'o' : 'smile', open: 0.6, armR: [lerp(10, 125, eio(seg(t, 0.2, 0.7))) * (alert ? 0 : 1), 160], antStiff: alert ? 1 : 0, shiver: alert ? 0.8 : 0, sweat: alert ? 1 : 0, look: [0.8, -0.2] });
  ctx.restore();
  drawLeafPile(540, 1475, 300, 70, 11, 1);
  camEnd();
  const fs0 = w2s(1.1, 540, 1160, 540, 1060, 190, 1420);
  nightFX(T, { fx: fs0[0], fy: fs0[1], fr: 400, fa: 0.45, a: 0.8, moon: true, mx: 880, my: 330 });
  drawSnow(T, { b: 0.04 }); vignette();
  drawNext(t, 3.0);
});
