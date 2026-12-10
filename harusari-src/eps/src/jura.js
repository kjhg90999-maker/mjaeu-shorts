'use strict';
// ───────── 시즌 2 · 쥬라기: 배경 · 식물 ─────────
// 장소 9종: valley(안개 계곡) fern(고사리 숲) pond(연못가) cycad(소철 숲) stream(얕은 개울)
//           mud(진흙 평지) conifer(침엽수 숲) canyon(절벽 협곡) canopy(나무 위)
const JHZ = 860;
const _JL = {};
function jLayer(key, w, h, fn) { if (!_JL[key]) { const c = mkCanvas(w, h); withCtx(c.getContext('2d'), () => fn(w, h)); _JL[key] = c; } return _JL[key]; }
function jTile(img, camX, par, y, alpha = 1) {
  const w = img.width, x = mod(-camX * par, w);
  ctx.save(); ctx.globalAlpha *= alpha; ctx.drawImage(img, x - w, y); ctx.drawImage(img, x, y); ctx.drawImage(img, x + w, y); ctx.restore();
}
const _h2 = v => ('0' + Math.max(0, Math.min(255, v | 0)).toString(16)).slice(-2);
function mixh(a, b, t) { const A = hex(a), B = hex(b); return '#' + _h2(A[0] + (B[0] - A[0]) * t) + _h2(A[1] + (B[1] - A[1]) * t) + _h2(A[2] + (B[2] - A[2]) * t); }

// ── 잎 (고사리/소철 공용) ──
function jFrond(x, y, len, ang, droop, T, ph, o = {}) {
  const sway = o.sway == null ? 1 : o.sway, N = o.n || 11, col = o.col || '#4FA85A', ol = o.ol || '#235A31', lw = o.lw || 8, ll = o.ll || 0.2, sp = o.sp || 1.7;
  const a0 = ang + (T == null ? 0 : Math.sin(T * sp + ph) * 0.05 * sway);
  const pt = u => { const th = a0 + droop * u * u; return [x + Math.cos(th) * len * u * (1 - 0.2 * u * Math.abs(droop)), y + Math.sin(th) * len * u]; };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let pass = o.noOl ? 1 : 0; pass < 2; pass++) {
    const outl = pass === 0;
    ctx.strokeStyle = outl ? ol : col; ctx.lineWidth = outl ? lw + 5 : lw;
    ctx.beginPath(); for (let i = 0; i <= 14; i++) { const q = pt(i / 14); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke();
    ctx.beginPath();
    for (let i = 2; i <= N; i++) {
      const u = i / N, p0 = pt(u), p1 = pt(Math.min(1, u + 0.03)), tx = p1[0] - p0[0], ty = p1[1] - p0[1], tl = Math.hypot(tx, ty) || 1, nx = -ty / tl, ny = tx / tl, L = len * ll * (1 - u * 0.75) * (outl ? 1.1 : 1);
      for (const sd of [-1, 1]) { ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p0[0] + (nx * sd * 0.9 + tx / tl * 0.55) * L, p0[1] + (ny * sd * 0.9 + ty / tl * 0.55) * L); }
    }
    ctx.lineWidth = outl ? lw * 0.8 + 5 : lw * 0.8; ctx.stroke();
  }
  ctx.restore();
}
// 나무고사리: 섬유질 줄기 + 방사형 잎
function jTreeFern(x, base, h, s, T, ph, o = {}) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  const lean = o.lean || 0, tw = 24 * (o.thick || 1);
  ctx.beginPath(); ctx.moveTo(-tw * 1.3, 0); ctx.quadraticCurveTo(-tw + lean * 0.3, -h * 0.5, lean - tw * 0.7, -h); ctx.lineTo(lean + tw * 0.7, -h); ctx.quadraticCurveTo(tw + lean * 0.3, -h * 0.5, tw * 1.3, 0); ctx.closePath(); fs('#7A5A3C', 6, '#3B2A1B');
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(40,25,12,.38)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (let yy = -h + 14; yy < 0; yy += 24) { for (let xx = -tw * 1.2; xx <= tw * 1.2; xx += 18) { ctx.beginPath(); ctx.moveTo(xx + lean * (-yy / h) * 0.6, yy); ctx.lineTo(xx + 7 + lean * (-yy / h) * 0.6, yy + 10); ctx.stroke(); } }
  const sg = ctx.createLinearGradient(-tw, 0, tw, 0); sg.addColorStop(0, 'rgba(255,235,190,.25)'); sg.addColorStop(1, 'rgba(25,15,5,.35)'); ctx.fillStyle = sg; ctx.fillRect(-tw * 1.4, -h, tw * 2.8 + lean, h); ctx.restore();
  const fl = o.fl || 200;
  for (let k = 0; k < 9; k++) { const u = k - 4; jFrond(lean, -h - 4, fl + (k % 2) * 34, -Math.PI / 2 + u * 0.38, u * 0.2, T, ph + k, { col: o.col || '#4FAF5B', ol: o.ol || '#1F5A30', lw: 9, ll: 0.2, n: 12, sway: o.sway }); }
  ell(lean, -h - 6, 16, 12); fs('#8CD16A', 4, '#1F5A30');
  ctx.restore();
}
// 소철: 술통 줄기 + 뻣뻣한 잎 왕관 (+ 씨앗 열매)
function jCycad(x, base, h, s, T, ph, o = {}) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s); const tw = 46;
  ctx.beginPath(); ctx.moveTo(-tw * 0.9, 0); ctx.bezierCurveTo(-tw * 1.25, -h * 0.35, -tw * 1.1, -h * 0.75, -tw * 0.8, -h); ctx.lineTo(tw * 0.8, -h); ctx.bezierCurveTo(tw * 1.1, -h * 0.75, tw * 1.25, -h * 0.35, tw * 0.9, 0); ctx.closePath(); fs('#8E7B5B', 6, '#3B2A1B');
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(55,40,22,.45)'; ctx.lineWidth = 4; ctx.lineJoin = 'round';
  for (let yy = -h, row = 0; yy < 0; yy += 26, row++) { for (let xx = -tw * 1.4; xx < tw * 1.4; xx += 30) { const off = (row % 2) * 15; ctx.beginPath(); ctx.moveTo(xx + off, yy); ctx.lineTo(xx + off + 15, yy + 13); ctx.lineTo(xx + off, yy + 26); ctx.stroke(); } }
  const sg = ctx.createLinearGradient(-tw, 0, tw, 0); sg.addColorStop(0, 'rgba(255,240,200,.28)'); sg.addColorStop(0.5, 'rgba(0,0,0,0)'); sg.addColorStop(1, 'rgba(30,20,10,.38)'); ctx.fillStyle = sg; ctx.fillRect(-tw * 1.4, -h, tw * 2.8, h); ctx.restore();
  const n = 11;
  for (let k = 0; k < n; k++) { const u = k / (n - 1), a = -Math.PI + 0.14 + u * (Math.PI - 0.28); jFrond(0, -h + 6, 250 - Math.abs(u - 0.5) * 70, a, (u - 0.5) * 1.6, T, ph + k, { col: o.col || '#2F8A4B', ol: '#124A29', lw: 10, ll: 0.13, n: 16, sway: 0.8 }); }
  if (o.cone) { ctx.save(); ctx.translate(0, -h - 10); ell(0, 0, 30, 42); fs('#E4602E', 6, '#6B2410'); ctx.strokeStyle = 'rgba(110,30,10,.5)'; ctx.lineWidth = 3; for (let q = -2; q <= 2; q++) { ctx.beginPath(); ctx.arc(q * 9, 0, 11, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.beginPath(); ctx.arc(q * 9 + 4, -18, 10, 0.2, Math.PI - 0.2); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
// 속새: 마디 있는 줄기
function jHorsetail(x, base, h, s, T, ph, o = {}) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s); ctx.lineCap = 'round';
  const stalks = o.n || 3;
  for (let k = 0; k < stalks; k++) {
    const dx = (k - (stalks - 1) / 2) * 34, hh = h * (0.78 + 0.22 * ((k * 7) % 3) / 2), lean = (k - (stalks - 1) / 2) * 0.12 + Math.sin(T * 1.2 + ph + k) * 0.025;
    ctx.save(); ctx.translate(dx, 0); ctx.rotate(lean);
    const seg = 44, nseg = Math.floor(hh / seg);
    for (let j = 0; j < nseg; j++) { const w = 11 - j * 0.35; rrect(-w / 2, -(j + 1) * seg, w, seg + 2, 4); fs(j % 2 ? '#86BC6C' : '#79B062', 3.5, '#2D5E2E'); }
    for (let j = 1; j <= nseg; j++) { const yy = -j * seg, L = Math.max(10, 38 - j * 3); ctx.strokeStyle = '#2D5E2E'; ctx.lineWidth = 3.5; ctx.beginPath(); for (let q = -3; q <= 3; q++) { if (!q) continue; ctx.moveTo(0, yy + 2); ctx.lineTo(q * L * 0.32, yy - L * 0.62 + Math.abs(q) * 3); } ctx.stroke(); }
    ell(0, -nseg * seg - 12, 8, 17); fs('#A4CC72', 3.5, '#2D5E2E');
    ctx.restore();
  }
  ctx.restore();
}
// 바닥 고사리 덤불
function jFernClump(x, base, s, T, ph, o = {}) {
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  for (let k = 0; k < 7; k++) { const u = k - 3; jFrond(0, 0, 150 + (k % 2) * 40 - Math.abs(u) * 6, -Math.PI / 2 + u * 0.42, u * 0.32, T, ph + k, { col: o.col || '#56B060', ol: o.ol || '#235A31', lw: 7, ll: 0.22, n: 10, sway: 1.3 }); }
  ctx.restore();
}
// 침엽수 줄기 (화면 위로 계속 뻗음)
function jConifTrunk(x, w, y0, y1, o = {}) {
  const g = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); g.addColorStop(0, o.c0 || '#A8895F'); g.addColorStop(0.5, o.c1 || '#7E6040'); g.addColorStop(1, o.c2 || '#4D3A28');
  ctx.beginPath(); ctx.moveTo(x - w / 2 - w * 0.18, y1); ctx.quadraticCurveTo(x - w / 2, y1 - w * 0.5, x - w / 2, y1 - w * 1.4); ctx.lineTo(x - w / 2, y0); ctx.lineTo(x + w / 2, y0); ctx.lineTo(x + w / 2, y1 - w * 1.4); ctx.quadraticCurveTo(x + w / 2, y1 - w * 0.5, x + w / 2 + w * 0.18, y1); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(40,28,16,.32)'; ctx.lineWidth = Math.max(2, w * 0.028);
  for (let yy = y0 + 12; yy < y1; yy += w * 0.42) { ctx.beginPath(); ctx.moveTo(x - w / 2, yy); ctx.quadraticCurveTo(x, yy + w * 0.08, x + w / 2, yy); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,240,210,.18)'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x - w * 0.34 + k * w * 0.1, y0); ctx.lineTo(x - w * 0.34 + k * w * 0.1 + 6, y1); ctx.stroke(); }
  ctx.restore();
  if (o.ol) { ctx.strokeStyle = o.olc || OL; ctx.lineWidth = o.ol; ctx.beginPath(); ctx.moveTo(x - w / 2, y0); ctx.lineTo(x - w / 2, y1 - w * 1.4); ctx.moveTo(x + w / 2, y0); ctx.lineTo(x + w / 2, y1 - w * 1.4); ctx.stroke(); }
}
function jRock(x, y, w, h, seed = 1, o = {}) {
  const r = rng(seed), n = 14, pts = [];
  for (let i = 0; i <= n; i++) { const t = i / n; pts.push([x - w / 2 + t * w, y - h * Math.pow(Math.sin(Math.PI * t), 0.6) * (0.88 + 0.12 * r())]); }
  const body = () => { ctx.beginPath(); ctx.moveTo(x - w / 2 - 6, y + 6); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(x + w / 2 + 6, y + 6); ctx.closePath(); };
  if (!o.noShadow) { ell(x + w * 0.08, y + 8, w * 0.62, w * 0.09); ctx.fillStyle = 'rgba(30,45,25,.25)'; ctx.fill(); }
  const g = ctx.createLinearGradient(0, y - h, 0, y); g.addColorStop(0, o.c0 || '#A4A08E'); g.addColorStop(1, o.c1 || '#6C6A5C'); body(); fs(g, o.lw || 6, o.ol || '#3C3A30');
  ctx.save(); body(); ctx.clip(); ctx.fillStyle = 'rgba(30,30,20,.22)'; ctx.beginPath(); ctx.moveTo(x + w * 0.06, y - h * 0.95); ctx.lineTo(x + w * 0.5, y); ctx.lineTo(x + w * 0.1, y); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,230,.14)'; ctx.beginPath(); ctx.moveTo(x - w * 0.4, y - h * 0.3); ctx.lineTo(x - w * 0.05, y - h * 0.9); ctx.lineTo(x - w * 0.1, y - h * 0.2); ctx.closePath(); ctx.fill();
  if (o.moss) { ctx.strokeStyle = 'rgba(86,150,70,.85)'; ctx.lineWidth = h * 0.2; ctx.lineCap = 'round'; ctx.beginPath(); pts.slice(2, -2).forEach((p, i) => i ? ctx.lineTo(p[0], p[1] + 2) : ctx.moveTo(p[0], p[1] + 2)); ctx.stroke(); }
  ctx.restore(); body(); fs(null, o.lw || 6, o.ol || '#3C3A30');
}

// ── 실루엣 나무 (먼 풍경용, 단색) ──
function silTree(x, y, s, type) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  if (type === 0) { // 남양삼나무풍: 가는 줄기 + 층층 가지
    ctx.fillRect(-6, -250, 12, 252);
    for (let k = 0; k < 4; k++) { const yy = -250 + k * 36, w = 46 + k * 20; ctx.beginPath(); ctx.moveTo(-w, yy + 44); ctx.quadraticCurveTo(0, yy - 26, w, yy + 44); ctx.quadraticCurveTo(0, yy + 20, -w, yy + 44); ctx.fill(); }
  } else if (type === 1) { // 나무고사리
    ctx.fillRect(-8, -150, 16, 152); ctx.strokeStyle = ctx.fillStyle;
    for (let k = 0; k < 7; k++) { const a = -Math.PI / 2 + (k - 3) * 0.52; ctx.lineWidth = 13; ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(Math.cos(a) * 60, -150 + Math.sin(a) * 66 - 20, Math.cos(a) * 112, -150 + Math.sin(a) * 90 + 52); ctx.stroke(); }
  } else { // 소철
    ctx.beginPath(); ctx.moveTo(-18, 0); ctx.lineTo(-12, -78); ctx.lineTo(12, -78); ctx.lineTo(18, 0); ctx.closePath(); ctx.fill(); ctx.strokeStyle = ctx.fillStyle;
    for (let k = 0; k < 9; k++) { const a = Math.PI + (k / 8) * Math.PI; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, -78); ctx.quadraticCurveTo(Math.cos(a) * 55, -78 + Math.sin(a) * 66, Math.cos(a) * 96, -78 + Math.sin(a) * 26 + 34); ctx.stroke(); }
  }
  ctx.restore();
}
function jHills(key, w, h, seed, base, amp, c0, c1, o = {}) {
  return jLayer(key, w, h, () => {
    const f = ridgeFn(seed, base, amp, w), pts = [];
    for (let x = 0; x <= w + 6; x += 6) pts.push([x, f(x)]);
    ctx.beginPath(); ctx.moveTo(0, h); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(w, h); ctx.closePath();
    const g = ctx.createLinearGradient(0, base - amp, 0, h); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fill();
    if (o.trees) { const r = rng(seed * 31 + 5); ctx.fillStyle = o.treeCol || c0; for (let i = 0; i < o.trees; i++) { const x = r() * w, s = 0.35 + r() * 0.4; for (const dx of [0, -w, w]) silTree(x + dx, f(Math.max(0, Math.min(w, x))) + 10, s, Math.floor(r() * 3)); } }
  });
}
function jTreeLayer(key, w, h, base, seed, count, sr, cols, types) {
  return jLayer(key, w, h, () => {
    const r = rng(seed);
    for (let i = 0; i < count; i++) {
      const x = r() * w, s = sr[0] + r() * (sr[1] - sr[0]), ty = types[Math.floor(r() * types.length)]; ctx.fillStyle = cols[Math.floor(r() * cols.length)];
      for (const dx of [0, -w, w]) silTree(x + dx, base + (r() - 0.5) * 16, s, ty);
    }
  });
}
function jGround(key, c0, c1, o = {}) {
  return jLayer(key, 2800, 1100, (w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    const r = rng(o.seed || 5);
    for (let i = 0; i < 150; i++) { const u = Math.pow(r(), 1.4), y = u * h, x = r() * w, rx = 60 + u * 260 + r() * 120, ry = rx * (0.10 + u * 0.05), fillc = r() < 0.5 ? (o.dark || 'rgba(30,50,20,.10)') : (o.light || 'rgba(255,255,200,.10)'); for (const dx of [0, -w, w]) { ell(x + dx, y, rx, ry); ctx.fillStyle = fillc; ctx.fill(); } }
    const items = o.items || ['pebble'];
    for (let i = 0; i < (o.n || 520); i++) { const u = Math.pow(r(), 1.2), y = 6 + u * (h - 12), x = r() * w, sz = 3 + u * 16 * (0.6 + r() * 0.8), kind = items[Math.floor(r() * items.length)], q = r(); for (const dx of [0, -w, w]) jGroundItem(kind, x + dx, y, sz, q); }
  });
}
function jGroundItem(kind, x, y, s, q) {
  if (kind === 'pebble') { ell(x, y, s * 1.2, s * 0.7); ctx.fillStyle = q < 0.5 ? 'rgba(110,100,80,.5)' : 'rgba(215,205,170,.5)'; ctx.fill(); }
  else if (kind === 'leaf') { ctx.save(); ctx.translate(x, y); ctx.rotate((q - 0.5) * 2); ell(0, 0, s * 1.6, s * 0.5); ctx.fillStyle = q < 0.5 ? 'rgba(130,95,40,.5)' : 'rgba(90,130,40,.5)'; ctx.fill(); ctx.restore(); }
  else if (kind === 'tuft') { ctx.strokeStyle = q < 0.5 ? 'rgba(40,110,52,.75)' : 'rgba(80,150,60,.75)'; ctx.lineWidth = Math.max(2, s * 0.2); ctx.lineCap = 'round'; for (let k = -2; k <= 2; k++) { ctx.beginPath(); ctx.moveTo(x + k * s * 0.2, y); ctx.quadraticCurveTo(x + k * s * 0.5, y - s * 1.2, x + k * s * 0.9, y - s * 1.9); ctx.stroke(); } }
  else if (kind === 'needle') { ctx.strokeStyle = q < 0.5 ? 'rgba(120,80,30,.55)' : 'rgba(80,100,30,.5)'; ctx.lineWidth = Math.max(1.5, s * 0.1); ctx.lineCap = 'round'; for (let k = 0; k < 4; k++) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + (k - 1.5) * s * 0.9, y + (q - 0.5) * s * 0.8); ctx.stroke(); } }
  else if (kind === 'crack') { ctx.strokeStyle = 'rgba(60,40,22,.4)'; ctx.lineWidth = Math.max(1.5, s * 0.14); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s * 1.6, y + s * 0.2); ctx.lineTo(x + s * 2.3, y - s * 0.4); ctx.moveTo(x + s * 1.6, y + s * 0.2); ctx.lineTo(x + s * 2.0, y + s * 0.9); ctx.stroke(); }
  else if (kind === 'puddle') { ell(x, y, s * 3.2, s * 0.9); ctx.fillStyle = 'rgba(210,225,235,.45)'; ctx.fill(); ell(x, y - s * 0.12, s * 2.6, s * 0.55); ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fill(); }
  else if (kind === 'sand') { ell(x, y, s * 2, s * 0.35); ctx.fillStyle = q < 0.5 ? 'rgba(255,235,190,.25)' : 'rgba(150,110,60,.18)'; ctx.fill(); }
}
function jGroundDraw(key, T, hz, camX, c0, c1, o = {}) {
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, c0); g.addColorStop(1, c1); ctx.fillStyle = g; ctx.fillRect(-W, hz - 2, 3 * W, 2 * H);
  const img = jGround(key, c0, c1, o);
  ctx.save(); ctx.beginPath(); ctx.rect(-W, hz, 3 * W, 2 * H); ctx.clip(); jTile(img, camX, 1.0, hz - 6); ctx.restore();
}
function jHaze(hz, col, a = 0.7, h = 150) {
  const g = ctx.createLinearGradient(0, hz - h * 0.5, 0, hz + h * 0.5); g.addColorStop(0, rgba(col, 0)); g.addColorStop(0.5, rgba(col, a)); g.addColorStop(1, rgba(col, 0));
  ctx.fillStyle = g; ctx.fillRect(-W, hz - h * 0.5, 3 * W, h);
}

// ── 분위기: 안개 / 빛줄기 / 먼지 / 물 ──
function jMist(T, y, h, a, sp = 22) {
  const img = jLayer('mist', 1400, 260, (w, hh) => {
    const r = rng(21);
    for (let i = 0; i < 16; i++) { const x = r() * w, yy = 50 + r() * (hh - 100), rw = 150 + r() * 250, rh = 26 + r() * 40; for (const dx of [0, -w, w]) { const g = ctx.createRadialGradient(x + dx, yy, 2, x + dx, yy, rw); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.save(); ctx.translate(x + dx, yy); ctx.scale(1, rh / rw); ctx.translate(-(x + dx), -yy); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + dx, yy, rw, 0, TAU); ctx.fill(); ctx.restore(); } }
  });
  const x0 = mod(T * sp, 1400) - 1400; ctx.save(); ctx.globalAlpha *= a;
  for (let i = -1; i < 4; i++) ctx.drawImage(img, x0 + i * 1400, y, 1400, h);
  ctx.restore();
}
function jShafts(T, a, camX = 0, x0 = 700, col = '255,246,190') {
  if (a <= 0.01) return; ctx.save(); ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 6; i++) {
    const bx = x0 + i * 150 - 300 - camX * 0.05, w = 50 + (i % 3) * 30, p = 0.6 + 0.4 * Math.sin(T * 0.8 + i * 1.7);
    const g = ctx.createLinearGradient(bx, -20, bx - 380, 1300); g.addColorStop(0, `rgba(${col},${0.30 * a * p})`); g.addColorStop(1, `rgba(${col},0)`);
    ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(bx, -20); ctx.lineTo(bx + w, -20); ctx.lineTo(bx + w - 240, 1300); ctx.lineTo(bx - 440, 1300); ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function jMotes(T, n = 40, seed = 9, col = '255,250,210', a = 0.7, y0 = 300, y1 = 1500) {
  const r = rng(seed); ctx.save();
  for (let i = 0; i < n; i++) { const x0 = r() * W, yy = y0 + r() * (y1 - y0), sz = 2 + r() * 3.5, ph = r() * TAU, v = 6 + r() * 14; const x = mod(x0 + T * v + Math.sin(T * 0.7 + ph) * 26, W + 40) - 20, y = yy + Math.sin(T * 0.9 + ph) * 22 - T * 4 % 40; ctx.fillStyle = `rgba(${col},${a * (0.4 + 0.6 * Math.abs(Math.sin(T * 1.3 + ph)))})`; ctx.beginPath(); ctx.arc(x, y, sz, 0, TAU); ctx.fill(); }
  ctx.restore();
}
function jWater(x0, y0, w, h, T, o = {}) {
  ctx.save(); ctx.beginPath(); ctx.rect(x0, y0, w, h); ctx.clip();
  const g = ctx.createLinearGradient(0, y0, 0, y0 + h); g.addColorStop(0, o.c0 || '#9AD8D0'); g.addColorStop(1, o.c1 || '#2F8A94'); ctx.fillStyle = g; ctx.fillRect(x0, y0, w, h);
  const sg = ctx.createLinearGradient(0, y0, 0, y0 + h * 0.5); sg.addColorStop(0, 'rgba(255,250,215,.5)'); sg.addColorStop(1, 'rgba(255,250,215,0)'); ctx.fillStyle = sg; ctx.fillRect(x0, y0, w, h * 0.5);
  const r = rng(o.seed || 12); ctx.lineCap = 'round'; const fl = o.flow || 0;
  for (let i = 0; i < (o.rip || 46); i++) {
    const u = Math.pow(r(), 1.3), yy = y0 + 8 + u * (h - 16), L = 40 + u * 110, ph = r() * TAU, a = 0.22 + 0.4 * (0.5 + 0.5 * Math.sin(T * 1.6 + ph));
    const xx = x0 + mod(r() * w + T * fl * (0.5 + u), w + L) - L * 0.5 + Math.sin(T * 0.8 + ph) * (fl ? 3 : 14);
    ctx.strokeStyle = `rgba(255,255,255,${a * (0.5 + u * 0.5)})`; ctx.lineWidth = 2 + u * 4; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.quadraticCurveTo(xx + L / 2, yy - 4 - u * 4, xx + L, yy); ctx.stroke();
  }
  ctx.restore();
}
function jSparkle(x, y, T, ph = 0, s = 1) { const k = Math.max(0, Math.sin(T * 3 + ph)); if (k < 0.2) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(14, 0); ctx.moveTo(0, -14); ctx.lineTo(0, 14); ctx.stroke(); ctx.restore(); }

// ── 하늘 ──
const JSKY = {
  valley: [['#86BCE6', '#F1E3C2', '#FFD9A6'], ['#3C4A8A', '#E88F86', '#FFC98E']],
  fern: [['#B3DEC6', '#E0F1BE', '#F8F7D0'], ['#3D4A86', '#E48D7C', '#FFCB90']],
  pond: [['#9ED8E6', '#D9F0D2', '#F7F6D6'], ['#3C4D8C', '#E8957F', '#FFD093']],
  cycad: [['#86CDEA', '#CBEAD9', '#FBECBA'], ['#3A4A88', '#EA9484', '#FFC98C']],
  stream: [['#96D4EC', '#D3EFDD', '#F8F1CA'], ['#3C4B89', '#EB9283', '#FFC98C']],
  mud: [['#C4C3B2', '#E4D8B8', '#F2E4C0'], ['#4A4A80', '#D98E88', '#F6BE90']],
  conifer: [['#E4EFB6', '#CFE3A0', '#B0D088'], ['#4B4F82', '#D98F7E', '#F5BC88']],
  canyon: [['#92CFEA', '#F3E4C2', '#F9DAAA'], ['#3E4A86', '#E9907E', '#FFC48A']],
  canopy: [['#84CDEC', '#CDECDD', '#F8F3CC'], ['#3A4A88', '#EA9486', '#FFC98C']],
};
const JNIGHT = ['#0A1030', '#1B2A66', '#3A4C94'];
function jSky(kind, T, hz, camX, o = {}) {
  const d = dusk(T), n = night(T), S = JSKY[kind] || JSKY.fern;
  const c = S[0].map((c0, i) => mixh(mixh(c0, S[1][i], d), JNIGHT[i], n));
  const g = ctx.createLinearGradient(0, 0, 0, hz + 40); g.addColorStop(0, c[0]); g.addColorStop(0.55, c[1]); g.addColorStop(1, c[2]);
  ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, hz + 60 + H);
  if (n > 0.1) { const r = rng(77); for (let i = 0; i < 160; i++) { const x = r() * (W + 40) - 20, y = Math.pow(r(), 0.85) * (hz - 40) + 8, sz = 1.2 + r() * 2.6, tw = 0.55 + 0.45 * Math.sin(T * (1 + r() * 3) + i * 1.7); ctx.fillStyle = `rgba(255,248,225,${(0.3 + 0.7 * r()) * tw * clamp(n * 1.2)})`; ctx.beginPath(); ctx.arc(x, y, sz, 0, TAU); ctx.fill(); } }
  if (o.moon && n > 0.1) { const m = o.moon; ell(m.x, m.y, m.r, m.r); ctx.fillStyle = '#F6F2DA'; ctx.fill(); const mg = ctx.createRadialGradient(m.x, m.y, m.r * 0.9, m.x, m.y, m.r * 3.2); mg.addColorStop(0, 'rgba(215,228,255,.5)'); mg.addColorStop(1, 'rgba(215,228,255,0)'); ctx.fillStyle = mg; ctx.fillRect(m.x - m.r * 3.3, m.y - m.r * 3.3, m.r * 6.6, m.r * 6.6); }
  if (o.sun !== false && n < 0.5) {
    const sx = (o.sunX || lerp(W * 0.74, W * 0.3, d)) - camX * 0.02, sy = o.sunY || lerp(hz - 340, hz - 50, d);
    const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, lerp(260, 520, d)); sg.addColorStop(0, d > 0.3 ? 'rgba(255,230,170,.95)' : 'rgba(255,255,235,.85)'); sg.addColorStop(0.25, d > 0.3 ? 'rgba(255,190,130,.55)' : 'rgba(255,250,210,.35)'); sg.addColorStop(1, 'rgba(255,200,150,0)');
    ctx.save(); ctx.globalAlpha = 1 - n * 2; ctx.fillStyle = sg; ctx.fillRect(-W, -H, 3 * W, hz + 60 + H); ell(sx, sy, lerp(36, 62, d), lerp(36, 62, d)); ctx.fillStyle = d > 0.3 ? '#FFF1C8' : '#FFFFFF'; ctx.fill(); ctx.restore();
  }
  if (o.clouds !== false && BGL.cloud) { ctx.save(); ctx.globalAlpha = lerp(0.55, 0.85, d) * (1 - n * 0.8); const cx = mod(-camX * 0.05 + T * 6, 2800); ctx.drawImage(BGL.cloud, cx - 2800, hz - 600); ctx.drawImage(BGL.cloud, cx, hz - 600); ctx.drawImage(BGL.cloud, cx + 2800, hz - 600); ctx.restore(); }
}
function jDuskTint(T, hz) { // 석양 보정(월드): 산/땅 위에 따뜻한 보라-주황
  const d = dusk(T); if (d < 0.02) return;
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = d * 0.55; const g = ctx.createLinearGradient(0, hz - 500, 0, H); g.addColorStop(0, '#9A86C4'); g.addColorStop(0.45, '#F6B089'); g.addColorStop(1, '#E9A89A'); ctx.fillStyle = g; ctx.fillRect(-W, hz - 520, 3 * W, H + 600); ctx.restore();
}
function jNightGrade(a = 1) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = '#A9B8EE'; ctx.fillRect(0, 0, W, H); ctx.restore(); }

// ═════════ 장소(스테이지) ═════════
const STAGE = {}, FORE = {};

// 1) 안개 계곡 — 화산·능선·강, 하루가 높은 절벽 위에서 내려다본다
STAGE.valley = (T, hz, camX, o) => {
  jTile(jHills('v_far', 2800, 560, 4.4, 520, 330, '#B6C8E0', '#E6DFD6'), camX, 0.03, hz - 560 + 40);
  // 화산 + 연기
  const vx = 820 - camX * 0.04; ctx.save(); ctx.beginPath(); ctx.moveTo(vx - 360, hz - 20); ctx.lineTo(vx - 70, hz - 330); ctx.lineTo(vx - 40, hz - 346); ctx.lineTo(vx + 40, hz - 346); ctx.lineTo(vx + 80, hz - 326); ctx.lineTo(vx + 400, hz - 20); ctx.closePath();
  const vg = ctx.createLinearGradient(0, hz - 350, 0, hz); vg.addColorStop(0, '#9A8FB0'); vg.addColorStop(1, '#C7C0CF'); ctx.fillStyle = vg; ctx.fill(); ctx.restore();
  for (let i = 0; i < 7; i++) { const u = (T * 0.12 + i / 7) % 1, px = vx + u * 140 + Math.sin(u * 5 + i) * 24, py = hz - 350 - u * 420, rr = 34 + u * 70; ctx.fillStyle = `rgba(120,108,118,${0.55 * (1 - u)})`; ell(px, py, rr, rr * 0.8); ctx.fill(); }
  jTile(jHills('v_mid', 2800, 480, 8.1, 440, 210, '#8FB9A4', '#C5DCC0', { trees: 26, treeCol: '#7FAD98' }), camX, 0.09, hz - 480 + 40);
  jMist(T, hz - 260, 300, 0.55, 14);
  jTile(jHills('v_near', 2800, 420, 12.7, 380, 150, '#5E9B6A', '#9CC584', { trees: 30, treeCol: '#4F8E5E' }), camX, 0.18, hz - 420 + 70);
  // 강 (먼 계곡 바닥의 빛)
  ctx.save(); ctx.globalAlpha = 0.85; const rg = ctx.createLinearGradient(0, hz - 20, 0, hz + 100); rg.addColorStop(0, '#CFE9EC'); rg.addColorStop(1, '#7FC0CC'); ctx.fillStyle = rg; ctx.beginPath(); ctx.moveTo(-W, hz + 40); ctx.bezierCurveTo(200, hz - 10, 500, hz + 80, 800, hz + 10); ctx.bezierCurveTo(1000, hz - 30, 1400, hz + 30, 2 * W, hz + 10); ctx.lineTo(2 * W, hz + 110); ctx.lineTo(-W, hz + 110); ctx.closePath(); ctx.fill(); ctx.restore();
  jGroundDraw('v_gr', T, hz + 70, camX, '#8FBF68', '#4C8944', { seed: 17, items: ['tuft', 'pebble', 'leaf'], n: 420 });
  jHaze(hz + 70, '#F6EFD2', 0.75, 150);
  for (const [x, s, ph] of [[120, 1.0, 0], [980, 0.9, 2]]) jFernClump(x - camX * 0.5, hz + 150, s, T, ph);
  ptero(lerp(1180, -160, mod(T / 22, 1)), 480 + Math.sin(T * 0.8) * 16, 1.0, T);
  ptero(lerp(1500, -100, mod(T / 31 + 0.4, 1)), 640 + Math.sin(T * 0.6) * 12, 0.62, T + 1);
};
FORE.valley = (T, camX) => { jFrond(-30, 1900, 520, -Math.PI / 2 + 0.55, 0.9, T, 1, { col: '#3F9A52', ol: '#17492A', lw: 14, ll: 0.2, n: 12 }); jFrond(1110, 1900, 520, -Math.PI / 2 - 0.55, -0.9, T, 3, { col: '#3F9A52', ol: '#17492A', lw: 14, ll: 0.2, n: 12 }); };

// 2) 고사리 숲 — 키 큰 나무고사리, 빛줄기, 이끼 낀 땅
STAGE.fern = (T, hz, camX, o) => {
  jTile(jHills('f_far', 2800, 520, 3.7, 500, 280, '#A5CBB6', '#D3E9C6'), camX, 0.04, hz - 520 + 60);
  jTile(jTreeLayer('f_sil', 2800, 700, 640, 11, 28, [0.55, 1.0], ['#9CC4A6', '#8DB99B'], [0, 1, 1]), camX, 0.08, hz - 700 + 100);
  jMist(T, hz - 330, 330, 0.5, 16);
  jTile(jTreeLayer('f_mid', 2800, 800, 740, 23, 16, [0.85, 1.5], ['#6CAB72', '#5C9A66', '#74B27A'], [1, 1, 0]), camX, 0.18, hz - 800 + 170);
  jGroundDraw('f_gr', T, hz, camX, '#9AC46A', '#4A8A48', { seed: 3, items: ['tuft', 'leaf', 'pebble', 'tuft'], n: 520 });
  jHaze(hz, '#EEF5CC', 0.8, 160);
  for (const [x, hh, s, ph, lean] of [[90, 600, 0.9, 0, 30], [250, 420, 0.7, 2, -20], [960, 680, 1.0, 4, -26], [820, 380, 0.6, 5, 16]]) jTreeFern(x - camX * 0.32, hz + 70 + (s < 0.8 ? -10 : 40), hh, s, T, ph, { lean, fl: 210 });
  for (const [x, s, ph] of [[160, 1.0, 0], [520, 0.7, 1], [780, 0.85, 2], [1020, 1.1, 3]]) jFernClump(x - camX * 0.7, 1000 + s * 330, s, T, ph);
  jShafts(T, 0.9, camX); jMotes(T, 34, 5);
};
FORE.fern = (T, camX) => {
  jFrond(-40, 1330, 620, -0.15, 1.1, T, 1, { col: '#3FA254', ol: '#17492A', lw: 15, ll: 0.2, n: 13 }); jFrond(-30, 1560, 500, 0.05, 0.9, T, 2, { col: '#3FA254', ol: '#17492A', lw: 14, ll: 0.2, n: 12 });
  jFrond(1120, 1380, 620, Math.PI + 0.12, -1.1, T, 3, { col: '#3FA254', ol: '#17492A', lw: 15, ll: 0.2, n: 13 }); jFrond(1110, 1620, 500, Math.PI - 0.05, -0.9, T, 4, { col: '#3FA254', ol: '#17492A', lw: 14, ll: 0.2, n: 12 });
};

// 3) 연못가 — 잔잔한 물, 속새 숲, 진흙 둑
STAGE.pond = (T, hz, camX, o) => {
  jTile(jHills('p_far', 2800, 520, 6.3, 490, 250, '#9FC8C0', '#D4EBD0'), camX, 0.04, hz - 520 + 56);
  jTile(jTreeLayer('p_sil', 2800, 680, 620, 31, 24, [0.55, 0.95], ['#93BEA8', '#86B49C'], [0, 1, 2]), camX, 0.08, hz - 680 + 90);
  jMist(T, hz - 280, 300, 0.45, 12);
  const by = o.bankY || 1190;
  jWater(-W, hz + 4, 3 * W, by - hz + 40, T, { c0: '#A6DDD3', c1: '#3B8F96', rip: 54, seed: 31 });
  // 먼 기슭
  ctx.save(); ctx.fillStyle = '#6FA477'; ctx.beginPath(); ctx.moveTo(-W, hz + 6); for (let x = -W; x <= 2 * W; x += 40) ctx.lineTo(x, hz - 4 - 14 * Math.abs(Math.sin(x * 0.011 + 1) )); ctx.lineTo(2 * W, hz + 30); ctx.lineTo(-W, hz + 30); ctx.closePath(); ctx.fill(); ctx.restore();
  for (const [x, hh, s, ph] of [[60, 280, 0.9, 0], [180, 230, 0.7, 1], [880, 300, 1.0, 2], [1010, 250, 0.8, 3], [560, 180, 0.55, 4]]) jHorsetail(x - camX * 0.14, hz + 30, hh, s, T, ph, { n: 3 });
  // 물에 비친 하이라이트
  for (let i = 0; i < 6; i++) jSparkle(120 + i * 170 + Math.sin(i * 7) * 30, hz + 80 + (i % 3) * 60, T, i * 1.7);
  // 둑 (진흙) — 유기적 경계
  ctx.save(); ctx.beginPath(); ctx.moveTo(-W, 2 * H); ctx.lineTo(-W, by + 20); ctx.bezierCurveTo(-200, by - 20, 150, by + 36, 420, by + 6); ctx.bezierCurveTo(640, by - 24, 860, by + 30, 1120, by - 6); ctx.bezierCurveTo(1300, by - 24, 1600, by + 14, 2 * W, by + 6); ctx.lineTo(2 * W, 2 * H); ctx.closePath();
  ctx.strokeStyle = 'rgba(70,52,30,.55)'; ctx.lineWidth = 26; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 7; ctx.translate(0, -14); ctx.stroke(); ctx.translate(0, 14);
  ctx.clip(); jGroundDraw('p_gr', T, by - 30, camX, '#A99A62', '#6E7A45', { seed: 8, items: ['pebble', 'tuft', 'leaf', 'puddle'], n: 380, dark: 'rgba(60,40,20,.12)' }); ctx.restore();
  for (const [x, s, ph] of [[110, 1.0, 0], [1000, 1.1, 1]]) jFernClump(x - camX * 0.6, 1520, s, T, ph);
};
FORE.pond = (T, camX) => { jHorsetail(40, 1990, 520, 1.5, T, 2, { n: 3 }); jHorsetail(1050, 1990, 560, 1.6, T, 5, { n: 3 }); };

// 4) 소철 숲 — 햇볕 가득, 술통 줄기와 주황 열매
STAGE.cycad = (T, hz, camX, o) => {
  jTile(jHills('c_far', 2800, 520, 14.2, 490, 240, '#BDD0A4', '#E8E4B8'), camX, 0.04, hz - 520 + 56);
  jTile(jTreeLayer('c_sil', 2800, 700, 640, 41, 30, [0.6, 1.0], ['#A9C48C', '#9DBB82'], [2, 0, 2]), camX, 0.08, hz - 700 + 100);
  jMist(T, hz - 240, 280, 0.35, 10);
  jTile(jTreeLayer('c_mid', 2800, 800, 740, 53, 14, [0.9, 1.5], ['#7DAA5E', '#6E9E56'], [2, 2, 0]), camX, 0.18, hz - 800 + 170);
  jGroundDraw('c_gr', T, hz, camX, '#D3C97E', '#8C9B50', { seed: 22, items: ['pebble', 'tuft', 'sand', 'leaf'], n: 520, light: 'rgba(255,245,190,.14)' });
  jHaze(hz, '#FBF0C0', 0.7, 150);
  for (const [x, hh, s, ph, cone] of [[110, 230, 1.05, 0, true], [350, 150, 0.7, 1, false], [940, 270, 1.15, 2, true], [740, 160, 0.72, 3, false]]) jCycad(x - camX * 0.3, hz + 80 + (s < 0.8 ? -20 : 70), hh, s, T, ph, { cone });
  for (const [x, w, hh, sd] of [[520, 90, 1, 5], [1090, 60, 1, 9]]) jRock(x - camX * 0.5, hz + 120 + w, w * 1.4, w, sd, { moss: true });
  for (const [x, s, ph] of [[220, 0.8, 0], [640, 0.9, 1], [1020, 0.75, 2]]) jFernClump(x - camX * 0.7, 1380 + s * 160, s, T, ph, { col: '#6DAF52' });
  jShafts(T, 0.35, camX);
};
FORE.cycad = (T, camX) => { jFrond(-40, 1700, 560, -0.5, 1.0, T, 1, { col: '#2F8A4B', ol: '#124A29', lw: 15, ll: 0.13, n: 15 }); jFrond(1120, 1700, 560, Math.PI + 0.5, -1.0, T, 2, { col: '#2F8A4B', ol: '#124A29', lw: 15, ll: 0.13, n: 15 }); };

// 5) 얕은 개울 — 자갈 바닥, 맑은 물, 양쪽 둑
STAGE.stream = (T, hz, camX, o) => {
  const wy0 = o.waterY || 1340, wy1 = o.waterY1 || 1680;
  jTile(jHills('s_far', 2800, 520, 19.1, 490, 250, '#A8D0B8', '#D7ECC8'), camX, 0.04, hz - 520 + 56);
  jTile(jTreeLayer('s_sil', 2800, 700, 640, 61, 26, [0.55, 1.0], ['#9CC8A6', '#8DBE9C'], [0, 1, 2]), camX, 0.08, hz - 700 + 100);
  jMist(T, hz - 260, 280, 0.4, 12);
  jTile(jTreeLayer('s_mid', 2800, 800, 740, 67, 14, [0.85, 1.4], ['#6FAE72', '#5E9F66'], [1, 2, 0]), camX, 0.18, hz - 800 + 170);
  jGroundDraw('s_gr', T, hz, camX, '#A3CB6E', '#5B9A4C', { seed: 29, items: ['tuft', 'pebble', 'leaf', 'tuft'], n: 520 });
  jHaze(hz, '#F1F6D0', 0.75, 150);
  for (const [x, hh, s, ph, lean] of [[70, 480, 0.85, 0, 24], [960, 520, 0.95, 3, -22]]) jTreeFern(x - camX * 0.3, hz + 90, hh, s, T, ph, { lean, fl: 200 });
  for (const [x, s, ph] of [[200, 0.9, 0], [820, 1.0, 1], [560, 0.7, 2]]) jFernClump(x - camX * 0.6, 1150 + s * 40, s, T, ph);
  // 개울
  ctx.save(); ctx.beginPath(); ctx.moveTo(-W, wy1); ctx.bezierCurveTo(-200, wy1 + 20, 300, wy1 - 24, 560, wy1 + 4); ctx.bezierCurveTo(800, wy1 + 28, 1000, wy1 - 18, 2 * W, wy1 + 6); ctx.lineTo(2 * W, wy0 + 4); ctx.bezierCurveTo(1300, wy0 - 22, 900, wy0 + 20, 560, wy0 - 6); ctx.bezierCurveTo(300, wy0 - 26, -200, wy0 + 16, -W, wy0); ctx.closePath();
  ctx.strokeStyle = 'rgba(60,70,40,.45)'; ctx.lineWidth = 24; ctx.stroke(); ctx.clip();
  jWater(-W, wy0 - 30, 3 * W, wy1 - wy0 + 60, T, { c0: '#8ED4D4', c1: '#2E8FA0', rip: 70, seed: 41, flow: 60 });
  // 바닥 자갈 비침
  const r = rng(44); for (let i = 0; i < 34; i++) { const x = r() * 1400 - 150, y = wy0 + 30 + r() * (wy1 - wy0 - 60), s = 14 + r() * 26; ell(x, y, s, s * 0.5); ctx.fillStyle = `rgba(${150 + r() * 60 | 0},${140 + r() * 50 | 0},${110 + r() * 40 | 0},.45)`; ctx.fill(); }
  ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-W, wy0 + 10); ctx.bezierCurveTo(-200, wy0 + 16, 300, wy0 - 12, 560, wy0 + 2); ctx.bezierCurveTo(800, wy0 + 16, 1000, wy0 - 6, 2 * W, wy0 + 6); ctx.stroke(); ctx.restore();
  // 아래 둑 자갈
  ctx.save(); ctx.beginPath(); ctx.rect(-W, wy1 + 20, 3 * W, H); ctx.clip(); jGroundDraw('s_bk', T, wy1 + 20, camX, '#CFC59C', '#9A9068', { seed: 35, items: ['pebble', 'pebble', 'sand', 'tuft'], n: 380, dark: 'rgba(70,60,40,.1)' }); ctx.restore();
  jRock(130, wy1 + 70, 210, 90, 3, { c0: '#B3AE9C' }); jRock(980, wy1 + 90, 180, 74, 6, { c0: '#B3AE9C' });
};
FORE.stream = (T, camX) => { jFrond(-30, 1900, 460, -Math.PI / 2 + 0.7, 0.9, T, 1, { col: '#3FA254', ol: '#17492A', lw: 14, ll: 0.2, n: 12 }); jFrond(1110, 1900, 460, -Math.PI / 2 - 0.7, -0.9, T, 3, { col: '#3FA254', ol: '#17492A', lw: 14, ll: 0.2, n: 12 }); };
// 개울 물 앞쪽 오버레이(발목 잠김): 캐릭터 뒤에 그린다
function jWaterOver(T, y0, y1, a = 0.55) {
  ctx.save(); const g = ctx.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(150,215,220,${a})`); g.addColorStop(1, `rgba(60,150,170,${a * 0.8})`); ctx.fillStyle = g; ctx.fillRect(-W, y0, 3 * W, y1 - y0);
  ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); for (let x = -40; x <= W + 40; x += 20) { const yy = y0 + Math.sin(x * 0.03 + T * 3) * 5; x === -40 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.restore();
}

// 6) 진흙 평지 — 흐린 하늘, 젖은 진흙, 웅덩이, 멀리 화산
STAGE.mud = (T, hz, camX, o) => {
  jTile(jHills('m_far', 2800, 520, 23.3, 500, 200, '#B7B1A6', '#DCD1B8'), camX, 0.03, hz - 520 + 56);
  const vx = 260 - camX * 0.04; ctx.save(); ctx.beginPath(); ctx.moveTo(vx - 330, hz - 14); ctx.lineTo(vx - 60, hz - 260); ctx.lineTo(vx + 60, hz - 260); ctx.lineTo(vx + 340, hz - 14); ctx.closePath(); ctx.fillStyle = '#A59DA6'; ctx.fill(); ctx.restore();
  for (let i = 0; i < 6; i++) { const u = (T * 0.1 + i / 6) % 1; ctx.fillStyle = `rgba(110,100,108,${0.5 * (1 - u)})`; ell(vx + u * 90, hz - 270 - u * 360, 30 + u * 60, 24 + u * 46); ctx.fill(); }
  jTile(jTreeLayer('m_sil', 2800, 680, 620, 71, 18, [0.5, 0.85], ['#A4A592', '#9A9C8A'], [0, 2, 0]), camX, 0.08, hz - 680 + 90);
  jMist(T, hz - 200, 260, 0.5, 8);
  jGroundDraw('m_gr', T, hz, camX, '#A88460', '#6E5238', { seed: 12, items: ['puddle', 'crack', 'pebble', 'puddle', 'crack'], n: 520, dark: 'rgba(40,25,12,.14)', light: 'rgba(255,230,190,.10)' });
  jHaze(hz, '#E7DABD', 0.7, 130);
  for (const [x, hh, s, ph] of [[100, 250, 0.95, 0], [980, 230, 0.9, 2]]) jHorsetail(x - camX * 0.3, hz + 60, hh, s, T, ph, { n: 3 });
  // 큰 웅덩이(하늘 반사)
  for (const [x, y, rx, ry] of [[250, 1160, 220, 34], [820, 1250, 280, 42], [560, 1560, 330, 50], [140, 1700, 220, 38]]) { ell(x - camX * 0.1, y, rx, ry); const g = ctx.createLinearGradient(0, y - ry, 0, y + ry); g.addColorStop(0, '#E4E3DA'); g.addColorStop(1, '#B5B7AE'); fs(g, 5, 'rgba(70,48,28,.55)'); ell(x - camX * 0.1 - rx * 0.2, y - ry * 0.25, rx * 0.5, ry * 0.25); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fill(); const rr = (T * 0.5 + x * 0.01) % 1; ctx.strokeStyle = `rgba(255,255,255,${0.5 * (1 - rr)})`; ctx.lineWidth = 3; ell(x - camX * 0.1 + 40, y, rx * 0.3 * rr, ry * 0.3 * rr); ctx.stroke(); }
};
FORE.mud = (T, camX) => { jHorsetail(30, 1990, 460, 1.4, T, 1, { n: 3 }); jHorsetail(1060, 1990, 420, 1.3, T, 4, { n: 3 }); };

// 7) 침엽수 숲 — 하늘 대신 거대한 줄기들, 빛줄기, 솔잎 바닥
STAGE.conifer = (T, hz, camX, o) => {
  const d = dusk(T);
  const bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, mixh('#F3F6C8', '#6A5A88', d)); bg.addColorStop(0.5, mixh('#C6DC96', '#C9876F', d)); bg.addColorStop(1, mixh('#7DA85A', '#6E5A5A', d)); ctx.fillStyle = bg; ctx.fillRect(-W, -H, 3 * W, 3 * H);
  jTile(jLayer('k_far', 2800, 1500, (w, h) => { const r = rng(81); for (let i = 0; i < 20; i++) { const x = r() * w, ww = 40 + r() * 40; ctx.globalAlpha = 0.5; for (const dx of [0, -w, w]) jConifTrunk(x + dx, ww, 0, 1500, { c0: '#B7CA94', c1: '#A5BC82', c2: '#92AB72' }); } ctx.globalAlpha = 1; }), camX, 0.06, hz - 1300 + 100);
  jMist(T, hz - 360, 420, 0.55, 9);
  jTile(jLayer('k_mid', 2800, 1500, (w, h) => { const r = rng(83); for (let i = 0; i < 11; i++) { const x = r() * w, ww = 80 + r() * 60; for (const dx of [0, -w, w]) jConifTrunk(x + dx, ww, 0, 1500, { c0: '#9C9A6A', c1: '#7B7B50', c2: '#566040' }); } }), camX, 0.14, hz - 1300 + 120);
  jGroundDraw('k_gr', T, hz + 60, camX, '#97B565', '#4E7239', { seed: 43, items: ['needle', 'needle', 'leaf', 'tuft', 'pebble'], n: 620, dark: 'rgba(30,45,15,.14)' });
  jHaze(hz + 60, '#E3EDB2', 0.8, 170);
  for (const [x, w] of [[-10, 330], [1070, 300]]) { jConifTrunk(x - camX * 0.4, w, -200, 1560, { ol: 8, olc: '#2A1F14' }); }
  jTile(jLayer('k_brush', 2800, 300, (w, h) => { const r = rng(88); for (let i = 0; i < 22; i++) jFernClump2(r() * w, 280, 0.4 + r() * 0.5, r() * 9); }), camX, 0.55, hz + 20);
  jShafts(T, 1.1, camX, 560, '255,244,180'); jMotes(T, 46, 12, '255,250,200', 0.8);
};
function jFernClump2(x, base, s, ph) { // 정적 (사전 렌더용)
  ctx.save(); ctx.translate(x, base); ctx.scale(s, s);
  for (let k = 0; k < 7; k++) { const u = k - 3; jFrond(0, 0, 150 + (k % 2) * 40 - Math.abs(u) * 6, -Math.PI / 2 + u * 0.42, u * 0.32, null, ph + k, { col: '#4E9A55', ol: '#1F5A30', lw: 7, ll: 0.22, n: 10 }); }
  ctx.restore();
}
FORE.conifer = (T, camX) => { jFrond(-30, 1560, 560, -0.3, 1.0, T, 1, { col: '#3C9A50', ol: '#17492A', lw: 15, ll: 0.2, n: 13 }); jFrond(1120, 1620, 560, Math.PI + 0.3, -1.0, T, 3, { col: '#3C9A50', ol: '#17492A', lw: 15, ll: 0.2, n: 13 }); };

// 8) 절벽 협곡 — 적갈색 지층 벽, 메마른 강바닥
STAGE.canyon = (T, hz, camX, o) => {
  jTile(jHills('y_far', 2800, 520, 29.9, 470, 230, '#D2B79A', '#EBDDBE'), camX, 0.03, hz - 520 + 56);
  const wall = (key, seed, base, amp, par, cols, topY) => jTile(jLayer(key, 2800, 900, (w, h) => {
    const f = ridgeFn(seed, base, amp, w), pts = []; for (let x = 0; x <= w + 6; x += 6) pts.push([x, f(x)]);
    ctx.beginPath(); ctx.moveTo(0, h); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(w, h); ctx.closePath(); const g = ctx.createLinearGradient(0, base - amp, 0, h); cols.forEach((c, i) => g.addColorStop(i / (cols.length - 1), c)); ctx.fillStyle = g; ctx.fill();
    ctx.save(); ctx.clip(); const r = rng(seed * 7); for (let i = 0; i < 26; i++) { const yy = base - amp + i * (amp + 120) / 26; ctx.fillStyle = i % 3 === 0 ? 'rgba(120,50,30,.16)' : i % 3 === 1 ? 'rgba(255,230,180,.12)' : 'rgba(70,30,20,.10)'; ctx.fillRect(0, yy + r() * 8, w, 6 + r() * 20); } ctx.restore();
  }), camX, par, topY);
  wall('y_w1', 33.3, 560, 330, 0.07, ['#D9A67C', '#C28560', '#9E5E44'], hz - 900 + 70);
  jMist(T, hz - 200, 240, 0.4, 7);
  wall('y_w2', 37.7, 470, 260, 0.16, ['#C27C5A', '#A15C42', '#7C4332'], hz - 900 + 200);
  jGroundDraw('y_gr', T, hz + 110, camX, '#DFC08F', '#B3895E', { seed: 55, items: ['pebble', 'sand', 'crack', 'pebble'], n: 520, dark: 'rgba(90,50,25,.12)', light: 'rgba(255,240,200,.14)' });
  jHaze(hz + 110, '#F4DDB4', 0.7, 150);
  for (const [x, hh, s, ph] of [[90, 230, 0.9, 0], [990, 260, 1.0, 2]]) jHorsetail(x - camX * 0.3, hz + 180, hh, s, T, ph, { n: 3 });
  jCycad(930 - camX * 0.3, hz + 200, 150, 0.75, T, 1, {});
  jRock(300 - camX * 0.5, hz + 270, 240, 110, 4, { c0: '#C99A78', c1: '#8E5E46' }); jRock(1010 - camX * 0.5, hz + 330, 180, 84, 8, { c0: '#C99A78', c1: '#8E5E46' });
  for (let i = 0; i < 12; i++) { const u = (T * 0.05 + i / 12) % 1; ctx.fillStyle = 'rgba(255,230,190,.3)'; ell(mod(i * 190 + T * 30, W + 200) - 100, 1200 + (i % 5) * 70, 30 + u * 20, 6); ctx.fill(); }
};
FORE.canyon = (T, camX) => { jRock(-40, 1960, 420, 300, 12, { c0: '#B98664', c1: '#7A4A38', lw: 8 }); jRock(1100, 1990, 380, 260, 15, { c0: '#B98664', c1: '#7A4A38', lw: 8 }); };

// 9) 나무 위 — 굵은 가지 위, 발 아래로 숲 지붕과 계곡
STAGE.canopy = (T, hz, camX, o) => {
  const hz2 = o.hz || 720, by = o.branchY || 1450;
  jTile(jHills('n_far', 2800, 520, 4.9, 490, 260, '#A9C4DD', '#DDE6D6'), camX, 0.03, hz2 - 520 + 56);
  jTile(jHills('n_mid', 2800, 480, 9.9, 440, 190, '#86B79A', '#BCD9B0', { trees: 30, treeCol: '#77AB8E' }), camX, 0.08, hz2 - 480 + 90);
  jMist(T, hz2 - 160, 260, 0.5, 10);
  // 숲 지붕 (둥근 수관들)
  { const fg = ctx.createLinearGradient(0, hz2 + 40, 0, H); fg.addColorStop(0, '#6DB866'); fg.addColorStop(1, '#245E3E'); ctx.fillStyle = fg; ctx.fillRect(-W, hz2 + 40, 3 * W, 2 * H); }
  jTile(jLayer('n_crown', 2800, 900, (w, h) => { const r = rng(91); for (let i = 0; i < 70; i++) { const x = r() * w, y = 120 + r() * 700, rr = 70 + r() * 90; for (const dx of [0, -w, w]) { const g = ctx.createRadialGradient(x + dx - rr * 0.2, y - rr * 0.3, 8, x + dx, y, rr); const k = y / h; g.addColorStop(0, mixh('#9CD27A', '#4FA060', k)); g.addColorStop(1, mixh('#5FAE62', '#2E7A48', k)); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x + dx, y, rr, 0, TAU); ctx.fill(); ctx.strokeStyle = 'rgba(20,70,40,.35)'; ctx.lineWidth = 4; ctx.stroke(); } } }), camX, 0.22, hz2 + 40);
  jHaze(hz2 + 90, '#EAF3C8', 0.55, 160);
  for (const [x, hh, s, ph, lean] of [[200, 160, 0.75, 0, 8], [760, 190, 0.85, 2, -10]]) jTreeFern(x - camX * 0.3, 1180 + s * 40, hh, s, T, ph, { lean, fl: 190 });
  // 큰 줄기 (왼쪽) + 굵은 가지
  jConifTrunk(40 - camX * 0.1, 260, -100, 2100, { ol: 9, olc: '#2A1F14' });
  ctx.save(); ctx.beginPath(); ctx.moveTo(130, by - 70); ctx.bezierCurveTo(400, by - 78, 760, by - 52, 1180, by - 80); ctx.lineTo(1180, by + 62); ctx.bezierCurveTo(760, by + 66, 400, by + 76, 130, by + 100); ctx.closePath();
  const bg = ctx.createLinearGradient(0, by - 80, 0, by + 100); bg.addColorStop(0, '#9C7C58'); bg.addColorStop(0.55, '#7A5C40'); bg.addColorStop(1, '#4D3A28'); fs(bg, 8, '#2A1F14');
  ctx.clip(); ctx.strokeStyle = 'rgba(40,28,16,.38)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.moveTo(150, by - 50 + i * 16); ctx.bezierCurveTo(500, by - 52 + i * 15, 800, by - 38 + i * 14, 1180, by - 62 + i * 15); ctx.stroke(); } ctx.restore();
  jFrond(300, by - 70, 220, -0.9, 0.5, T, 1, { col: '#3F9A52', ol: '#17492A', lw: 9, ll: 0.2, n: 9 }); jFrond(980, by - 66, 240, -Math.PI + 0.9, -0.5, T, 2, { col: '#3F9A52', ol: '#17492A', lw: 9, ll: 0.2, n: 9 });
  jShafts(T, 0.5, camX, 640);
};
FORE.canopy = (T, camX) => { jFrond(1130, 160, 560, Math.PI * 0.62, -0.7, T, 1, { col: '#3FA254', ol: '#17492A', lw: 15, ll: 0.2, n: 13 }); jFrond(-20, 220, 480, 0.35, 0.7, T, 4, { col: '#3FA254', ol: '#17492A', lw: 15, ll: 0.2, n: 13 }); };

// ── 공개 API ──
function jStage(kind, T, camX = 300, o = {}) {
  const hz = o.hz || (kind === 'canopy' ? 720 : JHZ);
  if (kind !== 'conifer') jSky(kind, T, hz, camX, o);
  STAGE[kind](T, hz, camX, o);
  jDuskTint(T, hz);
  const n = night(T); if (n > 0.02) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = n * 0.75; ctx.fillStyle = '#7C8CD0'; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); }
}
function jFore(kind, T, camX = 300) { if (FORE[kind]) FORE[kind](T, camX); }
// 쥬라기 에피소드 공통 초기화: 구두 복구 + 시즌 2 복장
if (typeof HF !== 'undefined') { HF.shoeR = true; HF.wrapR = false; }
const JH = { hat: 1, cuff: 1, cup: 'none', vest: 0 }; // 하루 시즌 2 기본 옵션
function jh(x, feet, s, o) { hh(x, feet, s, Object.assign({}, JH, o)); }
function jch(x, feet, s, sy, o) { chh(x, feet, s, sy, Object.assign({}, JH, o)); }
