'use strict';
// ───────── 장면 A ~ E ─────────
function pin(label, sub, x, y, tx, ty, T, t0, t1, col = '#FFFFFF') {
  if (T < t0 || T > t1) return;
  const k = eoBack(seg(T, t0, t0 + 0.28)) * (1 - seg(T, t1 - 0.2, t1));
  ctx.save(); ctx.globalAlpha = clamp(k);
  ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
  ell(tx, ty, 14, 14); fs('#FFD23F', 5);
  ctx.translate(x, y); ctx.scale(k, k);
  ctx.font = `900 40px ${FONT}`; const w = Math.max(ctx.measureText(label).width, sub ? ctx.measureText(sub).width * 0.62 : 0) + 56, h = sub ? 108 : 70;
  rrect(-w / 2, -h / 2, w, h, 20); fs(col, 6);
  txt(label, 0, sub ? -16 : 2, 42, OL, { stroke: null });
  if (sub) txt(sub, 0, 26, 28, '#4B5563', { stroke: null, weight: 700 });
  ctx.restore();
}

// ── A: 엘리베이터가 열렸더니 (0–4) ──
function sceneA(T, t) {
  const hz = 800;
  const push = eio(seg(t, 1.9, 2.55));
  const z = lerp(1, 2.35, push) * (1 + 0.012 * t);
  const sh = shakeXY(T, 2.5 + (t > 1.65 && t < 2.1 ? 12 * (1 - seg(t, 1.65, 2.1)) : 0) + (t > 0.5 && t < 0.8 ? 4 : 0));
  camBegin(z, 540, lerp(960, 1125, push), 540, lerp(960, 1010, push), 0, sh);
  worldBG(T, hz, 0);
  const open = eio(seg(t, 0.95, 1.8));
  elevBack({ open, ind: t > 0.5, T });
  ctx.save(); ctx.beginPath(); ctx.rect(340, 650, 400, 690); ctx.clip();
  const s = 0.62;
  let pose = { t: T, steam: 1, wind: 0.9 * seg(t, 1.0, 1.8), shoes: true }, jump = 0;
  if (t < 1.65) {
    const yawn = seg(t, 0.35, 0.7) * (1 - seg(t, 1.2, 1.5));
    Object.assign(pose, { eyes: 'closed', mouth: yawn > 0.05 ? 'o' : 'flat', open: yawn, nod: 3 + Math.sin(t * 2.3) * 4 - yawn * 6, tilt: Math.sin(t * 1.4) * 5 - yawn * 4, antDroop: .7, antWave: .08, armL: [-8 - yawn * 24, -8 - yawn * 60], armR: [9, 13], blink: false, lean: Math.sin(t * 1.4) * 2 });
  } else {
    const u = t - 1.65;
    jump = u < 0.42 ? Math.sin(u / 0.42 * Math.PI) * 70 : 0;
    const sq = u < 0.1 ? 1 - 0.14 * (u / 0.1) : u < 0.42 ? 1.13 : u < 0.55 ? 1 - 0.1 * Math.sin((u - 0.42) / 0.13 * Math.PI) : 1 + 0.02 * Math.sin(u * 18) * Math.exp(-u * 2);
    Object.assign(pose, { sy: sq, sx: 2 - sq > 1.08 ? 1.08 : 2 - sq, eyes: u < 0.9 ? 'dot' : 'wide', mouth: 'o', open: 1, browL: [18, -8], browR: [18, -8], antStiff: 1, antAng: 0, sweat: u > 0.5 ? 1 : 0, armL: [-30, -30], armR: [30, 30], blink: false, shiver: u > 0.5 && u < 0.85 ? 0.8 : 0 });
    if (t > 2.45) {
      const tk = t - 2.45; Object.assign(pose, { eyes: 'wide', mouth: 'big', open: 0.35 + 0.65 * Math.abs(Math.sin(tk * 13)) * (t < 3.7 ? 1 : 0.2), tilt: Math.sin(tk * 6) * 4, nod: 0, browL: [16, 6], browR: [16, 6], antStiff: 0.3, antWave: 0.5, armL: [-70, -60 + Math.sin(tk * 10) * 14], armR: [60, 50 - Math.sin(tk * 10) * 10], sweat: 0.6 });
    }
  }
  haru(540, 1330 - jump, s, pose);
  ctx.restore();
  elevDoors({ open });
  exclaim(655, 990, T, 1.72, 2.5, 0.9, '!?');
  camEnd();
  drawSnow(T);
  vignette();
}

// ── B1: 시점 컷 (4–6.4) 매머드 무리 ──
const NEAR = { x0: 420, dy: 380, s: 0.98, v: 78, fog: .06, near: true, ph: .2 };
const CALF = { x0: 80, dy: 405, s: 0.5, v: 78, fog: .1, near: true, calf: true, tusk: .18, ph: .6 };
function sceneB1(T, t) {
  const hz = 840, camX = 300 + t * 70;
  const sh = shakeXY(T, 2.5);
  camBegin(1.0 + 0.035 * t, 540, 1000, 540, 1000, 0, sh);
  worldBG(T, hz, camX);
  herd(T, camX, hz, { list: HERD.concat([NEAR, CALF]) });
  camEnd();
  drawSnow(T);
  const nx = NEAR.x0 + NEAR.v * T - camX;
  pin('털매머드', '(초식 · 의외로 얌전)', 760, 610, nx + 235, hz + NEAR.dy - 330, T, 5.0, 6.4);
  vignette();
}

// ── B2: 엘리베이터에서 나오다 → 사라짐 (6.4–9.0) ──
function sceneB2(T, t) {
  const hz = 800;
  const sh = shakeXY(T, 2);
  camBegin(1.0 + 0.03 * t, 540, 1000, 540, 1000, 0, sh);
  worldBG(T, hz, 0);
  herd(T, 0, hz, { fogMul: 1 });
  const close = seg(t, 0.8, 1.15), open = t < 0.8 ? 1 : 1 - eio(close);
  const v1 = seg(t, 1.2, 1.55), v2 = seg(t, 1.55, 1.8);
  // 엘리베이터 (TV 꺼짐 효과)
  if (v2 < 1) {
    ctx.save();
    const sy = 1 - 0.97 * eio(v1), sx = 1 - eio(v2);
    ctx.translate(540, 930); ctx.scale(Math.max(sx, 0.001), Math.max(sy, 0.001)); ctx.translate(-540, -930);
    elevBack({ open, ind: true, T }); elevDoors({ open });
    ctx.restore();
    if (v1 > 0) { ctx.save(); ctx.globalAlpha = 0.9; const wl = 540 * Math.max(sx, 0) + 30; ctx.fillStyle = '#fff'; ctx.shadowColor = '#fff'; ctx.shadowBlur = 40; ctx.fillRect(540 - wl / 2, 930 - 5, wl, 10); ctx.restore(); }
  }
  if (t > 1.78 && t < 2.4) { for (let i = 0; i < 14; i++) { const a = i * 2.4, u = (t - 1.78) / 0.62, r = 20 + u * (150 + (i % 3) * 60); sparkle(540 + Math.cos(a) * r, 930 + Math.sin(a) * r * 0.8, 22 * (1 - u), T, i % 2 ? '#FFD23F' : '#fff'); } }
  // 하루: 나오기
  const walkU = seg(t, 0, 0.95);
  let x = 540, feet = lerp(1330, 1450, eio(walkU)), s = lerp(0.62, 0.92, eio(walkU));
  let pose = { t: T, wind: 0.5, eyes: 'wide', mouth: 'flat', blink: true, antWave: 0.4, antDroop: 0.2 };
  if (t < 0.95) {
    const ph = t * 11; Object.assign(pose, runLegs(ph, 22, 20), { armL: [-10 - Math.sin(ph) * 10, -12], armR: [12 + Math.sin(ph) * 10, 14], nod: Math.abs(Math.sin(ph)) * 3 });
    feet -= Math.abs(Math.sin(ph)) * 12 * s;
  } else {
    const u = t - 0.95;
    Object.assign(pose, { mouth: 'o', open: 0.35, look: [Math.sin(u * 3) * 0.7, 0], browL: [8, -6], browR: [8, -6], tilt: Math.sin(u * 3) * 5 });
    if (t > 1.9) { // 사라진 걸 깨달음
      const w = t - 1.9; Object.assign(pose, { eyes: 'dot', mouth: 'o', open: 0.9, browL: [16, -8], browR: [16, -8], antStiff: seg(w, 0, .15) * (1 - seg(w, .55, .8)), antDroop: seg(w, .55, 1.1) * 1.2, sweat: 1, look: [0, 0], tilt: 0 });
      if (t > 2.2) { // 사라진 자리 호출 버튼 누르기
        const k = t - 2.2; x = lerp(540, 640, eio(seg(k, 0, 0.18)));
        Object.assign(pose, { eyes: 'tired', mouth: 'frown', open: 0, armR: [92 + Math.sin(k * 22) * 7, 100], cup: 'none', browL: [4, 8], browR: [4, 8], antDroop: 1.4, lean: -3 });
      }
    }
  }
  groundShadow(x, feet + 4, 60 * s + 30, 0.28);
  haru(x, feet, s, pose);
  exclaim(x + 90, feet - 520 * s, T, 8.35, 8.9, 0.8, '?');
  camEnd();
  drawSnow(T);
  vignette();
}

// ── C: 영하 25도 / 이론은 만렙 / 기억이 안 나 (9–15) ──
function drawTV(x, y, sc, T, prog) {
  ctx.save(); ctx.translate(x, y); ctx.scale(sc, sc); ctx.rotate(-0.05);
  rrect(-200, -130, 400, 260, 30); fs('#3A3F4A', 8);
  rrect(-180, -112, 360, 200, 16); const g = ctx.createLinearGradient(0, -112, 0, 88); g.addColorStop(0, '#6FB5FF'); g.addColorStop(1, '#3C7BE0'); fs(g, 4);
  ell(0, -12, 46, 46); fs('#fff', 5); ctx.beginPath(); ctx.moveTo(-12, -34); ctx.lineTo(-12, 10); ctx.lineTo(26, -12); ctx.closePath(); ctx.fillStyle = '#EA4A3D'; ctx.fill();
  rrect(-160, 62, 320, 16, 8); fs('rgba(255,255,255,.35)', 3); ctx.save(); rrect(-160, 62, 320, 16, 8); ctx.clip(); ctx.fillStyle = '#FF5A4D'; ctx.fillRect(-160, 62, 320 * prog, 16); ctx.restore();
  txt('생존 영상 300편 ✔', 0, 112, 30, '#fff', { sw: 7 });
  ctx.restore();
}
function sceneC(T, t) {
  const hz = 860;
  const sh = shakeXY(T, 2.2);
  const camX = 3600 + t * 30;
  camBegin(1.0 + 0.02 * t, 540, 1000, 540, 1000, 0, sh);
  worldBG(T, hz, camX);
  herd(T, camX - 3600 + 600, hz, { fogMul: 1.15 });
  const s = 1.1, feet = 1420;
  groundShadow(540, feet + 4, 110, 0.3);
  let pose = { t: T, wind: 0.8 + 0.2 * Math.sin(T * 2), shiver: 1, eyes: 'squint', mouth: 'chatter', open: 1, sweat: 0, armL: [38, 98], armR: [-34, -84], antDroop: .5, antWave: .6, snow: seg(t, 0.5, 2.5) * 0.9, browL: [0, 10], browR: [0, 10], lean: 2 };
  if (t > 2.5 && t < 4.4) { // 이론은 만렙
    Object.assign(pose, { shiver: 0.15, eyes: 'determined', mouth: 'smirk', browL: [10, -6], browR: [10, 4], armL: [-120, 170], armR: [30, 30], cup: 'hand', tilt: -4, snow: 0.9, antDroop: 0, antStiff: 0.5, antAng: 5 });
  } else if (t >= 4.4) { // 기억이 안 나
    const u = t - 4.4;
    Object.assign(pose, { shiver: 0.4, eyes: 'dot', mouth: u > 0.9 ? 'wobble' : 'flat', sweat: 1, armL: [-12, -12], armR: [12, 12], browL: [14, -10], browR: [14, -10], antDroop: 1.1, snow: 0.9, tilt: Math.sin(u * 2) * 3 });
  }
  haru(540, feet, s, pose);
  camEnd();
  drawSnow(T);
  // 연출 요소
  if (t > 2.5 && t < 4.4) {
    const k = eoBack(seg(t, 2.55, 2.85)) * (1 - seg(t, 4.2, 4.4));
    drawTV(790, 740, k * 0.85, T, seg(t, 2.6, 3.4));
    const b = eoBack(seg(t, 3.35, 3.65)) * (1 - seg(t, 4.2, 4.4)); ctx.save(); ctx.translate(790, 560); ctx.scale(b, b); ctx.rotate(0.08); pill(-110, -34, 220, 68, '#FFD23F', 6); txt('LV.MAX', 0, 2, 44, OL, { stroke: null }); ctx.restore();
  }
  if (t >= 4.4) {
    const k = eoBack(seg(t, 4.45, 4.75));
    ctx.save(); ctx.translate(780, 760); ctx.scale(k, k); rrect(-230, -86, 460, 172, 40); fs('#fff', 7);
    ctx.beginPath(); ctx.moveTo(-170, 80); ctx.lineTo(-210, 150); ctx.lineTo(-110, 84); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 7; ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.fillRect(-170, 70, 70, 14);
    txt('기억 불러오는 중…', 0, -28, 40, OL, { stroke: null });
    rrect(-190, 14, 380, 30, 15); fs('#E6ECF2', 5); ctx.save(); rrect(-190, 14, 380, 30, 15); ctx.clip(); ctx.fillStyle = '#EA4A3D'; ctx.fillRect(-190, 14, 380 * 0.03, 30); ctx.restore();
    txt('0%', 190, 62, 28, '#EA4A3D', { stroke: null, align: 'right' });
    ctx.restore();
  }
  vignette();
}

// ── D: 패닉 달리기 (15–19.5) ──
function camXD(t) { return t < 0.6 ? 700 * t * t / 1.2 : 700 * (t - 0.3); }
function sceneD(T, t) {
  const hz = 860, camX = 3600 + 600 + camXD(t);
  const sh = shakeXY(T, 5);
  camBegin(1.0, 540, 1000, 540, 1000, 0.012 * Math.sin(t * 8), sh);
  worldBG(T, hz, camX, 0.8);
  herd(T, camX - 3600 + 600, hz, { fogMul: 1.2, list: HERD.concat([{ x0: 3600 + 1700 + 600, dy: 320, s: .8, v: 40, fog: .15, near: true, ph: 0.2 }]) });
  // 빙판(곧 등장)
  const iceWX = 3600 + 600 + camXD(4.5) + 560;
  drawIce(iceWX - camX, 1428, 760, 120);
  const s = 0.98, feet = 1425;
  const run = seg(t, 0, 0.25), ph = t * TAU * 2.6;
  const bounce = Math.abs(Math.sin(ph)) * 44 * run;
  groundShadow(540, feet + 4, 90, 0.25);
  const lg = runLegs(ph, 58 * run, 70 * run);
  haru(540, feet - bounce, s, Object.assign({
    t: T, wind: -1.0 * run, lean: 14 * run, eyes: 'wide', mouth: 'big', open: 0.6 + 0.4 * Math.abs(Math.sin(t * 12)), browL: [16, -10], browR: [16, -10], sweat: 1,
    armL: [-125 + Math.sin(ph * 2) * 30, -150 + Math.sin(ph * 2 + 1) * 28], armR: [125 - Math.sin(ph * 2) * 30, 150 - Math.sin(ph * 2 + 1) * 28], antAng: -10, antWave: 1.4, antDroop: -0.6, blink: false, sx: 1, sy: 1 + 0.03 * Math.sin(ph * 2),
    tilt: Math.sin(ph) * 4,
  }, lg));
  camEnd();
  // 눈 뿌림 + 속도선
  ctx.save(); ctx.globalAlpha = 0.6 * run;
  for (let i = 0; i < 14; i++) { const x0 = mod(i * 197 - t * 2600 * (0.8 + (i % 3) * 0.3), W + 400) - 200, y0 = 520 + (i * 131) % 1000; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4 + i % 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + 260 + (i % 4) * 60, y0); ctx.stroke(); }
  ctx.restore();
  for (let k = 0; k < 9; k++) { const u = mod(t * 3.2 - k * 0.11, 1); ell(420 - u * 280, feet - 20 - u * 40, 16 + u * 38, 12 + u * 28); ctx.fillStyle = `rgba(255,255,255,${0.75 * (1 - u) * run})`; ctx.fill(); }
  drawSnow(T, { speed: 2.2 });
  infoChip('땀 → 젖은 옷 → 체온↓', 48, 566, T, 16.0, 18.9);
  // 심박수
  if (t > 0.8) { const hb = 1 + 0.12 * Math.sin(T * 17); ctx.save(); ctx.translate(900, 570); ctx.scale(hb, hb); ctx.beginPath(); ctx.moveTo(0, 18); ctx.bezierCurveTo(-44, -14, -26, -44, 0, -20); ctx.bezierCurveTo(26, -44, 44, -14, 0, 18); fs('#EA4A3D', 6); ctx.restore(); txt('168', 940, 574, 40, '#fff', { sw: 9, align: 'left' }); }
  vignette();
}

// ── E: 빙판 → 미끌 → 쿵 (19.5–22.5) ──
function camXE(u) { return 700 * (u - u * u / 4.8) * (u < 2.4 ? 1 : 0) + (u >= 2.4 ? 700 * 1.2 : 0); }
function sceneE(T, t) {
  const hz = 860, u = t;
  const camX = 3600 + 600 + camXD(4.5) + camXE(u);
  const sh = shakeXY(T, 4 + (u > 2.35 && u < 2.8 ? 26 * (1 - seg(u, 2.35, 2.8)) : 0));
  camBegin(1.0, 540, 1000, 540, 1000, 0, sh);
  worldBG(T, hz, camX, 0.75);
  herd(T, camX - 3600 + 600, hz, { fogMul: 1.2, list: HERD });
  const iceWX = 3600 + 600 + camXD(4.5) + 560;
  drawIce(iceWX - camX, 1428, 760, 120);
  // 거대한 매머드 (오른쪽에서 등장, 왼쪽을 바라봄)
  const Mx = 3600 + 600 + camXD(4.5) + 840 + 1300;
  const mxs = Mx - camX;
  drawMammoth({ x: mxs, y: 1520, s: 2.3, flip: -1, t: T, walk: 0, wind: 0.8, fog: 0.0, headDown: seg(u, 2.4, 2.8), snow: 1, blink: u > 2.9 && u < 3.0 ? 1 : 0 });
  // 하루
  const s = 0.98;
  const ground = 1425;
  let rot, yoff = 0, xs = 540, pose = { t: T, wind: -0.6 * (1 - seg(u, 0, 1.2)), eyes: 'wide', mouth: 'o', open: 1, browL: [16, -8], browR: [16, -8], sweat: 1, blink: false, antStiff: 0.6, antWave: 1.2, armL: [-140, -160], armR: [140, 160] };
  const hipsLying = ground - 92 * s;
  let hy;
  if (u < 0.35) {
    const k = u / 0.35; rot = -14 * eio(k); hy = ground - FEET_Y * s - 0;
    Object.assign(pose, { legL: [lerp(10, 80, k), lerp(0, 95, k)], legR: [lerp(-10, -20, k), lerp(0, -70, k)], lean: -22 * k });
  } else if (u < 1.0) {
    const k = seg(u, 0.35, 1.0); rot = kf(u, [[0.35, -14], [0.72, -128], [1.0, -90]]);
    yoff = Math.sin(k * Math.PI) * 250; hy = lerp(ground - FEET_Y * s, hipsLying, eio(k)) - yoff;
    Object.assign(pose, { legL: [80 + Math.sin(k * 12) * 10, 95], legR: [-20, -70 + Math.sin(k * 12) * 14], lean: -22 * (1 - k) });
  } else {
    const k = seg(u, 1.0, 2.35); rot = -90 - 360 * eo3(k); hy = hipsLying;
    xs = 540 + 310 * eio(seg(u, 1.2, 2.35));
    Object.assign(pose, { eyes: u < 2.4 ? 'wide' : 'spiral', mouth: u < 2.4 ? 'o' : 'wobble', legL: [4, 4], legR: [-4, -4], armL: [-150 + Math.sin(u * 14) * 18, -160], armR: [150 - Math.sin(u * 14) * 18, 160], cup: 'hand', antStiff: 0, antAng: 0, antWave: 1.4, wind: 0 });
    if (u >= 2.4) { Object.assign(pose, { armL: [-40, -40], armR: [40, 40], eyes: 'spiral', mouth: 'wobble' }); rot = -90 - 360 + Math.sin((u - 2.4) * 6) * 2 - seg(u, 2.4, 3.0) * 6; }
  }
  if (u > 0.35) groundShadow(xs, ground + 4, 130 * (1 - yoff / 400), 0.25 * (1 - yoff / 400));
  drawHaru(Object.assign({ x: xs, y: hy, s, rot }, pose));
  // 얼음 위 눈보라 꼬리
  if (u > 0.9 && u < 2.45) { for (let k = 0; k < 12; k++) { const q = mod(u * 3.4 - k * 0.09, 1); ell(xs - 90 - q * 260, ground - 18 - q * 36, 18 + q * 40, 12 + q * 26); ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - q)})`; ctx.fill(); } }
  camEnd();
  if (u >= 2.4) { dizzyStars(xs - 140, 1260, 120, 36, T, 4, 24); exclaim(xs + 180, 1070, T, 2.55, 3.0, 0.9, '!'); }
  drawSnow(T, { speed: 1.4 });
  // 쿵 흔들림 플래시
  flash(T, 21.9, 0.1, 0.65);
  vignette();
}
