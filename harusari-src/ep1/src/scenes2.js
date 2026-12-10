'use strict';
// ───────── 장면 F ~ K + 렌더 진입점 ─────────
const BGX = 7980; // F 이후 배경 스크롤 기준
function herd2(T, T0, hz, list, o = {}) {
  const b = blizz(T);
  for (const h of list) {
    const x = h.sx + h.v * (T - T0);
    const fog = clamp((h.fog || 0) * (o.fogMul != null ? o.fogMul : 1) + b * 0.25 * (h.near ? 0.3 : 1), 0, 0.9);
    drawMammoth({ x, y: hz + h.dy, s: h.s, flip: h.flip || 1, t: T, walk: o.stand ? 0 : T * 0.45 * (h.calf ? 1.6 : 1) + (h.ph || 0), wind: windStr(T) * 0.6, fog, calf: h.calf, tusk: h.tusk != null ? h.tusk : 1, headDown: o.stand ? (h.graze != null ? h.graze : 1) : 0, blink: 0, snow: 1, shadow: true, trunkUp: h.trunkUp || 0 });
  }
}

// ── F: 뒤에 뭐가 있어 → 재채기 (22.5–28) ──
function sceneF(T, t) {
  const hz = 860;
  const burst = seg(t, 3.0, 3.9);
  const sh = shakeXY(T, 3 + (t > 3.0 && t < 3.8 ? 34 * (1 - seg(t, 3.0, 3.8)) : 0) + (t < 0.25 ? 20 * (1 - t / 0.25) : 0));
  camBegin(1.0 + 0.02 * t + (t > 2.3 && t < 3.0 ? 0.04 * seg(t, 2.3, 3.0) : 0), 540, 1000, 540, 1000, 0, sh);
  worldBG(T, hz, BGX, 0.8);
  // 매머드 얼굴
  const puff = kf(t, [[0, 0], [2.2, 0], [2.95, 1], [3.05, .15], [3.5, 0]]);
  const curl = kf(t, [[0, 0], [2.2, 0], [2.95, 1], [3.02, -.6], [3.6, -.15], [4.6, 0]]);
  const lid = kf(t, [[0, 0], [2.25, 0], [2.9, .85], [3.05, 1], [3.3, .25], [3.7, 0]]);
  let sx = 0, sy = 0;
  if (t > 0.6 && t < 3.0) {
    const a = eio(seg(t, 0.6, 1.2)) * (1 - eio(seg(t, 2.35, 2.9)));
    sx = -190 * a + Math.sin(t * 14) * 16 * a * (t < 2.2 ? 1 : 0.2); sy = -250 * a + Math.cos(t * 11) * 12 * a;
  }
  const lookv = t < 3.0 ? [-0.9, 0.9] : [0.9, -0.6 * (1 - seg(t, 3.6, 4.2))];
  drawMammothFront({ x: 540, y: 960, s: 1.0, t: T, sniffX: sx, sniffY: sy, trunkCurl: curl, puff, lid, look: lookv, earFlap: puff * 1.5 + (t > 3 ? Math.sin((t - 3) * 14) * 0.4 * (1 - seg(t, 3, 3.8)) : 0), fog: 0 });
  // 눈 쌓인 앞쪽 둔덕
  drawMound(540, 1530, 1500, 190);
  // 하루
  const s0 = 0.95;
  if (burst < 1) {
    let x = 340, feet = 1520, s = s0, rot = 0;
    let pose = { t: T, wind: 0, eyes: 'dot', mouth: 'wobble', sweat: 1, shiver: 0.5, antWave: 1.1, antStiff: 0, antDroop: -0.2, armL: [-10, -10], armR: [10, 10], browL: [14, -8], browR: [14, -8], look: [-0.6 + 0.5 * Math.sin(t * 5), -0.6], blink: false, snow: 0.7 };
    if (t < 0.25) { pose.eyes = 'wide'; pose.mouth = 'o'; pose.open = .7; }
    if (t >= 1.2 && t < 2.3) { Object.assign(pose, { tilt: -5, antAng: 20 * Math.sin(t * 9), eyes: 'dot', look: [-0.9, -0.9] }); }
    if (t >= 2.3) { const su = seg(t, 2.3, 3.0); pose.tieRot = Math.PI * 0.9 * su; pose.wind = 0; pose.antStiff = su; pose.antAng = 0; pose.eyes = 'dot'; pose.mouth = 'o'; pose.open = .5; pose.tilt = -3 * su; pose.shiver = 0.8; }
    if (t >= 3.0) {
      const f = burst, e = eo3(f); x = lerp(340, 1300, e); feet = lerp(1520, 220, e); s = lerp(s0, 3.0, e); rot = 900 * e;
      Object.assign(pose, { eyes: 'x', mouth: 'o', open: 1, armL: [-150, -170], armR: [150, 170], tieRot: 0, shiver: 0 });
    }
    drawHaru(Object.assign({ x, y: feet - FEET_Y * s, s, rot }, pose));
  }
  // 재채기 폭발
  if (t >= 3.0 && t < 4.4) {
    const u = t - 3.0, r = rng(5);
    ctx.save();
    for (let i = 0; i < 110; i++) {
      const a = r() * TAU, sp = 260 + r() * 1100, sz = 7 + r() * 24, g = 500 + r() * 800;
      const px = 380 + Math.cos(a) * sp * u * 0.9, py = 1460 + Math.sin(a) * sp * u * 0.7 + g * u * u * 0.5;
      ctx.globalAlpha = clamp(1 - u / (0.9 + r() * 0.5)); ell(px, py, sz * (1 + u * 1.6), sz * (1 + u * 1.6)); ctx.fillStyle = r() < .3 ? '#CFEAFF' : '#FFFFFF'; ctx.fill();
    }
    ctx.globalAlpha = 0.9 * (1 - u / 0.4); if (u < 0.4) { ctx.strokeStyle = '#fff'; ctx.lineWidth = 36 * (1 - u / 0.4); ell(380, 1460, 80 + u * 1400, 60 + u * 1000); ctx.stroke(); }
    ctx.restore();
  }
  // 흡입 눈송이
  if (t > 2.2 && t < 3.0) { const r = rng(9), su = seg(t, 2.2, 3.0); for (let i = 0; i < 40; i++) { const a = r() * TAU, d = 700 * (1 - mod(su * 1.5 + r(), 1)); ell(380 + Math.cos(a) * d, 1430 + Math.sin(a) * d * 0.7, 6, 6); ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fill(); } }
  camEnd();
  drawSnow(T, { b: 0.35 });
  if (t > 0.3 && t < 2.2) exclaim(520, 1200, T, 22.8 + 0.0, 23.4, 0.7, '…');
  flash(T, 25.5, 0.14, 1.0);
  vignette();
}

// ── G: 눈더미 → 정신 차림 → 멈추자 (28–32.5) ──
function sceneG(T, t) {
  const hz = 860;
  const sh = shakeXY(T, t < 1.5 ? 3 : 2);
  camBegin(kf(t, [[0, 1.4], [1.4, 1.4], [2.3, 1.0], [3.2, 1.0], [4.5, 2.2]]), 540, kf(t, [[0, 1330], [1.4, 1330], [2.3, 1000], [3.2, 1000], [4.5, 1130]]), 540, kf(t, [[0, 1180], [1.4, 1180], [2.3, 1000], [3.2, 1000], [4.5, 1010]]), 0, sh);
  worldBG(T, hz, BGX + 120, 0.8);
  const cx = 540, ground = 1440;
  groundShadow(cx, ground + 6, 230, .25);
  if (t < 1.55) {
    const kick = t < 1.35 ? 1 : 0;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, ground - 70); ctx.clip();
    const ph = t * 15;
    drawHaru({ x: cx, y: ground - 100, s: 0.95, rot: 180, t: T, legL: [Math.sin(ph) * 40, Math.sin(ph) * 40 - 20], legR: [-Math.sin(ph + 1) * 40, -Math.sin(ph + 1) * 40 + 20], bag: true, cup: 'none', shiver: 0, eyes: 'x' });
    ctx.restore();
    drawMound(cx, ground + 10, 440 * (1 - 0.6 * seg(t, 1.35, 1.55)), 190 * (1 - 0.7 * seg(t, 1.35, 1.55)), { wob: Math.sin(t * 15) });
  } else {
    drawMound(cx - 220, ground + 6, 260 * (1 - seg(t, 1.55, 2.2) * 0.8), 80 * (1 - seg(t, 1.55, 2.2) * 0.9));
    const u = t - 1.55;
    let pose = { t: T, snow: 1 - seg(t, 2.2, 3.0) * 0.8, fog: 1 - seg(t, 1.7, 2.8), eyes: 'spiral', mouth: 'wobble', tilt: Math.sin(u * 5) * 7 * (1 - seg(t, 2.2, 2.6)), lean: Math.sin(u * 5) * 4 * (1 - seg(t, 2.2, 2.6)), antDroop: 1.1, antWave: .4, armL: [-14, -14], armR: [14, 14], wind: 0.3, sweat: 0, blink: false, shiver: 0.3, browL: [6, 10], browR: [6, 10] };
    if (t > 2.2) Object.assign(pose, { eyes: 'tired', mouth: 'frown', blink: true, shiver: 0.1 });
    if (t > 2.7) Object.assign(pose, { eyes: 'closed', mouth: 'flat', browL: [2, 0], browR: [2, 0], antDroop: 1.4, sy: 1 + 0.025 * Math.sin((t - 2.7) * 3), shiver: 0 });
    // 팡! 눈 터짐
    if (u < 0.5) { const r = rng(3); for (let i = 0; i < 40; i++) { const a = -Math.PI * (0.1 + 0.8 * r()), sp = 300 + r() * 700; ell(cx + Math.cos(a) * sp * u, ground - 40 + Math.sin(a) * sp * u + 900 * u * u, 8 + r() * 18, 8 + r() * 18); ctx.fillStyle = `rgba(255,255,255,${1 - u / 0.5})`; ctx.fill(); } }
    const pop = u < 0.2 ? 0.8 + 0.4 * Math.sin(u / 0.2 * Math.PI / 2) : 1;
    haru(cx, ground, 1.05, Object.assign(pose, { sx: pop > 1 ? 1 : 1, sy: (pose.sy || 1) * (u < 0.35 ? 1 + 0.12 * Math.sin(u / 0.35 * Math.PI) : 1) }));
    if (t > 2.75 && t < 4.3) breath(cx + 20, ground - 205 * 1.05 + 20, T - 0.2, 2.2, 1.0, 1, 0.9);
    if (t < 3.0) dizzyStars(cx, ground - 520, 90, 24, T, 3, 20);
  }
  camEnd();
  drawSnow(T);
  flash(T, 29.5, 0.12, 0.8);
  vignette();
}

// ── H: STOP (32.5–44.5) ──
const GRAZERS = [
  { sx: 130, dy: 40, s: .27, v: 3, fog: .35, graze: 1, ph: 0 }, { sx: 420, dy: 34, s: .22, v: 2, fog: .4, graze: .8, flip: -1 }, { sx: 880, dy: 52, s: .29, v: 3, fog: .35, graze: 1 },
  { sx: 70, dy: 175, s: .5, v: 6, fog: .15, graze: 1, flip: -1 },
];
function chipsStop(T, t) {
  const lab = [['S', '멈춤'], ['T', '생각'], ['O', '관찰'], ['P', '계획']];
  const act = Math.min(3, Math.floor(t / 3));
  const x0 = 79, w = 222, gap = 12, y = 580;
  lab.forEach((L, i) => {
    const appear = eoBack(seg(t, i * 3 - 0.15, i * 3 + 0.2)) ; if (appear <= 0 && i > act) { ctx.save(); ctx.globalAlpha = 0.55; ctx.translate(x0 + i * (w + gap) + w / 2, y); rrect(-w / 2, -38, w, 76, 24); fs('rgba(255,255,255,.7)', 5); txt(L[0] + ' ' + L[1], 0, 2, 36, '#8892A0', { stroke: null }); ctx.restore(); return; }
    const on = i === act, done = i < act;
    const k = on ? 1 + 0.08 * Math.sin(T * 6) + 0.05 : 1;
    ctx.save(); ctx.translate(x0 + i * (w + gap) + w / 2, y); ctx.scale(k * clamp(appear + done, 0, 1.1), k * clamp(appear + done, 0, 1.1));
    rrect(-w / 2, -38, w, 76, 24); fs(on ? HC.orange : done ? '#3DCB74' : '#fff', 6);
    txt(done ? '✓ ' + L[1] : L[0] + ' ' + L[1], 0, 3, 38, on || done ? '#fff' : OL, { stroke: null });
    ctx.restore();
  });
}
function iconDrop(x, y, r, col = '#3AA7F0') { ctx.beginPath(); ctx.moveTo(x, y - r * 1.15); ctx.quadraticCurveTo(x + r * 1.0, y + r * 0.1, x, y + r * 0.9); ctx.quadraticCurveTo(x - r * 1.0, y + r * 0.1, x, y - r * 1.15); fs(col, 5); ell(x - r * 0.28, y + r * 0.2, r * 0.14, r * 0.26); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
function iconThermo(x, y, r) { rrect(x - r * 0.28, y - r * 0.95, r * 0.56, r * 1.5, r * 0.28); fs('#fff', 5); ell(x, y + r * 0.6, r * 0.5, r * 0.5); fs('#EA4A3D', 5); ctx.fillStyle = '#EA4A3D'; ctx.fillRect(x - r * 0.12, y - r * 0.4, r * 0.24, r * 0.9); }
function iconMeat(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.6); rrect(-r * 0.12, -r * 0.2, r * 0.24, r * 1.1, r * 0.1); fs('#F4EAD2', 5); ell(-r * 0.12, r * 0.95, r * 0.16, r * 0.16); fs('#F4EAD2', 4); ell(r * 0.12, r * 0.95, r * 0.16, r * 0.16); fs('#F4EAD2', 4); ell(0, -r * 0.35, r * 0.62, r * 0.55); fs('#B4693B', 5); ell(-r * 0.15, -r * 0.5, r * 0.2, r * 0.14); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fill(); ctx.restore(); }
function checkBox(x, y, on, T, t0) { rrect(x - 26, y - 26, 52, 52, 12); fs('#fff', 5); if (on) { const k = seg(T, t0, t0 + 0.25); ctx.beginPath(); ctx.moveTo(x - 14, y); ctx.lineTo(x - 3, y + 12); ctx.lineTo(x + 16 * k, y - 14 * k); ctx.lineWidth = 9; ctx.strokeStyle = '#2DB866'; ctx.lineCap = 'round'; ctx.stroke(); } }

function sceneH(T, t) {
  const hz = 860;
  const z = 1.0 + 0.1 * eio(t / 12);
  camBegin(z, 540, 1100, 540, 1100, 0, shakeXY(T, 1));
  worldBG(T, hz, BGX + 120, 0.7);
  herd2(T, 32.5, hz, GRAZERS, { stand: true, fogMul: 1 });
  drawRock(840, 1340, 560, 340, 4);
  // 하루
  let x = 330, feet = 1420, s = 1.05;
  const step = Math.min(3, Math.floor(t / 3)), st = t - step * 3;
  let pose = { t: T, wind: 0.25, antWave: 0.25, snow: 0.2 };
  if (step === 0) { // S
    const br = (st % 2.8) / 2.8, inh = br < 0.5 ? eio(br / 0.5) : 1 - eio((br - 0.5) / 0.5);
    Object.assign(pose, { eyes: 'closed', mouth: br < 0.5 ? 'o' : 'flat', open: 0.15 + 0.2 * inh, armL: [-18 - inh * 14, -20 - inh * 14], armR: [18 + inh * 14, 20 + inh * 14], antDroop: 0.2, antWave: 0.08, sy: 1 + 0.03 * inh, sx: 1 + 0.015 * inh, nod: -inh * 4, browL: [4, 0], browR: [4, 0], blink: false });
  } else if (step === 1) { // T
    Object.assign(pose, { eyes: 'normal', look: [0.7, -0.8], mouth: 'smirk', tilt: -6, armL: [48, 140], armR: [10, 10], browL: [6, 0], browR: [12, -6], antWave: 0.2, antDroop: 0 });
    pose.armL = [60, 150];
  } else if (step === 2) { // O
    const lk = Math.sin(st * 3.2);
    Object.assign(pose, { eyes: 'normal', look: [lk, -0.1], mouth: 'flat', tilt: lk * 4, armL: [-10, -10], armR: [10, 10], browL: [6, 0], browR: [6, 0], antAng: 60, antStiff: .6, antWave: .2, wind: 0.6 });
  } else { // P
    const wk = seg(st, 1.9, 3.0); x = lerp(330, 540, eio(wk)); const ph = st * 9;
    Object.assign(pose, { eyes: 'determined', mouth: 'smirk', browL: [8, -6], browR: [8, -6], antWave: .3, wind: 0.2 }, wk > 0 && wk < 1 ? Object.assign(runLegs(ph, 24, 22), { armL: [-12 - Math.sin(ph) * 14, -14], armR: [12 + Math.sin(ph) * 14, 16] }) : {});
    if (wk > 0 && wk < 1) feet -= Math.abs(Math.sin(ph)) * 8;
  }
  groundShadow(x, feet + 4, 110, 0.26);
  haru(x, feet, s, pose);
  if (step === 0) { const br = (st % 2.8) / 2.8; if (br > 0.5) breath(x + 24, feet - 190 * s + 6, st - 1.4, 1.4, 1.1, 1, 0.9); }
  camEnd();
  drawSnow(T);
  chipsStop(T, t);
  // 단계별 연출
  if (step === 0) {
    const br = (st % 2.8) / 2.8, inh = br < 0.5 ? eio(br / 0.5) : 1 - eio((br - 0.5) / 0.5), k = eoBack(seg(st, 0, 0.4));
    ctx.save(); ctx.translate(790, 960); ctx.scale(k, k);
    ell(0, 0, 80 + inh * 70, 80 + inh * 70); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fill(); ctx.lineWidth = 9; ctx.strokeStyle = '#fff'; ctx.stroke();
    ell(0, 0, 80 + inh * 70 + 8, 80 + inh * 70 + 8); ctx.lineWidth = 3; ctx.strokeStyle = OL; ctx.stroke();
    txt(br < 0.5 ? '후—' : '하—', 0, 2, 64, '#fff', { sw: 12 });
    ctx.restore();
  }
  if (step === 1) {
    const bk = eoBack(seg(st, 0, 0.35));
    ctx.save(); ctx.translate(740, 790); ctx.scale(bk, bk);
    rrect(-330, -130, 660, 260, 46); fs('#fff', 7);
    ell(-290, 160, 18, 18); fs('#fff', 6); ell(-330, 205, 10, 10); fs('#fff', 5);
    [['체온', iconThermo, -220], ['물', iconDrop, 0], ['음식', iconMeat, 220]].forEach((it, i) => {
      const k = eoBack(seg(st, 0.35 + i * 0.4, 0.75 + i * 0.4)); ctx.save(); ctx.translate(it[2], -12); ctx.scale(k, k);
      ell(0, 0, 74, 74); fs(['#FFE9E5', '#E3F2FF', '#FFF1DC'][i], 6); it[1](0, 0, 40); txt(it[0], 0, 100, 40, OL, { stroke: null }); ctx.restore();
    });
    [-110, 110].forEach((xx, i) => { const k = eoBack(seg(st, 0.6 + i * 0.4, 0.9 + i * 0.4)); txt('>', xx, -12, 80, HC.orange, { sw: 14, sc: k }); });
    ctx.restore();
    infoChip('추위 3시간 · 물 3일 · 음식 3주', 470, 985, T, 36.9, 38.5, '#2F7FD1', 32);
  }
  if (step === 2) {
    const dx = 0;
    pin('바람은 → 쪽', '', 560, 690, 372, 818, T, 38.7, 41.4);
    pin('매머드는 얌전~', '', 860, 770, 972, 842, T, 39.5, 41.4);
    pin('바람막이 바위!', '', 800, 965, 840, 1075, T, 40.3, 41.4);
  }
  if (step === 3) {
    const panelK = eoBack(seg(st, 0, 0.35));
    ctx.save(); ctx.translate(745, 800); ctx.scale(panelK, panelK);
    rrect(-300, -160, 600, 330, 36); fs('#fff', 7);
    [['바람 피하기', 0.35], ['눈 → 텀블러에 담기', 0.95], ['옷 속에 넣어 녹이기', 1.55]].forEach((r, i) => {
      const y = -90 + i * 96, k = eoBack(seg(st, r[1] - 0.2, r[1] + 0.1));
      ctx.save(); ctx.translate(0, y); ctx.scale(k, k); checkBox(-244, 0, st > r[1] + 0.8 && i === 0, T, 0); txt(r[0], -190, 3, 42, OL, { stroke: null, align: 'left' }); ctx.restore();
    });
    ctx.restore();
  }
  vignette();
}

// ── I: 텀블러 · 체온으로 녹이기 · 꿀꺽 (44.5–50.5) ──
function sceneI(T, t) {
  const hz = 860;
  if (t < 2.0) { // I1: 텀블러 클로즈업
    worldBG(T, hz, BGX + 400, 0.5);
    ctx.save(); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(0, 0, W, H); ctx.restore();
    const k = eoBack(seg(t, 0, 0.35)) * 5.0;
    const fill = clamp((t - 0.3) / 1.4);
    ctx.save(); ctx.translate(540, 1120); ctx.scale(k, k);
    ctx.beginPath(); ctx.moveTo(-21, -36); ctx.lineTo(21, -36); ctx.lineTo(17, 38); ctx.quadraticCurveTo(0, 46, -17, 38); ctx.closePath(); fs(HC.cup, 2.4);
    ctx.save(); ctx.clip();
    ctx.fillStyle = HC.cupSh; ctx.fillRect(6, -40, 20, 90); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-14, -34, 5, 66); ctx.fillStyle = HC.orange; ctx.fillRect(-24, 14, 48, 12);
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-21, -36); ctx.lineTo(21, -36); ctx.lineTo(17, 38); ctx.quadraticCurveTo(0, 46, -17, 38); ctx.closePath(); fs(null, 2.4);
    ell(0, -36, 21, 5); fs('#2A2D35', 2);
    // 쌓이는 눈
    ctx.beginPath(); ctx.moveTo(-22, -36); ctx.quadraticCurveTo(-16, -36 - 16 * fill, -4, -36 - 22 * fill); ctx.quadraticCurveTo(10, -36 - 24 * fill, 22, -36); ctx.closePath(); fs('#fff', 2.2, '#A9B9CE');
    ctx.restore();
    // 떨어지는 눈덩이
    for (let i = 0; i < 3; i++) { const f = seg(t, 0.3 + i * 0.4, 0.3 + i * 0.4 + 0.3); if (f > 0 && f < 1) { ell(540 + (i - 1) * 24, lerp(780, 925, f * f), 44 - i * 4, 34); fs('#fff', 7, '#A9B9CE'); } }
    const mitten = (x, y, sd, rot) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sd, 1); ell(0, 0, 74, 62); fs(HC.skin, 8); ell(-34, -48, 28, 22); fs(HC.skin, 7); ctx.strokeStyle = '#B97C5A'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.moveTo(40, -20 + q * 18); ctx.lineTo(70, -18 + q * 16); ctx.stroke(); } ctx.restore(); };
    mitten(375, 1250 + Math.sin(t * 8) * 6, 1, -0.2);
    const hp = mod((t - 0.2) / 0.4, 1), hx = 740 - 150 * Math.sin(Math.PI * Math.min(1, hp * 1.1)), hyy = 760 + 30 * Math.cos(hp * TAU);
    mitten(hx, hyy, -1, 0.3);
    if (hp < 0.55 && t < 1.7) { ell(hx - 20, hyy + 52, 40, 30); fs('#fff', 6, '#A9B9CE'); }
    pin('눈 → 텀블러', '', 540, 620, 540, 880, T, 44.9, 46.5);
  } else if (t < 4.0) { // I2: 바위 뒤, 옷 속에서 녹이기
    camBegin(1.06, 540, 1100, 540, 1100, 0, shakeXY(T, 0.8));
    worldBG(T, hz, BGX + 600, 0.4);
    herd2(T, 32.5, hz, [{ sx: 150, dy: 45, s: .24, v: 3, fog: .4, graze: 1 }, { sx: 950, dy: 35, s: .2, v: 3, fog: .4, graze: 1 }], { stand: true });
    drawRock(250, 1380, 640, 400, 4);
    const u = t - 2.0;
    // 새끼 매머드 빼꼼
    const peek = eoBack(seg(u, 0.5, 1.0));
    ctx.save(); ctx.beginPath(); ctx.rect(560, 900, 600, 600); ctx.clip();
    drawMammoth({ x: 960, y: 1420 + (1 - peek) * 180, s: 0.62, flip: -1, t: T, walk: 0, wind: 0.1, fog: 0, calf: true, tusk: .15, headDown: 0, blink: (u * 0.9) % 2 > 1.85 ? 1 : 0, snow: 1, shadow: false });
    ctx.restore();
    groundShadow(600, 1444, 120, .28);
    const sh = Math.sin(u * 40) * 0.5 * (1 - seg(u, 0.2, 1.8));
    haru(600, 1440, 1.1, { t: T, wind: 0.05, bulge: 1, cup: 'none', eyes: 'closed', mouth: 'wobble', shiver: 0.6 * (1 - seg(u, 0.8, 1.9)), armL: [30, 112], armR: [-30, -112], snow: 0.2, antDroop: 0.5, antWave: .15, browL: [6, 10], browR: [6, 10], tilt: -3, blink: false });
    camEnd();
    drawSnow(T, { b: 0.15 });
    // 녹는 중 표시
    const pk = eoBack(seg(u, 0.3, 0.6)), pr = seg(u, 0.4, 1.9);
    ctx.save(); ctx.translate(800, 760); ctx.scale(pk, pk);
    rrect(-190, -70, 380, 140, 30); fs('#fff', 7); txt('녹는 중…', -30, -26, 40, OL, { stroke: null }); rrect(-160, 8, 320, 32, 16); fs('#E6ECF2', 5);
    ctx.save(); rrect(-160, 8, 320, 32, 16); ctx.clip(); ctx.fillStyle = '#3AA7F0'; ctx.fillRect(-160, 8, 320 * pr, 32); ctx.restore(); txt(Math.floor(pr * 100) + '%', 150, -26, 36, '#2F7FD1', { stroke: null, align: 'right' });
    iconDrop(-150, -26, 20);
    ctx.restore();
  } else { // I3: 꿀꺽
    camBegin(1.0, 540, 1000, 540, 1000, 0, shakeXY(T, 1));
    worldBG(T, hz, BGX + 600, 0.3);
    drawRock(-40, 1420, 520, 360, 4);
    const u = t - 4.0;
    const gulp = kf(u, [[0, 0], [0.25, 1], [1.15, 1], [1.35, 0.4]]);
    const happy = seg(u, 1.1, 1.4);
    const pose = { t: T, wind: 0.05, cup: 'hand', cupAng: -38 * gulp, armR: [lerp(7, 132, gulp), lerp(7, -168, gulp)], armL: [-8, -8], eyes: happy > 0.5 ? 'happy' : 'closed', mouth: happy > 0.5 ? 'big' : 'gulp', open: 0.5, tilt: -8 * gulp * (1 - happy), nod: -6 * gulp, blush: happy, antDroop: 0.3 * (1 - happy), antWave: .3 + happy * 0.6, antStiff: happy * 0.5, snow: 0.1, blink: false, browL: [6 * happy, 0], browR: [6 * happy, 0], steam: 0 };
    groundShadow(540, 1500, 200, .26);
    haru(540, 1490, 1.5, pose);
    camEnd();
    drawSnow(T, { b: 0.12 });
    infoChip('물 확보 ✓', 48, 570, T, 49.3, 50.5, '#2DB866', 44);
    for (let i = 0; i < 5; i++) { const q = happy; if (q > 0) { const a = i * 1.3 + T * 2; sparkle(540 + Math.cos(a) * 330, 1020 + Math.sin(a * 1.3) * 300, 36 * q, T + i, '#FFE08A'); } }
  }
  flash(T, 46.5, 0.12, 0.8); flash(T, 48.5, 0.12, 0.8);
  vignette();
}

// ── J: 오늘의 생존 스킬 카드 (50.5–55.5) ──
function sceneJ(T, t) {
  const hz = 860;
  camBegin(1.0 + 0.012 * t, 540, 1000, 540, 1000);
  worldBG(T, hz, BGX + 900, 0.2);
  drawRock(840, 1340, 560, 340, 4);
  herd2(T, 32.5, hz, [{ sx: 150, dy: 45, s: .24, v: 3, fog: .35, graze: 1 }, { sx: 520, dy: 35, s: .2, v: 3, fog: .4, graze: 1 }], { stand: true });
  camEnd();
  drawSnow(T, { b: 0.1 });
  ctx.save(); ctx.fillStyle = 'rgba(18,22,52,.52)'; ctx.fillRect(0, 0, W, H); ctx.restore();
  vignette();
  // 카드
  const k = eoBack(seg(t, 0.0, 0.45)); const cx = 540, cy = 1000;
  ctx.save(); ctx.translate(cx, cy + (1 - clamp(k)) * 300); ctx.scale(0.9 + 0.1 * k, 0.9 + 0.1 * k); ctx.globalAlpha = clamp(k * 1.4);
  rrect(-470, -510, 940, 1000, 46); fs('#FFF9EC', 9);
  ctx.save(); rrect(-470, -510, 940, 1000, 46); ctx.clip(); ctx.fillStyle = HC.orange; ctx.fillRect(-470, -510, 940, 190);
  ctx.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 6; i++) { ell(-420 + i * 190, -330, 60, 60); ctx.fill(); } ctx.restore();
  rrect(-470, -510, 940, 1000, 46); fs(null, 9);
  txt('오늘의 생존 스킬', 0, -440, 78, '#fff', { sw: 0 });
  txt('DAY 1 · 패닉이 올 때', 0, -362, 38, '#FFE4CF', { stroke: null, weight: 700 });
  const items = [
    ['1', '패닉이면 [[STOP]]', '멈춤 · 생각 · 관찰 · 계획', 0.45],
    ['2', '우선순위 [[체온 > 물 > 음식]]', '추위 3시간 · 물 3일 · 음식 3주', 1.15],
    ['3', '눈은 [[담아서 녹여]] 마시기', '그냥 먹으면 체온이 더 떨어져요', 1.85],
  ];
  items.forEach((it, i) => {
    const kk = eoBack(seg(t, it[3], it[3] + 0.4)); const y = -170 + i * 250;
    ctx.save(); ctx.translate(0, y); ctx.globalAlpha = clamp(kk * 1.5); ctx.scale(kk, kk);
    rrect(-420, -105, 840, 210, 36); fs('#fff', 6, '#E8D9C2');
    ell(-340, 0, 54, 54); fs(HC.orange, 6); txt(it[0], -340, 4, 66, '#fff', { stroke: null });
    rich(it[1], 40, -30, 54, OL, HC.orange, { stroke: null, sw: 0 }); txt(it[2], 40, 42, 38, '#6B7280', { stroke: null, weight: 700 });
    ctx.restore();
  });
  txt('하루살이 · 시즌1', 0, 440, 30, '#B6A58C', { stroke: null, weight: 700 });
  ctx.restore();
  if (t > 3.2) { const q = eoBack(seg(t, 3.2, 3.6)); ctx.save(); ctx.translate(150, 575); ctx.rotate(-0.2); ctx.scale(q, q); ell(0, 0, 62, 62); fs('#3DCB74', 7); txt('✓', 0, 2, 80, '#fff', { stroke: null }); ctx.restore(); }
}

// ── K: 엔딩 + 다음화 티저 (55.5–60) ──
function sceneK(T, t) {
  const hz = 860;
  const pan = eio(seg(t, 2.35, 3.9));
  camBegin(lerp(1.0, 2.5, pan), lerp(540, 940, pan), lerp(1000, 760, pan), 540, lerp(1000, 900, pan), 0, shakeXY(T, 0.8));
  worldBG(T, hz, BGX + 1100, 0.1);
  // 별
  const d = dusk(T); if (d > 0.5) { const r = rng(33); for (let i = 0; i < 40; i++) { const x = r() * 1500 - 200, y = r() * 520 - 120; sparkle(x, y + 60, 7 + r() * 8, T + i, `rgba(255,255,255,${0.7 * (d - 0.5) * 2})`); } }
  herd2(T, 55.5, hz, [{ sx: 150, dy: 40, s: .25, v: 10, fog: .45, ph: 0 }, { sx: 380, dy: 30, s: .2, v: 9, fog: .5, ph: .3 }, { sx: 640, dy: 48, s: .27, v: 10, fog: .45, ph: .6 }], { fogMul: 1 });
  drawSmoke(940, hz - 4, T, seg(t, 0.4, 1.4), 1);
  drawRock(840, 1340, 560, 340, 4);
  groundShadow(380, 1444, 120, .3);
  const sal = eoBack(seg(t, 0.35, 0.8));
  haru(380, 1440, 1.1, { t: T, wind: 0.08, eyes: t < 0.35 ? 'tired' : 'happy', mouth: t < 0.35 ? 'smile' : 'smile', blush: 0.6, armL: [lerp(-8, -160, sal), lerp(-8, 174, sal)], armR: [8, 8], cup: 'hand', steam: 1, antWave: .5, antDroop: 0.2, antStiff: 0.3, snow: 0.08, tilt: 3 });
  camEnd();
  drawSnow(T, { b: 0.1 });
  vignette();
  // 다음 화
  const nk = eoBack(seg(t, 3.0, 3.5));
  if (nk > 0) {
    ctx.save(); ctx.translate(540, 1360); ctx.scale(nk, nk);
    rrect(-440, -150, 880, 300, 44); fs('rgba(255,255,255,.95)', 8);
    rrect(-440, -150, 880, 96, 44); ctx.save(); rrect(-440, -150, 880, 300, 44); ctx.clip(); ctx.fillStyle = HC.orange; ctx.fillRect(-440, -150, 880, 100); ctx.restore(); rrect(-440, -150, 880, 300, 44); fs(null, 8);
    txt('NEXT · DAY 2', 0, -100, 56, '#fff', { stroke: null });
    txt('저 연기… 누가 피운 불일까?', 0, 20, 52, OL, { stroke: null });
    txt('구독하고 내일의 생존 보고 받기', 0, 94, 32, '#6B7280', { stroke: null, weight: 700 });
    ctx.restore();
  }
  flash(T, 55.5, 0.14, 0.9);
}

// ───────── 자막 / 효과음 글자 ─────────
SUBS = [
  { t0: 2.35, t1: 4.0, txt: '여기 [[1층]] 아닌데?!', size: 88 },
  { t0: 4.15, t1: 6.35, txt: '저건… [[매머드]]?', size: 84 },
  { t0: 7.45, t1: 9.0, txt: '엘리베이터가 [[사라졌다]]' },
  { t0: 9.15, t1: 11.4, txt: '퇴근길이었는데…\n영하 [[25도]], 와이셔츠 한 장', size: 72 },
  { t0: 11.6, t1: 13.4, txt: '이론은 [[만렙]]! 영상 300편 정주행', size: 70 },
  { t0: 13.55, t1: 15.0, txt: '…[[기억]]이 안 나', size: 80 },
  { t0: 15.1, t1: 19.4, txt: '일단 [[뛰어!!]]', size: 104 },
  { t0: 19.65, t1: 22.3, txt: '[[빙판]]이다아아아!', size: 92 },
  { t0: 22.7, t1: 25.3, txt: '…뒤에 [[뭐가]] 있어', size: 84 },
  { t0: 26.7, t1: 28.0, txt: '…[[재채기]]였다', size: 84 },
  { t0: 28.15, t1: 30.55, txt: '패닉 = [[생존율 ↓]]', size: 88 },
  { t0: 30.8, t1: 32.45, txt: '…[[멈추자.]]', size: 96 },
  { t0: 32.65, t1: 35.45, txt: '[[S]]top: 멈추고 숨 고르기', size: 76 },
  { t0: 35.65, t1: 38.45, txt: '[[T]]hink: 체온 > 물 > 음식', size: 76 },
  { t0: 38.65, t1: 41.45, txt: '[[O]]bserve: 바람 · 바위 · 매머드', size: 72 },
  { t0: 41.65, t1: 44.45, txt: '[[P]]lan: 바람 피하고\n눈은 텀블러에 담기', size: 72 },
  { t0: 44.7, t1: 46.45, txt: '눈은 그냥 말고 [[텀블러]]에!', size: 76 },
  { t0: 46.7, t1: 48.45, txt: '[[체온]]으로 천천히 녹이면…', size: 76 },
  { t0: 48.65, t1: 50.4, txt: '[[물]] 확보! 오늘의 미션 성공', size: 76 },
  { t0: 55.75, t1: 58.6, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.5, t1: 1.5, txt: '띵', x: 540, y: 400, size: 200, fill: '#FFD23F', rot: -0.08 },
  { t0: 7.22, t1: 8.0, txt: '띵', x: 540, y: 640, size: 150, fill: '#FFD23F', rot: 0.06 },
  { t0: 19.55, t1: 20.5, txt: '미끌!', x: 540, y: 760, size: 170, fill: '#8FE3FF', rot: -0.1 },
  { t0: 21.88, t1: 22.6, txt: '쿵!', x: 760, y: 780, size: 200, fill: '#FF8A5B', rot: 0.1, shake: 10 },
  { t0: 24.0, t1: 25.2, txt: '킁킁', x: 700, y: 640, size: 104, fill: '#fff', rot: 0.06 },
  { t0: 25.5, t1: 26.7, txt: '푸엣취!!!', x: 540, y: 700, size: 190, fill: '#FFFFFF', rot: -0.06, shake: 8 },
  { t0: 29.5, t1: 30.2, txt: '뿅!', x: 540, y: 640, size: 130, fill: '#fff', rot: 0.05 },
  { t0: 49.0, t1: 49.9, txt: '꿀꺽', x: 760, y: 780, size: 120, fill: '#8FE3FF', rot: 0.08 },
];

// ───────── 장면 표 / 진입점 ─────────
const SCENES = [
  { id: 'A', t0: 0, t1: 4, fn: sceneA }, { id: 'B1', t0: 4, t1: 6.5, fn: sceneB1 }, { id: 'B2', t0: 6.5, t1: 9, fn: sceneB2 },
  { id: 'C', t0: 9, t1: 15, fn: sceneC }, { id: 'D', t0: 15, t1: 19.5, fn: sceneD }, { id: 'E', t0: 19.5, t1: 22.5, fn: sceneE },
  { id: 'F', t0: 22.5, t1: 28, fn: sceneF }, { id: 'G', t0: 28, t1: 32.5, fn: sceneG }, { id: 'H', t0: 32.5, t1: 44.5, fn: sceneH },
  { id: 'I', t0: 44.5, t1: 50.5, fn: sceneI }, { id: 'J', t0: 50.5, t1: 55.5, fn: sceneJ }, { id: 'K', t0: 55.5, t1: 60, fn: sceneK },
];
function hudAlpha(T) { return 1 - seg(T, 50.3, 50.55); }
window.render = function (T) {
  T = clamp(T, 0, 59.999);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  let sc = SCENES[SCENES.length - 1];
  for (const s of SCENES) if (T >= s.t0 && T < s.t1) { sc = s; break; }
  sc.fn(T, T - sc.t0);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  // 공통 오버레이
  const ha = hudAlpha(T);
  if (ha > 0.01 && sc.id !== 'J' && sc.id !== 'K') { ctx.save(); ctx.globalAlpha = ha; drawBadge(T); ctx.restore(); drawEnvChip(T, ha); drawGauge(T, ha); drawItems(T, ha); }
  drawSfx(T);
  drawSubs(T);
  grade(T);
};
window.addEventListener('load', () => { buildBG(); window.READY = true; });
