'use strict';
// ───────── 시즌 5 · 고조선 공통: 배경 · 소품 · 인물 · HUD ─────────
const GHZ = 880;

// ── 배경: 초록 구릉 · 먼 산 · 움집 마을 ──
function gRainClouds(T, a) {
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a;
  for (const [cx, cy, rx, ry, c] of [[140, 250, 300, 120, '#59627A'], [520, 180, 380, 140, '#4C556C'], [900, 260, 320, 120, '#5B647C'], [300, 420, 320, 100, '#667088'], [800, 460, 300, 90, '#5F6982'], [540, 520, 420, 70, '#6C7690']]) { ell(cx + Math.sin(T * 0.4 + cx) * 12, cy, rx, ry); fs(c, 6); }
  ctx.restore();
}
function gStage(kind, T, camX = 300, o = {}) {
  const hz = o.hz || GHZ, n = o.night || 0, d = o.dusk || 0, rn = o.rain || 0;
  dSky(T, hz, Object.assign({ camX, clouds: rn ? false : undefined }, o));
  if (rn > 0.01) { ctx.save(); ctx.globalAlpha = 0.55 * rn; ctx.fillStyle = '#5F6B84'; ctx.fillRect(-W, -H, 3 * W, hz + H); ctx.restore(); gRainClouds(T, rn); }
  const tn = (c1, c2) => blH(c1, c2, n * 0.85);
  dDunes(hz, camX, 2.2, tn('#9FC2B8', '#243063'), tn('#C6DFD4', '#4B5A98'), 240, -6, 0.02, 560, { deep: '#6F9A8C', shade: 'rgba(40,80,90,.14)' });
  dDunes(hz, camX, 1.3, tn('#8CC27A', '#222F5A'), tn('#B9E39A', '#46558F'), 120, 10, 0.035, 330, { deep: '#5E9A4E', shade: 'rgba(30,90,40,.16)' });
  if (kind === 'village') for (const [wx, sc] of [[760, 0.3], [980, 0.24], [1240, 0.28]]) gHut(wx - camX * 0.05, hz + 34, sc, { T, smoke: o.smoke });
  dDunes(hz, camX, 3.1, tn('#7DB865', '#1F2A58'), tn('#A8D98A', '#46558F'), 90, 26, 0.07, 250, { deep: '#4F8A45', shade: 'rgba(30,80,40,.18)' });
  dGround(T, hz, camX, { far: '#AAD274', mid: '#93C25E', near: '#76AA4C', rip: 'rgba(40,100,40,.28)' });
  if (o.river) gRiver(T, hz + o.river[0], o.river[1], camX * 0.2);
  if (!o.noFar) for (const [wx, sc, k] of [[900, 0.5, 0], [1450, 0.42, 1], [2250, 0.55, 0], [60, 0.46, 1]]) { const x = ((wx - camX * 0.3) % 2600 + 2600) % 2600 - 400; gTree(x, hz + 48, sc, k); }
  if (n > 0.01) { ctx.save(); ctx.globalAlpha = n * 0.5; ctx.fillStyle = '#0C1440'; ctx.fillRect(-W, hz, 3 * W, H - hz + 600); ctx.restore(); }
  if (d > 0.01) { ctx.save(); ctx.globalAlpha = d * 0.3; ctx.fillStyle = '#E0603A'; ctx.globalCompositeOperation = 'multiply'; ctx.fillRect(-W, hz, 3 * W, H - hz + 600); ctx.restore(); }
  if (rn > 0.01) { ctx.save(); ctx.globalAlpha = 0.28 * rn; ctx.fillStyle = '#3E4A66'; ctx.fillRect(-W, hz, 3 * W, H - hz + 600); ctx.restore(); }
}
function stageG(kind, T, camX = 300, o = {}, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); gStage(kind, T, camX, o); }
function gFore(T, camX = 300, o = {}) { // 앞쪽 풀 둔덕
  const r = rng(41); for (let i = 0; i < 4; i++) { const x = ((r() * 1700 - camX * 0.7) % 1700 + 1700) % 1700 - 300, y = 1810 + r() * 80, w = 150 + r() * 170; ell(x, y, w, w * 0.18); ctx.fillStyle = o.col || '#86BF55'; ctx.fill(); ctx.strokeStyle = 'rgba(40,90,40,.55)'; ctx.lineWidth = 5; ctx.stroke(); }
}

// ── 나무 · 움집 · 연기 ──
function gTree(x, feet, s, k = 0) {
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (k === 0) {
    rrect(-16, -160, 32, 160, 10); fs('#8A5A32', 6);
    for (const [dx, dy, r, c] of [[-60, -190, 72, '#5FA848'], [62, -196, 68, '#5FA848'], [-4, -258, 88, '#74BC58'], [-8, -168, 78, '#68B04F']]) { ell(dx, dy, r, r * 0.86); fs(c, 6); }
  } else {
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.quadraticCurveTo(-26, -150, 8, -250); ctx.lineTo(24, -250); ctx.quadraticCurveTo(0, -140, 16, 0); ctx.closePath(); fs('#9A5A3A', 6);
    for (const [dx, dy, rx, ry] of [[-6, -190, 120, 34], [26, -240, 100, 30], [-24, -286, 92, 28], [6, -330, 66, 24]]) { ell(dx, dy, rx, ry); fs('#3F8A4A', 6); }
  }
  ctx.restore();
}
function gSmoke(x, y, T, s = 1, a = 1) {
  ctx.save(); for (let i = 0; i < 5; i++) { const ph = (T * 0.45 + i * 0.2) % 1; ctx.globalAlpha = a * 0.85 * (1 - ph) * Math.min(1, ph * 6); ell(x + Math.sin(ph * 6 + i) * 16 * s + ph * 30 * s, y - ph * 200 * s, (14 + ph * 30) * s, (12 + ph * 26) * s); ctx.fillStyle = '#EDEDEA'; ctx.fill(); } ctx.restore();
}
function gHut(x, feet, s, o = {}) { // 움집: 초가 지붕
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 8, 220, 26); ctx.fillStyle = 'rgba(30,60,30,.22)'; ctx.fill();
  ell(0, -6, 196, 40); fs('#A9794A', 6);
  const roof = () => { ctx.beginPath(); ctx.moveTo(-184, -14); ctx.quadraticCurveTo(-124, -150, -20, -252); ctx.lineTo(20, -252); ctx.quadraticCurveTo(124, -150, 184, -14); ctx.quadraticCurveTo(0, 22, -184, -14); ctx.closePath(); };
  roof(); fs('#D9B86A', 7);
  ctx.save(); roof(); ctx.clip(); ctx.strokeStyle = 'rgba(120,80,30,.45)'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { const u = -170 + i * 42; ctx.beginPath(); ctx.moveTo(u * 0.1, -250); ctx.quadraticCurveTo(u * 0.7, -120, u, 10); ctx.stroke(); } for (const yy of [-190, -130, -72]) { ctx.beginPath(); ctx.moveTo(-200, yy + 40); ctx.quadraticCurveTo(0, yy - 30, 200, yy + 40); ctx.stroke(); } ctx.restore();
  roof(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-36, -8); ctx.lineTo(-36, -66); ctx.quadraticCurveTo(0, -118, 36, -66); ctx.lineTo(36, -8); ctx.closePath(); fs('#3B2A1E', 5);
  rrect(-10, -268, 20, 30, 8); fs('#B98B45', 5);
  if (o.smoke) gSmoke(0, -268, o.T || 0, 1.2, 0.9);
  ctx.restore();
}

// ── 불 · 장작 · 돌 · 토기 ──
function gFlame(w, h) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-w, -h * 0.2, -w * 0.75, -h * 0.7, 0, -h); ctx.bezierCurveTo(w * 0.75, -h * 0.7, w, -h * 0.2, 0, 0); ctx.closePath(); }
function gLogs(x, feet, s = 1) {
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.save(); ctx.rotate(-0.16); rrect(-86, -28, 172, 34, 16); fs('#8A5A32', 6); ell(-86, -11, 9, 17); fs('#D9B07A', 4); ctx.restore();
  ctx.save(); ctx.rotate(0.16); rrect(-86, -28, 172, 34, 16); fs('#7A4E2A', 6); ell(86, -11, 9, 17); fs('#D9B07A', 4); ctx.restore();
  ctx.restore();
}
function gStones(x, feet, s = 1, side = 0, k = 1) { // side 0: 둥글게, -1: 왼쪽 반원(바람막이), 1: 오른쪽 반원
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); const n = side ? 6 : 11, cnt = Math.floor(n * clamp(k) + 0.001);
  for (let i = 0; i < cnt; i++) { const a = side ? (side < 0 ? Math.PI * (0.55 + 0.9 * i / (n - 1)) : Math.PI * (-0.45 + 0.9 * i / (n - 1))) : TAU * i / n; ell(Math.cos(a) * 130, Math.sin(a) * 26 + 4, 30, 20); fs(i % 2 ? '#A9AAA4' : '#BDBEB6', 5); }
  ctx.restore();
}
function gFire(x, feet, s, T, k = 1) { // k: 불 크기 0~1
  if (k <= 0.02) return; ctx.save(); ctx.translate(x, feet); ctx.scale(s, s);
  const gl = ctx.createRadialGradient(0, -80, 10, 0, -80, 360 * k + 80); gl.addColorStop(0, 'rgba(255,190,90,.42)'); gl.addColorStop(1, 'rgba(255,150,60,0)'); ctx.fillStyle = gl; ctx.fillRect(-460, -480, 920, 700);
  ctx.save(); ctx.lineJoin = 'round';
  for (const [w, h, c, ph] of [[70, 200, '#FF7A2B', 0], [52, 160, '#FFB32E', 1.3], [30, 100, '#FFF1A0', 2.4]]) { const fl = 1 + 0.12 * Math.sin(T * 11 + ph), sw = Math.sin(T * 7 + ph) * 6; ctx.save(); ctx.translate(sw, -10); ctx.scale(k * (1 + 0.05 * Math.cos(T * 9 + ph)), k * fl); gFlame(w, h); fs(c, ph ? 0 : 6); ctx.restore(); }
  ctx.restore(); ctx.restore();
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; for (let i = 0; i < 6; i++) { const ph = (T * 1.2 + i * 0.17) % 1; ell(x + Math.sin(ph * 8 + i * 2) * 50 * s, feet - (60 + ph * 260 * k) * s, 4 * s, 4 * s); ctx.fillStyle = `rgba(255,200,90,${0.9 * (1 - ph) * k})`; ctx.fill(); } ctx.restore();
}
function gPot(x, feet, s, T, o = {}) { // 토기('clay') · 스텐 냄비('steel')
  const steel = o.kind === 'steel', body = steel ? '#CBD2DC' : '#C98F5A', band = steel ? '#AEB6C2' : '#A9703E', rim = steel ? '#E8ECF2' : '#D9A06A';
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (steel) { rrect(-124, -88, 34, 16, 8); fs('#6B7280', 5); rrect(90, -88, 34, 16, 8); fs('#6B7280', 5); }
  ctx.beginPath(); ctx.moveTo(-96, -126); ctx.quadraticCurveTo(-120, -50, -70, -6); ctx.lineTo(70, -6); ctx.quadraticCurveTo(120, -50, 96, -126); ctx.closePath(); fs(body, 7);
  ctx.save(); ctx.clip(); ctx.fillStyle = band; ctx.fillRect(-130, -92, 260, 14); ctx.restore();
  ell(0, -126, 96, 26); fs(rim, 7); ell(0, -124, 80, 18); fs(o.water === false ? '#5A4636' : '#6FB6E4', 4);
  if (o.bubbles) { for (let i = 0; i < 6; i++) { const ph = (T * 2.2 + i * 0.31) % 1, bx = -50 + i * 20 + Math.sin(i * 2) * 6; ctx.globalAlpha = Math.min(1, (1 - ph) * 2) * o.bubbles; ell(bx, -124 - ph * 18, 7 + (i % 2) * 3, 5 + (i % 2) * 2); fs('rgba(255,255,255,.85)', 3, '#9ACBEA'); ctx.globalAlpha = 1; } }
  ctx.restore();
  if (o.steam) { ctx.save(); for (let i = 0; i < 5; i++) { const ph = (T * 0.8 + i * 0.2) % 1; ctx.globalAlpha = o.steam * 0.8 * (1 - ph) * Math.min(1, ph * 5); ell(x + (-40 + i * 20 + Math.sin(ph * 6 + i) * 14) * s, feet - (150 + ph * 170) * s, (16 + ph * 22) * s, (14 + ph * 20) * s); ctx.fillStyle = '#FFFFFF'; ctx.fill(); } ctx.restore(); }
}
function gRiver(T, y, h, camX = 0, o = {}) { // 가로 강
  ctx.save(); ctx.beginPath(); for (let x = -W; x <= 2 * W; x += 40) { const yy = y + Math.sin((x + camX * 0.5) / 160) * 14; x === -W ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); }
  for (let x = 2 * W; x >= -W; x -= 40) ctx.lineTo(x, y + h + Math.sin((x + camX * 0.5) / 190 + 1.3) * 16); ctx.closePath();
  const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, o.c0 || '#8ED2F0'); g.addColorStop(1, o.c1 || '#4C9FD6'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#3C7A5A'; ctx.stroke();
  ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; const r = rng(9);
  for (let i = 0; i < 28; i++) { const x = ((r() * (W + 600) + T * (50 + r() * 50) - camX * 0.3) % (W + 600) + (W + 600)) % (W + 600) - 300, yy = y + 20 + r() * (h - 40), L = 30 + r() * 60; ctx.beginPath(); ctx.moveTo(x, yy); ctx.lineTo(x + L, yy + Math.sin(i) * 3); ctx.stroke(); }
  ctx.restore();
}
function gGrassTuft(x, feet, s = 1, col = '#D9C27A') { ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineCap = 'round'; for (let i = -4; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(i * 8, 0); ctx.quadraticCurveTo(i * 12, -26, i * 20, -50 + Math.abs(i) * 3); ctx.lineWidth = 11; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke(); } ctx.restore(); }
function gSticks(x, feet, s = 1, n = 5) { ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const a = -0.5 + i * 0.22, L = 74 - i * 5; ctx.beginPath(); ctx.moveTo(-L / 2 * Math.cos(a), -L / 2 * Math.sin(a) - i * 3); ctx.lineTo(L / 2 * Math.cos(a), L / 2 * Math.sin(a) - i * 3); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#9A6A3E'; ctx.stroke(); } ctx.restore(); }
const stickHold = a => { ctx.save(); ctx.translate(0, -26); ctx.rotate(0.5); gSticks(0, 0, 0.95, 4); ctx.restore(); };

// ── 식물 · 곰 · 비 · 무지개 ──
function gMugwort(x, feet, s = 1) { // 쑥
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const [dx, ang, L] of [[-34, -0.4, 120], [-12, -0.15, 150], [14, 0.12, 140], [38, 0.38, 116], [0, 0, 100]]) {
    ctx.save(); ctx.translate(dx, 0); ctx.rotate(ang); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -L); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 4.5; ctx.strokeStyle = '#6A9F5A'; ctx.stroke();
    for (let j = 1; j <= 4; j++) for (const sd of [-1, 1]) { ctx.save(); ctx.translate(0, -L * j / 4.6); ctx.rotate(sd * 0.95); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(14, -10, 40 * (1.1 - j * 0.15), -2); ctx.quadraticCurveTo(14, 12, 0, 0); ctx.closePath(); fs(j % 2 ? '#8FC27A' : '#A6D38E', 4.5); ctx.restore(); }
    ctx.restore();
  }
  ctx.restore();
}
function gGarlic(x, feet, s = 1) { // 마늘
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(0, -76); ctx.quadraticCurveTo(-6, -64, -38, -34); ctx.quadraticCurveTo(-52, -2, -8, 0); ctx.lineTo(8, 0); ctx.quadraticCurveTo(52, -2, 38, -34); ctx.quadraticCurveTo(6, -64, 0, -76); ctx.closePath(); fs('#FBF8EE', 6);
  ctx.strokeStyle = 'rgba(120,100,70,.5)'; ctx.lineWidth = 4; for (const dx of [-16, 0, 16]) { ctx.beginPath(); ctx.moveTo(dx * 0.2, -66); ctx.quadraticCurveTo(dx * 1.9, -34, dx * 0.9, -2); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, -76); ctx.quadraticCurveTo(10, -100, 4, -122); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#6FB05A'; ctx.stroke();
  ctx.restore();
}
function gBear(x, feet, s, T, o = {}) { // 아기 곰. o.up(0~1): 일어서기, o.dip: 고개 숙임(먹기), o.flip
  const fl = o.flip || 1, up = o.up || 0, dip = o.dip || 0, br = Math.sin(T * 2.2) * 3;
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 6, 120, 18); ctx.fillStyle = 'rgba(30,50,20,.25)'; ctx.fill();
  const bh = 104 + up * 40;
  for (const sd of [-1, 1]) { ell(sd * 52, -22, 44, 26); fs('#7A4E32', 6); }
  ell(0, -bh - 8 + br * 0.4, 98, bh); fs('#8A5A3A', 7); ell(0, -bh + 4, 62, bh * 0.66); fs('#C99A72', 4);
  const hy = -bh * 2 - 56 + dip * 70 + br - up * 6;
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 66, hy - 52); ell(0, 0, 28, 28); fs('#8A5A3A', 6); ell(0, 2, 14, 14); ctx.fillStyle = '#C98F6A'; ctx.fill(); ctx.restore(); }
  ell(0, hy, 86, 76); fs('#8A5A3A', 7);
  ell(0, hy + 26, 44, 34); fs('#D9B08A', 5); ell(0, hy + 14, 14, 9); ctx.fillStyle = OL; ctx.fill();
  const eyeO = o.eyes === 'wide';
  for (const sd of [-1, 1]) { ell(sd * 34, hy - 8, eyeO ? 11 : 8, eyeO ? 13 : 10); ctx.fillStyle = OL; ctx.fill(); if (eyeO) { ell(sd * 34 - 3, hy - 12, 3.5, 3.5); ctx.fillStyle = '#fff'; ctx.fill(); } }
  ctx.beginPath(); ctx.moveTo(-14, hy + 40); ctx.quadraticCurveTo(0, hy + 52, 14, hy + 40); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 94, -bh * 1.1 - up * 20); ctx.rotate(sd * (0.35 + up * 0.5 + (o.armSw || 0))); ell(0, 0, 28, 56); fs('#7A4E32', 6); ctx.restore(); }
  if (o.hold) { ctx.save(); ctx.translate(-30, hy + 76 - dip * 26); o.hold(); ctx.restore(); }
  ctx.restore();
}
function gRainFx(T, a = 1, wind = 0.22) {
  if (a <= 0.01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round'; const r = rng(31);
  for (let i = 0; i < 130; i++) { const ph = (T * (1.5 + r() * 0.5) + r()) % 1, x = r() * (W + 300) - 150 - ph * 160, y = ph * (H + 240) - 120, L = 56 + r() * 56; ctx.globalAlpha = a * (0.3 + 0.4 * r()); ctx.lineWidth = 3 + r() * 3; ctx.strokeStyle = '#DCEBFF'; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - L * wind, y + L); ctx.stroke(); }
  ctx.restore();
}
function gRainbow(cx, cy, r, a = 1) { if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a * 0.75; ctx.lineWidth = 26; ctx.lineCap = 'butt'; ['#F0524F', '#F5964A', '#F7D548', '#62C16B', '#4AA3E8', '#5E6AD8', '#9A5CC9'].forEach((c, i) => { ctx.beginPath(); ctx.arc(cx, cy, r - i * 25, Math.PI, 0); ctx.strokeStyle = c; ctx.stroke(); }); ctx.restore(); }
function gDrip(x, y, T, a = 1, n = 3) { for (let i = 0; i < n; i++) { const ph = (T * 1.7 + i * 0.33) % 1; ctx.save(); ctx.globalAlpha = a * (1 - ph); ell(x + (i - 1) * 26, y + ph * 90, 5, 9); ctx.fillStyle = '#7CC4F0'; ctx.fill(); ctx.restore(); } }

// ── 고조선 사람 (삼베옷 · 상투). kind: 'kid' ──
function gVillager(x, feet, s, T, o = {}) {
  const fl = o.flip || 1, kid = o.kind === 'kid', bob = Math.sin(T * 3) * 2, tk = o.talk ? Math.abs(Math.sin(T * 12)) : 0, wk = o.walk || { legL: 0, legR: 0 };
  const K = kid ? 0.82 : 1, HZ = kid ? 1.12 : 1, CL = o.cloth || '#EFE6CF', CD = '#B5533C', SK = '#F4C9A0', HR = o.hair || '#2B2020';
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl * K, s * K); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 4, 80, 14); ctx.fillStyle = 'rgba(30,50,20,.22)'; ctx.fill();
  for (const sd of [-1, 1]) { const sw = (sd < 0 ? wk.legL : wk.legR) * 0.6; ctx.save(); ctx.translate(sd * 26, -66); ctx.rotate(sw * D2R); rrect(-18, 0, 36, 62, 14); fs('#E4D8B8', 6); rrect(-24, 46, 52, 22, 10); fs('#C9A45C', 6); ctx.restore(); }
  const arm = (sx, a, hold) => { ctx.save(); ctx.translate(sx * 68, -214 + bob); ctx.rotate(a); ctx.strokeStyle = OL; ctx.lineWidth = 48; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 100); ctx.stroke(); ctx.strokeStyle = CL; ctx.lineWidth = 36; ctx.stroke(); ell(0, 110, 24, 24); fs(SK, 5); if (hold) hold(); ctx.restore(); };
  arm(-1, o.armL == null ? 0.12 : o.armL, o.holdL);
  rrect(-74, -252 + bob, 148, 200, 56); fs(CL, 7);
  ctx.save(); rrect(-74, -252 + bob, 148, 200, 56); ctx.clip(); ctx.fillStyle = CD; ctx.fillRect(-80, -134 + bob, 160, 20); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-26, -250 + bob); ctx.lineTo(0, -200 + bob); ctx.lineTo(26, -250 + bob); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  arm(1, o.armR == null ? -0.12 : o.armR, o.holdR);
  const hy = -306 + bob, hr = 78 * HZ;
  if (kid) for (const sd of [-1, 1]) { ell(sd * 62, hy - 66, 26, 26); fs(HR, 6); }
  else { ell(0, hy - 90, 28, 30); fs(HR, 6); rrect(-12, hy - 70, 24, 12, 5); fs(CD, 4); }
  ell(0, hy + 2, hr, 72 * HZ); fs(SK, 6);
  ctx.save(); ell(0, hy + 2, hr, 72 * HZ); ctx.clip(); ctx.beginPath(); ctx.moveTo(-hr - 10, hy - 90); ctx.lineTo(hr + 10, hy - 90); ctx.lineTo(hr + 10, hy - 26); ctx.quadraticCurveTo(0, hy - 46, -hr - 10, hy - 26); ctx.closePath(); ctx.fillStyle = HR; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-hr, hy - 24); ctx.quadraticCurveTo(0, hy - 44, hr, hy - 24); ctx.lineWidth = 12; ctx.strokeStyle = CD; ctx.stroke();
  ell(0, hy + 2, hr, 72 * HZ); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  if (o.beard) { ctx.beginPath(); ctx.moveTo(-42, hy + 40); ctx.quadraticCurveTo(0, hy + 150, 42, hy + 40); ctx.quadraticCurveTo(0, hy + 74, -42, hy + 40); ctx.closePath(); fs('#EDEDED', 5); }
  for (const sd of [-1, 1]) { const wide = o.eyes === 'wide'; ell(sd * 28 * HZ, hy + 8, wide ? 12 : 9, wide ? 14 : 11); ctx.fillStyle = wide ? '#fff' : OL; ctx.fill(); if (wide) { ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); ell(sd * 28 * HZ, hy + 10, 5, 6); ctx.fillStyle = OL; ctx.fill(); } }
  if (kid) for (const sd of [-1, 1]) { ell(sd * 52, hy + 30, 14, 8); ctx.fillStyle = 'rgba(240,120,110,.45)'; ctx.fill(); }
  ell(0, hy + 22, 11, 9); fs('#E88A78', 4);
  if (tk > 0.15 || o.mouthO) { ell(0, hy + 50, 17, 7 + tk * 12); ctx.fillStyle = '#7A2A2A'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-15, hy + 48); ctx.quadraticCurveTo(0, hy + 58, 15, hy + 48); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke(); }
  ctx.restore();
}

// ── 소지품 아이콘 (시즌 5): 라이터 · 냄비 · 지퍼백 · 손전등 · 가위 · 수첩 · 쇼핑백 ──
const _iconBase = drawItemIcon; // 기본 소지품 아이콘 (5: 비닐 쇼핑백, 6: 가위)
function drawItemIconG(i, T) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (i === 4 || i === 6) { ctx.restore(); return _iconBase(i === 4 ? 6 : 5, T); }
  if (i === 0) { ctx.rotate(0.2); rrect(-12, -8, 24, 46, 7); fs('#E8423B', 5); rrect(-12, -22, 24, 18, 5); fs('#C9CED8', 5); ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(-8, -36, 0, -48); ctx.quadraticCurveTo(8, -36, 0, -24); fs('#FFB02E', 4); ell(0, 18, 5, 8); ctx.fillStyle = '#fff'; ctx.fill(); }
  else if (i === 1) { rrect(-30, -4, 60, 36, 9); fs('#D5DAE2', 5); ctx.fillStyle = '#B8BFCA'; ctx.fillRect(-30, 12, 60, 7); ell(0, -4, 30, 9); fs('#E8ECF2', 5); ell(0, -12, 7, 4); fs('#6B7280', 3); rrect(-44, 4, 15, 9, 4); fs('#6B7280', 4); rrect(29, 4, 15, 9, 4); fs('#6B7280', 4); }
  else if (i === 2) { rrect(-27, -22, 54, 46, 7); fs('rgba(230,246,255,.92)', 5); ctx.beginPath(); ctx.moveTo(-27, -11); ctx.lineTo(27, -11); ctx.lineWidth = 6; ctx.strokeStyle = '#3A7BD5'; ctx.stroke(); ell(-8, 8, 8, 6); ctx.fillStyle = '#7DB36B'; ctx.fill(); ell(10, 12, 6, 5); ctx.fillStyle = '#A6D38E'; ctx.fill(); }
  else if (i === 3) { ctx.rotate(0.5); rrect(-8, -4, 16, 42, 6); fs('#3A3F4A', 5); ctx.beginPath(); ctx.moveTo(-15, -4); ctx.lineTo(15, -4); ctx.lineTo(10, -24); ctx.lineTo(-10, -24); ctx.closePath(); fs('#F5B82E', 5); ell(0, -24, 10, 4); fs('#FFF6B0', 3); }
  else if (i === 5) { ctx.rotate(-0.12); rrect(-22, -30, 44, 60, 6); fs('#2E8B5A', 5); rrect(-10, -16, 26, 20, 3); fs('#fff', 3); ctx.fillStyle = OL; for (const yy of [-24, -10, 4, 18]) { ell(-22, yy, 4, 4); ctx.fill(); } ctx.beginPath(); ctx.moveTo(18, -34); ctx.lineTo(18, 10); ctx.lineWidth = 5; ctx.strokeStyle = '#F26B21'; ctx.stroke(); }
  ctx.restore();
}
if (typeof EP !== 'undefined' && EP.season === 5) { drawItemIcon = drawItemIconG; drawGauge = drawGaugeD; }
function iconHold(i, sc = 1.7, rot = 0, dy = -30) { return a => { ctx.save(); ctx.translate(0, dy); ctx.rotate(rot); ctx.scale(sc, sc); drawItemIconG(i, 0); ctx.restore(); }; }
const lighterHold = iconHold(0, 1.9, -0.2, -34), notebookHold = iconHold(5, 1.9, 0.1, -34), zipHold = iconHold(2, 1.9, 0.1, -34), potIconHold = iconHold(1, 1.7, 0, -26), torchHold = iconHold(3, 1.8, 0, -34), bagHoldG = iconHold(6, 1.8, 0.1, -34);

// ── 엘리베이터 문 밖 풍경 ──
function gojoDoor(T, OX, OY, OW, OH) {
  const g = ctx.createLinearGradient(0, OY, 0, OY + OH); g.addColorStop(0, '#8FD0F2'); g.addColorStop(0.5, '#FFF0C8'); g.addColorStop(1, '#B7DB8A'); ctx.fillStyle = g; ctx.fillRect(OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const sx = OX + OW * 0.72, sy = OY + OH * 0.28, hg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 360); hg.addColorStop(0, 'rgba(255,250,215,.95)'); hg.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = hg; ctx.fillRect(OX, OY, OW, OH); ell(sx, sy, 56, 56); ctx.fillStyle = '#FFFDF0'; ctx.fill();
  dDunes(OY + OH * 0.5, 0, 2.2, '#9FC2B8', '#C6DFD4', 210, -6, 0, 480); dDunes(OY + OH * 0.5, 0, 1.3, '#8CC27A', '#B9E39A', 110, 10, 0, 300); dDunes(OY + OH * 0.5, 0, 3.1, '#7DB865', '#A8D98A', 80, 30, 0, 230);
  const g2 = ctx.createLinearGradient(0, OY + OH * 0.58, 0, OY + OH); g2.addColorStop(0, '#9DC965'); g2.addColorStop(1, '#78AC4D'); ctx.fillStyle = g2; ctx.fillRect(OX, OY + OH * 0.58, OW, OH * 0.42);
  gHut(OX + OW * 0.32, OY + OH * 0.6, 0.34, { smoke: 1, T }); gTree(OX + OW * 0.12, OY + OH * 0.62, 0.5, 0); gTree(OX + OW * 0.86, OY + OH * 0.64, 0.5, 1);
  ctx.restore();
}
