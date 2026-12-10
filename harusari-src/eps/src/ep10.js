'use strict';
// ───────── DAY 10 · 표식 남기기 ─────────
function wallPanel(cx, cy, w, h, seed = 4, col = '#C9B28A') {
  ctx.save(); ctx.translate(cx, cy); rrect(-w / 2, -h / 2, w, h, 56); fs(col, 9);
  ctx.save(); rrect(-w / 2, -h / 2, w, h, 56); ctx.clip(); const r = rng(seed); ctx.strokeStyle = 'rgba(110,80,40,.22)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 16; i++) { const x0 = (r() - 0.5) * w, y0 = (r() - 0.5) * h; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + 40, y0 + 30, x0 + (r() - 0.5) * 120, y0 + 80); ctx.stroke(); }
  const g = ctx.createRadialGradient(0, 0, 60, 0, 0, w * 0.7); g.addColorStop(0, 'rgba(255,225,170,.35)'); g.addColorStop(1, 'rgba(60,35,15,.3)'); ctx.fillStyle = g; ctx.fillRect(-w / 2, -h / 2, w, h); ctx.restore();
  ctx.restore();
}
function handPrint(x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.globalAlpha = 0.9; ell(0, 0, 42, 48); ctx.fillStyle = col; ctx.fill(); for (const [dx, dy, r] of [[-44, -38, -0.6], [-22, -70, -0.2], [4, -78, 0], [30, -68, 0.2], [60, -30, 0.9]]) { ctx.save(); ctx.translate(dx, dy); ctx.rotate(r); rrect(-9, -26, 18, 44, 9); ctx.fill(); ctx.restore(); } ctx.restore(); }
function tribeMural(cx, cy, s, T) { // 솔 부족의 벽화: 사슴(사냥터) · 물결(물) · 위험 표시 · 손자국
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); const K = '#2A1E18', OC = '#C8452D';
  charLine([[-250, 40], [-200, 0], [-120, -10], [-30, 10], [30, 50], [30, 120]], 12, K, 21); charLine([[30, 120], [10, 120]], 12, K, 22); charLine([[-250, 40], [-232, 130], [-250, 130]], 12, K, 23); charLine([[-170, 30], [-160, 130], [-180, 130]], 12, K, 24);
  charLine([[-200, 0], [-215, -50], [-190, -90]], 12, K, 25); charLine([[-190, -90], [-160, -90], [-150, -60]], 12, K, 26); charLine([[-190, -90], [-215, -130], [-195, -165]], 9, K, 27); charLine([[-190, -90], [-165, -135], [-130, -150]], 9, K, 28);
  charLine([[-240, -10], [-80, -20]], 24, OC, 29);
  for (let k = 0; k < 3; k++) charLine([[110 + k * 20, -190 + k * 46], [150 + k * 20, -214 + k * 46], [190 + k * 20, -190 + k * 46], [230 + k * 20, -214 + k * 46], [270 + k * 20, -190 + k * 46]], 11, '#2E6FA5', 30 + k);
  charLine([[130, 70], [200, -10], [250, 70], [130, 70]], 11, K, 34); charLine([[190, 10], [190, 44]], 11, OC, 35); ell(190, 58, 6, 6); ctx.fillStyle = OC; ctx.fill();
  handPrint(-260, -150, 0.5, 'rgba(200,69,45,.85)'); handPrint(310, 150, 0.5, 'rgba(200,69,45,.85)');
  ctx.restore();
}
function brush(hp, cur, T) { // 하루의 긴 숯막대
  const dx = cur[0] - hp[0], dy = cur[1] - hp[1]; ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hp[0] - dx * 0.12, hp[1] - dy * 0.12); ctx.lineTo(cur[0], cur[1]); ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#6B4528'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(cur[0] - dx * 0.06, cur[1] - dy * 0.06); ctx.lineTo(cur[0], cur[1]); ctx.lineWidth = 15; ctx.strokeStyle = '#1E1A1A'; ctx.stroke(); ctx.restore();
}
function arrowTwig(x, y, s, ang = 0) { // 나뭇가지 화살표 (ang=0 → 오른쪽)
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  drawTwig(-15, 0, 150, 0, 14, '#6B4528'); drawTwig(48, 22, 70, -0.7, 12, '#6B4528'); drawTwig(48, -22, 70, 0.7, 12, '#6B4528');
  ctx.restore();
}
function caveBG(T, fireA = 1, fx = 120) { caveStage(T, { fire: [fx, 1400, fireA], seed: 12 }); }
const TRIBE = [{ fur: '#7A9A5C', furDk: '#4F6B3A', furLt: '#B5CF8A', hair: '#4A3A2A' }, { fur: '#8A6AA8', furDk: '#5A3F78', furLt: '#BFA3D6', hair: '#1F1A1C' }];

// ── A (0–4): 벽화 발견 ──
defScene('A', 0, 4, (T, t) => {
  caveBG(T, 1, 120); camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.15));
  wallPanel(700, 900, 760, 640, 5); tribeMural(700, 900, 0.95, T);
  camp5(T, 1.0, 130);
  const spot = t >= 2.3, jump = spot ? Math.abs(Math.sin((t - 2.3) * 7)) * 20 : 0;
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440 - jump, 1.1, { t: T, wind: 0, snow: 0, cup: 'none', vest: 1, eyes: spot ? 'sparkle' : 'normal', mouth: spot ? 'big' : 'o', open: 0.8, armR: spot ? [100, 100] : [10, 20], armL: spot ? [20, 130] : [-8, -8], look: [0.8, -0.1], antWave: spot ? 0.8 : 0.2 });
  camEnd(); vignette();
  exclaim(300, 800, T, 2.3, 3.3, 0.9);
});
SUBS = [
  { t0: 0.5, t1: 2.2, txt: '벽에 [[그림]]을?', size: 100 }, { t0: 2.45, t1: 3.95, txt: '내 [[사무실]]을 그려야지!', size: 80 },
  { t0: 4.15, t1: 6.0, txt: '책상에, [[모니터]]에…', size: 86 }, { t0: 6.2, t1: 8.2, txt: '머그컵에 [[시계]]까지!', size: 86 }, { t0: 8.4, t1: 10.9, txt: '내 [[사무실]] 완성!', size: 96 },
  { t0: 11.15, t1: 12.7, txt: '어? 왜 [[절]]을 하죠?', size: 86 }, { t0: 12.95, t1: 14.6, txt: '(솔) [[신]]의 집이다!', size: 90, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 14.85, t1: 16.9, txt: '아니, 그냥 [[사무실]]인데…', size: 74 },
  { t0: 18.0, t1: 19.5, txt: '(솔) 그림은 [[기록]]이에요!', size: 78, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 20.4, t1: 22.0, txt: '[[기록]]이요?', size: 100 }, { t0: 22.4, t1: 24.9, txt: '(솔) 길도 [[위험]]도 남겨요!', size: 74, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.25, t1: 27.9, txt: '[[돌탑]]으로 길을 표시하고', size: 78 }, { t0: 28.0, t1: 30.9, txt: '[[나뭇가지]]로 방향을 남기고', size: 76 }, { t0: 31.0, t1: 34.9, txt: '[[그림]]으로 정보를 기록해요', size: 74 },
  { t0: 35.25, t1: 37.4, txt: '[[돌탑]]을 높이 쌓고!', size: 90 }, { t0: 37.6, t1: 39.5, txt: '가지로 [[방향]] 표시!', size: 90 }, { t0: 39.7, t1: 41.95, txt: '이제 안 [[헤매]]겠지!', size: 92 },
  { t0: 44.3, t1: 45.9, txt: '표시 덕분에 [[한 번]]에!', size: 80 }, { t0: 46.1, t1: 47.9, txt: '[[돌탑]]이 길을 알려주네', size: 78 }, { t0: 48.1, t1: 50.2, txt: '어디서든 [[돌아]]와!', size: 92 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 2.5, t1: 3.4, txt: '반짝', x: 560, y: 800, size: 80, fill: '#FFE3B0', rot: -0.05 },
  { t0: 4.5, t1: 5.5, txt: '슥슥', x: 300, y: 720, size: 86, fill: '#fff', rot: -0.05 },
  { t0: 6.6, t1: 7.6, txt: '쓱쓱', x: 300, y: 720, size: 86, fill: '#fff', rot: 0.05 },
  { t0: 9.0, t1: 10.0, txt: '짜잔!', x: 320, y: 820, size: 110, fill: '#FFD23F', rot: -0.07, shake: 6 },
  { t0: 11.4, t1: 12.4, txt: '넙죽', x: 860, y: 1150, size: 80, fill: '#fff', rot: -0.05 },
  { t0: 15.0, t1: 16.0, txt: '절…절…', x: 860, y: 1150, size: 76, fill: '#E8E8F5', rot: 0.04 },
  { t0: 36.4, t1: 37.3, txt: '탁!', x: 820, y: 1050, size: 100, fill: '#E7ECF5', rot: -0.05, shake: 4 },
  { t0: 38.0, t1: 38.9, txt: '쓱', x: 880, y: 1230, size: 90, fill: '#fff', rot: 0.05 },
  { t0: 58.0, t1: 59.0, txt: '쿵…', x: 780, y: 720, size: 120, fill: '#FFB3B3', rot: -0.05, shake: 8 },
  { t0: 58.7, t1: 59.7, txt: '쿵…쿵…', x: 780, y: 620, size: 100, fill: '#FF9A8A', rot: 0.04, shake: 8 },
];

// ── B (4–11): 사무실 벽화 그리기 ──
defScene('B', 4, 11, (T, t) => {
  caveBG(T, 1, 110); camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.15));
  wallPanel(690, 910, 760, 780, 7); const prog = clamp((t - 0.5) / 5.2);
  const cur = drawMuralOffice(690, 1040, 0.88, prog, T);
  const hp = haruHand(230, 1440, 1.1, [100, 118], 1);
  groundShadow(230, 1444, 120, 0.3);
  const done = t > 5.9, drawing = t > 0.4 && !done;
  hh(230, 1440, 1.1, { t: T, wind: 0, snow: 0, cup: 'none', vest: 1, eyes: done ? 'happy' : 'determined', mouth: done ? 'big' : 'smirk', open: 0.8, armR: drawing ? [100, 118] : (done ? [140, 150] : [10, 20]), armL: done ? [-60, 100] : [-8, -8], look: [0.9, -0.2], antWave: done ? 0.8 : 0.2 });
  if (drawing) brush(hp, cur, T);
  camEnd(); vignette();
  if (done) bigNum('👍', 230, 790, T, 9.9, 10.9);
});

// ── C (11–17): 부족이 절을 한다 ──
defScene('C', 11, 17, (T, t) => {
  caveBG(T, 1, 110); camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.15));
  wallPanel(690, 910, 760, 780, 7); drawMuralOffice(690, 1040, 0.88, 1, T);
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gl = ctx.createRadialGradient(690, 900, 40, 690, 900, 520); gl.addColorStop(0, `rgba(255,220,140,${0.28 * eio(seg(t, 0.4, 1.4))})`); gl.addColorStop(1, 'rgba(255,220,140,0)'); ctx.fillStyle = gl; ctx.fillRect(0, 300, W, 1100); ctx.restore();
  const bow = eio(seg(t, 0.5, 1.4)) * (0.8 + 0.2 * Math.sin(T * 3));
  for (const [x, pal] of [[520, TRIBE[0]], [700, null], [880, TRIBE[1]]]) {
    groundShadow(x, 1448, 100, 0.28);
    const draw = () => crouchS(x, 1444, 1.02, 1 - 0.45 * bow, { t: T, blush: 0.5, bunWave: 0.3, eyes: 'closed', mouth: 'smile', look: [0, 0.5], tilt: 18 * bow, armL: [-60 + 20 * bow, 100], armR: [60 - 20 * bow, -100] });
    if (pal) withSolPal(pal, draw); else draw();
  }
  groundShadow(190, 1444, 120, 0.3);
  hh(190, 1440, 1.1, { t: T, wind: 0, snow: 0, cup: 'none', vest: 1, eyes: t < 1.4 ? 'wide' : 'dot', mouth: t < 1.4 ? 'o' : 'wobble', open: 0.8, armR: [20, 40], armL: [-30, 60], look: [0.9, 0.2], sweat: t > 3.6 ? 1 : 0, antDroop: t > 3.6 ? 0.7 : 0 });
  camEnd(); vignette();
  if (t < 2.2) exclaim(190, 800, T, 11.2, 12.2, 0.9, '?');
});

// ── D (17–25): 그림은 기록 ──
defScene('D', 17, 25, (T, t) => {
  caveBG(T, 1, 110); camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.15));
  wallPanel(670, 900, 780, 640, 5); tribeMural(670, 900, 0.95, T); camp5(T, 1.0, 110);
  groundShadow(260, 1444, 120, 0.3);
  hh(260, 1440, 1.1, { t: T, wind: 0, snow: 0, cup: 'none', vest: 1, eyes: t < 3.0 ? 'normal' : 'sparkle', mouth: t < 3.0 ? 'flat' : 'o', open: 0.8, armR: [10, 20], armL: [-8, -8], look: [0.8, -0.2] });
  groundShadow(520, 1448, 105, 0.28);
  sol(520, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: 'normal', mouth: t < 6 ? 'smile' : 'smirk', look: [0.5, -0.1], armL: [-8, -8], armR: t > 0.6 ? [140, 130] : [8, 8] });
  camEnd(); vignette();
  pin('사냥터', '여기서 사슴을 잡아요', 380, 620, 560, 880, T, 18.2, 20.2, '#FFF1B8');
  pin('물', '물은 이쪽이에요', 930, 640, 900, 780, T, 20.6, 22.4, '#E4F0FF');
  pin('위험!', '곰이 있어요', 960, 1180, 900, 1010, T, 22.6, 24.9, '#FFDCD6');
});

// ── E (25–35): 도해 ──
defScene('E', 25, 35, (T, t) => {
  caveBG(T, 0.5, 120); dim(0.2, '10,14,30');
  const pk = eoBack(seg(t, 0.1, 0.5)); panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    if (t < 2.95) { // ① 돌탑
      const k = eoBack(seg(t, 0.2, 0.7)); ctx.save(); ctx.translate(540, 1250); ctx.scale(2.2, 2.2); drawCairn(0, 0, 1.0, Math.min(4, 1 + Math.floor(seg(t, 0.3, 1.7) * 4)), T); ctx.restore();
      ctx.save(); ctx.translate(260, 1100); ctx.scale(k, k); drawFootprints(-30, 0, 1.2, 'rabbit', 2, 70, 1); ctx.restore(); ctx.save(); ctx.translate(820, 1100); ctx.scale(k, k); drawFootprints(-30, 0, 1.2, 'rabbit', 2, 70, 1); ctx.restore();
      txt('높이 쌓아요', 540, 830, 56, '#2E8B4A', { sw: 11, sc: eoBack(seg(t, 1.8, 2.3)) });
    }
    if (t >= 2.9 && t < 6.05) { // ② 나뭇가지 화살표
      const u = t - 2.9, k = eoBack(seg(u, 0.1, 0.6)); ctx.save(); ctx.translate(540, 1130); ctx.scale(2.3 * k, 2.3 * k); arrowTwig(0, 0, 1.0, 0); ctx.restore();
      txt('가는 방향!', 540, 1310, 52, '#2E5AAC', { sw: 10, sc: eoBack(seg(u, 1.2, 1.7)) });
      txt('나뭇가지 화살표', 540, 830, 56, '#2E8B4A', { sw: 11, sc: eoBack(seg(u, 0.6, 1.1)) });
    }
    if (t >= 6.0) { // ③ 그림 기록
      const u = t - 6.0, k = eoBack(seg(u, 0.1, 0.6)); ctx.save(); ctx.translate(540, 1070); ctx.scale(k * 0.62, k * 0.62); wallPanel(0, 0, 800, 640, 5); tribeMural(0, 0, 0.95, T); ctx.restore();
      txt('물 · 사냥터 · 위험', 540, 1330, 52, '#2E5AAC', { sw: 10, sc: eoBack(seg(u, 1.2, 1.7)) });
    }
    ctx.restore();
  }
  stepTracker(T, t, ['① 돌탑', '② 나뭇가지', '③ 그림 기록'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 돌탑 쌓고 가지 놓기 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.1);
  const n = Math.min(4, Math.floor(seg(t, 0.4, 2.4) * 4.2)), arr = eoBack(seg(t, 3.0, 3.7));
  drawFootprints(80, 1476, 0.9, 'rabbit', 5, 80, 1);
  if (n > 0) drawCairn(690, 1385, 1.5, n, T);
  if (arr > 0.001) { ctx.save(); ctx.translate(900, 1390); ctx.scale(arr, arr); arrowTwig(0, 0, 1.0, 0); ctx.restore(); }
  const place = t > 3.0 && t < 3.8, stack = t > 0.4 && t < 2.8;
  groundShadow(420, 1444, 120, 0.3);
  hh(420, 1440, 1.1, { t: T, wind: 0.04, snow: 0, cup: 'none', vest: 1, eyes: t < 4.0 ? 'determined' : 'sparkle', mouth: t < 4.0 ? 'smirk' : 'big', open: 0.8, armR: stack ? [110 + 20 * Math.sin(T * 6), 90] : (place ? [60, 100] : [100, 100]), armL: stack ? [60, 80] : [-8, -8], look: [0.9, 0.3], antWave: t > 4 ? 0.7 : 0.2 });
  groundShadow(130, 1448, 105, 0.28);
  sol(130, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 4.0 ? 'happy' : 'normal', mouth: t > 4.0 ? 'smile' : 'flat', look: [0.8, 0.2], armL: [-8, -8], armR: t > 4.2 ? [-60, -100] : [8, 8] });
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  if (t > 4.2) bigNum('👍', 560, 800, T, 39.3, 40.9);
});

// ── G (42–50.5): 다음 날 · 표식을 따라 한 번에 ──
defScene('G', 42, 50.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2)); dayStage(T, 300 + 40 * t, 0.1);
  drawCairn(300, 1385, 1.3, 3, T); arrowTwig(480, 1388, 0.85, 0);
  drawCairn(690, 1385, 1.4, 4, T); arrowTwig(890, 1388, 0.85, 0);
  const walk = seg(t, 0.8, 6.0), hx = lerp(220, 880, eio(walk)), wk = solWalkP(T, 6, 20), walking = walk > 0 && walk < 1;
  groundShadow(hx, 1444, 120, 0.3);
  hh(hx, 1440 - (walking ? wk.bob * 0.6 : 0), 1.1, { t: T, wind: 0.04, snow: 0, cup: 'none', vest: 1, eyes: 'happy', mouth: 'smile', open: 0.8, legL: walking ? wk.legL : [3, 0], legR: walking ? wk.legR : [-3, 0], armR: [100, 100], armL: [-8, -8], look: [0.9, 0.1], antWave: 0.6 });
  const sx = lerp(40, 560, eio(walk)); groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: 'normal', mouth: 'smile', look: [0.8, 0.2], legL: walking ? solWalkP(T, 6, 22).legL : [3, 0], legR: walking ? solWalkP(T, 6, 22).legR : [-3, 0], armL: [-8, -8], armR: [8, 8] });
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,170,110,${0.2 * (1 - seg(t, 1.6, 3))})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  timeCard('다음 날…', T, 42.1, 43.6, 700);
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); camp5(T, 1.3); drawCairn(700, 1420, 1.4, 4, T);
  dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 매머드가 코앞 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2 + (t > 2.5 ? 0.9 : 0))); dayStage(T, 300, 0.1);
  const salute = t > 0.4 && t < 2.0, see = t > 2.9, mk = eoBack(seg(t, 2.3, 3.3));
  if (mk > 0.001) drawMammothFront({ x: 760, y: lerp(1900, 1010, mk), s: 0.62, t: T, wind: 0.3, sniffX: 0.4 * Math.sin(T * 3), earFlap: 0.3 });
  groundShadow(300, 1444, 120, 0.3);
  hh(300, 1440, 1.1, { t: T, wind: 0.03, snow: 0, cup: 'none', vest: 1, eyes: see ? 'wide' : 'determined', mouth: see ? 'o' : 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, eio(seg(t, 0.4, 0.9))), lerp(20, 165, eio(seg(t, 0.4, 0.9)))] : [10, 20], armL: [-8, -8], look: see ? [0.9, -0.5] : [0.5, 0.2], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.8 : 0 });
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  if (see) exclaim(300, 800, T, 58.5, 59.5, 1.0, '!!');
  drawNext(t, 3.0);
});
