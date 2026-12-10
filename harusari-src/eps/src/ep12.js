'use strict';
// ───────── DAY 12 · 북극성을 따라, 엘리베이터 (이별의 날) ─────────
const SOLC = { fill: '#FFE7B0', hi: '#FF9A3D' };
const POLE = [880, 740], DS = 80, DTH = 65; // 하늘 속 북극성 위치 / 북두칠성 크기·기울기

// ── 밤하늘 ──
function pineSil(x, y, s, col = '#0B1535') {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath();
  for (const [w, t, b] of [[130, -260, -140], [170, -190, -50], [210, -110, 36]]) { ctx.moveTo(-w / 2, b); ctx.lineTo(0, t); ctx.lineTo(w / 2, b); ctx.closePath(); }
  ctx.fill(); ctx.fillRect(-13, 30, 26, 44); ctx.restore();
}
function moonDraw(x, y, r, a = 1) {
  ctx.save(); ctx.globalAlpha = a;
  ell(x, y, r, r); ctx.fillStyle = '#F6F2DA'; ctx.fill();
  ctx.fillStyle = 'rgba(200,196,160,.55)'; for (const [dx, dy, rr] of [[-0.3, -0.25, 0.22], [0.28, 0.1, 0.17], [-0.1, 0.38, 0.13], [0.35, -0.35, 0.1]]) { ell(x + dx * r, y + dy * r, rr * r, rr * r); ctx.fill(); }
  const g = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 3.2); g.addColorStop(0, 'rgba(215,228,255,.5)'); g.addColorStop(1, 'rgba(215,228,255,0)');
  ctx.fillStyle = g; ctx.fillRect(x - r * 3.3, y - r * 3.3, r * 6.6, r * 6.6);
  ctx.restore();
}
// 산·땅을 먼저 그려 밤색으로 물들이고, 하늘(달·별)을 뒤에 깐다
function nightWorld(T, hz, camX = 300, o = {}) {
  const tw = o.tw || 0, sa = o.stars == null ? 1 : o.stars;
  ctx.save();
  drawMountainsAt(T, hz, camX); drawGround(T, hz, camX);
  for (const [x, s, dy] of (o.pines || [[40, 0.9, 12], [190, 0.55, 4], [930, 0.75, 8], [1060, 1.0, 14], [1200, 0.7, 6]])) pineSil(x - camX * 0.1 + 30, hz + dy, s);
  ctx.globalCompositeOperation = 'source-atop';
  const g = ctx.createLinearGradient(0, hz - 520, 0, H);
  g.addColorStop(0, `rgba(16,24,72,${0.82 - 0.25 * tw})`); g.addColorStop(0.4, `rgba(26,40,100,${0.72 - 0.2 * tw})`); g.addColorStop(1, `rgba(46,64,130,${0.5 - 0.1 * tw})`);
  ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, 4 * H);
  ctx.globalCompositeOperation = 'destination-over';
  if (o.moon) moonDraw(o.moon.x, o.moon.y, o.moon.r, o.moon.a == null ? 1 : o.moon.a);
  if (sa > 0.01) {
    const r = rng(77);
    for (let i = 0; i < 200; i++) {
      const x = r() * (W + 40) - 20, y = Math.pow(r(), 0.85) * (hz - 40) + 8, sz = 1.2 + r() * 2.7, tw2 = 0.55 + 0.45 * Math.sin(T * (1 + r() * 3) + i * 1.7), a0 = 0.3 + 0.7 * r();
      ctx.fillStyle = `rgba(255,248,225,${a0 * tw2 * sa})`; ctx.beginPath(); ctx.arc(x, y, sz, 0, TAU); ctx.fill();
    }
  }
  const sg = ctx.createLinearGradient(0, 0, 0, hz + 40);
  sg.addColorStop(0, mixc('#060B26', '#2F3E86', tw)); sg.addColorStop(0.55, mixc('#12205A', '#B8709C', tw)); sg.addColorStop(1, mixc('#33478E', '#FFB48C', tw));
  ctx.fillStyle = sg; ctx.fillRect(-W, -H, 3 * W, hz + 60 + H);
  ctx.restore();
}
function nightGrade(a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = '#A9B8EE'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function starBig(x, y, r, T, a = 1, col = '255,244,200') {
  if (a <= 0.01) return; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = a;
  const g = ctx.createRadialGradient(x, y, 1, x, y, r * 3.4); g.addColorStop(0, `rgba(${col},.9)`); g.addColorStop(0.25, `rgba(${col},.35)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(x - r * 3.5, y - r * 3.5, r * 7, r * 7);
  const p = 1 + 0.08 * Math.sin(T * 5 + x); ctx.strokeStyle = `rgba(${col},.85)`; ctx.lineCap = 'round'; ctx.lineWidth = Math.max(2, r * 0.16);
  for (let k = 0; k < 2; k++) { const L = r * (k ? 1.6 : 2.5) * p; ctx.save(); ctx.translate(x, y); ctx.rotate(k * Math.PI / 4); ctx.beginPath(); ctx.moveTo(-L, 0); ctx.lineTo(L, 0); ctx.moveTo(0, -L); ctx.lineTo(0, L); ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, y, r * 0.5, 0, TAU); ctx.fill(); ctx.restore();
}

// ── 북두칠성 (북극성 기준 상대 좌표, 단위=1) ──
const DIPL = { Alkaid: [-5.35, 6.5], Mizar: [-4.25, 5.95], Alioth: [-3.15, 5.75], Megrez: [-2.15, 6.15], Phecda: [-2.0, 7.4], Merak: [-0.6, 7.5], Dubhe: [-0.5, 6.25] };
const DORDER = ['Alkaid', 'Mizar', 'Alioth', 'Megrez', 'Phecda', 'Merak', 'Dubhe'];
function dipperPts(pol, s, deg) {
  const c = Math.cos(deg * D2R), sn = Math.sin(deg * D2R), P = {};
  for (const k in DIPL) { const [x, y] = DIPL[k]; P[k] = [pol[0] + (x * c - y * sn) * s, pol[1] + (x * sn + y * c) * s]; }
  P.Polaris = [pol[0], pol[1]]; return P;
}
function dipper(pol, s, deg, o = {}) {
  const T = o.T || 0, P = dipperPts(pol, s, deg), lit = o.lit == null ? 7 : o.lit, r0 = (o.r || 1) * s * 0.13, a = o.a == null ? 1 : o.a;
  const edges = [['Alkaid', 'Mizar'], ['Mizar', 'Alioth'], ['Alioth', 'Megrez'], ['Megrez', 'Phecda'], ['Phecda', 'Merak'], ['Merak', 'Dubhe'], ['Dubhe', 'Megrez']];
  const idx = k => DORDER.indexOf(k);
  ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  for (const [A, B] of edges) {
    const k = clamp(Math.min(lit - idx(A), lit - idx(B))); if (k <= 0) continue;
    ctx.strokeStyle = `rgba(190,212,255,${0.55 * k})`; ctx.lineWidth = Math.max(3, s * 0.05); ctx.beginPath(); ctx.moveTo(P[A][0], P[A][1]); ctx.lineTo(P[B][0] * k + P[A][0] * (1 - k), P[B][1] * k + P[A][1] * (1 - k)); ctx.stroke();
  }
  const D = P.Dubhe, M = P.Merak, gap = Math.hypot(D[0] - M[0], D[1] - M[1]), ux = (D[0] - M[0]) / gap, uy = (D[1] - M[1]) / gap;
  const ptr = o.ptr || 0, ray = o.ray || 0;
  if (ptr > 0) { // 끝 두 별 연결선
    ctx.strokeStyle = `rgba(255,176,46,${ptr})`; ctx.lineWidth = Math.max(5, s * 0.08); ctx.beginPath(); ctx.moveTo(M[0], M[1]); ctx.lineTo(M[0] + (D[0] - M[0]) * ptr, M[1] + (D[1] - M[1]) * ptr); ctx.stroke();
  }
  if (ray > 0) { // 5배 연장선
    const L = gap * Math.min(ray, 5); ctx.setLineDash([s * 0.2, s * 0.14]); ctx.strokeStyle = 'rgba(255,200,90,.95)'; ctx.lineWidth = Math.max(5, s * 0.075); ctx.beginPath(); ctx.moveTo(D[0], D[1]); ctx.lineTo(D[0] + ux * L, D[1] + uy * L); ctx.stroke(); ctx.setLineDash([]);
    for (let k = 1; k <= Math.min(5, Math.floor(ray + 0.001)); k++) {
      const px = D[0] + ux * gap * k, py = D[1] + uy * gap * k, kk = eoBack(clamp(ray - k + 1));
      ctx.save(); ctx.translate(px, py); ctx.scale(kk, kk); ell(0, 0, s * 0.31, s * 0.31); fs('#FFB02E', 4.5); txt(String(k), 0, 2, s * 0.4, '#fff', { stroke: null }); ctx.restore();
    }
  }
  for (const k of DORDER) {
    const kk = clamp(lit - idx(k)); if (kk <= 0) continue; const hot = ptr > 0 && (k === 'Dubhe' || k === 'Merak');
    const pp = eoBack(kk); starBig(P[k][0], P[k][1], r0 * pp * (hot ? 1.25 : 1), T + idx(k), 1, hot ? '255,190,90' : '255,244,210');
    if (hot) { ctx.strokeStyle = `rgba(255,176,46,${ptr})`; ctx.lineWidth = 5; ell(P[k][0], P[k][1], r0 * 2.3 * (1 + 0.06 * Math.sin(T * 8)), r0 * 2.3 * (1 + 0.06 * Math.sin(T * 8))); ctx.stroke(); }
  }
  ctx.restore(); return { P, gap, ux, uy };
}

// ── 소품 ──
function powerBank(a) { // 보조배터리 (손에 쥠)
  ctx.save(); ctx.rotate(-0.15); rrect(-34, -58, 68, 40, 9); fs('#3A3F4A', 5); ctx.fillStyle = '#5B6372'; ctx.fillRect(-28, -54, 56, 5);
  rrect(-22, -46, 44, 22, 5); fs('#15181F', 3.5); txt('0%', 0, -34, 20, '#EA4A3D', { stroke: null }); ctx.restore();
}
function idCard(a) { // 사원증 (들어 보임)
  ctx.save(); ctx.rotate(0.08); ctx.beginPath(); ctx.moveTo(-10, -110); ctx.lineTo(-4, -150); ctx.strokeStyle = HC.orange; ctx.lineWidth = 6; ctx.stroke();
  rrect(-34, -112, 68, 92, 10); fs('#fff', 5); ctx.save(); rrect(-34, -112, 68, 92, 10); ctx.clip(); ctx.fillStyle = HC.orange; ctx.fillRect(-34, -112, 68, 22); ctx.restore(); rrect(-34, -112, 68, 92, 10); fs(null, 5);
  ell(0, -66, 18, 18); fs('#F2C9A5', 4); rrect(-22, -42, 44, 8, 3); ctx.fillStyle = '#C6CCD6'; ctx.fill(); ctx.restore();
}
function shoeProp(a) { ctx.save(); ctx.translate(0, -34); ctx.scale(1.45, 1.45); drawShoe(0, 0, 1, -0.35, 0, 0); ctx.restore(); }
function tick(x, y, ok, k) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ell(0, 0, 40, 40); fs(ok ? '#3DCB74' : '#EA4A3D', 6); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); if (ok) { ctx.moveTo(-16, 2); ctx.lineTo(-4, 14); ctx.lineTo(18, -12); } else { ctx.moveTo(-14, -14); ctx.lineTo(14, 14); ctx.moveTo(14, -14); ctx.lineTo(-14, 14); } ctx.stroke(); ctx.restore(); }
function aimOpt(who, x, feet, s, flip, tx, ty, sy = 1) { // 목표를 가리키는 팔 옵션
  const sh = who === 'h' ? [76, -112, FEET_Y] : [52, -88, SOL_FEET], hip = feet - sh[2] * s * sy;
  const side = ((tx - x) * flip) >= 0 ? 1 : -1, sxs = x + side * flip * sh[0] * s, sys = hip + sh[1] * s * sy;
  const A = Math.atan2((tx - sxs) * flip, ty - sys) / D2R; return side > 0 ? { armR: [A, A] } : { armL: [A, A] };
}
function tears(x, y, T, a = 1) { // 솔 눈물 (머리 위치 x,y = 솔 발 기준)
  if (a <= 0.01) return; for (let i = 0; i < 2; i++) for (const sd of [-1, 1]) { const ph = (T * 1.3 + i * 0.5 + (sd > 0 ? 0.2 : 0)) % 1; ctx.save(); ctx.globalAlpha = a * (1 - ph); iconDrop(x + sd * 26, y + ph * 70, 10, '#9BD4FF'); ctx.restore(); }
}

function tag(label, sub, x, y, T, t0, t1, col = '#FFFFFF') { // 지시선 없는 라벨
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.28)) * (1 - seg(T, t1 - 0.2, t1)); ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(x, y); ctx.scale(k, k);
  ctx.font = `900 40px ${FONT}`; const w = Math.max(ctx.measureText(label).width, ctx.measureText(sub).width * 0.62) + 56; rrect(-w / 2, -54, w, 108, 20); fs(col, 6);
  txt(label, 0, -16, 42, OL, { stroke: null }); txt(sub, 0, 26, 28, '#4B5563', { stroke: null, weight: 700 }); ctx.restore();
}
// ── 호수 · 엘리베이터 ──
function lakeDraw(cx, cy, rx, ry, T, o = {}) {
  ctx.save(); ctx.translate(cx, cy);
  ell(0, 6, rx + 22, ry + 12); ctx.fillStyle = 'rgba(235,242,255,.75)'; ctx.fill();
  ell(0, 0, rx, ry); const g = ctx.createLinearGradient(0, -ry, 0, ry); g.addColorStop(0, '#2A4F92'); g.addColorStop(1, '#0F2250'); fs(g, 5, '#1B3470');
  ctx.save(); ell(0, 0, rx, ry); ctx.clip();
  if (o.moonX != null) { const mx = o.moonX - cx; for (let i = 0; i < 9; i++) { const u = i / 9, w = (90 - u * 50) * (0.7 + 0.3 * Math.sin(T * 3 + i * 1.9)); ell(mx + Math.sin(T * 2 + i) * 6, -ry + 10 + u * (ry * 1.9), w, 5); ctx.fillStyle = `rgba(246,242,218,${0.7 * (1 - u * 0.5)})`; ctx.fill(); } }
  ctx.strokeStyle = 'rgba(190,215,255,.35)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-rx * 0.6 + i * rx * 0.3, -ry * 0.3 + (i % 2) * ry * 0.3); ctx.lineTo(-rx * 0.6 + i * rx * 0.3 + 40, -ry * 0.1 + (i % 2) * ry * 0.3); ctx.stroke(); }
  ctx.restore(); ctx.restore();
}
function farElev(x, y, s, a, T) { // 먼 호숫가의 작은 엘리베이터 (불빛이 깜빡)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  const g = ctx.createRadialGradient(0, -40, 4, 0, -40, 160); g.addColorStop(0, 'rgba(255,226,150,.65)'); g.addColorStop(1, 'rgba(255,226,150,0)'); ctx.fillStyle = g; ctx.fillRect(-170, -210, 340, 340);
  rrect(-44, -120, 88, 124, 6); fs('#B2BDCA', 6); rrect(-26, -96, 52, 100, 3); fs('#FFE9A6', 5); ctx.fillStyle = `rgba(255,255,255,${0.5 + 0.3 * Math.sin(T * 6)})`; ctx.fillRect(-20, -90, 8, 88); ctx.restore();
}
function elevAt(dx, dy, o) { ctx.save(); ctx.translate(dx, dy); elevBack(o); ctx.restore(); }
function elevDoorsAt(dx, dy, o) { ctx.save(); ctx.translate(dx, dy); elevDoors(o); ctx.restore(); }

// ── 정글 (엔딩) ──
function frond(x, y, len, ang, droop, T, ph, sway = 1, dark = 0) {
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const sw = Math.sin(T * 1.7 + ph) * 0.05 * sway, a0 = ang + sw, N = 15;
  const pt = u => { const th = a0 + droop * u * u; return [Math.cos(th) * len * u * (1 - 0.2 * u * droop), Math.sin(th) * len * u]; };
  const col = mixc('#3FA04F', '#245C34', dark), ol = mixc('#1F4F2A', '#10301C', dark);
  for (const [lw, c] of [[11, ol], [6.5, col]]) {
    ctx.strokeStyle = c; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i <= 20; i++) { const [px, py] = pt(i / 20); if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py); } ctx.stroke();
    for (let i = 2; i <= N; i++) {
      const u = i / N, [px, py] = pt(u), [qx, qy] = pt(Math.min(1, u + 0.03)), tx = qx - px, ty = qy - py, tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl, L = len * 0.2 * (1 - u * 0.75) * (lw > 9 ? 1.12 : 1);
      for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + (nx * sd * 0.9 + tx / tl * 0.55) * L, py + (ny * sd * 0.9 + ty / tl * 0.55) * L); ctx.stroke(); }
    }
  }
  ctx.restore();
}
function jungle(T, x0, y0, w, h, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, '#E9F4B8'); g.addColorStop(0.45, '#B7DE8C'); g.addColorStop(1, '#5FA94F'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  const sg = ctx.createRadialGradient(x0 + w * 0.72, y0 + h * 0.1, 10, x0 + w * 0.72, y0 + h * 0.1, w * 0.8); sg.addColorStop(0, 'rgba(255,250,200,.9)'); sg.addColorStop(1, 'rgba(255,250,200,0)'); ctx.fillStyle = sg; ctx.fillRect(x0, y0, w, h);
  const sh = o.shake || 0, by = y0 + h; // 바닥선
  // 먼 숲 (안개)
  ctx.globalAlpha = 0.55; for (const [x, s] of [[0.1, 1.0], [0.34, 0.8], [0.62, 1.1], [0.88, 0.85]]) { ctx.save(); ctx.translate(x0 + w * x, by - 60); rrect(-12 * s, -330 * s, 24 * s, 330 * s, 10); fs('#6E9A5E', 5, '#4E7A44'); for (let k = 0; k < 5; k++) frond(0, -320 * s, 260 * s, -Math.PI * 0.5 + (k - 2) * 0.55, 0.9 * (k < 2 ? -1 : 1) * 0.6 + 0.5, T, k + x * 9, 0.6, 0.2); ctx.restore(); }
  ctx.globalAlpha = 1;
  // 안개 띠
  const mg = ctx.createLinearGradient(0, by - 330, 0, by - 60); mg.addColorStop(0, 'rgba(235,246,200,0)'); mg.addColorStop(1, 'rgba(235,246,200,.75)'); ctx.fillStyle = mg; ctx.fillRect(x0, by - 330, w, 270);
  // 바닥
  const gg = ctx.createLinearGradient(0, by - 90, 0, by); gg.addColorStop(0, '#6DB35A'); gg.addColorStop(1, '#3E8548'); ctx.fillStyle = gg; ctx.fillRect(x0, by - 90, w, 90);
  // 앞쪽 큰 고사리
  for (const [x, y, L, a, d, p] of [[0.02, 0.34, 520, -0.2, 1.2, 1], [0.0, 0.5, 440, 0.1, 1.0, 2], [0.98, 0.3, 520, Math.PI + 0.2, -1.2, 3], [1.0, 0.52, 430, Math.PI - 0.1, -1.0, 4], [0.5, 0.0, 500, Math.PI * 0.5 - 0.1, 0.1, 5]]) frond(x0 + w * x, y0 + h * y + sh, L, a, d, T, p, 1.4, 0);
  frond(x0 + w * 0.26, by + 6, 300, -Math.PI * 0.62, -0.7, T, 7, 1, 0.1); frond(x0 + w * 0.8, by + 6, 320, -Math.PI * 0.42, 0.7, T, 8, 1, 0.1);
  ctx.restore();
}
function ptero(x, y, s, T) { // 먼 하늘의 익룡
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = Math.sin(T * 7) * 0.35; ctx.fillStyle = '#4A5A44'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-30, -26 - f * 40, -80, -6 + f * 20); ctx.quadraticCurveTo(-34, -8, 0, 10); ctx.quadraticCurveTo(34, -8, 80, -6 + f * 20); ctx.quadraticCurveTo(30, -26 - f * 40, 0, 0); ctx.fill(); ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(44, 12); ctx.lineTo(10, 10); ctx.fill(); ctx.restore();
}

// ── A (0–4): 해질녘 · 솔이 호수를 가리킨다 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); dayStage(T, 300, 0.03);
  lakeDraw(860, 930, 250, 34, T); farElev(930, 915, 0.34, eo3(seg(t, 0.6, 1.4)), T);
  const run = seg(t, 0.15, 1.75), sx = lerp(-160, 520, eo3(run)), wk = solWalkP(T, 10, 28), running = run > 0 && run < 1, point = t > 1.9;
  const react = t > 2.45;
  groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444 - (running ? wk.bob * 0.5 : 0), 1.08, Object.assign({ t: T, blush: 0.5, bunWave: 0.7, eyes: 'normal', mouth: point ? 'big' : 'smile', open: 0.4, look: [0.8, -0.1], legL: running ? wk.legL : [3, 0], legR: running ? wk.legR : [-3, 0], armL: [-8, -8], armR: [8, 8] }, point ? aimOpt('s', sx, 1444, 1.08, 1, 960, 900) : {}));
  groundShadow(240, 1444, 120, 0.3);
  hh(240, 1440, 1.1, { t: T, wind: 0.02, snow: 0, cup: 'none', vest: 1, eyes: react ? 'sparkle' : 'tired', mouth: react ? 'big' : 'flat', open: 0.8, armR: [10, 20], armL: react ? [-60, -110] : [-34, -104], holdL: react ? null : powerBank, look: react ? [0.9, -0.3] : [0.2, 0.5], antWave: react ? 0.9 : 0.15, antDroop: react ? 0 : 0.5 });
  camEnd(); nightGrade(0.25); vignette();
  if (react) exclaim(240, 800, T, 2.5, 3.6, 0.9, '!');
  pin('호수', '하루가 처음 나타난 곳', 640, 640, 880, 900, T, 1.6, 3.9, '#E4F0FF');
});
SUBS = [
  { t0: 0.55, t1: 2.2, txt: '(솔) 하루! 저기 [[호수]]예요!', size: 82, fill: SOLC.fill, hi: SOLC.hi }, { t0: 2.45, t1: 3.95, txt: '어? 내가 [[온 곳]]이다!', size: 86 },
  { t0: 4.15, t1: 6.0, txt: '(솔) [[보름달]]에 문이 열려요!', size: 70, fill: SOLC.fill, hi: SOLC.hi }, { t0: 6.2, t1: 8.2, txt: '드디어 [[퇴근]]이다!', size: 100 }, { t0: 8.4, t1: 10.9, txt: '[[사원증]]은 있고… [[배터리]]는 0%…', size: 62 },
  { t0: 11.15, t1: 12.7, txt: '그런데 [[북쪽]]이 어디죠?', size: 80 }, { t0: 12.95, t1: 14.6, txt: '(솔) 호수는 [[북쪽]]이에요!', size: 76, fill: SOLC.fill, hi: SOLC.hi }, { t0: 14.85, t1: 16.9, txt: '저 [[밝은 별]]이 북극성!', size: 84 },
  { t0: 18.0, t1: 19.5, txt: '(솔) [[북극성]]은 안 밝아요!', size: 72, fill: SOLC.fill, hi: SOLC.hi }, { t0: 20.4, t1: 22.0, txt: '안 [[밝다고요]]?', size: 100 }, { t0: 22.4, t1: 24.9, txt: '(솔) [[국자]] 모양 별을 찾아요!', size: 70, fill: SOLC.fill, hi: SOLC.hi },
  { t0: 25.25, t1: 27.9, txt: '[[북두칠성]]을 찾고', size: 88 }, { t0: 28.0, t1: 30.9, txt: '국자 끝 [[두 별]]을 이어서', size: 74 }, { t0: 31.0, t1: 34.9, txt: '그 간격의 [[다섯 배]]가 북극성', size: 66 },
  { t0: 35.25, t1: 37.4, txt: '국자 끝 [[두 별]]을 이어서…', size: 72 }, { t0: 37.6, t1: 39.5, txt: '하나, 둘, 셋, [[넷, 다섯]]!', size: 82 }, { t0: 39.7, t1: 41.95, txt: '찾았다! 저게 [[북극성]]!', size: 88 },
  { t0: 42.9, t1: 44.5, txt: '[[호수]]다! 엘리베이터!', size: 84 }, { t0: 45.2, t1: 46.8, txt: '[[배터리]] 0%인데 켜졌네?', size: 70 }, { t0: 47.0, t1: 48.7, txt: '솔… 이 [[구두]], 받아요.', size: 78 }, { t0: 48.85, t1: 50.4, txt: '(솔) 잘 가요, [[하루]]!', size: 84, fill: SOLC.fill, hi: SOLC.hi },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.3, t1: 1.2, txt: '타다다!', x: 330, y: 1060, size: 76, fill: '#fff', rot: -0.05 },
  { t0: 4.6, t1: 5.6, txt: '두둥실~', x: 800, y: 520, size: 70, fill: '#FFF3C4', rot: 0.04 },
  { t0: 6.4, t1: 7.4, txt: '야호!', x: 260, y: 780, size: 110, fill: '#FFD23F', rot: -0.07, shake: 5 },
  { t0: 8.7, t1: 9.7, txt: '삐빅…', x: 760, y: 1000, size: 70, fill: '#FFB3B3', rot: 0.05 },
  { t0: 11.3, t1: 12.2, txt: '두리번', x: 330, y: 780, size: 72, fill: '#fff', rot: -0.04 },
  { t0: 15.0, t1: 16.0, txt: '척!', x: 560, y: 800, size: 110, fill: '#FFD23F', rot: -0.07, shake: 5 },
  { t0: 18.2, t1: 19.1, txt: '땡!', x: 820, y: 610, size: 100, fill: '#FFB3B3', rot: 0.06, shake: 5 },
  { t0: 22.7, t1: 23.7, txt: '반짝', x: 540, y: 620, size: 84, fill: '#FFF1B8', rot: -0.05 },
  { t0: 39.1, t1: 40.0, txt: '반짝!', x: 880, y: 660, size: 100, fill: '#FFF1B8', rot: -0.06, shake: 4 },
  { t0: 44.35, t1: 45.0, txt: '다다다', x: 280, y: 950, size: 66, fill: '#fff', rot: -0.05 },
  { t0: 45.3, t1: 46.1, txt: '띠링!', x: 930, y: 880, size: 96, fill: '#FFE08A', rot: 0.06, shake: 5 },
  { t0: 47.05, t1: 47.85, txt: '쑥', x: 610, y: 930, size: 80, fill: '#fff', rot: -0.05 },
  { t0: 48.2, t1: 49.2, txt: '띵!', x: 770, y: 600, size: 130, fill: '#FFE08A', rot: -0.05, shake: 6 },
  { t0: 49.95, t1: 50.5, txt: '스르륵', x: 770, y: 870, size: 70, fill: '#E8E8F5', rot: 0.04 },
  { t0: 58.25, t1: 59.3, txt: '띵!', x: 540, y: 480, size: 150, fill: '#FFE08A', rot: -0.04, shake: 6 },
  { t0: 58.75, t1: 59.75, txt: '쿵…', x: 250, y: 880, size: 120, fill: '#FF9A8A', rot: -0.05, shake: 9 },
  { t0: 59.3, t1: 60, txt: '쿵… 쿵…', x: 790, y: 820, size: 110, fill: '#FF9A8A', rot: 0.04, shake: 9 },
];

// ── B (4–11): 보름달 → 퇴근 기대 → 사원증 있고 배터리 0% ──
defScene('B', 4, 11, (T, t) => {
  const mY = lerp(1040, 610, eio(seg(t, 0, 4.2)));
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); nightWorld(T, 1000, 300, { tw: lerp(0.8, 0.5, seg(t, 0, 6)), stars: 0.6 + 0.4 * seg(t, 0, 6), moon: { x: 800, y: mY, r: 92 } });
  lakeDraw(380, 1120, 300, 40, T, { moonX: 800 });
  const cheer = t >= 2.1 && t < 4.2, jump = cheer ? Math.abs(Math.sin((t - 2.1) * 7)) * 34 : 0, chk = t >= 4.3;
  groundShadow(520, 1448, 105, 0.28);
  sol(520, 1444, 1.08, Object.assign({ t: T, blush: 0.5, bunWave: 0.5, eyes: 'normal', mouth: 'smile', look: [0.8, -0.4], armL: [-8, -8], armR: [8, 8] }, t < 2.1 ? aimOpt('s', 520, 1444, 1.08, 1, 800, mY) : { armR: [8, 8] }));
  groundShadow(240, 1444, 120, 0.3);
  hh(240, 1440 - jump, 1.1, { t: T, wind: 0.02, snow: 0, cup: 'none', vest: 1, eyes: chk ? (t > 5.7 ? 'tired' : 'normal') : (cheer ? 'happy' : 'normal'), mouth: chk ? (t > 5.7 ? 'frown' : 'smirk') : (cheer ? 'big' : 'flat'), open: 0.8,
    armR: chk ? [lerp(10, 110, eio(seg(t, 4.3, 4.8))), lerp(20, 150, eio(seg(t, 4.3, 4.8)))] : (cheer ? [160, 170] : [10, 20]), armL: chk ? [lerp(-8, -100, eio(seg(t, 4.3, 4.8))), lerp(-8, -130, eio(seg(t, 4.3, 4.8)))] : (cheer ? [-160, -170] : [-8, -8]),
    holdR: chk ? idCard : null, holdL: chk ? powerBank : null, look: [0.8, -0.2], sweat: t > 5.7 ? 1 : 0, antWave: cheer ? 0.9 : 0.3, antDroop: t > 5.7 ? 0.7 : 0 });
  camEnd(); nightGrade(0.4); vignette();
  if (chk) { const hp = haruHand(240, 1440, 1.1, [110, 150], 1); tick(hp[0] + 40, hp[1] - 130, true, eoBack(seg(t, 4.8, 5.3))); const hl = haruHand(240, 1440, 1.1, [-100, -130], -1); tick(hl[0] - 40, hl[1] - 120, false, eoBack(seg(t, 5.8, 6.3))); }
  pin('보름달', '문이 열리는 밤', 560, 560, 800, mY, T, 4.3, 6.0, '#FFF6D0');
});

// ── C (11–17): 북쪽이 어디? → 가장 밝은 별! ──
const BRIGHT = [640, 650];
defScene('C', 11, 17, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); nightWorld(T, 1180, 300, { tw: 0, stars: 1 });
  starBig(POLE[0], POLE[1], 7, T, 0.8); starBig(BRIGHT[0], BRIGHT[1], 22, T, 0.6 + 0.4 * seg(t, 2.0, 3.4));
  const pt = t >= 3.85, hs = t < 2.0;
  groundShadow(680, 1448, 105, 0.28);
  sol(680, 1444, 1.08, Object.assign({ t: T, blush: 0.5, bunWave: 0.4, eyes: pt ? 'normal' : 'normal', mouth: pt ? 'flat' : 'smile', look: [0.5, -0.4], sweat: t > 4.6 ? 1 : 0, armL: [-8, -8], armR: [8, 8] }, (t >= 1.95 && t < 3.7) ? aimOpt('s', 680, 1444, 1.08, 1, 900, 800) : {}));
  groundShadow(420, 1444, 120, 0.3);
  hh(420, 1440, 1.1, Object.assign({ t: T, wind: 0.02, snow: 0, cup: 'none', vest: 1, eyes: pt ? 'determined' : 'normal', mouth: pt ? 'big' : (t < 1.5 ? 'o' : 'flat'), open: 0.8, armR: [10, 20], armL: [-8, -8], look: pt ? [0.6, -0.8] : [Math.sin(T * 2.2) * 0.7, -0.5], antWave: pt ? 0.9 : 0.3 },
    pt ? aimOpt('h', 420, 1440, 1.1, 1, BRIGHT[0], BRIGHT[1]) : (t >= 1.95 ? { armR: [60, 100], armL: [-60, -100] } : {})));
  camEnd(); nightGrade(0.4); vignette();
  timeCard('그날 밤…', T, 11.05, 12.3, 640);
  if (t > 0.4 && t < 1.8) exclaim(420, 800, T, 11.4, 12.7, 0.9, '?');
  if (pt) exclaim(420, 800, T, 14.9, 16.1, 0.9, '!');
  pin('가장 밝은 별', '이게 북극성?', 250, 640, BRIGHT[0] - 30, BRIGHT[1] + 30, T, 15.1, 16.9, '#FFF1B8');
});

// ── D (17–25): 북극성은 안 밝다 → 북두칠성 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); nightWorld(T, 1180, 300, { tw: 0, stars: 1 });
  starBig(BRIGHT[0], BRIGHT[1], 22, T, 0.9); starBig(POLE[0], POLE[1], 7, T, 0.8);
  const ring = eoBack(seg(t, 1.9, 2.4)), dipK = seg(t, 5.5, 7.6) * 7;
  if (t > 1.1) { const k = eoBack(seg(t, 1.1, 1.5)); tick(BRIGHT[0], BRIGHT[1] + 90, false, k); }
  if (ring > 0.01) { ctx.save(); ctx.strokeStyle = `rgba(255,176,46,${ring})`; ctx.lineWidth = 6; const rr = 34 * (1 + 0.07 * Math.sin(T * 7)); ell(POLE[0], POLE[1], rr, rr); ctx.stroke(); ctx.restore(); }
  if (dipK > 0) dipper(POLE, DS, DTH, { T, lit: dipK });
  const shock = t >= 3.4 && t < 5.2, point = (t < 3.0 && t >= 0.5) || t >= 5.3;
  groundShadow(680, 1448, 105, 0.28);
  sol(680, 1444, 1.08, Object.assign({ t: T, blush: 0.5, bunWave: 0.5, eyes: 'normal', mouth: t > 5.4 ? 'smile' : 'flat', look: [0.4, -0.5], armL: [-8, -8], armR: [8, 8] },
    t < 3.0 && t >= 0.5 ? aimOpt('s', 680, 1444, 1.08, 1, t < 1.7 ? BRIGHT[0] : POLE[0], t < 1.7 ? BRIGHT[1] : POLE[1]) : (t >= 5.3 ? aimOpt('s', 680, 1444, 1.08, 1, dipperPts(POLE, DS, DTH).Merak[0], dipperPts(POLE, DS, DTH).Merak[1]) : {})));
  groundShadow(420, 1444, 120, 0.3);
  hh(420, 1440, 1.1, { t: T, wind: 0.02, snow: 0, cup: 'none', vest: 1, eyes: shock ? 'wide' : (t > 5.4 ? 'sparkle' : (t > 3.0 ? 'dot' : 'normal')), mouth: shock ? 'o' : (t > 5.4 ? 'big' : 'flat'), open: 0.8, armR: [10, 20], armL: [-8, -8], look: [0.5, -0.7], sweat: shock ? 1 : 0, antStiff: shock ? 1 : 0, shiver: shock ? 0.5 : 0, antWave: t > 5.4 ? 0.9 : 0.2 });
  camEnd(); nightGrade(0.4); vignette();
  if (t > 3.5 && t < 5.0) exclaim(420, 800, T, 20.5, 21.9, 0.9, '!?');
  pin('북극성', '생각보다 평범한 별', 470, 640, POLE[0] - 28, POLE[1] - 8, T, 19.0, 20.3, '#FFF1B8');
  pin('북두칠성', '국자 모양 일곱 개 별', 560, 620, dipperPts(POLE, DS, DTH).Mizar[0], dipperPts(POLE, DS, DTH).Mizar[1] - 30, T, 23.0, 24.9, '#FFF1B8');
});

// ── E (25–35): 도해 ──
defScene('E', 25, 35, (T, t) => {
  nightWorld(T, 1180, 300, { tw: 0, stars: 0.7 }); dim(0.35, '6,8,24');
  const pk = eoBack(seg(t, 0.1, 0.5)); panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    ctx.fillStyle = '#0E1740'; ctx.fillRect(70, 715, 940, 690);
    const r = rng(31); for (let i = 0; i < 46; i++) { ctx.fillStyle = `rgba(255,248,225,${0.2 + 0.5 * r()})`; ctx.beginPath(); ctx.arc(80 + r() * 920, 725 + r() * 670, 1.2 + r() * 2.2, 0, TAU); ctx.fill(); }
    const POL = [840, 950], S = 80;
    const u1 = t, u2 = t - 2.9, u3 = t - 6.0;
    const lit = t < 2.95 ? clamp((u1 - 0.3) / 1.6) * 7 : 7, ptr = t >= 2.9 ? eio(seg(u2, 0.2, 0.9)) : 0;
    const ray = t >= 6.0 ? clamp((u3 - 0.2) / 1.6) * 5 : 0, polA = t >= 6.0 ? eoBack(seg(u3, 2.0, 2.5)) : 0;
    const R = dipper(POL, S, DTH, { T, lit, ptr, ray, r: 1.0 });
    if (t >= 2.9 && t < 6.0) { // 두 별 사이 간격 표시
      const D = R.P.Dubhe, M = R.P.Merak, k = eoBack(seg(u2, 0.9, 1.4)); ctx.save(); ctx.globalAlpha = k; txt('이만큼 = 1', (D[0] + M[0]) / 2 + 100, (D[1] + M[1]) / 2 + 40, 40, '#FFB02E', { sw: 9 }); ctx.restore();
    }
    if (polA > 0) { starBig(POL[0], POL[1], 18 * polA, T, 1, '255,226,140'); txt('북극성!', POL[0] - 20, POL[1] - 76, 52, '#FFE38A', { sw: 10, sc: polA }); }
    if (t >= 8.6) txt('이쪽이 북쪽!', POL[0] - 30, POL[1] + 84, 46, '#9BE0FF', { sw: 10, sc: eoBack(seg(u3, 2.6, 3.1)) });
    if (t < 2.95) txt('북두칠성', 580, 810, 54, '#FFE38A', { sw: 10, sc: eoBack(seg(u1, 0.5, 1.0)) });
    if (t >= 2.9 && t < 6.05) txt('국자 끝 두 별', 540, 1340, 52, '#FFD28A', { sw: 10, sc: eoBack(seg(u2, 1.4, 1.9)) });
    if (t >= 6.0) { txt('5배 가면 북극성', 540, 1340, 52, '#FFD28A', { sw: 10, sc: eoBack(seg(u3, 0.2, 0.7)) }); }
    ctx.restore();
  }
  stepTracker(T, t, ['① 북두칠성', '② 끝 두 별', '③ 5배'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 하늘에서 직접 확인 ──
const CNT = [37.7, 38.05, 38.3, 38.55, 38.85]; // 하나~다섯 박자
defScene('F', 35, 42, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); nightWorld(T, 1180, 300, { tw: 0, stars: 1 });
  starBig(BRIGHT[0], BRIGHT[1], 14, T, 0.5);
  const polA = eoBack(seg(T, 39.05, 39.5)), ptr = eio(seg(t, 0.2, 1.4)), k = Math.min(5, CNT.reduce((n, c) => n + (T >= c ? 1 : 0), 0));
  const R = dipper(POLE, DS, DTH, { T, lit: 7, ptr, ray: k });
  if (polA > 0) starBig(POLE[0], POLE[1], 20 * polA, T, 1, '255,226,140');
  const tgt = t < 2.0 ? R.P.Merak : (k === 0 ? R.P.Dubhe : [R.P.Dubhe[0] + R.ux * R.gap * k, R.P.Dubhe[1] + R.uy * R.gap * k]);
  const done = T >= 39.15;
  groundShadow(680, 1448, 105, 0.28);
  sol(680, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.5, eyes: done ? 'happy' : 'normal', mouth: done ? 'big' : 'smile', look: [0.3, -0.5], armL: [-8, -8], armR: done ? [150, 160] : [8, 8] });
  groundShadow(420, 1444, 120, 0.3);
  hh(420, 1440, 1.1, Object.assign({ t: T, wind: 0.02, snow: 0, cup: 'none', vest: 1, eyes: done ? 'sparkle' : 'determined', mouth: done ? 'big' : 'smirk', open: 0.8, armR: [10, 20], armL: [-8, -8], look: [0.3, -0.8], antWave: done ? 0.9 : 0.3 }, done ? { armR: [150, 160], armL: [-150, -160] } : aimOpt('h', 420, 1440, 1.1, 1, tgt[0], tgt[1])));
  camEnd(); nightGrade(0.4); vignette();
  if (done) pin('북극성', '저쪽이 북쪽!', 560, 600, POLE[0] - 30, POLE[1] - 10, T, 39.3, 41.9, '#FFF1B8');
});

// ── G1 (42–44.3): 북쪽으로 걷기 → 호수가 보인다 ──
defScene('G1', 42, 44.3, (T, t) => {
  const mY = lerp(1080, 640, eio(seg(t, 0, 2.3)));
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.08)); nightWorld(T, 1000, 300 + 40 * t, { tw: 0, stars: 0.9, moon: { x: 800, y: mY, r: 104 } });
  lakeDraw(740, 1100, 340, 44, T, { moonX: 800 }); farElev(950, 1085, 0.46, eo3(seg(t, 0.5, 1.2)), T);
  const wk = solWalkP(T, 9, 26), hw = walkP(T, 9, 24), jump = t > 1.0 ? Math.abs(Math.sin((t - 1.0) * 8)) * 22 : 0;
  groundShadow(560, 1448, 105, 0.28);
  sol(560, 1444 - wk.bob * 0.5, 1.08, { t: T, blush: 0.5, bunWave: 0.6, eyes: 'normal', mouth: 'smile', look: [0.8, 0], legL: wk.legL, legR: wk.legR, armL: wk.armL, armR: wk.armR });
  groundShadow(330, 1444, 120, 0.3);
  hh(330, 1440 - (t > 1.0 ? jump : hw.bob * 0.6), 1.1, Object.assign({ t: T, wind: 0.02, snow: 0, cup: 'none', vest: 1, eyes: t > 1.0 ? 'sparkle' : 'happy', mouth: t > 1.0 ? 'big' : 'smile', open: 0.8, legL: t > 1.0 ? [3, 0] : hw.legL, legR: t > 1.0 ? [-3, 0] : hw.legR, armL: t > 1.0 ? [-8, -8] : hw.armL, armR: t > 1.0 ? [8, 8] : hw.armR, look: [0.9, -0.1], antWave: 0.8 }, t > 1.0 ? aimOpt('h', 330, 1440, 1.1, 1, 940, 910) : {}));
  camEnd(); nightGrade(0.4); vignette();
  timeCard('북쪽으로…', T, 42.05, 43.3, 640);
});

// ── G2 (44.3–50.5): 엘리베이터 · 구두 · 작별 ──
const EDX = 230, EDY = 90, PNL = [775 + EDX, 1236 + EDY - 90 + 90];
defScene('G2', 44.3, 50.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.04 + (t > 3.9 && t < 4.3 ? 0.4 : 0))); nightWorld(T, 1000, 300, { tw: 0, stars: 0.9, moon: { x: 250, y: 620, r: 96 } });
  lakeDraw(300, 1130, 330, 56, T, { moonX: 250 });
  const open = eio(seg(t, 3.9, 4.6)) * (1 - eio(seg(t, 5.6, 6.2))), power = t >= 1.0;
  elevAt(EDX, EDY, { T, open, ind: power });
  // ── 하루
  const run = seg(t, 0, 0.55), hw = walkP(T, 11, 28), running = run > 0 && run < 1, hwk = walkP(T, 8, 20);
  const walkIn = seg(t, 4.2, 5.0), inside = t >= 4.3, hx = t < 4.2 ? lerp(-90, 800, eo3(run)) : lerp(800, 775, eio(walkIn)), walking = walkIn > 0 && walkIn < 1;
  const hy = 1440 - 16 * eio(walkIn), hs = 1.1 - 0.08 * eio(walkIn), flipH = t >= 2.6 ? -1 : 1;
  const hPose = { t: T, wind: 0.02, snow: 0, cup: 'none', vest: 1, flip: flipH, shoeL: t < 2.7, open: 0.8, look: [0.9, -0.1], antWave: 0.5, armL: [-8, -8], armR: [8, 8] };
  if (t < 0.55) Object.assign(hPose, { legL: running ? hw.legL : [3, 0], legR: running ? hw.legR : [-3, 0], armL: running ? hw.armL : [-8, -8], armR: running ? hw.armR : [8, 8], eyes: 'happy', mouth: 'big' });
  else if (t < 0.95) Object.assign(hPose, { eyes: 'normal', mouth: 'flat', armR: [60, 50] });
  else if (t < 2.6) Object.assign(hPose, { eyes: 'wide', mouth: 'o', armR: [50, 40], holdR: powerBank, look: t < 1.7 ? [0.5, 0.5] : [0.9, -0.2] });
  else if (t < 3.55) Object.assign(hPose, { eyes: 'normal', mouth: 'smile', armR: [lerp(30, 80, eio(seg(t, 2.8, 3.2))), lerp(60, 95, eio(seg(t, 2.8, 3.2)))], holdR: shoeProp });
  else if (t < 4.2) Object.assign(hPose, { eyes: 'normal', mouth: 'smile' });
  else Object.assign(hPose, { eyes: 'happy', mouth: 'big', armR: t > 5.0 ? [150 + Math.sin(T * 9) * 12, 160] : [8, 8], legL: walking ? hwk.legL : [3, 0], legR: walking ? hwk.legR : [-3, 0] });
  const drawH = () => { groundShadow(hx, hy + 4, 120 * hs / 1.1, 0.3); hh(hx, hy, hs, hPose); };
  if (inside) drawH();
  elevDoorsAt(EDX, EDY, { open });
  // 전선: 보조배터리 → 패널 소켓
  if (t >= 0.95 && t < 2.6) { const hp = haruHand(hx, hy, hs, [50, 40], 1); ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#1E1A1A'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(hp[0] - 4, hp[1] - 12); ctx.quadraticCurveTo(hp[0] + 6, hp[1] + 90, PNL[0] - 2, PNL[1] + 28); ctx.stroke(); ctx.restore(); }
  // ── 솔
  const sx = lerp(-220, 520, eo3(seg(t, 0.15, 1.1))), swk = solWalkP(T, 10, 28), sRun = t > 0.15 && t < 1.1, cry = t >= 3.35;
  const solPose = { t: T, blush: 0.6, bunWave: 0.6, eyes: cry ? 'closed' : (t > 2.7 ? 'wide' : 'normal'), mouth: cry ? (t > 4.9 ? 'big' : 'smile') : (t > 2.7 ? 'o' : 'smile'), open: 0.5, look: [0.8, 0], legL: sRun ? swk.legL : [3, 0], legR: sRun ? swk.legR : [-3, 0], armL: [-8, -8], armR: [8, 8] };
  if (t >= 2.9 && t < 3.35) Object.assign(solPose, { armR: [80, 90], armL: [-80, -90] });
  if (cry && t < 4.9) Object.assign(solPose, { armR: [40, 60], armL: [-40, -60], holdR: shoeProp });
  if (t >= 4.9) Object.assign(solPose, { armR: [8, 8], armL: [-150 + Math.sin(T * 9) * 12, -160], holdR: shoeProp });
  groundShadow(sx, 1448, 105, 0.28); sol(sx, 1444 - (sRun ? swk.bob * 0.5 : 0), 1.08, solPose);
  if (!inside) drawH();
  if (power) { const k = eoBack(seg(t, 1.0, 1.3)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gl = ctx.createRadialGradient(PNL[0], PNL[1], 4, PNL[0], PNL[1], 150); gl.addColorStop(0, `rgba(255,226,140,${0.6 * k})`); gl.addColorStop(1, 'rgba(255,226,140,0)'); ctx.fillStyle = gl; ctx.fillRect(PNL[0] - 160, PNL[1] - 160, 320, 320); ctx.restore(); }
  camEnd(); nightGrade(0.4);
  if (open > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const dg = ctx.createRadialGradient(540 + EDX, 1320 + EDY, 30, 540 + EDX, 1320 + EDY, 520); dg.addColorStop(0, `rgba(255,214,140,${0.38 * open})`); dg.addColorStop(1, 'rgba(255,214,140,0)'); ctx.fillStyle = dg; ctx.fillRect(0, 700, W, 900); ctx.restore(); }
  vignette();
  if (t >= 0.62 && t < 0.98) exclaim(hx, 800, T, 44.92, 45.28, 0.7, '…');
  if (t >= 1.0 && t < 2.5) exclaim(hx, 800, T, 45.3, 46.8, 0.9, '!?');
  tag('보조배터리 0%', '그런데 불이 켜졌다…?', 330, 800, T, 45.4, 46.9, '#FFF1B8');
  if (cry) tears(sx, 1444 - 285, T, eoBack(seg(t, 3.35, 3.8)));
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, [0, 0]); nightWorld(T, 1000, 300, { tw: 0, stars: 0.9, moon: { x: 250, y: 620, r: 96 } });
  lakeDraw(300, 1130, 330, 56, T, { moonX: 250 }); elevAt(EDX, EDY, { T, open: 0, ind: true }); elevDoorsAt(EDX, EDY, { open: 0 });
  groundShadow(520, 1448, 105, 0.28); sol(520, 1444, 1.08, { t: T, blush: 0.6, bunWave: 0.5, eyes: 'closed', mouth: 'big', open: 0.4, look: [0.8, 0], armL: [-150 + Math.sin(T * 9) * 12, -160], armR: [8, 8], holdR: shoeProp });
  camEnd(); nightGrade(0.4); dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 엘리베이터 안 → 보고 → 띵 → 쥬라기 ──
const DING = 58.25;
defScene('I', 55.5, 60, (T, t) => {
  const st1 = (T > 58.7 && T < 59.0) ? 1 : 0, st2 = (T > 59.3 && T < 59.6) ? 1 : 0, shk = (st1 + st2) * 7 + (T > DING ? 1.2 : 0);
  const sh = shakeXY(T, shk * 0.5), open = eio(seg(T, DING + 0.1, DING + 0.9));
  ctx.save(); ctx.translate(sh[0], sh[1]);
  // 칸 벽
  const wg = ctx.createLinearGradient(0, 0, W, 0); wg.addColorStop(0, '#7D8795'); wg.addColorStop(0.5, '#B3BCC8'); wg.addColorStop(1, '#7D8795'); ctx.fillStyle = wg; ctx.fillRect(-20, -20, W + 40, H + 40);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (const x of [90, 990]) ctx.fillRect(x - 6, 0, 12, H); ctx.fillStyle = 'rgba(40,50,70,.14)'; ctx.fillRect(0, 0, 150, H); ctx.fillRect(930, 0, 150, H);
  // 천장 조명
  const lg = ctx.createRadialGradient(540, 40, 20, 540, 40, 620); lg.addColorStop(0, 'rgba(255,248,214,.75)'); lg.addColorStop(1, 'rgba(255,248,214,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, 800);
  // 층 표시
  rrect(340, 150, 400, 96, 18); fs('#17151A', 7);
  const ding = T > DING; ctx.save(); ctx.shadowColor = '#FF8A2B'; ctx.shadowBlur = 26; if (!ding) { txt('1', 540, 200, 64, '#FF9A3D', { stroke: null }); } else { txt('쥬라기', 540, 200, 56, '#FF9A3D', { stroke: null }); } ctx.shadowBlur = 0; ctx.restore();
  // 문 개구부
  const OX = 190, OY = 330, OW = 700, OH = 1010;
  ctx.fillStyle = '#2A2830'; ctx.fillRect(OX, OY, OW, OH);
  if (open > 0.001) { const sk = (T > 58.7 && T < 59.1) ? 1 : (T > 59.3 && T < 59.7 ? 1 : 0); jungle(T, OX, OY, OW, OH, { shake: sk * Math.sin(T * 60) * 8 });
    const sh2 = clamp((T - 59.1) / 0.9) * 0.28; if (sh2 > 0) { ctx.fillStyle = `rgba(10,30,16,${sh2})`; ctx.fillRect(OX, OY, OW, OH); }
    ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip(); if (T > 58.9) ptero(lerp(820, 420, clamp((T - 58.9) / 1.1)), 520 + Math.sin(T * 2) * 14, 0.9, T); ctx.restore();
  }
  // 문 패널
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const pan = (x0) => { rrect(x0, OY, OW / 2, OH, 0); const g = ctx.createLinearGradient(x0, 0, x0 + OW / 2, 0); g.addColorStop(0, '#CBD4DE'); g.addColorStop(0.5, '#E6EBF1'); g.addColorStop(1, '#BFC9D5'); fs(g, 7); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 + 70, OY + 20, 26, OH - 40); ctx.fillRect(x0 + 160, OY + 20, 8, OH - 40); };
  pan(OX - open * OW / 2); pan(OX + OW / 2 + open * OW / 2); ctx.restore();
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 9; ctx.strokeRect(OX, OY, OW, OH);
  // 난간 · 바닥
  rrect(-10, 1010, 160, 20, 10); fs('#D5DAE2', 5); rrect(930, 1010, 160, 20, 10); fs('#D5DAE2', 5);
  const fg = ctx.createLinearGradient(0, 1340, 0, H); fg.addColorStop(0, '#9AA4B2'); fg.addColorStop(1, '#5B6371'); ctx.fillStyle = fg; ctx.fillRect(-20, 1340, W + 40, H - 1340);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-20, 1340, W + 40, 10); ctx.strokeStyle = 'rgba(40,46,60,.25)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 230, 1350); ctx.lineTo(540 + (i - 2.5) * 520, H); ctx.stroke(); }
  // 하루
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), see = T > DING + 0.1, shoes = T > DING + 0.15;
  groundShadow(540, 1376, 130, 0.3);
  hh(540, 1370, 1.2, { t: T, wind: 0, snow: 0, cup: 'none', vest: 1, shoeR: shoes, shoeL: shoes, eyes: see ? 'wide' : (salute ? 'determined' : 'happy'), mouth: see ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8,
    armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: see ? [0, -0.1] : [0, 0.1], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.7 : 0, antWave: see ? 0 : 0.5 });
  if (shoes) { const k = clamp((T - DING - 0.15) / 0.6); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + T * 3, rr = 40 + k * 60; ctx.save(); ctx.globalAlpha = (1 - k) * 0.9; ctx.translate(540 + Math.cos(a) * rr * 1.2, 1400 + Math.sin(a) * rr * 0.4); ctx.rotate(a); rrect(-4, -14, 8, 28, 4); ctx.fillStyle = '#FFE08A'; ctx.fill(); rrect(-14, -4, 28, 8, 4); ctx.fill(); ctx.restore(); } }
  ctx.restore();
  vignette(0.8);
  if (see) exclaim(540, 760, T, 58.5, 59.6, 1.0, '!!');
  drawNext(t, 3.3);
});
