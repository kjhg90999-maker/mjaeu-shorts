'use strict';
// ───────── DAY 11 · 매머드 앞에서 숨죽이기 (풍향 읽기) ─────────
const SOLC = { fill: '#FFE7B0', hi: '#FF9A3D' };

function windLines(T, a = 1, y0 = 900, y1 = 1400, n = 9, seed = 5) { // 오른쪽으로 흐르는 바람 줄기
  const r = rng(seed); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const y = lerp(y0, y1, r()), len = 140 + r() * 180, sp = 600 + r() * 420, ph = r(), lw = 5 + r() * 4;
    const x = ((T * sp + ph * 1500) % 1700) - 300;
    ctx.strokeStyle = `rgba(255,255,255,${(0.5 + r() * 0.2) * a})`; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + len * 0.5, y - 12 + Math.sin(T * 3 + i) * 9, x + len, y); ctx.stroke();
  }
  ctx.restore();
}
function scent(x, y, T, a = 1, len = 560, n = 3, dir = 1) { // 하루의 냄새 (연두색 물결)
  if (a <= 0.01) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const gO = ctx.createLinearGradient(x, 0, x + dir * len, 0); gO.addColorStop(0, 'rgba(43,33,24,.6)'); gO.addColorStop(1, 'rgba(43,33,24,0)');
  const gG = ctx.createLinearGradient(x, 0, x + dir * len, 0); gG.addColorStop(0, 'rgba(198,219,74,1)'); gG.addColorStop(1, 'rgba(198,219,74,0)');
  for (let k = 0; k < n; k++) {
    const y0 = y + k * 34, ph = T * 2.6 + k * 1.7;
    for (const [lw, col] of [[15, gO], [8.5, gG]]) {
      ctx.globalAlpha = a; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath();
      for (let i = 0; i <= 36; i++) { const u = i / 36, px = x + dir * u * len, py = y0 - u * (70 + k * 16) + Math.sin(ph - u * 9) * (9 + u * 24); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); }
      ctx.stroke();
    }
  }
  ctx.restore();
}
function blades(x0, y0, T, t0, n = 10, seed = 3, dur = 2.3) { // 풀잎 날리기
  const u0 = T - t0; if (u0 < 0 || u0 > dur + 0.6) return; const r = rng(seed); ctx.save();
  for (let i = 0; i < n; i++) {
    const d = r() * 0.45, sp = 250 + r() * 300, lift = 40 + r() * 150, rot0 = r() * 6, spin = (r() - 0.5) * 13, ph = r() * 6, u = u0 - d;
    if (u < 0 || u > dur) continue;
    const x = x0 + u * sp, y = y0 - Math.sin(clamp(u / dur) * Math.PI) * lift + Math.sin(u * 7 + ph) * 16 + u * 36;
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot0 + u * spin); ctx.globalAlpha = 1 - seg(u, dur - 0.5, dur);
    ctx.beginPath(); ctx.moveTo(-28, 0); ctx.quadraticCurveTo(0, -10, 28, 0); ctx.quadraticCurveTo(0, 10, -28, 0); fs('#C9B77A', 3.5); ctx.restore();
  }
  ctx.restore();
}
function arrowBig(x, y, len, col = '#FFB02E', th = 34, a = 1) { // 오른쪽을 향한 굵은 화살표 (x,y = 꼬리 중앙)
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y);
  ctx.beginPath(); ctx.moveTo(0, -th / 2); ctx.lineTo(len - th * 1.3, -th / 2); ctx.lineTo(len - th * 1.3, -th * 1.15); ctx.lineTo(len, 0); ctx.lineTo(len - th * 1.3, th * 1.15); ctx.lineTo(len - th * 1.3, th / 2); ctx.lineTo(0, th / 2); ctx.closePath(); fs(col, 6); ctx.restore();
}
function umbHeld(hx, hy, s, ang, open, grip = 100) { ctx.save(); ctx.translate(hx, hy); ctx.rotate(ang); drawUmbrella(0, -grip * s, s, 0, open); ctx.restore(); }
function crouchHand(x, feet, s, sy, A, side = 1) { // 웅크린 하루의 손 위치
  const sx = 1 + (1 - sy) * 0.25, hip = feet - FEET_Y * s * sy, sx0 = 76 * side, sy0 = -112, ex = sx0 + Math.sin(A[0] * D2R) * 62, ey = sy0 + Math.cos(A[0] * D2R) * 62;
  return [x + (ex + Math.sin(A[1] * D2R) * 60) * s * sx, hip + (ey + Math.cos(A[1] * D2R) * 60) * s * sy];
}
function fingerProp(a) { ctx.save(); ctx.rotate(-0.05); rrect(-7, -46, 14, 40, 7); fs('#F2C9A5', 5); iconDrop(0, -62, 12, '#9BD4FF'); ctx.restore(); }

// 매머드 무리. side 'R' = 무리가 오른쪽(하루 쪽=왼쪽을 봄), 'L' = 무리가 왼쪽(오른쪽을 봄)
function herd11(T, side, up = 0, tr = 0, o = {}) {
  const R = side === 'R', fl = R ? -1 : 1;
  const L = [{ x: 600, y: 1292, s: 0.4, calf: true, ph: 0.4 }, { x: 1010, y: 1298, s: 0.64, ph: 0.9 }, { x: 790, y: 1352, s: 0.82, ph: 0.2, lead: true }];
  for (const m of L) {
    const x = R ? m.x : 1080 - m.x, lead = m.lead ? 1 : 0.55, u = clamp(up * (m.lead ? 1 : 0.8) + (o.sway || 0) * 0.15 * Math.sin(T * 1.4 + m.ph * 7));
    drawMammoth({ x: x + (m.lead ? (o.leadDx || 0) * (R ? 1 : -1) : 0), y: m.y, s: m.s, flip: fl, t: T, walk: (o.walk || 0) * (m.lead ? 1 : 0.4) + (m.lead ? 0 : T * 0.03), wind: 0.6, fog: 0.04, tusk: 1, calf: !!m.calf, headDown: 1 - u, trunkUp: clamp(tr * lead + (m.lead ? 0 : tr * 0.4)), blink: 0, snow: 1, shadow: true });
  }
}
function moundFront(x, y, w, h, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); drawMound(0, 0, w, h); ctx.restore(); }

// ── A (0–4): 코앞의 매머드 → 솔이 끌어당김 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.45)); dayStage(T, 300, 0.1);
  const pull = eio(seg(t, 2.55, 3.35)), sink = eio(seg(t, 2.9, 3.5)), mk = eoBack(seg(t, 0, 0.1));
  drawMammothFront({ x: 760 + pull * 150, y: 1010 + pull * 30, s: 0.62, t: T, wind: 0.5, sniffX: 0.5 * Math.sin(T * 3), sniffY: 0.15 * Math.sin(T * 5), earFlap: 0.3, puff: 0.5 + 0.5 * Math.sin(T * 6) });
  windLines(T, 0.7, 900, 1400, 7);
  const hx = lerp(300, 150, pull), sy = lerp(1, 0.62, sink), walk = seg(t, 2.1, 2.8), sx = lerp(-160, 60, eo3(walk)), wk = solWalkP(T, 10, 28);
  groundShadow(sx, 1448, 105, 0.28);
  crouchS(sx, 1444, 1.08, lerp(1, 0.7, sink), { t: T, blush: 0.5, bunWave: 0.7, eyes: 'wide', mouth: 'o', look: [0.8, -0.1], legL: walk < 1 ? wk.legL : [3, 0], legR: walk < 1 ? wk.legR : [-3, 0], armL: [-8, -8], armR: t > 2.6 ? [110, 120] : [-20, 20] });
  groundShadow(hx, 1444, 120, 0.3);
  crouchH(hx, 1440, 1.1, sy, { t: T, wind: 0.05, snow: 0, cup: 'none', vest: 1, eyes: 'wide', mouth: 'o', open: 0.8, armR: [10, 20], armL: [-8, -8], look: [0.9, -0.5], sweat: 1, antStiff: 1, shiver: t < 2.5 ? 0.8 : 0 });
  if (sink > 0.2) moundFront(120, 1478, 440, 150, eoBack(seg(t, 3.0, 3.6)));
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  exclaim(300, 800, T, 0.6, 1.8, 1.0, '!!');
});
SUBS = [
  { t0: 0.5, t1: 2.2, txt: '으악! [[매머드]]!', size: 110 }, { t0: 2.45, t1: 3.95, txt: '(솔) 쉿! [[숨어요]]!', size: 96, fill: SOLC.fill, hi: SOLC.hi },
  { t0: 4.15, t1: 6.0, txt: '미션은 [[안 마주치기]]!', size: 80 }, { t0: 6.2, t1: 8.2, txt: '[[우산]]으로 바위인 척!', size: 84 }, { t0: 8.4, t1: 10.9, txt: '완벽해… [[안 보이겠지]]?', size: 80 },
  { t0: 11.15, t1: 12.7, txt: '어? 왜 [[쳐다봐요]]?', size: 86 }, { t0: 12.95, t1: 14.6, txt: '(솔) [[냄새]]가 날아가요!', size: 84, fill: SOLC.fill, hi: SOLC.hi }, { t0: 14.85, t1: 16.9, txt: '설마… [[바람]] 때문에?', size: 82 },
  { t0: 18.0, t1: 19.5, txt: '(솔) [[풀잎]]을 날려 봐요!', size: 78, fill: SOLC.fill, hi: SOLC.hi }, { t0: 20.4, t1: 22.0, txt: '[[풀잎]]이요?', size: 100 }, { t0: 22.4, t1: 24.9, txt: '(솔) [[가는 쪽]]이 바람이에요!', size: 72, fill: SOLC.fill, hi: SOLC.hi },
  { t0: 25.25, t1: 27.9, txt: '[[풀잎]]을 날려 바람을 보고', size: 76 }, { t0: 28.0, t1: 30.9, txt: '[[침 묻힌 손가락]]으로도 확인해요', size: 64 }, { t0: 31.0, t1: 34.9, txt: '바람이 [[동물에서 나]]로 오게 서요', size: 66 },
  { t0: 35.25, t1: 37.4, txt: '침 묻혀서… [[왼쪽]]이 차가워!', size: 72 }, { t0: 37.6, t1: 39.5, txt: '바람이 [[저쪽]]으로 가네!', size: 84 }, { t0: 39.7, t1: 41.95, txt: '[[반대편]]으로 옮기자!', size: 92 },
  { t0: 44.3, t1: 45.9, txt: '냄새가… [[안 가네]]!', size: 90 }, { t0: 46.1, t1: 47.9, txt: '매머드가 [[모르네]]!', size: 90 }, { t0: 48.1, t1: 50.2, txt: '[[숨죽이기]] 성공…!', size: 90 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.35, t1: 1.35, txt: '킁킁…', x: 800, y: 700, size: 90, fill: '#FFE3B0', rot: -0.05 },
  { t0: 2.6, t1: 3.5, txt: '착!', x: 260, y: 1000, size: 100, fill: '#fff', rot: -0.06, shake: 4 },
  { t0: 6.3, t1: 7.2, txt: '펄럭!', x: 420, y: 880, size: 110, fill: '#CFE0FF', rot: -0.07, shake: 5 },
  { t0: 9.2, t1: 10.2, txt: '두근…', x: 520, y: 1000, size: 76, fill: '#FFB3B3', rot: 0.04 },
  { t0: 11.35, t1: 12.4, txt: '킁킁!', x: 760, y: 860, size: 100, fill: '#FFE3B0', rot: -0.05, shake: 5 },
  { t0: 12.9, t1: 13.9, txt: '푸우—', x: 900, y: 920, size: 90, fill: '#E8E8F5', rot: 0.05 },
  { t0: 15.6, t1: 16.8, txt: '쿵… 쿵…', x: 880, y: 1000, size: 90, fill: '#FF9A8A', rot: -0.04, shake: 5 },
  { t0: 18.6, t1: 19.5, txt: '뿌직', x: 640, y: 1330, size: 80, fill: '#E8D8B8', rot: 0.05 },
  { t0: 19.4, t1: 20.3, txt: '휘익~', x: 800, y: 1080, size: 90, fill: '#fff', rot: -0.05 },
  { t0: 22.6, t1: 23.5, txt: '휘익~', x: 800, y: 1080, size: 90, fill: '#fff', rot: -0.05 },
  { t0: 35.5, t1: 36.4, txt: '날름', x: 360, y: 900, size: 76, fill: '#FFD3E0', rot: -0.05 },
  { t0: 36.8, t1: 37.7, txt: '차가!', x: 180, y: 880, size: 100, fill: '#CFE8FF', rot: 0.06, shake: 5 },
  { t0: 40.0, t1: 41.2, txt: '살금… 살금…', x: 540, y: 800, size: 76, fill: '#fff', rot: -0.04 },
  { t0: 44.2, t1: 45.2, txt: '킁…', x: 300, y: 850, size: 80, fill: '#FFE3B0', rot: -0.05 },
  { t0: 48.4, t1: 49.4, txt: '후우…', x: 600, y: 900, size: 84, fill: '#E8F4FF', rot: 0.04 },
  { t0: 58.0, t1: 59.0, txt: '쿵!!', x: 660, y: 1020, size: 140, fill: '#FFD23F', rot: -0.07, shake: 10 },
  { t0: 58.6, t1: 59.6, txt: '납작…', x: 660, y: 1240, size: 84, fill: '#E8E8F5', rot: 0.04 },
];

// ── B (4–11): 바위인 척 우산 ──
defScene('B', 4, 11, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.12)); dayStage(T, 300, 0.1);
  const alert = seg(t, 5.8, 6.8) * 0.3;
  herd11(T, 'R', alert, 0, { sway: 1 });
  windLines(T, 0.8, 900, 1400, 8, 6);
  const sy = lerp(1, 0.64, eio(seg(t, 0, 0.5))), up = eio(seg(t, 2.1, 2.5)), open = eoBack(seg(t, 2.2, 2.65)), done = t > 4.3;
  const aR = [lerp(40, 150, up), lerp(70, 170, up)];
  const hx = 230;
  groundShadow(400, 1448, 105, 0.28);
  crouchS(400, 1444, 1.08, lerp(1, 0.7, eio(seg(t, 0, 0.5))), { t: T, blush: 0.4, bunWave: 0.4, eyes: t > 2.4 ? 'squint' : 'normal', mouth: 'flat', look: [0.8, 0.0], armL: [-8, -8], armR: [8, 8] });
  groundShadow(hx, 1444, 120, 0.3);
  crouchH(hx, 1440, 1.1, sy, { t: T, wind: 0.05, snow: 0, cup: 'none', vest: 1, eyes: done ? 'happy' : 'determined', mouth: done ? 'big' : 'smirk', open: 0.8, armR: aR, armL: [-8, -8], look: [0.9, 0.0], antWave: done ? 0.8 : 0.3 });
  const hp = crouchHand(hx, 1440, 1.1, sy, aR, 1);
  if (open > 0.001) umbHeld(hp[0] - 6, hp[1] + 20, 1.05, 0.04, open, 95);
  else umbHeld(hp[0], hp[1], 0.9, 0.9, 0, 100);
  scent(300, 1245, T, seg(t, 3.4, 4.6), 600, 3);
  moundFront(300, 1482, 520, 130);
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  if (done) bigNum('👍', 230, 760, T, 8.9, 9.9);
});

// ── C (11–17): 들켰다 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.15 + (t > 0.4 && t < 1.4 ? 0.5 : 0))); dayStage(T, 300, 0.1);
  const up = eio(seg(t, 0.3, 1.1)), tr = eio(seg(t, 0.6, 1.4));
  herd11(T, 'R', 0.3 + 0.7 * up, tr, { sway: 1, walk: T * 0.5 * seg(t, 3.0, 4.0), leadDx: -70 * eio(seg(t, 3.0, 5.6)) });
  windLines(T, 0.8, 900, 1400, 8, 6);
  const sy = 0.64, hx = 230, shake = Math.sin(T * 40) * 3;
  groundShadow(400, 1448, 105, 0.28);
  crouchS(400, 1444, 1.08, 0.7, { t: T, blush: 0.4, bunWave: 0.8, eyes: t < 1.8 ? 'wide' : 'normal', mouth: t < 1.8 ? 'o' : 'frown', look: [0.8, 0.0], armL: [-8, -8], armR: t > 1.9 ? [100 + Math.sin(T * 5) * 8, 130] : [8, 8] });
  groundShadow(hx, 1444, 120, 0.3);
  const aR = [150, 170];
  crouchH(hx, 1440, 1.1, sy, { t: T, wind: 0.05, snow: 0, cup: 'none', vest: 1, eyes: t < 3.7 ? 'wide' : 'dot', mouth: t < 3.7 ? 'o' : 'wobble', open: 0.8, armR: aR, armL: [-8, -8], look: [0.9, -0.1], sweat: 1, antStiff: 1, shiver: 0.8 });
  const hp = crouchHand(hx, 1440, 1.1, sy, aR, 1); umbHeld(hp[0] - 6 + shake * 0.5, hp[1] + 20, 1.05, 0.04, 1, 95);
  scent(300, 1245, T, 1, 700, 4);
  moundFront(300, 1482, 520, 130);
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  if (t < 1.4) exclaim(230, 760, T, 11.2, 12.4, 0.9, '?'); if (t > 3.7 && t < 5.2) exclaim(520, 800, T, 14.8, 16.1, 0.85, '…');
  pin('냄새', '바람에 실려 가요', 330, 720, 520, 1180, T, 13.0, 14.8, '#E4F5B0');
});

// ── D (17–25): 풀잎을 날려 봐요 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.12)); dayStage(T, 300, 0.1);
  herd11(T, 'R', 0.55, 0.3, { sway: 1 });
  windLines(T, 0.7, 900, 1400, 7, 8);
  const bend = eio(seg(t, 0.5, 0.9)) * (1 - eio(seg(t, 1.1, 1.5))), throw1 = eio(seg(t, 1.9, 2.3)), grassOn = t < 1.2;
  if (grassOn) drawGrass(660, 1452, 1.6, T);
  groundShadow(260, 1444, 120, 0.3);
  hh(260, 1440, 1.1, { t: T, wind: 0.08, snow: 0, cup: 'none', vest: 1, eyes: t > 5.3 ? 'sparkle' : (t > 3.0 ? 'normal' : 'wide'), mouth: t > 5.3 ? 'o' : 'flat', open: 0.8, armR: [10, 20], armL: [-8, -8], look: [0.8, -0.2], holdR: null, antWave: t > 5.3 ? 0.9 : 0.3 });
  const sT = (t >= 4.4 && t < 5.4) ? eio(seg(t, 4.5, 4.9)) : (t >= 1.9 && t < 3.4 ? throw1 : 0);
  groundShadow(520, 1448, 105, 0.28);
  crouchS(520, 1444, 1.08, lerp(1, 0.78, bend), { t: T, blush: 0.5, bunWave: 0.6, eyes: 'normal', mouth: 'smile', look: [0.7, -0.1], armL: [-8, -8], armR: bend > 0.2 ? [80, 80] : [lerp(8, 130, sT), lerp(8, 150, sT)] });
  blades(580, 1200, T, 19.3, 10, 3); blades(580, 1200, T, 22.5, 12, 9);
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  pin('풀잎', '가벼워서 바람을 타요', 330, 720, 580, 1200, T, 19.6, 21.6, '#F0E6B8');
  pin('바람 방향', '풀잎이 가는 쪽', 760, 700, 900, 1080, T, 22.7, 24.9, '#E4F0FF');
});

// ── E (25–35): 도해 ──
function miniHaru(x, base, s, o = {}) { groundShadow(x, base + 4, 52 * s * 2, 0.2); hh(x, base, s, Object.assign({ t: 0, wind: 0, snow: 0, cup: 'none', vest: 1, eyes: 'normal', mouth: 'smile', open: 0.8, armR: [10, 20], armL: [-8, -8], look: [0.8, 0] }, o)); }
function miniMam(x, base, s, fl, o = {}) { drawMammoth(Object.assign({ x, y: base, s, flip: fl, t: 0, walk: 0, wind: 0.5, fog: 0, tusk: 1, headDown: 0, snow: 1, shadow: true }, o)); }
function handUp() { // 검지를 세운 손 (주먹 + 엄지 + 검지)
  rrect(-56, 6, 112, 104, 34); fs('#F2C9A5', 6);
  for (let i = 0; i < 3; i++) { rrect(-8 + i * 24, -8 - (i === 1 ? 6 : 0), 30, 46, 15); fs('#F2C9A5', 5); }
  ctx.save(); ctx.translate(-58, 54); ctx.rotate(0.45); rrect(-16, -6, 32, 66, 16); fs('#E9B992', 5); ctx.restore();
  rrect(-54, -126, 34, 146, 17); fs('#F2C9A5', 6);
}
function tick(x, y, ok, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ell(0, 0, 40, 40); fs(ok ? '#3DCB74' : '#EA4A3D', 6); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); if (ok) { ctx.moveTo(-16, 2); ctx.lineTo(-4, 14); ctx.lineTo(18, -12); } else { ctx.moveTo(-14, -14); ctx.lineTo(14, 14); ctx.moveTo(14, -14); ctx.lineTo(-14, 14); } ctx.stroke(); ctx.restore(); }
defScene('E', 25, 35, (T, t) => {
  dayStage(T, 300, 0.1); herd11(T, 'R', 0.2, 0, {}); dim(0.28, '10,14,30');
  const pk = eoBack(seg(t, 0.1, 0.5)); panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    if (t < 2.95) { // ① 풀잎
      const u = t, k = eoBack(seg(u, 0.2, 0.7)), r = rng(5);
      ctx.save(); ctx.translate(160, 1090); ctx.scale(k, k); drawGrass(0, 70, 2.2, T); ctx.restore();
      for (let i = 0; i < 6; i++) { const ph = (T * 0.6 + i / 6) % 1, x = 330 + ph * 560, y = 1010 + Math.sin(ph * 9 + i) * 40 - ph * 40 + (i % 3) * 36; ctx.save(); ctx.translate(x, y); ctx.rotate(ph * 8 + i); ctx.globalAlpha = k * (1 - seg(ph, 0.8, 1)); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.quadraticCurveTo(0, -11, 30, 0); ctx.quadraticCurveTo(0, 11, -30, 0); fs('#C9B77A', 4); ctx.restore(); }
      arrowBig(300, 1250, 520, '#FFB02E', 34, k);
      txt('풀잎 날리기', 540, 830, 56, '#2E8B4A', { sw: 11, sc: eoBack(seg(u, 0.5, 1.0)) });
      txt('가는 쪽 = 바람 방향', 540, 1340, 52, '#2E5AAC', { sw: 10, sc: eoBack(seg(u, 1.4, 1.9)) });
    }
    if (t >= 2.9 && t < 6.05) { // ② 침 묻힌 손가락
      const u = t - 2.9, k = eoBack(seg(u, 0.1, 0.6));
      ctx.save(); ctx.translate(660, 1160); ctx.scale(1.55 * k, 1.55 * k); handUp(); iconDrop(-37, -150, 17, '#9BD4FF'); ctx.restore();
      for (let i = 0; i < 3; i++) { const ph = (T * 0.9 + i / 3) % 1; ctx.save(); ctx.globalAlpha = k * (1 - ph) * (ph < 0.15 ? ph / 0.15 : 1); ctx.strokeStyle = '#69B7F5'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(140 + ph * 330, 1040 + i * 56); ctx.quadraticCurveTo(190 + ph * 330, 1018 + i * 56, 240 + ph * 330, 1040 + i * 56); ctx.stroke(); ctx.restore(); }
      txt('침 묻힌 손가락', 540, 830, 56, '#2E8B4A', { sw: 11, sc: eoBack(seg(u, 0.6, 1.1)) });
      txt('차가운 쪽 = 바람이 오는 쪽', 540, 1340, 50, '#2E5AAC', { sw: 10, sc: eoBack(seg(u, 1.4, 1.9)) });
    }
    if (t >= 6.0) { // ③ 위치
      const u = t - 6.0, k = eoBack(seg(u, 0.1, 0.6));
      ctx.save(); ctx.globalAlpha = clamp(k);
      // ✗ 윗줄: 하루(왼쪽) → 매머드(오른쪽)
      arrowBig(110, 880, 330, '#FFB02E', 22, 1); miniHaru(250, 1000, 0.5, { t: T }); miniMam(780, 1000, 0.3, -1, { t: T, headDown: 0, trunkUp: 0.9 }); scent(330, 940, T, 1, 360, 2);
      tick(950, 790, false, eoBack(seg(u, 0.6, 1.1))); txt('들켜요!', 760, 790, 44, '#C0392B', { sw: 9, sc: eoBack(seg(u, 0.6, 1.1)) });
      // ✓ 아랫줄: 매머드(왼쪽) → 하루(오른쪽)
      arrowBig(110, 1215, 330, '#FFB02E', 22, 1); miniMam(300, 1330, 0.3, 1, { t: T, headDown: 1 }); miniHaru(800, 1330, 0.5, { t: T, flip: -1 }); scent(840, 1270, T, 1, 160, 2);
      tick(950, 1085, true, eoBack(seg(u, 1.6, 2.1))); txt('안 들켜요!', 690, 1085, 44, '#2E8B4A', { sw: 9, sc: eoBack(seg(u, 1.6, 2.1)) });
      ctx.restore();
    }
    ctx.restore();
  }
  stepTracker(T, t, ['① 풀잎', '② 손가락', '③ 위치'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 손가락 풍향 확인 → 반대편으로 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.12)); dayStage(T, 300, 0.1);
  herd11(T, 'R', 0.45, 0.3, { sway: 1 });
  windLines(T, 0.8, 900, 1400, 8, 6);
  const go = eio(seg(t, 4.75, 7.0)), wk = solWalkP(T, 8, 20), walking = go > 0 && go < 1;
  const hx = lerp(260, 1280, go), sx2 = lerp(110, 1130, go), up = eio(seg(t, 0.25, 0.7)), aR = [lerp(10, 125, up), lerp(20, 175, up)], fingerOn = t < 4.6;
  groundShadow(sx2, 1448, 105, 0.28);
  crouchS(sx2, 1444, 1.08, walking ? 0.82 : 1, { t: T, blush: 0.5, bunWave: 0.5, eyes: 'normal', mouth: t > 4.7 ? 'smirk' : 'flat', look: [0.8, 0.0], legL: walking ? wk.legL : [3, 0], legR: walking ? wk.legR : [-3, 0], armL: [-8, -8], armR: [8, 8] });
  groundShadow(hx, 1444, 120, 0.3);
  const hw = walkP(T, 8, 20);
  crouchH(hx, 1440 - (walking ? hw.bob * 0.4 : 0), 1.1, walking ? 0.82 : 1, { t: T, wind: 0.08, snow: 0, cup: 'none', vest: 1, eyes: t < 1.6 ? 'determined' : (t < 3.9 ? 'wide' : 'happy'), mouth: t < 1.6 ? 'o' : (t < 3.9 ? 'o' : 'smirk'), open: 0.8, armR: fingerOn ? aR : [10, 20], armL: [-8, -8], look: [0.9, -0.3], legL: walking ? hw.legL : [3, 0], legR: walking ? hw.legR : [-3, 0], holdR: fingerOn && up > 0.5 ? fingerProp : null, shiver: t > 1.6 && t < 3.9 ? 0.4 : 0 });
  if (t > 2.0 && t < 4.6) { const a = eo3(seg(t, 2.0, 2.6)) * (1 - seg(t, 4.2, 4.6)); arrowBig(330, 1040, 420, '#FFB02E', 30, a * 0.95); }
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  const hp = haruHand(260, 1440, 1.1, [125, 175], 1);
  pin('차가운 쪽', '바람이 오는 쪽', 190, 700, hp[0] - 40, hp[1] - 30, T, 36.0, 38.2, '#CFE8FF');
  if (t > 2.0 && t < 4.6) exclaim(260, 760, T, 37.1, 38.2, 0.8, '!');
});

// ── G (42–50.5): 반대편에서 숨죽이기 ──
defScene('G', 42, 50.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.12)); dayStage(T, 300, 0.1);
  const sniff = seg(t, 2.2, 3.0) * (1 - seg(t, 4.6, 5.4));
  herd11(T, 'L', 0.2 + 0.55 * sniff, sniff * 0.9, { sway: 1 });
  windLines(T, 0.8, 900, 1400, 8, 6);
  const calm = t > 5.2;
  groundShadow(840, 1448, 105, 0.28);
  crouchS(840, 1444, 1.08, 0.72, { t: T, flip: -1, blush: 0.4, bunWave: 0.5, eyes: calm ? 'happy' : 'normal', mouth: calm ? 'smile' : 'flat', look: [0.8, 0.0], armL: [-8, -8], armR: [8, 8] });
  groundShadow(670, 1444, 120, 0.3);
  crouchH(670, 1440, 1.1, 0.64, { t: T, flip: -1, wind: 0.05, snow: 0, cup: 'none', vest: 1, eyes: calm ? 'happy' : (t > 2.0 ? 'wide' : 'dot'), mouth: calm ? 'big' : (t > 2.0 ? 'wobble' : 'flat'), open: 0.8, armR: [10, 20], armL: [-8, -8], look: [0.9, 0.0], sweat: calm ? 0 : 1, antStiff: calm ? 0 : 1, shiver: calm ? 0 : 0.5, antWave: calm ? 0.8 : 0.2 });
  scent(640, 1245, T, seg(t, 0.8, 1.6), 520, 3, 1);
  moundFront(760, 1482, 520, 130);
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  timeCard('반대편으로…', T, 42.1, 43.6, 700);
  if (calm) bigNum('👍', 690, 760, T, 48.5, 50.0);
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); herd11(T, 'R', 0, 0, {}); dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 우산 납작 ──
defScene('I', 55.5, 60, (T, t) => {
  const hit = 58.0, sh = (T > hit && T < hit + 0.5 ? 1.6 : 0) + (T > 57.7 && T <= hit ? 0.4 : 0);
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.15 + sh)); dayStage(T, 300, 0.1);
  herd11(T, 'R', 0, 0, {});
  // 우산 (눈에 꽂혀 있음 → 납작)
  const flat = T >= hit + 0.05;
  ctx.save(); ctx.translate(660, 1388);
  if (!flat) { ctx.rotate(0.14); drawUmbrella(0, -205, 0.95, 0, 0); } else { ctx.scale(1.55, 0.2); ctx.translate(0, -150); drawUmbrella(0, 0, 0.95, 0, 0.6); }
  ctx.restore();
  // 매머드 발
  const fy = lerp(-700, 1392, ei3(seg(T, hit - 0.32, hit))) - (1 - 0) * 0, up = ei3(seg(T, hit + 0.5, hit + 1.0));
  const footY = fy - up * 1500;
  if (T > hit - 0.4 && footY > -800) {
    ctx.save(); ctx.translate(660, footY); ctx.lineJoin = 'round';
    rrect(-95, -1500, 190, 1500, 70); fs('#573722', 8);
    ctx.save(); rrect(-95, -1500, 190, 1500, 70); ctx.clip(); ctx.strokeStyle = 'rgba(30,15,8,.35)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 22, -500); ctx.lineTo(i * 22 + 10, -20); ctx.stroke(); } ctx.restore();
    ctx.beginPath(); ctx.moveTo(-138, -720); for (let i = 0; i <= 8; i++) ctx.lineTo(-138 + i * 34.5, -720 + (i % 2 ? 150 : 50)); ctx.lineTo(138, -820); ctx.lineTo(-138, -820); ctx.closePath(); fs('#6B4330', 7);
    ctx.save(); ctx.strokeStyle = '#94653F'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(-120 + i * 27, -800); ctx.lineTo(-114 + i * 27, -740 + (i % 2 ? 60 : 0)); ctx.stroke(); } ctx.restore();
    ell(0, -14, 128, 40); fs('#46291D', 8); for (const dx of [-86, -30, 30, 86]) { rrect(dx - 20, -32, 40, 40, 16); fs('#F4EAD2', 5); }
    ctx.restore();
  }
  if (flat) { for (let i = 0; i < 6; i++) { const u = clamp((T - hit) / 0.8), a = i / 6 * TAU; ell(660 + Math.cos(a) * (90 + u * 150), 1380 + Math.sin(a) * 26 * (1 + u), 22 * (1 - u * 0.5), 14 * (1 - u * 0.5)); ctx.fillStyle = `rgba(240,246,252,${0.9 * (1 - u)})`; ctx.fill(); } }
  const salute = t > 0.4 && t < 2.0, see = T > hit + 0.1;
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440, 1.1, { t: T, wind: 0.05, snow: 0, cup: 'none', vest: 1, eyes: see ? 'wide' : 'determined', mouth: see ? 'o' : 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, eio(seg(t, 0.4, 0.9))), lerp(20, 165, eio(seg(t, 0.4, 0.9)))] : [10, 20], armL: [-8, -8], look: see ? [0.9, 0.2] : [0.5, 0.2], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.8 : 0 });
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  drawNext(t, 3.0);
});
