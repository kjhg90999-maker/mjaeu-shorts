'use strict';
// ───────── DAY 6 · 도토리 우리기 ─────────
function solPouch() { return a => { ctx.save(); ctx.translate(14, 44); ctx.rotate(0.3); drawPouch(0, 0, 0.62, 0, 3); ctx.restore(); }; }
function bits(x, y, T, t0, n = 8, seed = 3, h = 240, col = '#C9A06B') {
  const u = T - t0; if (u < 0 || u > 0.8) return; const r = rng(seed); ctx.save();
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 2.4, sp = (0.5 + r() * 0.9) * h; const px = x + Math.cos(a) * sp * u, py = y + Math.sin(a) * sp * u + 700 * u * u; ctx.save(); ctx.translate(px, py); ctx.rotate(r() * 6 + u * 10); ctx.globalAlpha = 1 - u / 0.85; ell(0, 0, 9, 6); fs(col, 3.5); ctx.restore(); }
  ctx.restore();
}
const BR = '#8A5226', BR2 = '#B98A55', BR3 = '#E8D9B0';

// ── A (0–4): 꼬르륵 → 솔이 도토리 주머니를 들고 옴 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3)); dayStage(T, 300, 0.06); camp5(T);
  const sw = solWalkP(T, 6, 24), sx = lerp(1350, 800, eio(seg(t, 0.2, 2.0))), stop = t > 2.0, happy = t > 2.3;
  groundShadow(420, 1444, 120, 0.3);
  hh(420, 1440, 1.1, { t: T, wind: 0.04, snow: 0.03, cup: 'none', eyes: happy ? 'sparkle' : 'tired', mouth: happy ? 'big' : 'wobble', open: 0.8,
    armR: happy ? [-20, -130] : [10, -80], armL: happy ? [20, 130] : [-10, 80], antDroop: happy ? 0 : 0.8, antWave: 0.4, look: [0.7, 0.1], lean: happy ? 0 : 5 });
  groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444 - (stop ? 0 : sw.bob), 1.12, { t: T, blush: 0.5, bunWave: 0.4, legL: stop ? [3, 0] : sw.legL, legR: stop ? [-3, 0] : sw.legR, armL: stop ? [-8, -8] : sw.armL, armR: stop ? [30, 20] : sw.armR,
    eyes: stop ? 'smug' : 'normal', mouth: stop ? 'smile' : 'flat', look: [-0.6, 0.1], holdR: solPouch() });
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  exclaim(420, 800, T, 2.3, 3.2, 0.9);
});
SUBS = [
  { t0: 0.5, t1: 2.2, txt: '[[꼬르륵]]… 배고파…', size: 86 }, { t0: 2.45, t1: 3.95, txt: '[[도토리]]다!', size: 100 },
  { t0: 4.15, t1: 5.9, txt: '날로 먹어도 [[되겠지]]?', size: 82 }, { t0: 7.45, t1: 9.15, txt: '으아아! [[써어어]]!', size: 92 }, { t0: 9.4, t1: 10.95, txt: '입이 [[쪼그라든다]]…', size: 84 },
  { t0: 11.15, t1: 12.7, txt: '그럼 [[물]]에 씻으면!', size: 84 }, { t0: 12.95, t1: 14.6, txt: '여전히… [[쓰다]]…', size: 90 }, { t0: 14.85, t1: 16.9, txt: '이 [[떫은맛]]이 문제네…', size: 82 },
  { t0: 19.3, t1: 20.95, txt: '솔! [[어떻게]] 먹어요?', size: 82 }, { t0: 21.05, t1: 22.9, txt: '(솔) [[껍질]] 까고!', size: 88, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 23.2, t1: 24.95, txt: '(솔) [[빻아요]]!', size: 92, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.25, t1: 27.9, txt: '도토리를 곱게 [[빻고]]', size: 84 }, { t0: 28.0, t1: 30.9, txt: '[[물]]에 담가 우려내고', size: 84 }, { t0: 31.0, t1: 34.9, txt: '물을 [[여러 번]] 갈아요', size: 86 },
  { t0: 35.25, t1: 37.4, txt: '내가 [[빻을게]]! 쿵!', size: 88 }, { t0: 37.6, t1: 39.5, txt: '한 번 우렸으니… [[끝]]!', size: 82 }, { t0: 39.7, t1: 41.0, txt: '으엑! 아직 [[써]]!', size: 90 }, { t0: 41.1, t1: 41.95, txt: '(솔) [[세 번]]!', size: 96, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 42.25, t1: 44.1, txt: '물 갈고, [[또]] 갈고…', size: 84 }, { t0: 44.3, t1: 46.6, txt: '[[세 번째]]! 이제 먹자!', size: 84 }, { t0: 46.9, t1: 48.8, txt: '이건… [[묵]]이잖아…', size: 90 }, { t0: 49.0, t1: 50.2, txt: '눈물 나게 [[맛있어]]', size: 82 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.3, t1: 1.3, txt: '꼬르륵~', x: 420, y: 880, size: 100, fill: '#fff', rot: -0.05 },
  { t0: 0.35, t1: 1.2, txt: '터벅터벅', x: 860, y: 1000, size: 66, fill: '#E8E8F5', rot: 0.04 },
  { t0: 5.55, t1: 6.5, txt: '와작!', x: 760, y: 880, size: 120, fill: '#FFD23F', rot: -0.06, shake: 6 },
  { t0: 7.0, t1: 8.6, txt: '으으으으!!', x: 540, y: 760, size: 100, fill: '#7ED957', rot: 0.04, shake: 8 },
  { t0: 12.8, t1: 13.8, txt: '졸졸', x: 640, y: 1060, size: 80, fill: '#BFE3FF', rot: 0.05 },
  { t0: 13.4, t1: 14.5, txt: '(쓰다…)', x: 560, y: 820, size: 70, fill: '#CFE8B8', rot: -0.04 },
  { t0: 21.2, t1: 22.0, txt: '탁!', x: 620, y: 1230, size: 100, fill: '#FFD23F', rot: -0.07, shake: 5 },
  { t0: 23.4, t1: 24.9, txt: '쿵! 쿵! 쿵!', x: 640, y: 1190, size: 90, fill: '#FFD23F', rot: 0.05, shake: 5 },
  { t0: 36.3, t1: 37.8, txt: '쾅!! 쾅!!', x: 620, y: 1060, size: 110, fill: '#FF8A2B', rot: 0.05, shake: 8 },
  { t0: 38.2, t1: 39.1, txt: '촤르르', x: 640, y: 1130, size: 70, fill: '#BFE3FF', rot: 0.04 },
  { t0: 39.8, t1: 40.8, txt: '으엑!', x: 400, y: 800, size: 110, fill: '#7ED957', rot: -0.05, shake: 6 },
  { t0: 47.2, t1: 48.6, txt: '말랑~', x: 760, y: 1040, size: 90, fill: '#fff', rot: -0.04 },
  { t0: 58.15, t1: 59.4, txt: '꼬르륵…', x: 440, y: 870, size: 100, fill: '#fff', rot: -0.05 },
];

// ── B (4–11): 날로 와작 → 쓰다! ──
defScene('B', 4, 11, (T, t) => {
  const bite = t >= 1.6 && t < 2.5, chew = t >= 2.5 && t < 3.0, bitter = t >= 3.0;
  camBegin(1.12, 560, 1230, 540, 1180, 0, shakeXY(T, 0.3 + (bitter ? 1.1 : 0))); dayStage(T, 300, 0.06);
  const raise = eio(seg(t, 0.9, 1.5));
  groundShadow(440, 1444, 120, 0.3);
  hh(440, 1440, 1.12, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: bitter ? 'spiral' : (bite ? 'squint' : (t < 0.9 ? 'sparkle' : 'determined')), mouth: bitter ? 'wobble' : (bite || chew ? 'big' : 'smile'), open: 0.7,
    armR: [lerp(30, 150, raise), lerp(40, 185, raise)], armL: [-8, -8], holdR: acornHeld(1.0, { bite: t >= 2.5 }), shiver: bitter ? 1 : 0, tilt: bitter ? 6 * Math.sin((t - 3) * 12) : 0, look: [0.5, 0], sweat: bitter ? 1 : 0, antStiff: bitter ? 1 : 0 });
  const sy = bitter ? 1 : 1;
  groundShadow(960, 1448, 105, 0.28);
  sol(960, 1444, 1.1, { t: T, blush: 0.5, bunWave: 0.4, eyes: bitter ? 'closed' : 'normal', mouth: bitter ? 'big' : 'smile', look: [-0.7, 0.3], armL: [-8, -8], armR: bitter ? [-170, -170] : [8, 8], tilt: bitter ? 5 * Math.sin((t - 3.2) * 6) : 0 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  if (bitter) sourLines(465, 955, T, 0.9 * (1 - seg(t, 5.8, 6.5)));
  if (bitter) dizzyStars(440, 760, 60, 24, T, 4, 22);
});

// ── C (11–17): 물에 씻기 → 여전히 씀 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.06, 520, 1220, 540, 1190, 0, shakeXY(T, 0.25)); dayStage(T, 300, 0.06);
  const pour = t >= 0.9 && t < 3.0, taste = t >= 3.0, ap = eio(seg(t, 0.4, 0.9));
  groundShadow(440, 1444, 120, 0.3);
  hh(440, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: taste ? 'squint' : (pour ? 'determined' : 'sparkle'), mouth: taste ? 'wobble' : 'smile', open: 0.7,
    armL: [lerp(-8, -30, ap), lerp(-8, 120, ap)], armR: [lerp(8, 30, ap), lerp(8, -100, ap)], holdL: tumblerL(1.9), holdR: acornHeld(1.0), sweat: taste ? 1 : 0, antDroop: taste ? 0.8 : 0, look: [0.4, 0.5] });
  if (pour) { const pA = haruHand(440, 1440, 1.1, [-30, 120], -1); for (let k = 0; k < 6; k++) { const u = ((T * 2.2 + k / 6) % 1); ell(pA[0] + 62 + u * 6, pA[1] + 14 + u * 40, 4.5, 7); ctx.fillStyle = '#9DD8FF'; ctx.fill(); } }
  groundShadow(900, 1448, 105, 0.28);
  sol(900, 1444, 1.1, { t: T, blush: 0.5, bunWave: 0.4, eyes: 'smug', mouth: 'flat', look: [-0.7, 0.2], armL: [-8, -8], armR: [30, 90], tilt: taste ? 3 * Math.sin(T * 5) : 0 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  pin('떫은맛 = 탄닌', '씻어도 안 빠져요', 760, 800, 500, 1052, T, 14.0, 16.9, '#E8F7D8');
  if (taste) exclaim(440, 790, T, 14.0, 14.9, 0.9, '?');
});

// ── D (17–25): 솔의 시범: 깨고 → 빻고 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.25)); dayStage(T, 300, 0.06);
  const crack = t >= 2.3 && t < 4.0, pound = t >= 4.0, crouch = t >= 2.0;
  const ph = (t - 4) * 3.0, sw = pound ? Math.sin(ph * TAU) : 0, meal = pound ? clamp((t - 4.0) / 3.4) : 0;
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: t < 2.3 ? 'tired' : 'sparkle', mouth: t < 2.3 ? 'wobble' : 'o', open: 0.6, look: [0.8, 0.4], armL: [-8, -8], armR: [8, 8], antWave: 0.4, antDroop: t < 2.3 ? 0.6 : 0 });
  acornPile(560, 1440, 1.1, 5);
  groundShadow(840, 1448, 105, 0.28);
  crouchS(840, 1444, 1.12, crouch ? 0.82 : 1, { t: T, blush: 0.5, bunWave: 0.4, eyes: 'smug', mouth: 'smile', look: [-0.6, 0.5], armL: [-12, -12],
    armR: crack ? [lerp(60, 150, 0.5 + 0.5 * Math.sin(t * 14)), 170] : (pound ? [lerp(40, 150, 0.5 + 0.5 * sw), lerp(60, 175, 0.5 + 0.5 * sw)] : [8, 8]), holdR: crouch ? hammerProp(0.85) : null });
  drawQuern(840, 1470, 1.05, { meal });
  if (crack) for (let k = 0; k < 3; k++) bits(760, 1440, T, 19.45 + 0.3 * k, 6, 4 + k, 220, '#B98A55');
  if (pound) for (let k = 0; k < 8; k++) { const tt = 21.0 + 0.4 + k * 0.33; if (tt < 24.7) bits(840, 1460, T, tt, 4, 8 + k, 150, '#E8D9B0'); }
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  exclaim(300, 950, T, 19.3, 19.9, 0.9, '?');
  if (pound) { pin('찧는 돌', '둥근 단단한 돌', 480, 860, 800, 1370, T, 21.4, 23.4, '#E4F0FF'); pin('납작한 돌판', '위에서 빻아요', 1000, 1000, 960, 1450, T, 23.2, 24.9, '#FFF1B8'); }
});

// ── E (25–35): 도해 ──
defScene('E', 25, 35, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.15)); dayStage(T, 300, 0.06); camEnd(); dim(0.4, '10,14,30');
  const pk = eoBack(seg(t, 0.1, 0.5)); panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    if (t < 2.95) { // ① 빻기
      const a1 = eoBack(seg(t, 0.2, 0.6)), crush = seg(t, 1.0, 2.2);
      acornPile(270, 1130, 2.6 * a1, 4, 5);
      ctx.save(); ctx.globalAlpha = seg(t, 0.8, 1.2); ctx.strokeStyle = '#E4572E'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(430, 1100); ctx.lineTo(540, 1100); ctx.moveTo(505, 1070); ctx.lineTo(545, 1100); ctx.lineTo(505, 1130); ctx.stroke(); ctx.restore();
      drawQuern(760, 1120, 1.5, { meal: crush });
      const hy = 960 + Math.abs(Math.sin(t * 6)) * 60 * (1 - crush * 0.4); if (crush < 1) drawHammerStone(760, hy - 20, 2.0, 0.2);
      txt('○ 곱게 빻기', 540, 1290, 54, '#2E8B4A', { sw: 11 });
    }
    if (t >= 2.9 && t < 6.05) { // ② 우리기
      const u = t - 2.9;
      bowlTint(540, 1150, 3.0 * eoBack(seg(u, 0.1, 0.5)), mixc('#C99A5A', '#9A6A32', clamp(u / 2.6)), { sediment: true });
      const tp = eoBack(seg(u, 0.2, 0.7)); ctx.save(); ctx.translate(790, 900); ctx.rotate(1.9 * tp); ctx.scale(2.6, 2.6); drawTumbler(0, 0, 0, 1, 0, 0); ctx.restore();
      for (let k = 0; k < 5; k++) { const v = (T * 2 + k / 5) % 1; ell(700 - v * 60, 940 + v * 120, 8, 12); ctx.fillStyle = '#9DD8FF'; ctx.fill(); }
      txt('물에 담가 우려요', 540, 1330, 54, '#2E5AAC', { sw: 11 }); txt('떫은맛이 물로 빠져나가요', 540, 800, 40, '#8A5226', { sw: 9, sc: eoBack(seg(u, 1.0, 1.5)) });
    }
    if (t >= 6.0) { // ③ 여러 번
      const u = t - 6.0, cols = ['#8A5226', '#C99A5A', '#EFE3BF'];
      for (let i = 0; i < 3; i++) { const k = eoBack(seg(u, 0.1 + i * 0.7, 0.5 + i * 0.7)); if (k <= 0) continue; ctx.save(); ctx.translate(250 + i * 290, 1150); ctx.scale(k, k); bowlTint(0, 0, 1.3, cols[i]); txt(`${i + 1}회`, 0, 130, 52, i === 2 ? '#2E8B4A' : '#4B5563', { sw: 10 }); ctx.restore(); }
      for (let i = 0; i < 2; i++) { ctx.save(); ctx.globalAlpha = seg(u, 0.6 + i * 0.7, 1.0 + i * 0.7); ctx.strokeStyle = '#E4572E'; ctx.lineWidth = 10; ctx.lineCap = 'round'; const ax = 385 + i * 290; ctx.beginPath(); ctx.moveTo(ax - 20, 1030); ctx.lineTo(ax + 40, 1030); ctx.moveTo(ax + 16, 1006); ctx.lineTo(ax + 42, 1030); ctx.lineTo(ax + 16, 1054); ctx.stroke(); ctx.restore(); }
      if (u > 2.0) { ctx.save(); ctx.translate(920, 960); ctx.scale(eoBack(seg(u, 2.0, 2.4)), eoBack(seg(u, 2.0, 2.4))); ell(0, 0, 40, 40); fs('#3DCB74', 6); txt('✓', 0, 3, 54, '#fff', { stroke: null }); ctx.restore(); txt('맛이 순해질 때까지', 540, 820, 54, '#2E5AAC', { sw: 11, sc: eoBack(seg(u, 1.4, 1.9)) }); }
    }
    ctx.restore();
  }
  stepTracker(T, t, ['① 빻기', '② 우리기', '③ 여러 번'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 하루가 해봄: 빻고 → 한 번 우리고 → 아직 씀 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.04, 580, 1240, 540, 1200, 0, shakeXY(T, 0.3 + (t > 0.4 && t < 2.2 ? 0.7 : 0) + (t > 4.5 && t < 5.0 ? 1 : 0))); dayStage(T, 300, 0.06);
  const bash = t >= 0.4 && t < 2.2, pourT = t >= 2.4 && t < 3.9, tasteT = t >= 4.1, bad = t >= 4.5;
  const ph = bash ? (t - 0.4) * 3.2 : 0, sw = bash ? Math.sin(ph * TAU) : 0, meal = clamp((t - 0.4) / 1.8);
  drawQuern(600, 1450, 1.15, { meal });
  bowlTint(880, 1440, 0.9, pourT || tasteT ? mixc('#C99A5A', '#8A5226', clamp((t - 2.4) / 1.4)) : '#EFE3BF', { water: 0 });
  groundShadow(300, 1444, 120, 0.3);
  const armR = bash ? [lerp(48, 150, 0.5 + 0.5 * sw), lerp(58, 175, 0.5 + 0.5 * sw)] : (tasteT ? [lerp(40, 150, eio(seg(t, 4.1, 4.5))), 175] : [40, 55]);
  hh(300, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: bad ? 'spiral' : (tasteT ? 'squint' : 'determined'), mouth: bad ? 'wobble' : (bash ? 'big' : 'smirk'), open: 0.7,
    armR, armL: pourT ? [-30, 120] : (bash ? [30, 40] : [-8, -8]), holdR: bash ? hammerProp(0.95) : null, holdL: pourT ? tumblerL(1.9) : null, tilt: bad ? 5 * Math.sin((t - 4.5) * 12) : 0, shiver: bad ? 1 : 0, sweat: t > 1.6 ? 1 : 0, look: [0.8, 0.5] });
  if (bash) for (let k = 0; k < 5; k++) bits(600, 1430, T, 35.5 + 0.34 * k, 5, 20 + k, 220, '#E8D9B0');
  if (pourT) { const pA = haruHand(300, 1440, 1.1, [-30, 120], -1); for (let k = 0; k < 5; k++) { const u = ((T * 2.4 + k / 5) % 1); ell(pA[0] + 62 + u * 8, pA[1] + 14 + u * 60, 4.5, 7); ctx.fillStyle = '#9DD8FF'; ctx.fill(); } }
  groundShadow(980, 1448, 100, 0.28);
  sol(980, 1444, 1.1, { t: T, blush: 0.5, bunWave: 0.4, eyes: t < 5.3 ? 'normal' : 'smug', mouth: t < 5.3 ? 'smile' : 'flat', look: [-0.7, 0.3],
    armL: t > 5.3 ? [-40 + Math.sin(T * 6) * 4, -150] : [-8, -8], armR: [8, 8], tilt: t > 5.3 ? Math.sin(T * 5) * 2.5 : 0 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  bigNum('3', 840, 760, T, 40.9, 42.0);
  if (bad) sourLines(330, 960, T, 0.9 * (1 - seg(t, 5.6, 6.3)));
  stepTracker(T, t, ['① 빻기', '② 우리기', '③ 여러 번'], [0.0, 0.0, 99], 650);
});

// ── G (42–50.5): 물 갈고 또 갈고 → 묵! ──
defScene('G', 42, 50.5, (T, t) => {
  const part2 = t >= 4.2;
  camBegin(1.04, 560, 1240, 540, 1200, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.06);
  if (!part2) {
    const cols = ['#8A5226', '#C99A5A', '#F2E9CB'];
    const fadeCol = i => mixc(cols[i], '#EFE3BF', clamp((t - 1.0 - i * 0.9) / 1.4) * (i === 2 ? 0.55 : 0.35));
    for (let i = 0; i < 3; i++) { const bk = eoBack(seg(t, 0.2 + i * 0.25, 0.6 + i * 0.25)); ctx.save(); ctx.translate(440 + i * 250, 1440); ctx.scale(bk, bk); bowlTint(0, 0, 0.85, fadeCol(i), { sediment: i < 2 }); if (t > 0.9 + i * 0.9) txt(`${i + 1}회`, 0, 100, 44, '#fff', { sw: 10 }); ctx.restore(); }
    const stir = Math.sin(T * 8);
    groundShadow(250, 1444, 120, 0.3);
    chh(250, 1440, 1.0, 0.82, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: 'determined', mouth: 'smile', open: 0.6, armR: [50 + stir * 10, 120], armL: [-8, -8], look: [0.8, 0.5], holdR: twigHeld(80, 9) });
    groundShadow(1000, 1448, 100, 0.28);
    sol(1000, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 3.4 ? 'happy' : 'smug', mouth: 'smile', look: [-0.7, 0.3], armL: [-8, -8], armR: t > 3.4 ? [30, 100] : [8, 8] });
    if (t > 3.0) { ctx.save(); ctx.translate(920, 1160); const k = eoBack(seg(t, 3.0, 3.4)); ctx.scale(k, k); ell(0, 0, 42, 42); fs('#3DCB74', 6); txt('✓', 0, 3, 56, '#fff', { stroke: null }); ctx.restore(); }
  } else {
    const u = t - 4.2, cry = u > 1.0, bite = u > 1.4;
    groundShadow(480, 1444, 120, 0.3);
    hh(480, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: cry ? 'happy' : 'sparkle', mouth: 'big', open: 0.7, armR: [lerp(30, 118, eio(seg(u, 0, 0.7))), lerp(40, 170, eio(seg(u, 0, 0.7)))], armL: [-8, -8], holdR: a => { ctx.save(); drawJelly(0, -40, 0.55, T, 1); ctx.restore(); }, look: [0.3, 0], antWave: 0.6, shiver: cry ? 0.4 : 0 });
    if (cry) tears(480, 940, T, 0.95);
    groundShadow(880, 1448, 100, 0.28);
    sol(880, 1444, 1.1, { t: T, blush: 0.6, bunWave: 0.5, eyes: 'smug', mouth: 'smile', look: [-0.7, 0.2], armL: [-8, -8], armR: [30, 90], tilt: Math.sin(T * 4) * 2 });
    sparkle(560, 1000, 30 * Math.abs(Math.sin(T * 5)), T, '#fff');
  }
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  timeCard('한참 뒤…', T, 42.1, 43.6, 700);
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); camp5(T, 1.3); acornPile(780, 1440, 1.3, 6); bowlTint(930, 1436, 0.8, '#EFE3BF', { water: 0 });
  dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 또 꼬르륵 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2 + (t > 2.9 && t < 3.2 ? 0.6 : 0))); dayStage(T, 300, 0.05);
  const hungry = t > 2.7;
  groundShadow(420, 1444, 120, 0.3);
  hh(420, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: hungry ? 'tired' : 'happy', mouth: hungry ? 'wobble' : 'smile', open: 0.7,
    armR: hungry ? [10, -80] : (t > 0.4 && t < 2.0 ? [lerp(10, 120, eio(seg(t, 0.4, 0.9))), lerp(20, 165, eio(seg(t, 0.4, 0.9)))] : [10, 20]), armL: hungry ? [-10, 80] : [-8, -8], lean: hungry ? 5 : 0, antDroop: hungry ? 0.8 : 0, look: [0.6, 0.1] });
  groundShadow(900, 1448, 100, 0.28);
  sol(900, 1444, 1.1, { t: T, blush: 0.5, bunWave: 0.4, eyes: hungry ? 'closed' : 'smug', mouth: hungry ? 'o' : 'smile', look: [-0.7, 0.2], armL: [-8, -8], armR: hungry ? [-170, -170] : [8, 8], tilt: hungry ? 8 * Math.sin((t - 2.7) * 3) : 0 });
  if (hungry) breath(850, 1090, T, 1.6, 1.0, -1, 1);
  camEnd(); drawSnow(T, { b: 0.04 }); vignette();
  drawNext(t, 3.0);
});
