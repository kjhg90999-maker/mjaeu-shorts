'use strict';
// ───────── 시즌 4 · 사막 공통: 배경 · 소품 · HUD ─────────
const DHZ = 880;
const _h2a = c => { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const _a2h = a => '#' + a.map(v => Math.round(clamp(v, 0, 255)).toString(16).padStart(2, '0')).join('');
const blH = (a, b, t) => { const A = _h2a(a), B = _h2a(b); t = clamp(t); return _a2h([0, 1, 2].map(i => A[i] + (B[i] - A[i]) * t)); };

// ── 하늘 · 해 · 달 ──
function dPal(o) {
  const n = o.night || 0, d = o.dusk || 0, s = o.storm || 0;
  const day = ['#4BB1EE', '#A3DAF4', '#FFF0C0'], du = ['#5A4A9C', '#EE8C60', '#FFD18C'], ni = ['#080D30', '#16235A', '#33427D'], st = ['#B78853', '#D2A268', '#E8C58E'];
  return day.map((c, i) => blH(blH(blH(c, du[i], d), st[i], s), ni[i], n));
}
function dSky(T, hz, o = {}) {
  const p = dPal(o), g = ctx.createLinearGradient(0, -H, 0, hz + 40);
  g.addColorStop(0, p[0]); g.addColorStop(0.5, p[1]); g.addColorStop(1, p[2]);
  ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, hz + H + 60);
  const n = o.night || 0, d = o.dusk || 0, s = o.storm || 0;
  if (n > 0.05) { // 별
    const r = rng(77); ctx.save(); for (let i = 0; i < 90; i++) { const x = r() * W * 1.2 - 60, y = r() * (hz - 40) - 200 * r(), tw = 0.5 + 0.5 * Math.sin(T * (1.5 + r() * 2) + i); ctx.globalAlpha = n * (0.35 + 0.65 * tw) * (y < hz - 120 ? 1 : 0.4); ell(x, y, 1.6 + r() * 2.2, 1.6 + r() * 2.2); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.restore();
    const mx = o.moonX == null ? 800 : o.moonX, my = o.moonY == null ? 420 : o.moonY;
    ctx.save(); ctx.globalAlpha = n; const hg = ctx.createRadialGradient(mx, my, 20, mx, my, 260); hg.addColorStop(0, 'rgba(255,248,214,.5)'); hg.addColorStop(1, 'rgba(255,248,214,0)'); ctx.fillStyle = hg; ctx.fillRect(mx - 270, my - 270, 540, 540);
    ell(mx, my, 62, 62); ctx.fillStyle = '#FFF6D6'; ctx.fill(); ctx.fillStyle = 'rgba(200,180,130,.45)'; for (const [dx, dy, rr] of [[-18, -14, 13], [16, 12, 17], [-8, 26, 8]]) { ell(mx + dx, my + dy, rr, rr); ctx.fill(); } ctx.restore();
  }
  if (o.sun !== false && n < 0.9) {
    const sx = o.sunX == null ? 760 : o.sunX, sy = o.sunY == null ? 560 : o.sunY, big = o.sunR || 1, a = (1 - n) * (1 - 0.6 * s);
    ctx.save(); ctx.globalAlpha = a;
    const hg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 520 * big); hg.addColorStop(0, `rgba(255,252,225,${0.95})`); hg.addColorStop(0.3, `rgba(255,236,170,${0.5})`); hg.addColorStop(1, 'rgba(255,230,160,0)'); ctx.fillStyle = hg; ctx.fillRect(sx - 540 * big, sy - 540 * big, 1080 * big, 1080 * big);
    ell(sx, sy, 66 * big, 66 * big); ctx.fillStyle = d > 0.5 ? '#FFB46A' : '#FFFDF0'; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.4)'; ctx.lineWidth = 5; ell(sx, sy, 130 * big, 130 * big); ctx.stroke(); ctx.restore();
  }
  if (!n && !s && o.clouds !== false) { // 얇은 구름
    ctx.save(); ctx.globalAlpha = 0.5 * (1 - d); ctx.fillStyle = '#FFFFFF'; for (const [cx, cy, w] of [[200, 330, 260], [820, 520, 200], [520, 220, 220]]) { const x = ((cx - (o.camX || 0) * 0.02 + T * 3) % 1500 + 1500) % 1500 - 200; ell(x, cy, w, 18); ctx.fill(); ell(x + w * 0.4, cy - 12, w * 0.5, 14); ctx.fill(); } ctx.restore();
  }
}
// ── 모래언덕 ──
function dDunes(hz, camX, seed, col, hi, amp, y0, par, wl, o = {}) {
  const off = camX * par, top = [];
  for (let x = -300; x <= W + 300; x += 22) { const u = x + off; top.push([x, hz + y0 - amp * (0.5 + 0.28 * Math.sin(u / wl + seed) + 0.17 * Math.sin(u / (wl * 0.43) + seed * 2.1) + 0.05 * Math.sin(u / (wl * 0.17) + seed * 3))]); }
  ctx.beginPath(); ctx.moveTo(-300, hz + y0 + 60); top.forEach(q => ctx.lineTo(q[0], q[1])); ctx.lineTo(W + 300, hz + y0 + 60); ctx.closePath();
  const g = ctx.createLinearGradient(0, hz + y0 - amp, 0, hz + y0 + 60); g.addColorStop(0, col); g.addColorStop(1, blH(col, o.deep || '#C58A45', 0.55)); ctx.fillStyle = g; ctx.fill();
  // 그늘진 비탈
  ctx.save(); ctx.beginPath(); ctx.moveTo(-300, hz + y0 + 60); top.forEach(q => ctx.lineTo(q[0], q[1])); ctx.lineTo(W + 300, hz + y0 + 60); ctx.closePath(); ctx.clip();
  ctx.fillStyle = o.shade || 'rgba(150,90,40,.18)'; for (let i = 1; i < top.length - 1; i++) { if (top[i][1] < top[i - 1][1] && top[i][1] <= top[i + 1][1]) { ctx.beginPath(); ctx.moveTo(top[i][0], top[i][1]); let j = i; while (j < top.length - 1 && top[j + 1][1] >= top[j][1] - 0.01 && j < i + 12) j++; ctx.lineTo(top[j][0] + 20, hz + y0 + 60); ctx.lineTo(top[i][0] - 4, hz + y0 + 60); ctx.closePath(); ctx.fill(); } }
  ctx.restore();
  ctx.beginPath(); top.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.strokeStyle = hi; ctx.lineWidth = 4; ctx.stroke();
}
function dMesa(hz, camX, seed, par, n, col, s0 = 1) { // 먼 바위산
  const r = rng(seed); for (let i = 0; i < n; i++) { const wx = r() * 2200, x = ((wx - camX * par) % 2200 + 2200) % 2200 - 400, w = (150 + r() * 160) * s0, h = (60 + r() * 90) * s0;
    ctx.beginPath(); ctx.moveTo(x - w * 0.6, hz + 10); ctx.lineTo(x - w * 0.46, hz - h * 0.8); ctx.lineTo(x - w * 0.36, hz - h); ctx.lineTo(x + w * 0.36, hz - h); ctx.lineTo(x + w * 0.5, hz - h * 0.7); ctx.lineTo(x + w * 0.62, hz + 10); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    ctx.fillStyle = 'rgba(120,60,40,.18)'; ctx.fillRect(x - w * 0.5, hz - h * 0.55, w, 8); ctx.fillRect(x - w * 0.54, hz - h * 0.25, w * 1.08, 7); }
}
function dGround(T, hz, camX, o = {}) {
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, o.far || '#F2D79B'); g.addColorStop(0.4, o.mid || '#EBC57C'); g.addColorStop(1, o.near || '#D9A25A'); ctx.fillStyle = g; ctx.fillRect(-W, hz, 3 * W, H - hz + 600);
  const r = rng(21); ctx.save(); ctx.lineCap = 'round';
  ctx.strokeStyle = o.rip || 'rgba(160,100,45,.30)'; ctx.lineWidth = 4;
  for (let i = 0; i < 15; i++) { const yy = hz + 40 + Math.pow(i / 15, 1.7) * (H - hz), amp = 8 + i * 4, off = (-camX * (0.1 + i * 0.06) + i * 140) % 380; for (let x = -380; x < W + 380; x += 380) { ctx.beginPath(); ctx.moveTo(x + off, yy); ctx.quadraticCurveTo(x + off + 95 * (1 + i * 0.1), yy - amp * 0.5, x + off + 210 * (1 + i * 0.12), yy); ctx.stroke(); } }
  ctx.strokeStyle = 'rgba(255,244,210,.55)'; ctx.lineWidth = 5; for (let i = 0; i < 10; i++) { const yy = hz + 70 + Math.pow(i / 10, 1.6) * (H - hz) + 12, off = (-camX * (0.12 + i * 0.07) + i * 190) % 420; for (let x = -420; x < W + 420; x += 420) { ctx.beginPath(); ctx.moveTo(x + off + 40, yy); ctx.quadraticCurveTo(x + off + 130, yy - 12 - i * 2, x + off + 230, yy); ctx.stroke(); } }
  for (let i = 0; i < 16; i++) { const wx = r() * 1800, x = ((wx - camX * 0.8) % 1800 + 1800) % 1800 - 300, y = hz + 120 + r() * (H - hz - 200), s = 5 + r() * 9; ell(x, y, s * 1.6, s); ctx.fillStyle = 'rgba(150,100,60,.55)'; ctx.fill(); ell(x - 2, y - 2, s * 1.2, s * 0.7); ctx.fillStyle = 'rgba(255,240,200,.45)'; ctx.fill(); }
  ctx.restore();
}
function dHeatBands(T, hz, a = 1, k = 1) { // 아지랑이
  ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.globalAlpha = a * (0.14 + 0.05 * (i % 2)); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7 - i * 0.6; const yy = hz - 20 + i * 30; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 30) { const yv = yy + Math.sin(x * 0.03 + T * 3 + i * 1.7) * 7 * k; x === -20 ? ctx.moveTo(x, yv) : ctx.lineTo(x, yv); } ctx.stroke(); } ctx.restore();
}
function dSandBlow(T, a = 1, wind = 0.5, seed = 5, col = '240,208,150') { // 날리는 모래
  const r = rng(seed); ctx.save(); ctx.lineCap = 'round'; const n = Math.floor(70 * wind + 12);
  for (let i = 0; i < n; i++) { const ph = (T * (0.9 + wind * 1.6) + r()) % 1, x = W + 120 - ph * (W + 400), y = 560 + r() * 1300, L = 40 + r() * 120 * wind; ctx.globalAlpha = a * (0.2 + 0.5 * r()); ctx.lineWidth = 3 + r() * 5; ctx.strokeStyle = `rgb(${col})`; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y - L * 0.1); ctx.stroke(); }
  ctx.restore();
}
function dStage(kind, T, camX = 300, o = {}) {
  const hz = o.hz || DHZ, n = o.night || 0, s = o.storm || 0, d = o.dusk || 0;
  dSky(T, hz, Object.assign({ camX }, o));
  const tintDay = (c1, c2) => blH(blH(c1, c2, n * 0.85), '#B98A55', s * 0.6);
  dMesa(hz, camX, 5, 0.025, 6, tintDay('#E0AE86', '#262E62'), 1);
  dDunes(hz, camX, 1.3, tintDay('#EBC892', '#2A3366'), tintDay('#F8E3B4', '#4B5A98'), 110, 8, 0.035, 330);
  dDunes(hz, camX, 3.1, tintDay('#E6BD80', '#232B5C'), tintDay('#F6DBA2', '#46558F'), 90, 24, 0.07, 250);
  if (kind === 'oasis') { for (let i = 0; i < 5; i++) dPalm(160 + i * 170 - camX * 0.08 % 400, hz + 18, 0.38 + (i % 2) * 0.08, T); }
  dGround(T, hz, camX, o);
  if (!o.noFar) { for (const [wx, sc] of [[900, 0.5], [1500, 0.42], [2300, 0.55]]) { const x = ((wx - camX * 0.3) % 2600 + 2600) % 2600 - 400; dCactus(x, hz + 42, sc, {}); } }
  if (n > 0.01) { ctx.save(); ctx.globalAlpha = n * 0.5; ctx.fillStyle = '#0C1440'; ctx.fillRect(-W, hz, 3 * W, H - hz + 600); ctx.restore(); }
  if (d > 0.01) { ctx.save(); ctx.globalAlpha = d * 0.3; ctx.fillStyle = '#E0603A'; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(-W, hz, 3 * W, H - hz + 600); ctx.restore(); }
  if (o.heat !== 0 && !n) dHeatBands(T, hz, (o.heat || 1) * (1 - s));
  if (s > 0.01) { ctx.save(); ctx.globalAlpha = s * 0.55; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#C79A62'); g.addColorStop(1, '#D8AE74'); ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); dSandBlow(T, s, 0.4 + 0.9 * s, 11); }
  if (o.wind && !s) dSandBlow(T, 0.7, o.wind, 5);
}
function stageD(kind, T, camX = 300, o = {}, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); dStage(kind, T, camX, o); }
function dFore(T, camX = 300, o = {}) { // 앞쪽 모래 둔덕
  const r = rng(41); for (let i = 0; i < 4; i++) { const x = ((r() * 1700 - camX * 0.7) % 1700 + 1700) % 1700 - 300, y = 1810 + r() * 80, w = 150 + r() * 170; ell(x, y, w, w * 0.18); ctx.fillStyle = o.col || '#E4B672'; ctx.fill(); ctx.strokeStyle = 'rgba(150,95,45,.5)'; ctx.lineWidth = 5; ctx.stroke(); }
}
// ── 소품: 선인장 · 야자수 · 바위 · 마른 덤불 ──
function dCactus(x, feet, s, o = {}) {
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * (o.flip || 1), s); ctx.lineJoin = 'round';
  const G = o.col || '#5AA85D', R = '#3D7F48';
  const limb = (path) => { ctx.beginPath(); ctx.moveTo(path[0][0], path[0][1]); for (let i = 1; i < path.length; i++) ctx.lineTo(path[i][0], path[i][1]); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 46 + 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 46; ctx.strokeStyle = G; ctx.stroke(); };
  limb([[-52, -150], [-86, -150], [-86, -250]]); limb([[52, -190], [88, -190], [88, -290]]);
  limb([[0, 0], [0, -330]]);
  ctx.save(); ctx.strokeStyle = R; ctx.lineWidth = 4; for (const dx of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(dx, -30); ctx.lineTo(dx * 0.9, -318); ctx.stroke(); } for (const [ax, ay0, ay1] of [[-86, -160, -240], [88, -200, -280]]) { ctx.beginPath(); ctx.moveTo(ax, ay0); ctx.lineTo(ax, ay1); ctx.stroke(); } ctx.restore();
  ell(0, -340, 14, 11); ctx.fillStyle = '#F26BA1'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
function dPalm(x, feet, s, T, o = {}) {
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * (o.flip || 1), s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const sway = Math.sin(T * 1.6 + x * 0.01) * 6;
  const tr = bez([0, 0], [30, -160], [-20, -300], [20 + sway, -470], 12);
  ctx.beginPath(); tr.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.lineWidth = 50; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 36; ctx.strokeStyle = '#B98450'; ctx.stroke();
  ctx.strokeStyle = '#8E5E32'; ctx.lineWidth = 5; for (let i = 1; i < tr.length - 1; i++) { ctx.beginPath(); ctx.moveTo(tr[i][0] - 16, tr[i][1] + 4); ctx.lineTo(tr[i][0] + 16, tr[i][1] - 4); ctx.stroke(); }
  const top = tr[tr.length - 1];
  ell(top[0] - 14, top[1] + 12, 14, 14); fs('#7A4A25', 4); ell(top[0] + 14, top[1] + 16, 14, 14); fs('#7A4A25', 4);
  for (let i = 0; i < 7; i++) { const a = -Math.PI / 2 + (i - 3) * 0.55 + Math.sin(T * 1.4 + i) * 0.04, L = 200 + (i % 2) * 20, ex = top[0] + Math.cos(a) * L, ey = top[1] + Math.sin(a) * L * 0.55 + 120 * Math.abs(i - 3) / 3, cx = top[0] + Math.cos(a) * L * 0.5, cy = top[1] + Math.sin(a) * L * 0.9 - 40;
    ctx.beginPath(); ctx.moveTo(top[0], top[1]); ctx.quadraticCurveTo(cx, cy - 30, ex, ey); ctx.quadraticCurveTo(cx, cy + 26, top[0], top[1] + 8); ctx.closePath(); fs(i % 2 ? '#4FA85A' : '#3F9650', 6); }
  ctx.restore();
}
function dRock(x, feet, s, o = {}) {
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * (o.flip || 1), s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-170, -120, -90, -190); ctx.quadraticCurveTo(-20, -250, 60, -200); ctx.quadraticCurveTo(160, -150, 170, 0); ctx.closePath(); fs(o.col || '#C98F5E', 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,230,180,.28)'; ctx.fillRect(-170, -260, 130, 280); ctx.fillStyle = 'rgba(90,50,30,.22)'; ctx.fillRect(70, -260, 120, 280); ctx.strokeStyle = 'rgba(100,60,40,.4)'; ctx.lineWidth = 5; for (const yy of [-60, -110, -155]) { ctx.beginPath(); ctx.moveTo(-160, yy); ctx.quadraticCurveTo(0, yy - 14, 170, yy + 4); ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-170, -120, -90, -190); ctx.quadraticCurveTo(-20, -250, 60, -200); ctx.quadraticCurveTo(160, -150, 170, 0); ctx.closePath(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
function dTumble(x, y, r, rot) { // 구르는 마른 덤불
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const g = rng(3); ctx.lineCap = 'round';
  ell(0, 0, r, r); ctx.fillStyle = 'rgba(190,140,80,.25)'; ctx.fill();
  for (let i = 0; i < 16; i++) { const a = g() * TAU, b = g() * TAU; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r); ctx.quadraticCurveTo(0, (g() - 0.5) * r, Math.cos(b) * r, Math.sin(b) * r); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#B07A3F'; ctx.stroke(); }
  ctx.restore();
}
function dStones(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const [dx, dy, rx, ry] of [[-30, 0, 34, 20], [20, -4, 28, 18], [-2, -22, 22, 15]]) { ell(dx, dy, rx, ry); fs('#C9A07A', 5); } ctx.restore(); }
function dSandCone(x, y, w, h) { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w * 0.1, y - h * 1.1, x, y - h); ctx.quadraticCurveTo(x + w * 0.1, y - h * 1.1, x + w / 2, y); ctx.closePath(); fs('#E6BE7C', 5, '#9A6A35'); }

// ── 하루 (시즌 4 복장: 와이셔츠) ──
const DHO = { coat: 0, hat: 0, cuff: 0, cup: 'none', vest: 0 };
function HD(T, x, feet, o, s = 1.1) { groundShadow(x, feet + 6, 105 * s / 1.1, 0.28); hh(x, feet, s, Object.assign({}, DHO, { t: T }, o)); }
function HDc(T, x, feet, sy, o) { groundShadow(x, feet + 6, 105, 0.28); chh(x, feet, 1.1, sy, Object.assign({}, DHO, { t: T }, o)); }

// ── 소지품 아이콘 (시즌 4): 텀블러 · 우산 · 선크림 · 손수건 · 손거울 · 보조배터리 · 쇼핑백 ──
function drawItemIconD(i, T) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (i === 0 || i === 5 || i === 6) { ctx.restore(); return drawItemIconA(i, T); }
  if (i === 1) { ctx.rotate(0.62); rrect(-11, -34, 22, 62, 11); fs('#2F4A8A', 5); ctx.fillStyle = '#4B6BB5'; ctx.fillRect(-5, -26, 5, 48); ctx.fillStyle = '#F26B21'; ctx.fillRect(-12, 0, 24, 8); ctx.beginPath(); ctx.moveTo(0, 28); ctx.lineTo(0, 40); ctx.quadraticCurveTo(0, 50, 10, 50); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#6B7280'; ctx.stroke(); }
  else if (i === 2) { // 선크림
    ctx.rotate(-0.15); ctx.beginPath(); ctx.moveTo(-17, -26); ctx.lineTo(17, -26); ctx.lineTo(14, 30); ctx.lineTo(-14, 30); ctx.closePath(); fs('#FFC83D', 5); ctx.fillStyle = '#fff'; ctx.fillRect(-16, -8, 32, 16); rrect(-12, -40, 24, 16, 5); fs('#F2F2F2', 5);
    txt('SPF', 0, 0, 13, '#E8423B', { stroke: null }); ell(0, 18, 6, 6); ctx.fillStyle = '#F26B21'; ctx.fill();
  } else if (i === 3) { // 손수건
    ctx.rotate(-0.2); ctx.beginPath(); ctx.moveTo(-28, -22); ctx.quadraticCurveTo(0, -30, 28, -20); ctx.quadraticCurveTo(34, 0, 28, 22); ctx.quadraticCurveTo(0, 30, -28, 20); ctx.quadraticCurveTo(-34, 0, -28, -22); ctx.closePath(); fs('#FBF4E1', 5);
    ctx.save(); ctx.clip(); ctx.strokeStyle = '#D9534F'; ctx.lineWidth = 5; for (const dx of [-14, 0, 14]) { ctx.beginPath(); ctx.moveTo(dx, -30); ctx.lineTo(dx, 30); ctx.stroke(); } ctx.restore();
    ctx.beginPath(); ctx.moveTo(-28, -22); ctx.quadraticCurveTo(0, -30, 28, -20); ctx.quadraticCurveTo(34, 0, 28, 22); ctx.quadraticCurveTo(0, 30, -28, 20); ctx.quadraticCurveTo(-34, 0, -28, -22); ctx.closePath(); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
  } else if (i === 4) { // 손거울
    ctx.rotate(0.35); rrect(-6, 6, 12, 38, 6); fs('#8E5E32', 5); ell(0, -10, 24, 28); fs('#FFD23F', 6); ell(0, -10, 17, 21); fs('#D6F1FF', 4); ctx.beginPath(); ctx.moveTo(-9, -20); ctx.lineTo(1, -28); ctx.moveTo(-10, -12); ctx.lineTo(-4, -17); ctx.lineWidth = 4; ctx.strokeStyle = '#fff'; ctx.stroke();
  }
  ctx.restore();
}
if (typeof EP !== 'undefined' && EP.season === 4) { drawItemIcon = drawItemIconD; }

// ── 체온 게이지 (34~40°C · 열사병/저체온 경계) ──
const tempColorD = v => v >= 38 ? '#EA4A3D' : v >= 37.4 ? '#F5B82E' : v >= 35.5 ? '#3DCB74' : v >= 35 ? '#F5B82E' : '#4A9BEA';
function drawGaugeD(T, a = 1) {
  const v = bodyTemp(T), col = tempColorD(v);
  const show = seg(T, EP.gaugeT0, EP.gaugeT0 + 0.5) * (1 - seg(T, EP.hudEnd + 0.1, EP.hudEnd + 0.3)) * a; if (show <= 0) return;
  const y0 = 262; ctx.save(); ctx.globalAlpha = show; ctx.translate(0, (1 - show) * -20);
  rrect(48, y0, 984, 78, 24); fs('rgba(255,255,255,.88)', 6);
  ctx.save(); ctx.translate(92, y0 + 39);
  rrect(-8, -22, 16, 36, 8); fs('#fff', 5); ell(0, 18, 14, 14); fs(col, 5); ctx.fillStyle = col; ctx.fillRect(-4, -8 + (1 - clamp((v - 34) / 6)) * 20, 8, 28 - (1 - clamp((v - 34) / 6)) * 20);
  ctx.restore();
  txt('체온', 130, y0 + 40, 32, OL, { stroke: null, align: 'left' });
  const bx = 232, bw = 600, by = y0 + 24, bh = 30;
  rrect(bx, by, bw, bh, 15); fs('#E6ECF2', 5);
  const f = clamp((v - 34) / 6); ctx.save(); rrect(bx, by, bw, bh, 15); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(bx, by, bw * f, bh); ctx.restore();
  rrect(bx, by, bw, bh, 15); fs(null, 5);
  ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 4; ctx.setLineDash([5, 4]); for (const tv of [35, 38]) { const tx = bx + bw * ((tv - 34) / 6); ctx.beginPath(); ctx.moveTo(tx, by - 8); ctx.lineTo(tx, by + bh + 8); ctx.stroke(); } ctx.setLineDash([]);
  txt(v.toFixed(1) + '°C', 940, y0 + 40, 40, col, { sw: 8 });
  const bl = 0.7 + 0.3 * Math.sin(T * 9);
  if (v < 35) txt('저체온 위험', bx + 16, by + bh / 2 + 1, 21, '#fff', { stroke: null, alpha: bl, align: 'left' });
  else if (v >= 38) txt('열사병 위험', bx + 16, by + bh / 2 + 1, 21, '#fff', { stroke: null, alpha: bl, align: 'left' });
  ctx.restore();
}
if (typeof EP !== 'undefined' && EP.season === 4) { drawGauge = drawGaugeD; }

// ── 손에 쥐는 소품 ──
function parasolHold(open = 1, T = 0, tilt = -0.42) { // 접이식 우산(양산)
  return a => {
    ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.rotate(tilt);
    ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(0, -250 * open); ctx.lineWidth = 11; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#6B7280'; ctx.stroke();
    if (open > 0.05) {
      ctx.save(); ctx.translate(0, -250 * open); ctx.rotate(-tilt * 0.8); ctx.scale(open, open);
      const R = 190, n = 6;
      for (let i = 0; i < n; i++) { const a0 = Math.PI + (i / n) * Math.PI, a1 = Math.PI + ((i + 1) / n) * Math.PI; ctx.beginPath(); ctx.moveTo(0, 18); ctx.lineTo(Math.cos(a0) * R, Math.sin(a0) * R * 0.52 + 18); ctx.quadraticCurveTo(Math.cos((a0 + a1) / 2) * R * 0.92, Math.sin((a0 + a1) / 2) * R * 0.52 + 36, Math.cos(a1) * R, Math.sin(a1) * R * 0.52 + 18); ctx.closePath(); fs(i % 2 ? '#F5F2EA' : '#4B6BB5', 6); }
      ctx.beginPath(); ctx.moveTo(-R, 18); for (let i = 0; i <= n; i++) { const a0 = Math.PI + (i / n) * Math.PI; ctx.lineTo(Math.cos(a0) * R, Math.sin(a0) * R * 0.52 + 18); } ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
      ell(0, -R * 0.52 + 14, 7, 7); fs('#F26B21', 4);
      ctx.restore();
    }
    ctx.restore();
  };
}
function closedUmbrellaHold(a) { ctx.save(); ctx.translate(0, -34); ctx.rotate(0.3); ctx.scale(1.5, 1.5); const f = drawItemIconD; ctx.rotate(-0.62 + 0.0); f(1, 0); ctx.restore(); }
function sunscreenHold(a) { ctx.save(); ctx.translate(0, -30); ctx.rotate(-0.2); ctx.scale(1.5, 1.5); drawItemIconD(2, 0); ctx.restore(); }
function hankyHold(a) { ctx.save(); ctx.translate(2, -26); ctx.rotate(0.1); ctx.scale(1.5, 1.5); drawItemIconD(3, 0); ctx.restore(); }
function mirrorHold(T, glint = 0, ang = 0) { return a => { ctx.save(); ctx.translate(0, -44); ctx.rotate(ang); ctx.scale(1.9, 1.9); drawItemIconD(4, 0); ctx.restore(); }; }
function tumblerHoldD(T, steam = 0, ang = -0.1) { return a => { ctx.save(); ctx.translate(0, -8); drawTumbler(0, 0, ang, 1.0, steam, T); ctx.restore(); }; }
function bagHoldD(sc = 1) { return a => { ctx.save(); ctx.translate(0, -34); ctx.rotate(0.1); ctx.scale(1.6 * sc, 1.6 * sc); drawItemIconA(6, 0); ctx.restore(); }; }

// ── 땀 · 열기 이펙트 ──
function dSweat(x, y, T, a = 1, n = 4) { for (let i = 0; i < n; i++) { const ph = (T * 1.5 + i * 0.27) % 1; ctx.save(); ctx.globalAlpha = a * (1 - ph) * 0.95; iconDrop(x + (i - n / 2 + 0.5) * 34, y + ph * 70, 11, '#7CC8F4'); ctx.restore(); } }
function dWaves(x, y, T, a = 1, n = 3) { // 몸에서 피어오르는 열기
  ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const ph = (T * 1.1 + i / n) % 1; ctx.globalAlpha = a * (1 - ph) * 0.8; ctx.strokeStyle = '#FF8A5C'; ctx.lineWidth = 7; ctx.beginPath(); const bx = x + (i - (n - 1) / 2) * 62, by = y - ph * 160; for (let k = 0; k <= 8; k++) { const yy = by - k * 11, xx = bx + Math.sin(k * 1.1 + T * 5 + i) * 9; k ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore();
}
function dShadowPool(x, y, w, h, a = 0.35) { ctx.save(); ell(x, y, w, h); ctx.fillStyle = `rgba(60,40,70,${a})`; ctx.fill(); ctx.restore(); }

// ───────── EP41 · 모래폭풍 ─────────
function dSandWall(T, k, o = {}) { // 지평선에서 몰려오는 모래 벽 (k: 0~1, 오른쪽에서 왼쪽으로)
  if (k <= 0.001) return;
  const hz = o.hz || DHZ, x0 = W * (1 - k * (o.cover == null ? 0.9 : o.cover)), top = o.top == null ? 330 : o.top, bot = hz + 560;
  ctx.save();
  for (let y = top; y < bot; y += 14) {
    const m = clamp((y - top) / 90) * (1 - clamp((y - (hz + 80)) / (bot - hz - 80))) * 0.96; if (m <= 0.01) continue;
    const g = ctx.createLinearGradient(x0 - 260, 0, x0 + 120, 0); g.addColorStop(0, 'rgba(176,122,66,0)'); g.addColorStop(1, `rgba(176,122,66,${m})`); ctx.fillStyle = g; ctx.fillRect(x0 - 260, y, 380, 15);
    ctx.fillStyle = `rgba(176,122,66,${m})`; ctx.fillRect(x0 + 120, y, W, 15);
  }
  const r = rng(12); for (let i = 0; i < 22; i++) { const yy = top - 20 + (i / 22) * (hz - top + 140), bw = 90 + r() * 120, ph = r() * 6, xx = x0 + 60 + Math.sin(T * 1.3 + ph) * 22 - r() * 160; ell(xx, yy, bw, bw * 0.55); ctx.fillStyle = `rgba(${200 - i * 2},${148 - i * 2},${92},0.5)`; ctx.fill(); }
  ctx.fillStyle = 'rgba(222,176,114,.5)'; for (let i = 0; i < 9; i++) { const bx = x0 - 120 + i * 18 + Math.sin(T * 1.5 + i) * 10, by = top + 20 + i * 14, rr = 90 + (i % 3) * 22; ell(bx + 80, by, rr, rr * 0.6); ctx.fill(); }
  ctx.restore();
}
function dStormFx(T, a = 1, seed = 14) { // 휘몰아치는 모래
  if (a <= 0.01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalAlpha = 0.45 * a; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#9B6C3A'); g.addColorStop(1, '#C79A60'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  const r = rng(seed); ctx.lineCap = 'round'; for (let i = 0; i < 90; i++) { const ph = (T * (2.2 + r() * 1.8) + r()) % 1, x = W + 160 - ph * (W + 520), y = r() * H, L = 90 + r() * 240; ctx.globalAlpha = a * (0.25 + 0.5 * r()); ctx.lineWidth = 3 + r() * 7; ctx.strokeStyle = r() > 0.5 ? '#F0D4A0' : '#FFF0CC'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y - L * 0.08); ctx.stroke(); }
  ctx.restore();
}
function maskCloth(x, feet, s, T, o = {}) { // 손수건으로 코와 입 가리기 (머리 중심 기준)
  const sy = o.sy || 1, sx = o.sx || 1, hy = feet - 418 * s * sy + (o.dy || 0), hx = x + (o.dx || 0), f = o.flip || 1; ctx.save(); ctx.translate(hx, hy); ctx.rotate((o.tilt || 0) * D2R); ctx.scale(s * f * sx, s * sy); ctx.lineJoin = 'round';
  const fl = Math.sin(T * 14) * 6 * (o.flut == null ? 1 : o.flut);
  ctx.beginPath(); ctx.moveTo(-78, 14); ctx.quadraticCurveTo(0, 8, 78, 14); ctx.lineTo(70, 54); ctx.quadraticCurveTo(0, 96, -70, 54); ctx.closePath(); fs('#FBF4E1', 6);
  ctx.save(); ctx.clip(); ctx.strokeStyle = '#D9534F'; ctx.lineWidth = 7; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 24, 0); ctx.lineTo(i * 24 + 4, 100); ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(-78, 14); ctx.quadraticCurveTo(0, 8, 78, 14); ctx.lineTo(70, 54); ctx.quadraticCurveTo(0, 96, -70, 54); ctx.closePath(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 80, 16); ctx.quadraticCurveTo(sd * 112, 8 + fl, sd * 128, 34 + fl * 1.4); ctx.quadraticCurveTo(sd * 106, 40 + fl, sd * 80, 36); ctx.closePath(); fs('#FBF4E1', 5); }
  ctx.restore();
}
function stormSpeedDia(w, h, T, k) { // 달려도 못 피해요
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('속도 비교', w / 2, 40, 32, '#B4561F', { stroke: null });
  const kk = eio(clamp(k * 1.5)), bar = (y, len, col, a, b) => { rrect(40, y, w - 80, 46, 23); fs('#fff', 5); ctx.save(); rrect(40, y, w - 80, 46, 23); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(40, y, (w - 80) * len * kk, 46); ctx.restore(); rrect(40, y, w - 80, 46, 23); fs(null, 5); txt(a, 52, y - 20, 26, OL, { stroke: null, align: 'left' }); txt(b, w - 52, y - 20, 26, col, { stroke: null, align: 'right' }); };
  bar(104, 0.2, '#4A9BEA', '달리는 사람', '시속 10km'); bar(184, 1.0, '#B3763A', '모래폭풍', '시속 50km↑');
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); txt('달려서는 못 피해요', w / 2, h - 28, 28, '#C0392B', { stroke: null }); ctx.restore();
}
function crouchDia(w, h, T, k) { // 등지고 · 낮게 · 얼굴 가리기
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('이렇게 버텨요', w / 2, 46, 36, '#B4561F', { stroke: null });
  const kk = eio(clamp(k * 1.4)); ctx.save(); ctx.strokeStyle = '#B3763A'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const y = 110 + i * 56, ph = (T * 1.3 + i * 0.25) % 1, x = w - 30 - ph * 160; ctx.globalAlpha = 0.9 * (1 - ph * 0.4); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 80, y - 6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x - 4, y); ctx.lineTo(x + 8, y - 12); ctx.moveTo(x - 4, y); ctx.lineTo(x + 8, y + 12); ctx.stroke(); } ctx.restore();
  ctx.fillStyle = '#E6BE7C'; ctx.fillRect(0, h - 90, w, 90);
  ctx.save(); ctx.translate(w * 0.42, h - 100); ctx.scale(kk * 0.2 + 0.8, kk * 0.2 + 0.8); // 웅크린 사람 (바람을 등짐)
  ell(30, -40, 78, 56); fs('#F5F2EA', 6); ell(-40, -58, 36, 36); fs('#F5D6B5', 6); ctx.beginPath(); ctx.moveTo(-30, -52); ctx.lineTo(-62, -44); ctx.lineTo(-62, -74); ctx.closePath(); fs('#FBF4E1', 4);
  ell(90, -50, 24, 18); fs('#4B6BB5', 5); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.6); txt('등지고', w * 0.2, h - 44, 28, '#2E6FB0', { stroke: null }); txt('낮게', w * 0.52, h - 44, 28, '#2E6FB0', { stroke: null }); txt('가리기', w * 0.8, h - 44, 28, '#2E6FB0', { stroke: null }); ctx.restore();
}
function eyeDia(w, h, T, k) { // 눈은 비비지 말고 헹구기
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('모래가 들어가면', w / 2, 46, 36, '#B4561F', { stroke: null });
  const eye = (cx, cy) => { ell(cx, cy, 70, 46); fs('#fff', 6); ell(cx + 6, cy, 24, 24); fs('#6B8E5A', 5); ell(cx + 6, cy, 10, 10); ctx.fillStyle = OL; ctx.fill(); };
  const k1 = eoBack(seg(k, 0.0, 0.3)), k2 = eoBack(seg(k, 0.4, 0.7));
  ctx.save(); ctx.translate(w * 0.27, h * 0.5); ctx.scale(k1, k1); eye(0, 0); ctx.fillStyle = '#C9A06B'; for (const [dx, dy] of [[-30, 6], [-8, -12], [24, 10]]) { ell(dx, dy, 4, 4); ctx.fill(); } ell(0, 70, 36, 30); fs('#F5D6B5', 5);
  ell(0, 0, 46, 46); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 8; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-34, -34); ctx.lineTo(34, 34); ctx.moveTo(34, -34); ctx.lineTo(-34, 34); ctx.stroke();
  ctx.restore(); txt('비비지 마세요', w * 0.27, h - 36, 28, '#C0392B', { stroke: null });
  ctx.save(); ctx.translate(w * 0.73, h * 0.5); ctx.scale(k2, k2); eye(0, 0); for (let i = 0; i < 4; i++) { const ph = (T * 1.4 + i * 0.25) % 1; iconDrop(-24 + i * 16, -96 + ph * 90, 11, '#4AA8F0'); }
  ctx.restore(); ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); ctx.translate(w * 0.73, h * 0.5 + 60); checkMark(0, 0, 0.8); ctx.restore(); txt('물로 헹궈요', w * 0.73, h - 36, 28, '#2E9E5B', { stroke: null });
}

// ───────── EP42 · 신기루 ─────────
function dMirage(T, hz, x, k, o = {}) { // 지평선 위 아른거리는 호수(신기루)
  if (k <= 0.01) return; const w = o.w || 520, y = hz + 8, s = o.s || 1;
  ctx.save(); ctx.globalAlpha = k * 0.95; ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-w / 2, 10); for (let i = 0; i <= 40; i++) { const u = i / 40, xx = -w / 2 + u * w; ctx.lineTo(xx, -8 - 8 * Math.sin(Math.PI * u) + Math.sin(u * 30 + T * 4) * 3); } ctx.lineTo(w / 2, 10); for (let i = 40; i >= 0; i--) { const u = i / 40, xx = -w / 2 + u * w; ctx.lineTo(xx, 46 + 6 * Math.sin(Math.PI * u) + Math.sin(u * 26 - T * 3) * 4); } ctx.closePath();
  const g = ctx.createLinearGradient(0, -10, 0, 52); g.addColorStop(0, '#D6F2FF'); g.addColorStop(0.5, '#7CCBF2'); g.addColorStop(1, '#4DA8E0'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); ctx.globalAlpha = 0.5; for (const px of [-150, -40, 120]) { ctx.save(); ctx.translate(px, 8); ctx.scale(0.28, -0.22); dPalm(0, 0, 1, T); ctx.restore(); } ctx.restore();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 3; for (let i = 0; i < 4; i++) { ctx.beginPath(); for (let q = 0; q <= 10; q++) { const xx = -w * 0.4 + q * w * 0.08, yy = 4 + i * 10 + Math.sin(q * 1.3 + T * 3 + i) * 2.5; q ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y); ctx.scale(s, s); for (const px of [-190, -90, 150, 220]) { ctx.save(); ctx.translate(px, 0); ctx.scale(0.3, 0.3); dPalm(0, 0, 1, T); ctx.restore(); } ctx.restore();
}
function dBird(x, y, s, T, ph = 0) { // 새 (V 날갯짓)
  const f = Math.sin(T * 9 + ph) * 0.5; ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-46, -18 - 30 * f); ctx.quadraticCurveTo(-20, -4, 0, 4); ctx.quadraticCurveTo(20, -4, 46, -18 - 30 * f); ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 8; ctx.strokeStyle = '#3B4466'; ctx.stroke();
  ell(0, 6, 13, 10); fs('#3B4466', 4); ell(10, 3, 2.5, 2.5); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
}
function dGrass(x, feet, s = 1, o = {}) { // 푸른 풀 · 덤불
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const r = rng(o.seed || 3); for (let i = 0; i < 9; i++) { const bx = (i - 4) * 14, hh2 = 60 + r() * 70, sw = (r() - 0.5) * 50; ctx.beginPath(); ctx.moveTo(bx - 9, 0); ctx.quadraticCurveTo(bx, -hh2 * 0.6, bx + sw, -hh2); ctx.quadraticCurveTo(bx + 4, -hh2 * 0.5, bx + 9, 0); ctx.closePath(); fs(i % 2 ? '#58B35E' : '#3F9650', 4); }
  ctx.restore();
}
function dHoof(x, y, s = 1, ang = 0, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 4, -16); ctx.quadraticCurveTo(sd * 22, -8, sd * 14, 14); ctx.quadraticCurveTo(sd * 6, 18, sd * 3, 4); ctx.closePath(); ctx.fillStyle = 'rgba(120,76,36,.7)'; ctx.fill(); } ctx.restore(); }
function dFlagPole(x, y, T, s = 1, a = 1) { // 쇼핑백 깃발 (모래에 꽂음)
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s * 1.2, s * 1.2); ctx.lineCap = 'round';
  ell(0, 4, 42, 11); fs('#E6BE7C', 4, '#9A6A35');
  ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -200); ctx.stroke(); ctx.strokeStyle = '#C99A5B'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -200); ctx.stroke();
  ctx.save(); ctx.translate(0, -200); ctx.rotate(Math.sin(T * 3 + x * 0.01) * 0.1); ctx.translate(0, 58); xBag(0.62); ctx.restore(); ctx.restore();
}
function dCairn(x, feet, s = 1, n = 3) { ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); const sz = [[58, 28], [42, 24], [28, 20], [18, 15]]; let y = 0; for (let i = 0; i < n; i++) { y -= sz[i][1] * 1.55; ell(i % 2 ? 4 : -3, y + sz[i][1] * 0.4, sz[i][0], sz[i][1]); fs(['#BDB3A4', '#CFC6B8', '#AFA698', '#C8BFB1'][i], 5); } ctx.restore(); }
function mirageDia(w, h, T, k) { // 하늘빛이 휘어져 물처럼 보여요
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('신기루의 비밀', w / 2, 38, 32, '#B4561F', { stroke: null });
  const gy = h - 76; const g = ctx.createLinearGradient(0, gy - 36, 0, gy + 8); g.addColorStop(0, 'rgba(255,150,60,0)'); g.addColorStop(1, 'rgba(255,120,40,.55)'); ctx.fillStyle = g; ctx.fillRect(0, gy - 36, w, 44);
  ctx.fillStyle = '#E6BE7C'; ctx.fillRect(0, gy + 8, w, 70);
  ctx.fillStyle = '#A8DBF5'; ctx.fillRect(0, 56, w, 20); ell(w - 60, 90, 22, 22); ctx.fillStyle = '#FFE48A'; ctx.fill();
  const pts = [[w - 100, 100], [w * 0.62, gy - 24], [w * 0.4, gy - 6], [w * 0.2, gy - 40], [74, gy - 74]], kk = clamp(k * 1.3);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = '#EA8A2B'; ctx.lineWidth = 6; ctx.setLineDash([12, 10]); ctx.beginPath(); const n = Math.floor(pts.length * kk + 0.5); pts.forEach((p, i) => { if (i > Math.min(n, pts.length - 1)) return; i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore();
  ell(60, gy - 82, 22, 15); fs('#fff', 5); ell(66, gy - 82, 8, 8); ctx.fillStyle = OL; ctx.fill();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.8); rrect(w * 0.3, gy - 14, w * 0.5, 26, 12); fs('#8BD0F6', 4); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); txt('뜨거운 땅 위 공기층', w * 0.38, gy + 44, 24, '#C0392B', { stroke: null }); txt('하늘이 물처럼!', w * 0.7, 118, 26, '#2E6FB0', { stroke: null }); ctx.restore();
}
function clueDia(w, h, T, k) { // 물의 단서: 새 · 초록 식물 · 발자국
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('물이 가까운 단서', w / 2, 46, 36, '#B4561F', { stroke: null });
  const items = [['새', (x, y) => dBird(x, y, 1.0, T)], ['초록 식물', (x, y) => dGrass(x, y + 34, 0.8)], ['발자국', (x, y) => { dHoof(x - 22, y + 16, 1.1, 0.2); dHoof(x + 22, y - 6, 1.1, 0.1); }]];
  items.forEach((it, i) => { const kk = eoBack(seg(k, i * 0.22, i * 0.22 + 0.3)), cy = 122 + i * 92; ctx.save(); ctx.translate(w / 2, cy); ctx.scale(kk, kk); rrect(-175, -42, 350, 84, 24); fs('#fff', 6); ctx.save(); rrect(-175, -42, 350, 84, 24); ctx.clip(); ctx.translate(-110, 0); it[1](0, 0); ctx.restore(); txt(it[0], 40, 2, 38, OL, { stroke: null }); iconDrop(142, 0, 17, '#3AA7F0'); ctx.restore(); });
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); txt('→ 근처에 물이 있어요', w / 2, h - 34, 30, '#2E6FB0', { stroke: null }); ctx.restore();
}
function markDia(w, h, T, k) { // 돌아올 길에 표식
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('길을 잃지 않게', w / 2, 46, 36, '#B4561F', { stroke: null });
  ctx.fillStyle = '#E6BE7C'; ctx.fillRect(0, h - 120, w, 120);
  const pts = [[60, h - 70], [170, h - 90], [270, h - 66], [370, h - 92]], kk = k * 4;
  ctx.save(); ctx.strokeStyle = '#B3763A'; ctx.lineWidth = 6; ctx.setLineDash([4, 18]); ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((p, i) => { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); }); ctx.stroke(); ctx.restore();
  const k1 = eoBack(clamp(kk - 0.4)), k2 = eoBack(clamp(kk - 1.6));
  ctx.save(); ctx.translate(140, h - 110); ctx.scale(k1, k1); dCairn(0, 0, 1.0, 3); ctx.restore(); txt('돌탑', 140, h - 28, 26, '#2E6FB0', { stroke: null });
  ctx.save(); ctx.translate(310, h - 100); ctx.scale(k2 * 0.62, k2 * 0.62); dFlagPole(0, 0, T, 1); ctx.restore(); txt('깃발', 310, h - 28, 26, '#2E6FB0', { stroke: null });
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('돌아올 길이 보여요', w / 2, 100, 30, '#2E9E5B', { stroke: null }); ctx.restore();
}

// ───────── EP43 · 사막의 밤 ─────────
function bagMat(x, y, s = 1, a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-120, 0); ctx.lineTo(120, 0); ctx.lineTo(150, 40); ctx.lineTo(-150, 40); ctx.closePath(); fs('#D8A66B', 6); ctx.fillStyle = 'rgba(255,255,255,.6)'; ctx.fillRect(-40, 8, 80, 18); ctx.restore(); }
function neckCloth(x, feet, s, o = {}) { // 목에 두른 손수건
  const sy = o.sy || 1, sx = o.sx || 1, ny = feet - 313 * s * sy, f = o.flip || 1; ctx.save(); ctx.translate(x, ny); ctx.scale(s * f * sx, s * sy); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-52, -14); ctx.quadraticCurveTo(0, 18, 52, -14); ctx.lineTo(48, 12); ctx.quadraticCurveTo(0, 42, -48, 12); ctx.closePath(); fs('#FBF4E1', 6);
  ctx.save(); ctx.clip(); ctx.strokeStyle = '#D9534F'; ctx.lineWidth = 7; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 18, -20); ctx.lineTo(i * 18 + 4, 50); ctx.stroke(); } ctx.restore();
  ctx.beginPath(); ctx.moveTo(-52, -14); ctx.quadraticCurveTo(0, 18, 52, -14); ctx.lineTo(48, 12); ctx.quadraticCurveTo(0, 42, -48, 12); ctx.closePath(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(10, 24); ctx.quadraticCurveTo(26, 58, 14, 82); ctx.lineTo(-6, 76); ctx.quadraticCurveTo(0, 50, -6, 30); ctx.closePath(); fs('#FBF4E1', 5); ctx.restore();
}
function shootStar(T, t0, x0 = 900, y0 = 520) { const u = (T - t0) / 0.8; if (u < 0 || u > 1) return; ctx.save(); ctx.globalAlpha = 1 - u * 0.6; const x = x0 - u * 520, y = y0 + u * 220; const g = ctx.createLinearGradient(x, y, x + 220, y - 95); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.strokeStyle = g; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 220, y - 95); ctx.stroke(); ell(x, y, 9, 9); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
function dayNightDia(w, h, T, k) { // 낮 45°C → 밤 5°C
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('사막의 하루', w / 2, 38, 32, '#B4561F', { stroke: null });
  const kk = eio(clamp(k * 1.4)), th = (cx, v, col, lab) => { const y0 = 72, y1 = 150; rrect(cx - 18, y0, 36, y1 - y0, 18); fs('#fff', 6); ell(cx, y1 + 10, 26, 26); fs(col, 6); ctx.save(); rrect(cx - 18, y0, 36, y1 - y0, 18); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(cx - 20, lerp(y1, y0 + 14, v), 40, y1 - y0); ctx.restore(); ctx.fillStyle = col; ctx.fillRect(cx - 10, y1 - 16, 20, 24); txt(lab, cx, y1 + 50, 32, col, { stroke: null }); };
  th(w * 0.25, 0.92, '#EA4A3D', '낮 45°'); th(w * 0.75, lerp(0.92, 0.12, kk), '#4A9BEA', '밤 5°');
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.5); txt('→', w / 2, 100, 54, '#B4561F', { stroke: null }); txt('40도 차이!', w / 2, 146, 26, '#C0392B', { stroke: null }); ctx.restore();
}
function insulateDia(w, h, T, k) { // 땅의 냉기 막기
  ctx.fillStyle = '#EAF0FF'; ctx.fillRect(0, 0, w, h);
  txt('땅이 체온을 빼앗아요', w / 2, 46, 34, '#2E5FA0', { stroke: null });
  const kk = eio(clamp(k * 1.4)); ctx.fillStyle = '#B9C7E6'; ctx.fillRect(0, 300, w, h - 300);
  ctx.save(); ctx.translate(w / 2, 190); ell(0, 30, 96, 52); fs('#F5F2EA', 6); ell(-90, 14, 36, 36); fs('#F5D6B5', 6); ctx.restore();
  const bagA = clamp(kk * 2 - 0.2); ctx.save(); ctx.globalAlpha = bagA; ctx.translate(w / 2, 262 - (1 - bagA) * 60); rrect(-130, 0, 260, 32, 10); fs('#D8A66B', 6); ctx.restore();
  for (let i = 0; i < 4; i++) { const x = w * 0.28 + i * (w * 0.15), ph = (T * 1.2 + i * 0.25) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * (kk > 0.6 ? 0.25 : 1); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, 246 + ph * 20); ctx.lineTo(x, 320 + ph * 40); ctx.moveTo(x - 10, 308 + ph * 40); ctx.lineTo(x, 322 + ph * 40); ctx.lineTo(x + 10, 308 + ph * 40); ctx.stroke(); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); txt('쇼핑백이 막아줘요', w / 2, h - 62, 32, '#2E9E5B', { stroke: null }); txt('옷 · 배낭도 좋아요', w / 2, h - 24, 24, '#2E5FA0', { stroke: null }); ctx.restore();
}
function starDia(w, h, T, k) { // 북두칠성 → 북극성
  ctx.fillStyle = '#10194A'; ctx.fillRect(0, 0, w, h);
  txt('북극성 찾기', w / 2, 44, 36, '#FFE48A', { stroke: null });
  const S = { Alkaid: [66, 324], Mizar: [108, 300], Alioth: [150, 318], Megrez: [196, 326], Phecda: [205, 372], Merak: [250, 370], Dubhe: [258, 335] };
  const star = (p, r, c = '#FFF6D6') => { const tw = 0.8 + 0.2 * Math.sin(T * 4 + p[0]); ctx.save(); ctx.globalAlpha = tw; ell(p[0], p[1], r * 2.2, r * 2.2); ctx.fillStyle = 'rgba(255,246,214,.22)'; ctx.fill(); ell(p[0], p[1], r, r); ctx.fillStyle = c; ctx.fill(); ctx.restore(); };
  ctx.strokeStyle = 'rgba(255,246,214,.7)'; ctx.lineWidth = 3; ctx.beginPath(); ['Alkaid', 'Mizar', 'Alioth', 'Megrez', 'Phecda', 'Merak', 'Dubhe', 'Megrez'].forEach((n, i) => i ? ctx.lineTo(S[n][0], S[n][1]) : ctx.moveTo(S[n][0], S[n][1])); ctx.stroke();
  for (const n in S) star(S[n], 6);
  const d = [S.Dubhe[0] - S.Merak[0], S.Dubhe[1] - S.Merak[1]], pol = [S.Dubhe[0] + d[0] * 5, S.Dubhe[1] + d[1] * 5], kk = clamp(k * 1.6);
  ctx.save(); ctx.strokeStyle = '#FFD23F'; ctx.lineWidth = 5; ctx.setLineDash([10, 9]); ctx.beginPath(); ctx.moveTo(S.Merak[0], S.Merak[1]); ctx.lineTo(lerp(S.Merak[0], pol[0], kk), lerp(S.Merak[1], pol[1], kk)); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 1.4); star(pol, 9, '#FFE48A'); txt('북극성 · 북쪽', pol[0] + 18, pol[1] - 4, 28, '#FFE48A', { stroke: null, align: 'left' }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2); txt('끝 두 별 × 5', 136, 396, 24, '#FFD23F', { stroke: null }); ctx.restore();
}

// ───────── EP44 · 거울 신호 ─────────
function dPlane(x, y, s, fx = 1, roll = 0, T = 0) { // 작은 여객기(옆모습). fx: 1 = 오른쪽을 향함, -1 = 왼쪽, 0 근처 = 선회 중
  ctx.save(); ctx.translate(x, y); ctx.rotate(roll * 0.25); ctx.scale(s * (Math.abs(fx) < 0.12 ? 0.12 * Math.sign(fx || 1) : fx), s); ctx.lineJoin = 'round';
  // 꼬리 날개
  ctx.beginPath(); ctx.moveTo(-120, -8); ctx.lineTo(-170, -64); ctx.lineTo(-138, -64); ctx.lineTo(-74, -8); ctx.closePath(); fs('#2E5FA0', 5);
  // 먼 쪽 날개
  ctx.save(); ctx.translate(-6, -4); ctx.scale(1, 0.55 + 0.45 * Math.cos(roll)); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-96, -54); ctx.lineTo(-62, -54); ctx.lineTo(24, 0); ctx.closePath(); fs('#C9D3E6', 5); ctx.restore();
  // 동체
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-150, -26, -110, -28); ctx.lineTo(80, -30); ctx.quadraticCurveTo(168, -30, 176, 4); ctx.quadraticCurveTo(160, 30, 90, 32); ctx.lineTo(-100, 30); ctx.quadraticCurveTo(-150, 26, -150, 0); ctx.closePath(); fs('#FFFFFF', 6);
  ctx.save(); ctx.clip(); ctx.fillStyle = '#2E5FA0'; ctx.fillRect(-160, 6, 340, 11); ctx.restore();
  for (let i = 0; i < 7; i++) { rrect(-60 + i * 28, -16, 16, 14, 4); fs('#9ED8FF', 3); }
  ctx.beginPath(); ctx.moveTo(100, -22); ctx.quadraticCurveTo(140, -24, 156, -4); ctx.lineTo(104, -6); ctx.closePath(); fs('#9ED8FF', 4);
  // 가까운 쪽 날개 (롤에 따라 크게 기운다)
  const wr = Math.sin(roll) * 40; ctx.beginPath(); ctx.moveTo(-34, 22); ctx.lineTo(-84 + wr * 0.6, 92 + wr); ctx.lineTo(-40 + wr * 0.6, 92 + wr); ctx.lineTo(36, 22); ctx.closePath(); fs('#E3EAF7', 5);
  ell(-8 + wr * 0.2, 62 + wr * 0.45, 26, 13); fs('#8E9BB5', 4);
  ctx.restore();
}
function planeAt(T) { // [t, x, y, s, fx, roll]
  const P = [[2.4, 1320, 640, .5, -1], [20.0, 170, 600, .44, -1], [21.4, 100, 605, .4, -1], [22.4, 80, 608, .4, 0], [23.6, 120, 612, .4, 1], [29.4, 430, 640, .56, 1], [31.2, 470, 650, .9, 1], [33.0, 440, 665, 1.15, 1], [39.0, 450, 665, 1.15, 1], [41.0, 640, 620, 1.05, 1], [48.0, 1500, 540, .5, 1]];
  if (T <= P[0][0]) return { x: P[0][1], y: P[0][2], s: P[0][3], fx: P[0][4], roll: 0 };
  for (let i = 0; i < P.length - 1; i++) if (T <= P[i + 1][0]) { const u = eio(seg(T, P[i][0], P[i + 1][0])), L = (a, b) => lerp(a, b, u), q = P[i], r = P[i + 1]; const k = (T - q[0]) / (r[0] - q[0]); const lin = (a, b) => lerp(a, b, k); return { x: lin(q[1], r[1]), y: lin(q[2], r[2]) + Math.sin(T * 1.3) * 4, s: lin(q[3], r[3]), fx: lin(q[4], r[4]), roll: 0 }; }
  const q = P[P.length - 1]; return { x: q[1], y: q[2], s: q[3], fx: q[4], roll: 0 };
}
function wingRoll(T) { if (T < 33.2 || T > 38.6) return 0; const u = T - 33.2, a = Math.min(1, u / 0.5) * Math.min(1, (38.6 - T) / 0.6); return Math.sin(u * 5.2) * 1.5 * a; }
function dBeam(x0, y0, x1, y1, a = 1, w = 14) { // 거울 반사 빛줄기
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ctx.lineCap = 'round';
  const g = ctx.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(255,255,230,.95)'); g.addColorStop(1, 'rgba(255,240,150,.18)');
  ctx.strokeStyle = 'rgba(255,240,150,.28)'; ctx.lineWidth = w * 3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = g; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = w * 0.3; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke();
  ell(x0, y0, w * 2.6, w * 2.6); ctx.fillStyle = 'rgba(255,255,240,.8)'; ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 7; for (let i = 0; i < 4; i++) { const a = i * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x0 - Math.cos(a) * w * 5, y0 - Math.sin(a) * w * 5); ctx.lineTo(x0 + Math.cos(a) * w * 5, y0 + Math.sin(a) * w * 5); ctx.stroke(); } ctx.restore();
}
function flashOn(T, ts, dur = 0.34) { for (const t0 of ts) if (T >= t0 && T < t0 + dur) return Math.min(1, Math.sin((T - t0) / dur * Math.PI) * 2.4); return 0; }
function reflectDia(w, h, T, k) { // 태양 → 거울 → 비행기
  ctx.fillStyle = '#CFEAFF'; ctx.fillRect(0, 0, w, h); ctx.fillStyle = '#E8C98F'; ctx.fillRect(0, h - 60, w, 60);
  txt('거울로 햇빛을 보내요', w / 2, 36, 30, '#2E5FA0', { stroke: null });
  const kk = eio(clamp(k * 1.5)); const sx = 70, sy = 110, mx = 120, my = h - 96, px = w - 90, py = 120;
  ell(sx, sy, 34, 34); fs('#FFD23F', 5); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + T; ctx.strokeStyle = '#FFB000'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 44, sy + Math.sin(a) * 44); ctx.lineTo(sx + Math.cos(a) * 58, sy + Math.sin(a) * 58); ctx.stroke(); }
  ctx.save(); ctx.strokeStyle = '#FFB000'; ctx.lineWidth = 6; ctx.setLineDash([12, 9]); ctx.lineDashOffset = -T * 40; ctx.beginPath(); ctx.moveTo(sx + 30, sy + 28); ctx.lineTo(lerp(sx + 30, mx, kk), lerp(sy + 28, my - 14, kk)); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(mx, my); ctx.rotate(-0.5); ell(0, 0, 30, 30); fs('#EAF6FF', 6); ell(0, 0, 20, 20); ctx.fillStyle = '#B7E1FF'; ctx.fill(); ctx.fillStyle = '#8B5A2B'; ctx.fillRect(-6, 30, 12, 34); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#FFE066'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.globalAlpha = clamp(k * 2.4 - 1); ctx.beginPath(); ctx.moveTo(mx, my - 14); ctx.lineTo(lerp(mx, px - 40, clamp(k * 2.4 - 1)), lerp(my - 14, py + 20, clamp(k * 2.4 - 1))); ctx.stroke(); ctx.restore();
  dPlane(px, py, 0.32, -1, 0, T); ctx.save(); ctx.globalAlpha = clamp(k * 3 - 2); txt('반짝!', px - 10, py + 70, 30, '#E07B00', { stroke: null }); ctx.restore();
}
function patternDia(w, h, T, k) { // 세 번 짧게 · 반복
  ctx.fillStyle = '#0F1B3D'; ctx.fillRect(0, 0, w, h);
  txt('세 번 짧게 · 반복', w / 2, 40, 34, '#FFE48A', { stroke: null });
  for (let g = 0; g < 2; g++) for (let i = 0; i < 3; i++) {
    const cx = 62 + g * 190 + i * 50, cy = 104, ph = (T * 2.2 - (g * 3 + i) * 0.5), on = ph > 0 && ph < 0.4 + 0.0;
    const act = clamp(k * 3 - g * 1.2 - i * 0.2); ctx.save(); ctx.globalAlpha = 0.25 + 0.75 * act;
    ell(cx, cy, 20, 20); ctx.fillStyle = '#FFE066'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#FFF'; ctx.stroke(); ctx.restore();
  }
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.4); txt('짧게 3번  →  잠깐 쉬고', w / 2, 172, 28, '#FFFFFF', { stroke: null }); txt('멈추지 말고 계속!', w / 2, 226, 32, '#FFD23F', { stroke: null }); ctx.restore();
}
function wingDia(w, h, T, k) { // 날개를 흔들면 = 알았다
  ctx.fillStyle = '#DDF0FF'; ctx.fillRect(0, 0, w, h);
  txt('날개를 흔들면?', w / 2, 40, 34, '#2E5FA0', { stroke: null });
  const r = Math.sin(T * 6) * 0.9 * clamp(k * 2); dPlane(w / 2, 168, 0.52, 1, r, T);
  ctx.save(); ctx.globalAlpha = clamp(k * 2.4 - 0.9); ctx.translate(w / 2, h - 66); rrect(-150, -34, 300, 68, 24); fs('#FFFFFF', 5); txt('"알았다!" 확인 신호', 0, 11, 34, '#2E9E5B', { stroke: null }); ctx.restore();
}
function dDustCloud(x, y, s, T, k = 1) { // 지평선 먼지구름 (부드럽게 피어오르는 기둥)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const puff = (px, py, r, a, col) => { const g = ctx.createRadialGradient(px, py, r * 0.1, px, py, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(0.65, `rgba(${col},${a * 0.7})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(px, py, r, 0, TAU); ctx.fill(); };
  const kk = clamp(k * 1.3), H = 190 * kk;
  // 바닥에 깔리는 먼지 띠
  for (let i = 0; i < 7; i++) puff(-230 + i * 78 + Math.sin(T * 1.5 + i) * 8, 6 - Math.abs(i - 3) * 2, 70 + (i % 3) * 14, 0.8 * kk, '186,140,88');
  // 위로 솟는 기둥
  for (let i = 0; i < 12; i++) { const u = i / 11, py = -u * H, px = Math.sin(T * 0.9 + i * 0.8) * (10 + u * 26) + u * 24, r = (96 - u * 38) * (0.6 + 0.4 * kk); puff(px, py - 20, r, (0.85 - u * 0.35) * kk, i % 2 ? '176,128,78' : '200,156,102'); }
  ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.5 * clamp(k * 1.5); ctx.strokeStyle = '#C79A62'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = (T * 1.6 + i * 0.25) % 1; ctx.beginPath(); ctx.moveTo(x - 330 * s - ph * 80 * s, y + 10 + i * 9); ctx.lineTo(x - 200 * s - ph * 80 * s, y + 10 + i * 9); ctx.stroke(); } ctx.restore();
}
