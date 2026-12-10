'use strict';
// ───────── DAY 2 · 안경으로 불 붙이기 ─────────
const PIT = [600, 1405];
function lensDiagram(cx, cy, k, T) {
  if (k <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
  rrect(-440, -210, 880, 420, 40); fs('#FFF9EC', 8);
  // 볼록렌즈 (O)
  const half = (x0, good) => {
    ctx.save(); ctx.translate(x0, 10);
    ctx.strokeStyle = good ? '#FFB020' : '#9AA3B0'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    for (const dy of [-70, -35, 35, 70]) { ctx.beginPath(); ctx.moveTo(-190, dy); ctx.lineTo(-20, dy); ctx.stroke(); if (good) { ctx.beginPath(); ctx.moveTo(20, dy); ctx.lineTo(150, 0); ctx.stroke(); } else { ctx.beginPath(); ctx.moveTo(20, dy); ctx.lineTo(150, dy * 2.1); ctx.stroke(); } }
    ctx.beginPath(); ctx.moveTo(-190, 0); ctx.lineTo(-20, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(20, 0); ctx.lineTo(150, 0); ctx.stroke();
    if (good) { ctx.beginPath(); ctx.moveTo(0, -105); ctx.quadraticCurveTo(-34, 0, 0, 105); ctx.quadraticCurveTo(34, 0, 0, -105); fs('rgba(150,210,255,.8)', 6); ell(150, 0, 18, 18); ctx.fillStyle = '#FF6A1F'; ctx.fill(); drawFlame(150, -6, 56, T); }
    else { ctx.beginPath(); ctx.moveTo(-26, -105); ctx.quadraticCurveTo(0, 0, -26, 105); ctx.lineTo(26, 105); ctx.quadraticCurveTo(0, 0, 26, -105); ctx.closePath(); fs('rgba(150,210,255,.8)', 6); ell(150, 0, 90, 18); ctx.fillStyle = 'rgba(255,230,120,.35)'; ctx.fill(); }
    ctx.restore();
  };
  half(-220, true); half(220, false);
  txt('볼록렌즈', -220, -160, 40, OL, { stroke: null }); txt('오목렌즈 = 근시 안경', 240, -160, 36, OL, { stroke: null });
  ell(-220 + 190, 172, 0.1, 0.1);
  ctx.save(); ctx.translate(-30, 150); ell(0, 0, 30, 30); fs('#3DCB74', 6); txt('✓', 0, 2, 40, '#fff', { stroke: null }); ctx.restore();
  ctx.save(); ctx.translate(410, 150); ell(0, 0, 30, 30); fs('#EA4A3D', 6); txt('✕', 0, 2, 40, '#fff', { stroke: null }); ctx.restore();
  txt('빛이 모인다', -220, 165, 32, '#6B7280', { stroke: null, weight: 700 }); txt('빛이 퍼진다', 240, 165, 32, '#6B7280', { stroke: null, weight: 700 });
  ctx.restore();
}

// ── A (0–4): 서서 잔 아침 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0 + 0.025 * t, 540, 1050, 540, 1050, 0, shakeXY(T, 0.7));
  dayStage(T, 300, 0.1);
  drawRock(840, 1360, 560, 340, 4);
  const asleep = t < 1.1, wk = seg(t, 1.1, 1.5);
  groundShadow(430, 1444, 120, 0.3);
  haru(430, 1440, 1.1, { t: T, wind: 0.1, shiver: asleep ? 0.5 : 1, eyes: asleep ? 'closed' : (t < 2.3 ? 'wide' : 'tired'), mouth: asleep ? 'flat' : (t < 2.3 ? 'o' : 'chatter'), open: 0.7,
    lean: asleep ? -5 : 0, tilt: asleep ? 14 - 3 * Math.sin(t * 3) : lerp(14, 0, wk), armL: [26, 112], armR: [-26, -112], antStiff: 0.85, antAng: asleep ? 10 : 0, snow: 0.55 * (1 - seg(t, 1.2, 2.0) * 0.5), sweat: 0 });
  if (!asleep) breath(470, 990, T, 1.5, 1.1, 1, 0.9);
  camEnd();
  drawSnow(T, { b: 0.1 });
  vignette();
});
SUBS = [
  { t0: 0.5, t1: 2.3, txt: '…[[살아 있다]]', size: 92 }, { t0: 2.5, t1: 3.95, txt: '이제 [[불]]이 필요해', size: 86 },
  { t0: 4.1, t1: 5.95, txt: '영상에서 본 대로… [[안경 렌즈]]!', size: 74 }, { t0: 6.1, t1: 7.95, txt: '햇빛을 모아서…', size: 84 },
  { t0: 8.2, t1: 9.5, txt: '…[[안 붙는데]]?', size: 88 }, { t0: 9.7, t1: 10.95, txt: '[[근시 안경]]은 오목렌즈…', size: 76 },
  { t0: 11.1, t1: 12.7, txt: '[[마찰법]]이라도!', size: 88 }, { t0: 12.9, t1: 14.9, txt: '슥슥슥… 연기도 안 나는데', size: 72 }, { t0: 15.2, t1: 16.9, txt: '[[물집]]만 잡혔다…', size: 88 },
  { t0: 19.3, t1: 20.9, txt: '…[[사람]]이다!', size: 94 }, { t0: 21.0, t1: 23.3, txt: '저기요! [[불]] 붙일 줄 아세요?', size: 70 }, { t0: 23.5, t1: 24.9, txt: '(솔) [[불]]? …!', size: 84, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.2, t1: 27.9, txt: '[[불쏘시개]]부터!', size: 92 }, { t0: 28.0, t1: 30.9, txt: '그다음 [[가는 가지]]', size: 88 }, { t0: 31.0, t1: 34.9, txt: '[[굵은 가지]]는 마지막!', size: 88 },
  { t0: 35.2, t1: 38.2, txt: '[[부싯돌]]이랑 [[황철석]]!', size: 80 }, { t0: 39.0, t1: 41.9, txt: '…[[불 붙었다]]!', size: 96 },
  { t0: 42.2, t1: 44.4, txt: '[[따뜻해]]…', size: 100 }, { t0: 44.7, t1: 46.3, txt: '[[손소독제]]로 소독이라도…', size: 74 }, { t0: 46.55, t1: 48.4, txt: '그건 내 [[손소독제]]!!', size: 84 },
  { t0: 55.75, t1: 58.6, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.35, t1: 1.2, txt: '덜덜', x: 330, y: 760, size: 100, fill: '#BFE3FF', rot: -0.1, shake: 6 },
  { t0: 8.2, t1: 9.2, txt: '…', x: 560, y: 880, size: 120, fill: '#fff', rot: 0.05 },
  { t0: 12.1, t1: 13.6, txt: '슥슥', x: 760, y: 900, size: 110, fill: '#FFD23F', rot: 0.08 },
  { t0: 15.3, t1: 16.3, txt: '아야!', x: 340, y: 820, size: 120, fill: '#FF8A5B', rot: -0.1, shake: 6 },
  { t0: 36.3, t1: 37.5, txt: '딱! 딱!', x: 800, y: 920, size: 120, fill: '#FFD23F', rot: 0.06 },
  { t0: 39.1, t1: 40.4, txt: '화르륵!', x: 540, y: 760, size: 170, fill: '#FF8A2B', rot: -0.05, shake: 6 },
  { t0: 47.0, t1: 48.0, txt: '푸확!', x: 640, y: 900, size: 170, fill: '#8FE3FF', rot: 0.08, shake: 8 },
];

// ── B (4–11): 렌즈로 불붙이기 → 근시 안경이라 실패 ──
defScene('B', 4, 11, (T, t) => {
  camBegin(1.0, 540, 1020, 540, 1020, 0, shakeXY(T, 0.4));
  dayStage(T, 300, 0.06); drawRock(960, 1370, 420, 280, 7);
  const hx = 740, hf = 1440, hs = 1.1;
  const sunX = 777, sunY = 530;
  const raise = eio(seg(t, 1.9, 2.8)), off = t > 2.2 && t < 5.2;
  const armL = [lerp(-8, -100, raise), lerp(-8, -140, raise)];
  const hand = haruHand(hx, hf, hs, armL, -1);
  const tinder = [356, 1425];
  // 불쏘시개 + 잔가지 (바닥)
  drawTwig(300, 1442, 110, 0.1, 9); drawTwig(410, 1446, 100, -0.15, 9); drawTinder(tinder[0], tinder[1] - 8, 1.1, 0, T);
  if (off) { // 햇빛 → 렌즈 → 퍼지는 빛
    const k = seg(t, 2.8, 3.2);
    drawSunDisc(sunX, sunY, 46, T);
    ctx.save(); ctx.lineCap = 'round';
    for (let i = -2; i <= 2; i++) {
      ctx.strokeStyle = `rgba(255,236,150,${0.75 * k})`; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(sunX + i * 18, sunY + 40); ctx.lineTo(hand[0] - 36 + i * 15, hand[1] - 40 + i * 4); ctx.stroke();
      ctx.strokeStyle = `rgba(255,236,150,${0.55 * k})`; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(hand[0] - 36 + i * 15, hand[1] - 40 + i * 4); ctx.lineTo(tinder[0] + i * 70, tinder[1] - 6); ctx.stroke();
    }
    ctx.restore();
    ctx.save(); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(tinder[0], tinder[1] - 8, 6, tinder[0], tinder[1] - 8, 150); g.addColorStop(0, `rgba(255,240,170,${0.32 * k})`); g.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = g; ctx.fillRect(tinder[0] - 160, tinder[1] - 170, 320, 320); ctx.restore();
  }
  groundShadow(hx, hf + 4, 120, 0.3);
  const tdone = t > 5.6; // 다시 안경을 쓴다
  haru(hx, hf, hs, { t: T, wind: 0.1, snow: 0.08, antWave: 0.3, noGlasses: t > 2.2 && t < 5.6, eyes: t < 1.9 ? 'determined' : (t > 3.4 && t < 5.2 ? 'tired' : 'normal'), mouth: t < 1.9 ? 'smirk' : (t > 3.4 ? 'flat' : 'smile'), armL, armR: [10, 12], cup: 'hand',
    holdL: off ? glassesProp(-0.1) : undefined, tilt: off ? -5 : 0, look: [-0.6, -0.3], sweat: t > 3.8 ? 0.6 : 0, browL: [8, -6], browR: [8, -6], steam: 0.5 });
  camEnd();
  drawSnow(T, { b: 0.06 }); vignette();
  drawTV(540, 640, 0.9, eoBack(seg(t, 0.05, 0.45)) * (1 - seg(t, 1.55, 1.85)), '생존 영상 #47', '렌즈로 불 붙이기 · LV.MAX');
  lensDiagram(540, 690, 0.78 * eoBack(seg(t, 5.2, 5.7)) * (1 - seg(t, 6.8, 7.0)), T);
});

// ── C (11–17): 마찰법 (30분 후) → 물집 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.35, 540, 1200, 540, 1100, 0, shakeXY(T, 0.8));
  dayStage(T, 300, 0.06);
  const x = 540, feet = 1500, s = 1.1, pain = t > 3.4;
  const osc = pain ? 0 : Math.sin(t * 16) * 17;
  drawRock(160, 1360, 380, 260, 5);
  // 나무판 + 막대
  rrect(440, 1478, 200, 30, 8); fs('#8A5A33', 6); ell(540, 1478, 16, 6); ctx.fillStyle = '#2B1D14'; ctx.fill();
  groundShadow(x, feet + 4, 130, 0.3);
  const aL = pain ? [-30, -120] : [40 + osc, 75], aR = pain ? [30, 120] : [-40 - osc, -75];
  const sweatK = 1;
  haru(x, feet, s, { t: T, wind: 0.05, snow: 0.05, eyes: pain ? 'x' : (t > 2.6 ? 'spiral' : 'squint'), mouth: pain ? 'big' : (t > 2.6 ? 'wobble' : 'wobble'), open: 0.7, armL: aL, armR: aR, lean: pain ? 0 : 4 + osc * 0.05, sweat: sweatK, browL: [-6, 8], browR: [-6, 8], antDroop: 0.8, antWave: 0.4, tilt: pain ? 0 : Math.sin(t * 8) * 3, cup: 'none' });
  if (!pain) { const hp = haruHand(x, feet, s, aL, -1); drawTwig(x, hp[1] + 100, 280, Math.PI / 2, 14, '#7A5230'); }
  camEnd();
  drawSnow(T, { b: 0.05 }); vignette();
  timeCard('30분 후…', T, 13.4, 14.4, 760);
  // 물집 손바닥 인셋
  const ik = eoBack(seg(t, 3.5, 3.9)) * (1 - seg(t, 5.7, 5.95));
  if (ik > 0) {
    ctx.save(); ctx.translate(815, 600); ctx.scale(ik * 0.85, ik * 0.85);
    ell(0, 0, 200, 200); fs('#FFF9EC', 9);
    ctx.save(); ell(0, 0, 192, 192); ctx.clip(); ell(0, 20, 150, 170); ctx.fillStyle = HC.skin; ctx.fill(); ctx.strokeStyle = '#D9A07B'; ctx.lineWidth = 4;
    for (const dy of [-30, 10, 50]) { ctx.beginPath(); ctx.moveTo(-70, dy); ctx.quadraticCurveTo(0, dy + 14, 70, dy); ctx.stroke(); }
    for (const [bx, by, br] of [[-50, -70, 28], [34, -90, 24], [10, -20, 32]]) { const p = 1 + 0.06 * Math.sin(T * 7 + bx); ell(bx, by, br * p, br * 0.85 * p); fs('#F6A0A0', 5, '#D9626A'); ell(bx - br * 0.3, by - br * 0.3, br * 0.22, br * 0.14); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); }
    ctx.restore(); ell(0, 0, 200, 200); fs(null, 9);
    txt('물집 ×3', 0, 230, 52, '#fff', { sw: 10 });
    ctx.restore();
  }
});

// ── D (17–25): 솔 등장 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1020, 540, 1020, 0, shakeXY(T, 0.3));
  dayStage(T, 300, 0.08); drawRock(960, 1370, 420, 280, 7);
  // 바닥에 흩어진 재료
  drawTwig(180, 1452, 120, 0.2, 10); drawTwig(500, 1462, 100, -0.3, 9); rrect(240, 1470, 150, 26, 8); fs('#8A5A33', 6);
  const walk = seg(t, 0, 2.6), sx = lerp(1320, 740, eo3(walk)), solStop = t > 2.6;
  const noticed = t > 3.8;
  groundShadow(330, 1444, 120, 0.3);
  const hp = { t: T, wind: 0.05, snow: 0.05, antWave: 0.3, cup: 'hand', steam: 0.3 };
  if (!noticed) Object.assign(hp, { eyes: 'tired', mouth: 'frown', look: [0, 0.8], armL: [8, 80], armR: [-8, -70], sweat: 0.5, antDroop: 0.8, tilt: 3, nod: 6, browL: [-4, 6], browR: [-4, 6] });
  else {
    const u = t - 3.8, jump = u < 0.4 ? Math.sin(u / 0.4 * Math.PI) * 50 : 0;
    Object.assign(hp, { eyes: u < 0.9 ? 'dot' : 'wide', mouth: u < 1.7 ? 'o' : (t > 5.6 ? 'smile' : 'big'), open: 0.8, look: [0.8, 0], armL: [-30, -30], armR: [30, 30], antStiff: u < 1.4 ? 1 : 0.2, browL: [14, -6], browR: [14, -6], sweat: 0 });
    if (t > 5.3) Object.assign(hp, { armL: [-8, -8], armR: [lerp(10, 80, seg(t, 5.3, 5.6)), 150 - 20 * Math.sin(t * 10)], eyes: 'normal', mouth: 'big', open: 0.5 + 0.4 * Math.abs(Math.sin(t * 12)), look: [0.8, 0] });
    hp.jump = jump;
  }
  haru(330, 1440 - (hp.jump || 0), 1.1, hp);
  // 솔
  groundShadow(sx, 1444, 100, 0.28);
  const w = solWalkP(T, 6, 26);
  const so = { t: T, blush: 0.5 };
  if (!solStop) Object.assign(so, { legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, eyes: 'normal', mouth: 'flat', look: [-0.6, 0.2] });
  else {
    const u = t - 2.6, q = seg(t, 5.9, 6.3);
    Object.assign(so, { eyes: u > 1.2 ? 'wide' : 'normal', tilt: u < 1.2 ? 12 * Math.sin(u * 3) : 0, mouth: u > 1.2 ? 'o' : 'flat', open: 0.5, look: [-0.7, 0.3], armL: [-8, -8], armR: [lerp(8, 60, q), lerp(8, 150, q)], bunWave: 0.5 });
    if (t > 6.3) Object.assign(so, { eyes: 'happy', mouth: 'big', open: 0.4, holdR2: a => { drawFlint(-8, -34, 0.55, 0.3, 'flint'); drawFlint(18, -32, 0.5, -0.4, 'pyrite'); } });
  }
  const bob = solStop ? 0 : w.bob;
  // 등에 진 나무껍질 다발
  ctx.save(); ctx.translate(sx, 1444 - SOL_FEET * 1.15 - bob - 90); for (let i = 0; i < 3; i++) drawBark(36 - i * 14, -i * 12, 0.7, -0.5 + i * 0.5); ctx.restore();
  sol(sx, 1444 - bob, 1.15, so);
  camEnd();
  drawSnow(T, { b: 0.06 }); vignette();
  exclaim(330, 1020, T, 21.9, 22.5, 0.9);
  if (solStop && t > 3.0 && t < 3.9) { const k = eoBack(seg(t, 3.0, 3.25)) * (1 - seg(t, 3.7, 3.9)); txt('?', sx - 20, 1020, 110, '#3B82C4', { sw: 18, sc: k, rot: Math.sin(T * 8) * 0.1 }); }
  if (t > 6.5 && t < 8.0) { const bk = eoBack(seg(t, 6.5, 6.8)); bubble(sx - 40, 900, 170, 150, [20, 120], T, bk); ctx.save(); ctx.translate(sx - 40, 892); ctx.scale(bk * 0.5, bk * 0.5); drawFlame(0, 56, 110, T); ctx.restore(); }
});

// ───────── 공통 헬퍼 (E~I) ─────────
// 불 쌓기 구조 (st: 단계별 등장 시간 상대값 객체)
// ── E (25–35): 불 쌓기 순서 ──
defScene('E', 25, 35, (T, t) => {
  camBegin(1.1, 590, 1250, 540, 1100, 0, shakeXY(T, 0.2));
  dayStage(T, 300, 0.06);
  const PX = 590, PY = 1470, PS = 1.25;
  // 쌓기 전 재료 더미
  if (t < 1.4) drawBark(300, 1496, 0.9, -0.2), drawBark(340, 1480, 0.8, 0.3), drawBark(380, 1498, 0.7, 0.1);
  if (t < 4.2) drawStickBundle(860, 1500, 0.9, -0.15, 6);
  if (t < 7.2) { drawTwig(930, 1496, 170, 0.1, 24, '#6B4528'); drawTwig(910, 1470, 150, -0.05, 22, '#6B4528'); }
  const reachH = (a, b) => [a, b];
  // 하루 (왼쪽 · 웅크림)
  const bobs = Math.sin(t * 6);
  const hsy = 0.62;
  let hArm = [-8, -8], hProp, hEye = 'normal', hMouth = 'smile', hLook = [0.5, 0.2];
  if (t < 0.2) { hArm = [-8, -90]; }
  if (t >= 0.2 && t < 1.2) { hArm = [-70, -150]; hEye = 'wide'; hMouth = 'o'; } // 아하!
  if (t >= 1.2 && t < 2.8) { hArm = [lerp(18, 56, seg(t, 1.2, 2.0)), lerp(14, 52, seg(t, 1.2, 2.0))]; hProp = tinderBundle(); }
  if (t >= 3.0 && t < 6.0) { const c = (t - 3.0) % 0.75, m = c < 0.375; hArm = [m ? 40 + c * 40 : 55 - (c - 0.375) * 80, m ? 30 : 60 + c * 10]; hProp = m ? twigHeld() : undefined; }
  if (t >= 6.3 && t < 8.4) { hArm = [lerp(40, 66, seg(t, 6.3, 7.2)), lerp(30, 70, seg(t, 6.3, 7.2))]; hProp = twigHeld(110, 16); }
  if (t >= 8.4) { hArm = [-10, 150 - 10 * Math.sin(t * 10)]; hEye = 'happy'; hMouth = 'big'; }
  const hO = { t: T, wind: 0.05, snow: 0.05, eyes: hEye, mouth: hMouth, look: hLook, armR: hArm[0] > -9 && hArm[0] < 90 && hArm[1] < 90 ? [hArm[0], hArm[1]] : [8, 8], armL: (hArm[0] < -9) ? hArm : [-8, -8], cup: 'none', lean: 14 };
  if (hProp) { hO.holdR = hProp; hO.armR = hArm; hO.armL = [-8, -8]; }
  if (t >= 8.4) { hO.armR = hArm; }
  groundShadow(380, 1336, 120, 0.28);
  crouchH(380, 1336, 1.05, hsy, hO);
  // 솔 (오른쪽)
  const so = { t: T, blush: 0.5, bunWave: 0.4, look: [-0.6, 0.3], lean: -10 };
  let sArm = [[-8, -8], [8, 8]];
  if (t < 0.6) { so.armL = [-70, -150]; so.armR = [70, 150 + 12 * Math.sin(t * 20)]; so.eyes = 'wide'; so.mouth = 'o'; so.tilt = 8; } // ← 흔들며 제지
  else if (t < 1.8) { so.armR = [lerp(10, 60, seg(t, 0.6, 1.2)), lerp(10, 50, seg(t, 0.6, 1.2))]; so.eyes = 'smug'; so.mouth = 'smile'; so.holdR = tinderBundle(); }
  else if (t < 3.0) { so.armR = [8, 8]; so.eyes = 'happy'; so.mouth = 'smile'; }
  else if (t < 6.0) { so.armR = [lerp(30, 56, Math.abs(Math.sin(t * 4))), 40]; so.holdR = twigHeld(); so.eyes = 'normal'; so.mouth = 'smile'; }
  else if (t < 8.4) { so.armR = [lerp(40, 66, seg(t, 6.2, 7.0)), lerp(30, 70, seg(t, 6.2, 7.0))]; so.holdR = twigHeld(110, 16); so.eyes = 'normal'; so.mouth = 'smile'; }
  else { so.armL = [-8, -8]; so.armR = [20, 150 - 10 * Math.sin(t * 9)]; so.eyes = 'happy'; so.mouth = 'big'; }
  groundShadow(810, 1346, 110, 0.28);
  crouchS(810, 1346, 1.1, 0.66, so);
  // 불구덩이 (앞)
  pitStack(PX, PY, PS, T, { tin: popK(t, 1.5), thin: seg(t, 3.2, 3.7) ? Math.max(0.0001, popK(t, 3.4)) * (t > 3.2) : 0, thick: t > 6.5 ? popK(t, 6.6) : 0 });
  camEnd();
  drawSnow(T, { b: 0.06 }); vignette();
  stepTracker(T, t, ['① 불쏘시개', '② 가는 가지', '③ 굵은 가지'], [0.2, 2.9, 6.0], 650);
  exclaim(380, 940, T, 25.2, 25.9, 0.9);
});
SFX.push({ t0: 25.3, t1: 26.2, txt: '앗!', x: 360, y: 760, size: 120, fill: '#FFD23F', rot: -0.08, shake: 4 });

// ── F (35–42): 부싯돌 → 불씨 → 불 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.42, 580, 1290, 540, 1060, 0, shakeXY(T, 0.3 + (t > 4.0 && t < 4.5 ? 0.8 : 0)));
  dayStage(T, 300, 0.06);
  const PX = 590, PY = 1480, PS = 1.25, FEET = 1410;
  const strike = [1.5, 1.95, 2.35], ember = seg(t, 2.35, 3.2), place = eio(seg(t, 4.5, 5.0)), lvl = seg(t, 4.9, 6.6);
  const lit = t > 4.9;
  const NEST0 = [585, 1505], HOLD = [530, 1235], PIT0 = [PX, PY - 30];
  const lift = eio(seg(t, 3.2, 3.8));
  let nx = lerp(NEST0[0], HOLD[0], lift), ny = lerp(NEST0[1], HOLD[1], lift);
  nx = lerp(nx, PIT0[0], place); ny = lerp(ny, PIT0[1], place);
  // Sol (오른쪽, 왼팔로 부싯돌 · 오른팔 황철석)
  const k = strike.findIndex(s0 => t >= s0 && t < s0 + 0.22);
  const sw = k >= 0 ? Math.sin((t - strike[k]) / 0.22 * Math.PI) : 0;
  const prep = t < 2.6;
  const so = { t: T, blush: 0.5, bunWave: 0.4, look: [-0.7, 0.4], lean: -6, eyes: 'normal', mouth: 'smile',
    armL: prep ? [-lerp(30, 66, sw), -lerp(40, 118, sw)] : [-8, -8], armR: prep ? [30, 50] : [8, 8],
    holdL: a => drawFlint(-2, -14, 0.5, 0.2, 'flint'), holdR: a => drawFlint(8, -10, 0.46, -0.3, 'pyrite') };
  if (t > 4.9) { so.eyes = 'happy'; so.mouth = 'big'; so.armR = [20, 150 - 10 * Math.sin(t * 9)]; so.armL = [-8, -8]; delete so.holdL; delete so.holdR; }
  groundShadow(760, FEET + 6, 110, 0.28);
  crouchS(760, FEET, 1.1, 0.6, so);
  // 불구덩이
  pitStack(PX, PY, PS, T, { tin: lit ? 1 : 0.0001, thin: 1, thick: 1, glow: lit ? 0.9 : 0 });
  // 둥지
  if (t < 4.9) {
    const glow = Math.min(1, ember * (1 - seg(t, 4.6, 4.8)) + (t > 4.0 ? 0.4 : 0));
    drawTinder(nx, ny, 1.2, glow, T);
    if (t > 3.5 && t < 4.9) { const gr = clamp((t - 3.5) / 1.0); drawFlame(nx, ny - 10, 20 + 90 * gr * gr * (t < 4.6 ? 1 : 0.6), T); }
  }
  if (lit) {
    const fl = lvl;
    drawFlame(PX, PY - 30, 40 + 280 * fl, T); drawFlame(PX - 56, PY - 20, (30 + 140 * fl) * (fl > 0.4 ? 1 : 0), T + 1.5); drawFlame(PX + 58, PY - 20, (30 + 130 * fl) * (fl > 0.4 ? 1 : 0), T + 2.7);
    fireGlow(PX, PY - 100, 500, 0.5 * fl + 0.2, T); embers(PX, PY - 100, T, 16, 150, 360 * fl + 80);
  }
  // 하루 (왼쪽 · 불씨 후후)
  const blow = t > 3.5 && t < 4.5;
  const hO = { t: T, wind: 0.05, snow: 0.05, look: [0.7, 0.4], lean: blow ? 18 : 10, cup: 'none', eyes: t < 1.4 ? 'wide' : (t > 4.9 ? 'sparkle' : 'determined'), mouth: blow ? 'o' : (t > 4.9 ? 'big' : 'smile'), open: 0.4, armL: [-8, -8], armR: [-8, -8], sweat: 0 };
  if (t < 1.4) { hO.armR = [-30, -60]; hO.armL = [-70, -150]; }
  else if (t < 4.5) { const ar = lerp(10, 52, lift); hO.armR = [ar, ar + 10]; hO.armL = [lerp(-8, 16, lift), lerp(-8, 30, lift)]; }
  else if (t < 5.4) { hO.armR = [lerp(52, 40, place), 60]; hO.armL = [-8, -8]; }
  else { hO.armR = [-10, 150 - 10 * Math.sin(t * 11)]; hO.armL = [-10, -150 + 10 * Math.sin(t * 11)]; }
  groundShadow(400, FEET + 6, 120, 0.28);
  crouchH(400, FEET, 1.05, 0.62, hO);
  if (blow) breath(470, 1150, T, 0.9, 1.0, 1, 1.0);
  // 불꽃 튀기기: Sol 손 → 둥지
  const sp = solHand(760, FEET, 1.1, [-66, -118], -1, 0.6);
  for (let i = 0; i < 3; i++) sparkFall(sp[0] - 8, sp[1] + 10, NEST0[0], NEST0[1] - 20, T, 35 + strike[i] + 0.06, 9, 4 + i);
  camEnd();
  drawSnow(T, { b: 0.06 }); vignette();
  if (t > 4.5 && t < 4.7) flash(T, 39.5, 0.12, 0.6, '#FFE9B0');
  if (t > 3.5 && t < 4.5) { const sc0 = eoBack(seg(t, 3.5, 3.8)) * (1 - seg(t, 4.3, 4.5)); txt('후~', 640, 700, 120, '#fff', { sw: 20, sc: sc0, rot: -0.06 }); }
  pin('부싯돌', '+ 황철석', 250, 640, 790, 1000, T, 35.2, 38.0);
});

// ── G (42–50.5): 따뜻함 → 손소독제 불꽃 ──
defScene('G', 42, 50.5, (T, t) => {
  const boom = t > 4.5, shk = boom ? Math.max(0, 1 - (t - 4.5) * 2) : 0;
  camBegin(1.15 + 0.06 * seg(t, 0, 4.4), 590, 1240, 540, 1090, 0, shakeXY(T, 0.15 + shk * 1.4));
  dayStage(T, 300, 0.05);
  const PX = 590, PY = 1470, PS = 1.3;
  const big = boom ? 1 : 0.62;
  drawStones(PX, PY, PS); drawLogs(PX, PY + 4, 1.0 * PS * 0.8);
  drawFlame(PX, PY - 20, 220 * big, T); drawFlame(PX - 56, PY - 10, 110 * big, T + 1.5); drawFlame(PX + 58, PY - 10, 100 * big, T + 2.7);
  fireGlow(PX, PY - 120, 560, 0.6, T); embers(PX, PY - 110, T, 14, 150, 360);
  if (boom && t < 6.6) { const bk = 1 - seg(t, 4.5, 6.6); blueFlame(PX + 10, PY - 40, 520 * Math.sin(Math.min(1, (t - 4.5) * 4) * Math.PI * 0.5) * (0.5 + 0.5 * bk), T, bk); }
  // 하루
  const warm = t < 2.2, grab = t >= 2.4 && t < 3.3, handed = t >= 3.3;
  const hO = { t: T, wind: 0.02, snow: 0.03, cup: 'none', lean: 8, look: [0.6, 0.4] };
  if (warm) Object.assign(hO, { eyes: 'closed', mouth: 'smile', armL: [-50, -50], armR: [50, 50], steam: 0, blush: 0.5, shiver: 0 });
  else if (t < 4.5) Object.assign(hO, { eyes: 'smug' in {} ? 'normal' : 'normal', mouth: 'smirk', armR: [lerp(10, 50, seg(t, 2.4, 3.0)), lerp(10, 120, seg(t, 2.4, 3.0))], armL: [-8, -8], holdR: t < 3.4 ? sanitizerProp() : undefined, look: [0.1, 0.1] });
  else Object.assign(hO, { eyes: 'spiral', mouth: 'big', open: 0.8, armL: [-60, -130], armR: [60, 130], rot: -8 * Math.min(1, (t - 4.5) * 3), antStiff: 1, sweat: 1 });
  if (t >= 6.2) Object.assign(hO, { eyes: 'x', mouth: 'wobble', rot: -6, armL: [-8, -8], armR: [8, 8], antDroop: 1 });
  groundShadow(330, 1444, 120, 0.3);
  haru(330, 1440, 1.1, hO);
  if (t >= 4.5 && t < 6.2) dizzyStars(330, 900, 70, 20, T);
  if (t >= 5.0) drawSmoke(300, 960, T, 0.7 * (1 - seg(t, 7.5, 8.4)));
  // 솔
  const so = { t: T, blush: 0.6, bunWave: 0.5, look: [-0.5, 0.2] };
  const sx = lerp(900, 800, eio(seg(t, 2.8, 3.4)));
  if (t < 2.4) Object.assign(so, { eyes: 'closed', mouth: 'smile', armL: [-50, -50], armR: [50, 50], tilt: 4 * Math.sin(t * 2) });
  else if (t < 3.4) Object.assign(so, { eyes: 'wide', mouth: 'o', armL: [-8, -8], armR: [lerp(8, 70, seg(t, 2.8, 3.4)), lerp(8, 60, seg(t, 2.8, 3.4))], tilt: 10 });
  else if (t < 4.5) { const q = seg(t, 3.5, 4.4); Object.assign(so, { eyes: 'squint', mouth: 'smirk', armL: [-8, -8], armR: [lerp(30, 100, q), lerp(60, 120, q)], holdR: sanitizerProp() }); }
  else Object.assign(so, { eyes: 'happy', mouth: 'big', open: 0.6, armL: [-30, -150], armR: [30, 150], tilt: 4 * Math.sin(t * 14), holdR: t < 5.4 ? sanitizerProp() : undefined });
  groundShadow(sx, 1450, 105, 0.28);
  sol(sx, 1444 - (t >= 4.5 ? Math.abs(Math.sin(t * 9)) * 22 : 0), 1.12, so);
  // 분사 액체
  if (t >= 4.1 && t < 4.6) { const u = (t - 4.1) / 0.5; ctx.save(); ctx.strokeStyle = 'rgba(160,215,255,.9)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(740, 1020); ctx.quadraticCurveTo(680, 1010 - 40 * u, 620, 1100 + 80 * u); ctx.stroke(); ctx.restore(); }
  camEnd();
  drawSnow(T, { b: 0.05 }); vignette();
  if (boom && t < 5.0) flash(T, 46.5, 0.16, 0.8, '#CFE8FF');
  // 면책
  const ck = eoBack(seg(t, 4.5, 4.8)) * (1 - seg(t, 7.3, 7.6));
  if (ck > 0) { ctx.save(); ctx.translate(540, 700); ctx.scale(ck, ck); rrect(-340, -48, 680, 96, 28); fs('rgba(24,28,52,.92)', 6, '#fff'); txt('※ 절대 따라 하지 마세요 (위험!)', 0, 4, 44, '#FFD23F', { stroke: null }); ctx.restore(); }
  timeCard('손소독제 사용 완료', T, 48.2, 49.4, 800);
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); drawStones(590, 1470, 1.3); drawLogs(590, 1474, 1.0); drawFlame(590, 1450, 200, T); fireGlow(590, 1350, 560, 0.6, T);
  dim(0.38, '10,12,30');
  drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 개울 티저 ──
defScene('I', 55.5, 60, (T, t) => {
  const sl = eio(seg(t, 2.2, 3.1)) * 1080;
  // 1) 캠프
  ctx.save(); ctx.translate(-sl, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2));
  dayStage(T, 300, 0.05); drawStones(300, 1450, 1.0); drawLogs(300, 1454, 0.8); drawFlame(300, 1436, 130, T); fireGlow(300, 1340, 420, 0.5, T);
  groundShadow(640, 1444, 120, 0.3);
  haru(640, 1440, 1.1, { t: T, wind: 0.03, snow: 0.03, cup: 'none', eyes: t < 0.4 ? 'tired' : 'determined', mouth: 'smile', armR: [lerp(10, 125, eio(seg(t, 0.2, 0.7))), lerp(10, 160, eio(seg(t, 0.2, 0.7)))], armL: [-8, -8], look: [0, 0], lean: 0, shiver: 0 });
  groundShadow(900, 1448, 105, 0.28);
  sol(900, 1444, 1.1, { t: T, blush: 0.6, bunWave: 0.5, eyes: 'happy', mouth: 'smile', armL: [-8, -8], armR: [20, 90 + 20 * Math.sin(t * 5)], look: [-0.6, 0.1] });
  camEnd(); ctx.restore();
  // 2) 개울
  ctx.save(); ctx.translate(1080 - sl, 0); ctx.beginPath(); ctx.rect(0, 0, W, H); ctx.clip();
  camBegin(1.0, 540, 1050, 540, 1050, 0, [0, 0]);
  dayStage(T, 300, 0.05);
  drawStream(960, 220, 0, T, { water: 1 });
  groundShadow(380, 1180, 100, 0.28);
  haru(380, 1176, 0.95, { t: T, wind: 0.05, snow: 0.04, cup: 'hand', cupAng: 180 * D2R * 0 + 2.4, eyes: 'wide', mouth: 'o', open: 0.5, look: [0.8, 0.4], armR: [30, 60], armL: [-8, -8], sweat: 0.6, lean: 6 });
  camEnd(); ctx.restore();
  vignette();
  drawNext(t, 3.0);
});
