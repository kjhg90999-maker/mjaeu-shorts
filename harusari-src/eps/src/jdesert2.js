'use strict';
// ───────── 사막 시즌 후반 (EP45~51) 소품 · 도식 ─────────
// ── 낙타 (옆모습, 기본은 오른쪽을 향함) ──
function dCamel(x, feet, s, T, o = {}) {
  const fl = o.flip || 1, wk = o.walk ? 1 : 0, ph = T * (o.spd || 6) + (o.ph || 0), bob = wk * Math.abs(Math.sin(ph)) * 7, up = o.head == null ? 1 : o.head;
  const C1 = o.col || '#D8A767', C2 = '#BC8643';
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 4, 138, 15); ctx.fillStyle = 'rgba(80,50,30,.2)'; ctx.fill();
  const leg = (lx, p, col) => {
    const sw = wk * Math.sin(ph + p) * 34, lift = wk * Math.max(0, Math.cos(ph + p)) * 18;
    ctx.beginPath(); ctx.moveTo(lx, -170 - bob); ctx.lineTo(lx + sw * 0.35, -88 - lift * 0.4); ctx.lineTo(lx + sw, -14 - lift);
    ctx.lineWidth = 36; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 24; ctx.strokeStyle = col; ctx.stroke();
    ell(lx + sw + 6, -9 - lift, 21, 10); fs('#7A5430', 4);
  };
  leg(-62, Math.PI, C2); leg(104, 0, C2);
  const tw = Math.sin(ph * 0.8) * 8;
  ctx.beginPath(); ctx.moveTo(-122, -214 - bob); ctx.quadraticCurveTo(-152, -180, -140 + tw, -128); ctx.lineWidth = 13; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = C2; ctx.stroke();
  ell(-140 + tw, -120, 10, 16); fs('#7A5430', 4);
  // 목과 머리
  const hx = 182, hy = lerp(-96, -372, up) - bob;
  ctx.beginPath(); ctx.moveTo(88, -232 - bob); ctx.quadraticCurveTo(hx - 16, lerp(-210, -250, up) - bob, hx - 10, hy + 16); ctx.lineWidth = 62; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 48; ctx.strokeStyle = C1; ctx.stroke();
  // 몸통 · 혹
  ell(-20, -296 - bob, 52, 46); fs(C1, 7);
  ell(0, -214 - bob, 142, 74); fs(C1, 7);
  ctx.save(); ell(0, -214 - bob, 142, 74); ctx.clip(); ell(10, -150 - bob, 150, 44); ctx.fillStyle = 'rgba(150,100,45,.28)'; ctx.fill(); ctx.restore();
  ell(0, -214 - bob, 142, 74); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.save(); ctx.strokeStyle = 'rgba(130,85,40,.55)'; ctx.lineWidth = 4; for (const [fx, fy] of [[-70, -230], [-30, -250], [40, -240], [80, -215]]) { ctx.beginPath(); ctx.moveTo(fx, fy - bob); ctx.lineTo(fx + 12, fy + 14 - bob); ctx.stroke(); } ctx.restore();
  leg(-84, 0, C1); leg(82, Math.PI, C1);
  // 머리
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(lerp(0.95, -0.14, up));
  ell(0, 0, 46, 28); fs(C1, 6); ell(42, 8, 30, 22); fs('#E8C694', 6);
  ell(54, 2, 4, 4); ctx.fillStyle = OL; ctx.fill();
  ctx.beginPath(); ctx.moveTo(30, 18); ctx.quadraticCurveTo(48, 24, 66, 16); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke();
  ell(-14, -24, 9, 17, -0.4); fs(C2, 5);
  if (o.eyes === 'closed') { ctx.beginPath(); ctx.moveTo(4, -9); ctx.quadraticCurveTo(12, -3, 20, -9); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); }
  else { ell(12, -8, 6, 7); ctx.fillStyle = OL; ctx.fill(); ell(14, -10, 2, 2); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore();
  ctx.restore();
}
// ── 전갈 (오른쪽을 향함, 꼬리는 등 위로 말림) ──
function dScorpion(x, y, s, T, o = {}) {
  const fl = o.flip || 1, wig = Math.sin(T * 5) * 5 * (o.alive === false ? 0 : 1), C = '#C27A35', C2 = '#9C5B22';
  ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s); ctx.rotate(o.rot || 0); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 6, 90, 10); ctx.fillStyle = 'rgba(70,45,25,.22)'; ctx.fill();
  ctx.strokeStyle = OL; for (const sd of [-1, 1]) for (let i = 0; i < 4; i++) { const bx = -14 + i * 16, by = 0, ex = bx + (i - 1.5) * 12 + (sd > 0 ? 6 : -6), ey = 20 + sd * 4, mm = o.alive === false ? 0 : Math.sin(T * 12 + i + sd) * 4; ctx.beginPath(); ctx.moveTo(bx, by + 4); ctx.lineTo(ex + mm, ey - 10); ctx.lineTo(ex + mm * 1.4, ey); ctx.lineWidth = 7; ctx.stroke(); }
  for (const [qx, qy, rx, ry] of [[-84, -4, 15, 13], [-62, -2, 19, 16], [-36, 0, 24, 19]]) { ell(qx, qy, rx, ry); fs(C2, 5); }
  ell(8, -2, 40, 24); fs(C, 6); ell(14, -8, 22, 10); ctx.fillStyle = 'rgba(255,225,170,.45)'; ctx.fill();
  const tail = bez([-96, -6], [-150, -30], [-136, -128], [-60, -134], 9);
  for (let i = 0; i < tail.length; i++) { const q = tail[i]; ell(q[0], q[1] + (i > 3 ? wig * (i - 3) * 0.3 : 0), 15 - i * 0.7, 15 - i * 0.7); fs(i % 2 ? C : C2, 5); }
  const e = tail[tail.length - 1]; ctx.beginPath(); ctx.moveTo(e[0] + 4, e[1] - 12 + wig * 0.8); ctx.quadraticCurveTo(e[0] + 40, e[1] - 6, e[0] + 38, e[1] + 24); ctx.quadraticCurveTo(e[0] + 22, e[1] + 6, e[0] - 2, e[1] + 10 + wig * 0.8); ctx.closePath(); fs('#6E3B14', 4);
  for (const sd of [-1, 1]) { const ax = 46, ay = sd * 9 - 2; ctx.beginPath(); ctx.moveTo(ax - 4, ay); ctx.lineTo(ax + 30, ay + sd * 10 - 6); ctx.lineWidth = 11; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = C2; ctx.stroke(); ell(ax + 44, ay + sd * 14 - 6, 20, 12, sd * 0.5); fs(C, 5); }
  for (const ex of [18, 30]) { ell(ex, -14, 4, 4); ctx.fillStyle = OL; ctx.fill(); }
  ctx.restore();
}
// ── 그늘진 큰 바위 (아래에 움푹한 그늘) ──
function dOverhang(x, feet, s, o = {}) {
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * (o.flip || 1), s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-230, 0); ctx.quadraticCurveTo(-250, -170, -140, -260); ctx.quadraticCurveTo(-30, -340, 90, -290); ctx.quadraticCurveTo(230, -230, 250, 0); ctx.closePath(); fs(o.col || '#B97D52', 8);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,230,180,.25)'; ctx.fillRect(-260, -360, 150, 380); ctx.fillStyle = 'rgba(80,40,25,.2)'; ctx.fillRect(110, -360, 160, 380);
  ctx.strokeStyle = 'rgba(100,60,40,.4)'; ctx.lineWidth = 5; for (const yy of [-90, -150, -210]) { ctx.beginPath(); ctx.moveTo(-250, yy); ctx.quadraticCurveTo(0, yy - 30, 260, yy + 8); ctx.stroke(); }
  ell(0, -6, 150, 96); ctx.fillStyle = 'rgba(40,24,30,.62)'; ctx.fill(); ell(0, -4, 110, 66); ctx.fillStyle = 'rgba(25,14,22,.5)'; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-230, 0); ctx.quadraticCurveTo(-250, -170, -140, -260); ctx.quadraticCurveTo(-30, -340, 90, -290); ctx.quadraticCurveTo(230, -230, 250, 0); ctx.closePath(); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
// ── 마른 강바닥 · 홍수 ──
function dBedGround(y0, camX = 0, a = 1) { // y0 아래를 갈라진 진흙+자갈로 덮는다
  ctx.save(); ctx.globalAlpha = a; ctx.setTransform(1, 0, 0, 1, 0, 0);
  const g = ctx.createLinearGradient(0, y0, 0, H); g.addColorStop(0, '#CDB48C'); g.addColorStop(1, '#B49468'); ctx.fillStyle = g; ctx.fillRect(0, y0, W, H - y0);
  const r = rng(61); ctx.strokeStyle = 'rgba(90,60,35,.55)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 34; i++) { let x = r() * W, y = y0 + 20 + r() * (H - y0 - 40); ctx.beginPath(); ctx.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (r() - 0.5) * 120; y += (r() - 0.2) * 70; ctx.lineTo(x, y); } ctx.stroke(); }
  for (let i = 0; i < 46; i++) { const x = r() * W, y = y0 + 14 + r() * (H - y0 - 30), sz = 6 + r() * 14; ell(x, y, sz * 1.5, sz); ctx.fillStyle = ['#8E7A62', '#A8927A', '#74645A'][i % 3]; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OL; ctx.stroke(); }
  ctx.restore();
}
function dBank(x0, x1, yTop, yBot, flip = 1, col = '#D9B27A') { // 강둑 (flip 1: 왼쪽이 높은 둑)
  ctx.save(); ctx.beginPath(); if (flip > 0) { ctx.moveTo(x0, yBot); ctx.lineTo(x0, yTop); ctx.quadraticCurveTo((x0 + x1) / 2, yTop + 20, x1, yBot); } else { ctx.moveTo(x1, yBot); ctx.lineTo(x1, yTop); ctx.quadraticCurveTo((x0 + x1) / 2, yTop + 20, x0, yBot); } ctx.closePath(); fs(col, 7);
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(150,100,50,.45)'; ctx.lineWidth = 4; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(x0 - 40, yTop + i * (yBot - yTop) / 5); ctx.quadraticCurveTo((x0 + x1) / 2, yTop + i * (yBot - yTop) / 5 - 24, x1 + 40, yTop + i * (yBot - yTop) / 5 + 10); ctx.stroke(); } ctx.restore();
  ctx.restore();
}
function dFlood(T, k, o = {}) { // 오른쪽에서 밀려오는 흙탕물. k: 0~1 (전선 위치), lvl: 수위(px)
  if (k <= 0.001) return; const y0 = o.y0 || 1340, lvl = (o.lvl == null ? 70 : o.lvl), fx = W + 260 - k * (W + 560);
  ctx.save(); if (o.mirror) ctx.setTransform(-1, 0, 0, 1, W, 0); else ctx.setTransform(1, 0, 0, 1, 0, 0);
  const top = y0 - lvl, g = ctx.createLinearGradient(0, top, 0, H); g.addColorStop(0, '#A87C50'); g.addColorStop(1, '#6E4E32');
  ctx.beginPath(); ctx.moveTo(fx, y0 + 50); ctx.quadraticCurveTo(fx + 10, top - 70, fx + 90, top - 24);
  for (let x = fx + 90; x <= W + 40; x += 30) ctx.lineTo(x, top + Math.sin(x * 0.03 + T * 5) * 8 + Math.sin(x * 0.011 - T * 3) * 6);
  ctx.lineTo(W + 40, H + 20); ctx.lineTo(fx - 30, H + 20); ctx.closePath(); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.clip(); ctx.strokeStyle = 'rgba(255,240,210,.5)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const yy = top + 40 + i * 52, ox = ((T * (160 + i * 14) + i * 133) % 520); ctx.beginPath(); ctx.moveTo(W - ox, yy); ctx.lineTo(W - ox + 90, yy + 4); ctx.stroke(); }
  ctx.fillStyle = '#FFF8EC'; for (let i = 0; i < 9; i++) { const bx = fx + 6 + i * 11 + Math.sin(T * 8 + i) * 6, by = top - 40 + i * 9 + Math.cos(T * 7 + i) * 5; ell(bx, by, 22 - i, 17 - i * 0.7); ctx.fill(); }
  ctx.restore();
}
function dRainCloud(x, y, s, T, a = 1, o = {}) { // 멀리 있는 비구름 + 빗줄기
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  for (const [dx, dy, rx, ry, c] of [[-150, 20, 150, 60, '#6B7388'], [30, -20, 190, 80, '#5A6176'], [190, 24, 150, 58, '#707890'], [20, 40, 220, 50, '#4C5368']]) { ell(dx, dy, rx, ry); fs(c, 6); }
  ctx.strokeStyle = 'rgba(190,215,245,.85)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 22; i++) { const ph = (T * 2.4 + i * 0.37) % 1, rx = -240 + i * 22 + (i % 3) * 5, ry = 70 + ph * 220; ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 14, ry + 38); ctx.stroke(); }
  if (o.flash) { ctx.globalAlpha = a * o.flash; ctx.beginPath(); ctx.moveTo(10, 70); ctx.lineTo(-30, 150); ctx.lineTo(0, 150); ctx.lineTo(-40, 250); ctx.lineTo(50, 130); ctx.lineTo(18, 130); ctx.lineTo(48, 70); ctx.closePath(); fs('#FFE95A', 5); }
  ctx.restore();
}
// ── 모래 언덕 (EP47) ──
function duneSurf(x) { const b = x <= 700 ? 1640 - 490 * Math.pow(clamp((x + 140) / 840), 0.88) : 1150 + (x - 700) * 1.02, r = Math.max(0, 1 - Math.abs(x - 700) / 130); return b + r * r * 34; }
function dDuneHill(T, o = {}) {
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.beginPath(); ctx.moveTo(-60, 2000);
  for (let x = -60; x <= 1200; x += 20) ctx.lineTo(x, duneSurf(x)); ctx.lineTo(1200, 2000); ctx.closePath();
  const g = ctx.createLinearGradient(0, 1100, 0, 1800); g.addColorStop(0, '#F3D49A'); g.addColorStop(1, '#E2B570'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(700, 1146); for (let x = 700; x <= 1200; x += 20) ctx.lineTo(x, duneSurf(x)); ctx.lineTo(1200, 2000); ctx.lineTo(700, 2000); ctx.closePath(); ctx.fillStyle = 'rgba(160,100,50,.28)'; ctx.fill();
  ctx.strokeStyle = 'rgba(160,100,45,.35)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 14; i++) { const u = i / 14, yy = 1100 + u * 650; ctx.beginPath(); for (let x = -60; x <= 900; x += 40) { const sy = duneSurf(x) + 30 + u * 200 + Math.sin(x * 0.02 + i) * 6; x === -60 ? ctx.moveTo(x, sy) : ctx.lineTo(x, sy); } ctx.stroke(); } ctx.restore();
  ctx.beginPath(); for (let x = -60; x <= 1200; x += 20) x === -60 ? ctx.moveTo(x, duneSurf(x)) : ctx.lineTo(x, duneSurf(x)); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke();
  ctx.restore();
}
function dPawPrints(pts, T, a = 1) { ctx.save(); ctx.globalAlpha = a; for (const [x, y] of pts) { ell(x, y + 4, 26, 12); ctx.fillStyle = 'rgba(120,72,34,.72)'; ctx.fill(); ell(x - 32, y - 2, 9, 6); ctx.fill(); ell(x - 30, y + 12, 9, 6); ctx.fill(); } ctx.restore(); }
// ── 이슬 방울 ──
function dDew(x, y, w, h, T, k = 1, seed = 8) { // 표면 위에 맺히는 물방울
  const r = rng(seed), n = Math.floor(26 * k); ctx.save();
  for (let i = 0; i < n; i++) { const dx = x + r() * w, dy = y + r() * h, sz = 5 + r() * 7, tw = 0.6 + 0.4 * Math.sin(T * 3 + i); ell(dx, dy, sz, sz * 1.15); ctx.fillStyle = 'rgba(190,230,255,.9)'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(70,130,190,.9)'; ctx.stroke(); ell(dx - sz * 0.3, dy - sz * 0.35, sz * 0.28, sz * 0.28); ctx.fillStyle = `rgba(255,255,255,${tw})`; ctx.fill(); }
  ctx.restore();
}
// ── 구조: 헬기 · 구조대원 · SOS ──
function dHeli(x, y, s, T, o = {}) {
  const fl = o.flip || 1, tilt = o.tilt || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s); ctx.rotate(tilt); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // 꼬리 로터
  ctx.save(); ctx.translate(-286, -32); for (let i = 0; i < 2; i++) { ctx.rotate(T * 26 + i * Math.PI / 2); ctx.beginPath(); ctx.moveTo(0, -28); ctx.lineTo(0, 28); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(40,40,50,.7)'; ctx.stroke(); } ctx.restore();
  // 꼬리 · 동체
  ctx.beginPath(); ctx.moveTo(-70, -22); ctx.lineTo(-270, -34); ctx.lineTo(-296, -86); ctx.lineTo(-262, -86); ctx.lineTo(-240, -52); ctx.lineTo(-70, 20); ctx.closePath(); fs('#E8E4DC', 6);
  ell(0, 0, 112, 66); fs('#D8402F', 7);
  ctx.save(); ell(0, 0, 112, 66); ctx.clip(); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-120, 12, 240, 16); ctx.restore();
  ctx.beginPath(); ctx.moveTo(30, -50); ctx.quadraticCurveTo(100, -44, 108, 4); ctx.lineTo(30, 4); ctx.closePath(); fs('#A9DAF5', 5);
  rrect(-62, -38, 70, 40, 8); fs('#A9DAF5', 5);
  // 스키드
  ctx.strokeStyle = OL; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(-90, 88); ctx.lineTo(112, 88); ctx.moveTo(-50, 58); ctx.lineTo(-58, 88); ctx.moveTo(60, 58); ctx.lineTo(68, 88); ctx.stroke();
  // 메인 로터
  ctx.beginPath(); ctx.moveTo(0, -64); ctx.lineTo(0, -88); ctx.lineWidth = 12; ctx.stroke();
  const bl = 270 * (0.78 + 0.22 * Math.abs(Math.cos(T * 19))); ell(0, -92, 280, 14); ctx.fillStyle = 'rgba(70,70,90,.16)'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-bl, -92); ctx.lineTo(bl, -92); ctx.lineWidth = 11; ctx.strokeStyle = 'rgba(40,40,55,.8)'; ctx.stroke();
  ctx.restore();
}
function rotorWash(x, y, T, a = 1, w = 560) { // 헬기 바람으로 날리는 모래
  if (a <= 0.01) return; ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 34; i++) { const ph = (T * 1.8 + i * 0.131) % 1, dir = i % 2 ? 1 : -1, xx = x + dir * (30 + ph * w * 0.5) , yy = y - 10 - (i % 5) * 16 - ph * 40, L = 40 + (i % 4) * 22; ctx.globalAlpha = a * (1 - ph) * 0.7; ctx.strokeStyle = i % 3 ? '#F0D4A0' : '#FFF0CC'; ctx.lineWidth = 5 + (i % 3) * 2; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + dir * L, yy - 2); ctx.stroke(); } ctx.restore();
}
function dRanger(x, feet, s, T, o = {}) {
  const fl = o.flip || 1, bob = Math.sin(T * 3) * 2, tk = o.talk ? Math.abs(Math.sin(T * 12)) : 0, wk = o.walk || { legL: 0, legR: 0 };
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 4, 80, 14); ctx.fillStyle = 'rgba(80,50,30,.2)'; ctx.fill();
  for (const sd of [-1, 1]) { const sw = (sd < 0 ? wk.legL : wk.legR) * 0.6; ctx.save(); ctx.translate(sd * 26, -66); ctx.rotate(sw * D2R); rrect(-18, 0, 36, 62, 14); fs('#8A7A52', 6); rrect(-24, 46, 52, 22, 10); fs('#3B2E22', 6); ctx.restore(); }
  const arm = (sx, a, hold) => { ctx.save(); ctx.translate(sx * 68, -214 + bob); ctx.rotate(a); ctx.strokeStyle = OL; ctx.lineWidth = 48; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 100); ctx.stroke(); ctx.strokeStyle = '#6E8F5A'; ctx.lineWidth = 36; ctx.stroke(); ell(0, 110, 24, 24); fs('#F4C9A0', 5); if (hold) hold(); ctx.restore(); };
  arm(-1, o.armL == null ? 0.12 : o.armL, o.holdL);
  rrect(-74, -252 + bob, 148, 200, 56); fs('#6E8F5A', 7);
  ctx.save(); rrect(-74, -252 + bob, 148, 200, 56); ctx.clip(); ctx.fillStyle = '#F26B21'; ctx.fillRect(-80, -240 + bob, 160, 130); ctx.fillStyle = '#F2F2E8'; ctx.fillRect(-80, -178 + bob, 160, 14); ctx.restore();
  rrect(-74, -252 + bob, 148, 200, 56); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -246 + bob); ctx.lineTo(0, -54); ctx.lineWidth = 5; ctx.stroke();
  arm(1, o.armR == null ? -0.12 : o.armR, o.holdR);
  const hy = -306 + bob; ell(0, hy + 2, 78, 72); fs('#F4C9A0', 6);
  ctx.save(); ell(0, hy + 2, 78, 72); ctx.clip(); ctx.beginPath(); ctx.moveTo(-90, hy - 66); ctx.lineTo(90, hy - 66); ctx.lineTo(90, hy - 18); ctx.quadraticCurveTo(0, hy - 38, -90, hy - 18); ctx.closePath(); ctx.fillStyle = '#F4F4EE'; ctx.fill(); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-90, hy - 22); ctx.quadraticCurveTo(0, hy - 42, 90, hy - 22); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-82, hy - 26); ctx.quadraticCurveTo(-82, hy - 92, 0, hy - 94); ctx.quadraticCurveTo(82, hy - 92, 82, hy - 26); ctx.lineWidth = 7; ctx.stroke(); rrect(-24, hy - 70, 48, 14, 6); fs('#D9453B', 4);
  ell(0, hy + 2, 78, 72); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  for (const sd of [-1, 1]) { const wide = o.eyes === 'wide'; ell(sd * 28, hy + 6, wide ? 12 : 9, wide ? 14 : 11); ctx.fillStyle = wide ? '#fff' : OL; ctx.fill(); if (wide) { ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); ell(sd * 28, hy + 8, 5, 6); ctx.fillStyle = OL; ctx.fill(); } }
  ell(0, hy + 20, 11, 9); fs('#E88A78', 4);
  if (tk > 0.15 || o.mouthO) { ell(0, hy + 50, 17, 7 + tk * 12); ctx.fillStyle = '#7A2A2A'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-15, hy + 48); ctx.quadraticCurveTo(0, hy + 58, 15, hy + 48); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke(); }
  ctx.restore();
}
function sosPts() { // 큰 글자 SOS (돌 위치 목록)
  const S = [[1, .2], [.78, .04], [.3, .02], [.02, .2], [.14, .42], [.5, .5], [.88, .6], [.98, .82], [.7, .98], [.26, .96], [0, .8]], pts = [];
  const along = (poly, ox, step) => { for (let i = 0; i < poly.length - 1; i++) { const a = poly[i], b = poly[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]) * 180, n = Math.max(1, Math.round(L / step)); for (let k = 0; k < n; k++) pts.push([ox + (a[0] + (b[0] - a[0]) * k / n) * 150, (a[1] + (b[1] - a[1]) * k / n) * 230]); } };
  along(S, 0, 36); for (let i = 0; i < 18; i++) { const a = i / 18 * TAU; pts.push([230 + 75 + Math.cos(a) * 75, 115 + Math.sin(a) * 115]); } along(S, 400, 36);
  return pts;
}
function dSOS(x, y, s, k, T, col) { // 땅에 돌로 만든 SOS. (x,y)는 글자 가운데 아래
  const P = sosPts(), n = Math.floor(P.length * clamp(k)); ctx.save(); ctx.translate(x - 275 * s, y - 230 * s); ctx.scale(s, s * 0.9);
  for (let i = 0; i < n; i++) { const [px, py] = P[i], pop = i === n - 1 ? 1.25 : 1; ell(px + 3, py + 8, 21 * pop, 11 * pop); ctx.fillStyle = 'rgba(60,40,25,.28)'; ctx.fill(); ell(px, py, 19 * pop, 15 * pop); fs((col || ['#5A4638', '#6B5546', '#4D3C30'])[i % 3], 5); ell(px - 5, py - 4, 7, 4); ctx.fillStyle = 'rgba(255,235,210,.35)'; ctx.fill(); }
  ctx.restore();
}
// ── 도식 공통 ──
function dBg(w, h, title, col = '#FFF4DC') { ctx.fillStyle = col; ctx.fillRect(0, 0, w, h); txt(title, w / 2, 40, 32, '#B4561F', { stroke: null }); }
function dX(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 40, 40); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 7; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-26, -26); ctx.lineTo(26, 26); ctx.moveTo(26, -26); ctx.lineTo(-26, 26); ctx.stroke(); ctx.restore(); }
function dPerson(x, foot, s = 1, col = '#4B6BB5', o = {}) { ctx.save(); ctx.translate(x, foot); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; if (o.arms) { for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 14, -34); ctx.lineTo(sd * (o.arms === 'Y' ? 40 : 30), o.arms === 'Y' ? -78 : -14); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = col; ctx.stroke(); } } rrect(-16, -40, 32, 46, 12); fs(col, 5); ell(0, -58, 16, 16); fs('#F5D6B5', 5); ctx.restore(); }
function dArr(x0, y0, x1, y1, col = '#2E6FB0', lw = 7) { const a = Math.atan2(y1 - y0, x1 - x0); ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.moveTo(x1 - Math.cos(a - 0.5) * 20, y1 - Math.sin(a - 0.5) * 20); ctx.lineTo(x1, y1); ctx.lineTo(x1 - Math.cos(a + 0.5) * 20, y1 - Math.sin(a + 0.5) * 20); ctx.stroke(); ctx.restore(); }
function dTag(s, x, y, size, col) { txt(s, x, y, size, col, { stroke: null }); }
function pop2(k, a, b) { return eoBack(seg(k, a, b)); }

// ── EP45 · 먼지구름 · 거리 · 비켜서기 ──
function cloudDia(w, h, T, k) {
  dBg(w, h, '먼지구름 구별법'); const k1 = pop2(k, 0.0, 0.3), k2 = pop2(k, 0.35, 0.7);
  ctx.save(); ctx.translate(w * 0.26, h - 92); ctx.scale(k1, k1); ctx.beginPath(); ctx.moveTo(-86, 0); ctx.lineTo(-86, -80); for (let i = 0; i <= 8; i++) ctx.lineTo(-86 + i * 21.5, -108 - 12 * Math.sin(i * 1.7 + T * 3)); ctx.lineTo(86, 0); ctx.closePath(); fs('#B8864F', 6); ctx.restore();
  txt('모래폭풍', w * 0.26, h - 52, 26, '#8A4F1A', { stroke: null }); if (k > 0.5) dTag('높고 넓은 벽', w * 0.26, 88, 22, '#C0392B');
  ctx.save(); ctx.translate(w * 0.74, h - 92); ctx.scale(k2, k2); for (const [dx, dy, r] of [[-50, -14, 30], [-8, -26, 36], [40, -18, 30]]) { ell(dx, dy, r, r * 0.7); fs('#C9A06B', 5); } for (const dx of [-36, 4, 40]) { ell(dx, 0, 16, 10); fs('#8A5A32', 4); } ctx.restore();
  txt('동물 무리', w * 0.74, h - 52, 26, '#8A4F1A', { stroke: null }); if (k > 0.8) dTag('낮고 발자국', w * 0.74, 88, 22, '#2E9E5B');
}
function farDia(w, h, T, k) {
  dBg(w, h, '거리를 두고 지켜봐요'); const k1 = pop2(k, 0, 0.3), k2 = pop2(k, 0.25, 0.55), gy = h - 92;
  ctx.fillStyle = '#E6BE7C'; ctx.fillRect(0, gy + 6, w, h - gy);
  ctx.save(); ctx.translate(w * 0.14, gy); ctx.scale(k1, k1); dPerson(0, 0, 1.1); ctx.restore();
  ctx.save(); ctx.translate(w * 0.82, gy + 4); ctx.scale(k2 * 0.27, k2 * 0.27); dCamel(0, 0, 1, T, { flip: -1, head: 0.2 }); ctx.restore();
  if (k > 0.5) { const a = clamp((k - 0.5) * 3); ctx.save(); ctx.globalAlpha = a; dArr(w * 0.27, gy - 36, w * 0.68, gy - 36, '#2E6FB0', 6); dArr(w * 0.68, gy - 36, w * 0.27, gy - 36, '#2E6FB0', 6); txt('멀리서 조용히', w * 0.47, gy + 32, 26, '#2E6FB0', { stroke: null }); ctx.restore(); }
  if (k > 0.8) { ctx.save(); ctx.globalAlpha = clamp((k - 0.8) * 5); txt('쫓기 · 만지기는 금물', w * 0.47, gy + 64, 22, '#C0392B', { stroke: null }); ctx.restore(); }
}
function sideDia(w, h, T, k) {
  dBg(w, h, '길을 내줘요'); const k1 = pop2(k, 0, 0.25), mv = eio(seg(k, 0.35, 0.75));
  ctx.fillStyle = '#E6BE7C'; rrect(30, h * 0.4, w - 60, 90, 20); ctx.fill(); ctx.strokeStyle = 'rgba(160,100,45,.45)'; ctx.lineWidth = 4; ctx.setLineDash([14, 14]); ctx.beginPath(); ctx.moveTo(50, h * 0.4 + 45); ctx.lineTo(w - 50, h * 0.4 + 45); ctx.stroke(); ctx.setLineDash([]);
  ctx.save(); ctx.globalAlpha = k1; for (let i = 0; i < 3; i++) { const cx = w - 90 - i * 90 - ((T * 60) % 90), cy = h * 0.4 + 45; ell(cx, cy, 30, 20); fs('#C9A06B', 5); ell(cx + 28, cy - 14, 12, 9); fs('#C9A06B', 4); } ctx.restore();
  dArr(w - 40, h * 0.4 - 18, 90, h * 0.4 - 18, '#8A4F1A', 6);
  const px = w * 0.38, py = lerp(h * 0.4 + 70, h - 80, mv); dPerson(px, py + 20, 1.0); if (k > 0.5) dArr(px + 60, h * 0.4 + 60, px + 60, h - 90, '#2E6FB0', 6);
  if (k > 0.75) { dTag('옆으로 비켜서요', w * 0.62, h - 54, 28, '#2E6FB0'); }
}
// ── EP46 · 신발 · 틈 · 전갈 ──
function shoeDia(w, h, T, k) {
  dBg(w, h, '신기 전에 털어요'); const rot = eio(seg(k, 0.1, 0.45)), sh = Math.sin(T * 18) * (1 - seg(k, 0.5, 0.7)) * 5 * rot;
  ctx.save(); ctx.translate(w * 0.42, h * 0.42); ctx.rotate(lerp(0, 2.5, rot) + sh * 0.02); ctx.scale(1.9, 1.9); drawShoe(0, 0, 1, 0, 0, 0); ctx.restore();
  const f = eio(seg(k, 0.45, 0.8)); if (k > 0.45) { ctx.save(); ctx.globalAlpha = clamp(f * 2); dScorpion(w * 0.42 + 60 - f * 40, lerp(h * 0.42 + 40, h - 80, f), 0.42, T); ctx.restore(); }
  dArr(w * 0.78, h * 0.3, w * 0.78, h * 0.62, '#2E6FB0', 6); if (k > 0.7) { dTag('거꾸로 톡톡', w * 0.75, h * 0.72, 26, '#2E6FB0'); }
  if (k > 0.85) { ctx.save(); ctx.translate(w * 0.18, h - 40); checkMark(0, 0, 0.5); ctx.restore(); dTag('확인 후 신기', w * 0.5, h - 30, 26, '#2E9E5B'); }
}
function stickDia(w, h, T, k) {
  dBg(w, h, '틈은 막대로 확인'); const k1 = pop2(k, 0, 0.3), st = eio(seg(k, 0.3, 0.7));
  ctx.save(); ctx.translate(w * 0.6, h - 70); ctx.scale(0.8, 0.8); dRock(0, 0, 1.0, { col: '#B97D52' }); ctx.restore();
  ell(w * 0.6 - 20, h - 120, 46, 18); ctx.fillStyle = 'rgba(30,18,24,.75)'; ctx.fill();
  ctx.save(); ctx.translate(lerp(w * 0.16, w * 0.52, st), lerp(h - 190, h - 120, st)); ctx.rotate(0.45); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(70, 0); ctx.stroke(); ctx.strokeStyle = '#B07A45'; ctx.lineWidth = 9; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalAlpha = k1; dPerson(w * 0.12, h - 66, 1.0); ctx.restore();
  if (k > 0.75) { ctx.save(); ctx.globalAlpha = clamp((k - 0.75) * 4); dX(w * 0.78, 100, 0.55); dTag('맨손 넣기', w * 0.5, 100, 26, '#C0392B'); ctx.restore(); }
}
function stingDia(w, h, T, k) {
  dBg(w, h, '쏘였다면'); const cols = ['#2E9EDC', '#9A6BD8', '#E8574B'], labs = ['씻기', '가만히', '도움 요청'];
  for (let i = 0; i < 3; i++) { const kk = pop2(k, i * 0.22, i * 0.22 + 0.3), cx = w * (0.2 + 0.3 * i), cy = h * 0.5; ctx.save(); ctx.translate(cx, cy); ctx.scale(kk, kk); ell(0, 0, 54, 54); fs('#fff', 6);
    if (i === 0) iconDrop(0, 4, 30, '#3AA7F0'); else if (i === 1) { for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.moveTo(-22 + q * 10, -14 + q * 12); ctx.lineTo(8 + q * 10, -14 + q * 12); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = cols[1]; ctx.stroke(); } } else { rrect(-12, -30, 24, 60, 8); fs(cols[2], 4); rrect(-30, -12, 60, 24, 8); fs(cols[2], 4); }
    ctx.restore(); txt(labs[i], cx, cy + 82, 26, cols[i], { stroke: null }); }
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('실제로는 바로 병원으로!', w / 2, h - 34, 28, '#C0392B', { stroke: null }); ctx.restore();
}
// ── EP47 · 모래 언덕 ──
function zigDia(w, h, T, k) {
  dBg(w, h, '오르막 걷기'); const k1 = eio(seg(k, 0.05, 0.5)), k2 = eio(seg(k, 0.5, 0.95));
  ctx.fillStyle = '#E6BE7C'; ctx.fillRect(30, 80, w - 60, h - 100);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.lineWidth = 7; ctx.setLineDash([10, 12]);
  ctx.strokeStyle = '#EA4A3D'; ctx.beginPath(); ctx.moveTo(w * 0.28, h - 60); ctx.lineTo(w * 0.28, lerp(h - 60, 110, k1)); ctx.stroke(); ctx.setLineDash([]);
  ctx.strokeStyle = '#2E9E5B'; ctx.lineWidth = 8; const zz = []; for (let q = 0; q < 6; q++) zz.push([w * (q % 2 ? 0.92 : 0.56), (h - 60) - q * (h - 170) / 5]);
  const n = k2 * (zz.length - 1), m = Math.floor(n); ctx.beginPath(); ctx.moveTo(zz[0][0], zz[0][1]); for (let q = 1; q <= m; q++) ctx.lineTo(zz[q][0], zz[q][1]); if (m < zz.length - 1) { const a = zz[m], b = zz[m + 1], u = n - m; ctx.lineTo(lerp(a[0], b[0], u), lerp(a[1], b[1], u)); } ctx.stroke(); ctx.restore();
  txt('직선', w * 0.28, h - 28, 24, '#C0392B', { stroke: null }); txt('지그재그', w * 0.74, h - 28, 24, '#2E9E5B', { stroke: null }); ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); dX(w * 0.28, 160, 0.5); ctx.translate(w * 0.74, 130); checkMark(0, 0, 0.5); ctx.restore();
}
function ridgeDia(w, h, T, k) {
  dBg(w, h, '단단한 모래를 밟아요'); const kk = eio(clamp(k * 1.4)), gy = h - 40;
  ctx.beginPath(); ctx.moveTo(20, gy); ctx.quadraticCurveTo(w * 0.35, gy - 20, w * 0.6, 118); ctx.lineTo(w * 0.62, 118); ctx.lineTo(w - 20, gy); ctx.closePath(); fs('#E6BE7C', 6);
  ctx.save(); ctx.beginPath(); ctx.moveTo(w * 0.62, 118); ctx.lineTo(w - 20, gy); ctx.lineTo(w * 0.62, gy); ctx.closePath(); ctx.fillStyle = 'rgba(160,100,50,.28)'; ctx.fill(); ctx.restore();
  for (let i = 0; i < 4; i++) dArr(w * 0.06 + i * 8, 150 + i * 36, w * 0.28 + i * 8, 150 + i * 36 + 4, 'rgba(60,120,190,.6)', 4);
  const a1 = clamp(kk * 2), a2 = clamp(kk * 2 - 1);
  ctx.save(); ctx.globalAlpha = a1; dPerson(w * 0.44, 190, 0.8); dTag('단단', w * 0.3, 300, 26, '#2E9E5B'); ctx.translate(w * 0.3, 262); checkMark(0, 0, 0.42); ctx.restore();
  ctx.save(); ctx.globalAlpha = a2; dTag('푹푹', w * 0.83, 268, 26, '#C0392B'); dX(w * 0.83, 222, 0.5); ctx.restore(); dTag('바람이 오는 쪽', w * 0.2, 126, 22, '#2E6FB0');
}
function lookDia(w, h, T, k) {
  dBg(w, h, '높은 곳에서 멀리'); const gy = h - 50; ctx.fillStyle = '#E6BE7C'; ctx.beginPath(); ctx.moveTo(0, gy + 40); ctx.quadraticCurveTo(w * 0.2, gy - 100, w * 0.34, gy - 110); ctx.quadraticCurveTo(w * 0.5, gy - 100, w * 0.62, gy + 40); ctx.closePath(); fs('#E6BE7C', 6);
  dPerson(w * 0.34, gy - 108, 0.9); const a = clamp(k * 1.6);
  ctx.save(); ctx.globalAlpha = a; ctx.setLineDash([8, 10]); ctx.strokeStyle = '#2E6FB0'; ctx.lineWidth = 4; for (const [x2, y2] of [[w * 0.8, gy - 150], [w * 0.9, gy - 50], [w * 0.74, gy - 6]]) { ctx.beginPath(); ctx.moveTo(w * 0.38, gy - 168); ctx.lineTo(x2, y2); ctx.stroke(); } ctx.setLineDash([]); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.5); ctx.translate(w * 0.8, gy - 150); ctx.scale(0.28, 0.28); dRock(0, 0, 1, {}); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.9); ctx.beginPath(); ctx.moveTo(w * 0.66, gy - 20); ctx.quadraticCurveTo(w * 0.78, gy - 52, w * 0.98, gy - 36); ctx.lineTo(w * 0.98, gy - 14); ctx.quadraticCurveTo(w * 0.78, gy - 30, w * 0.66, gy); ctx.closePath(); fs('#C9A878', 4); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('바위 · 마른 강바닥 · 길', w / 2, h - 12, 22, '#2E6FB0', { stroke: null }); ctx.restore();
}
// ── EP48 · 이슬 ──
function dewDia(w, h, T, k) {
  dBg(w, h, '이슬이 맺히는 이유'); const kk = eio(clamp(k * 1.3));
  ctx.save(); rrect(w * 0.18, h * 0.62, w * 0.64, 60, 14); fs('#9DB6D8', 6); ctx.restore(); dTag('밤새 식은 바위', w / 2, h * 0.62 + 36, 24, '#244A7A');
  ctx.save(); ctx.globalAlpha = 0.9; for (let i = 0; i < 4; i++) { const ph = (T * 0.8 + i * 0.25) % 1, x = w * (0.26 + i * 0.16); ctx.strokeStyle = '#E8A55A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.globalAlpha = (1 - ph) * 0.9; ctx.beginPath(); ctx.moveTo(x, 150 + ph * 100); ctx.quadraticCurveTo(x + 14, 190 + ph * 100, x, 230 + ph * 100); ctx.stroke(); } ctx.restore();
  dTag('촉촉한 공기', w * 0.5, 96, 24, '#C0701F'); dDew(w * 0.24, h * 0.62 - 6, w * 0.52, 8, T, kk, 3);
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); dTag('찬 표면 + 공기 속 수증기 → 물방울', w / 2, h - 28, 24, '#2E6FB0'); ctx.restore();
}
function wipeDia(w, h, T, k) {
  dBg(w, h, '모으는 방법'); const k1 = pop2(k, 0, 0.3), k2 = pop2(k, 0.3, 0.6), k3 = pop2(k, 0.6, 0.9);
  ctx.save(); ctx.translate(w * 0.2, h * 0.52); ctx.scale(k1, k1); ctx.beginPath(); ctx.moveTo(-44, -20); ctx.quadraticCurveTo(0, -30, 44, -18); ctx.lineTo(40, 24); ctx.quadraticCurveTo(0, 32, -40, 22); ctx.closePath(); fs('#FBF4E1', 5); dDew(-34, -14, 66, 30, T, 0.8, 5); ctx.restore(); dTag('① 닦아서', w * 0.2, h - 70, 24, '#8A4F1A');
  ctx.save(); ctx.translate(w * 0.5, h * 0.52); ctx.scale(k2, k2); ctx.rotate(0.3); ctx.beginPath(); ctx.moveTo(-14, -50); ctx.quadraticCurveTo(10, -10, -14, 36); ctx.quadraticCurveTo(-34, -10, -14, -50); ctx.lineWidth = 22; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 14; ctx.strokeStyle = '#FBF4E1'; ctx.stroke(); ctx.restore(); for (let i = 0; i < 3; i++) { const ph = (T * 1.4 + i * 0.3) % 1; if (k2 > 0.5) iconDrop(w * 0.5 + 10, h * 0.52 + 40 + ph * 40, 9, '#3AA7F0'); } dTag('② 짜서', w * 0.5, h - 70, 24, '#8A4F1A');
  ctx.save(); ctx.translate(w * 0.8, h * 0.52); ctx.scale(k3, k3); drawTumbler(0, 0, 0, 0.9, 0, 0); ctx.restore(); dTag('③ 담아요', w * 0.8, h - 70, 24, '#8A4F1A');
}
function sunDia(w, h, T, k) { // 해 뜨기 전에!
  dBg(w, h, '이른 아침에만'); const u = eio(clamp(k * 1.2)), sx = w * 0.78, sy = lerp(h * 0.78, h * 0.34, u);
  ctx.fillStyle = '#E6BE7C'; ctx.fillRect(0, h * 0.78, w, h * 0.22); ell(sx, sy, 46, 46); fs('#FFD94A', 6);
  ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = '#FFB020'; ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU + T; ctx.beginPath(); ctx.moveTo(sx + Math.cos(a) * 58, sy + Math.sin(a) * 58); ctx.lineTo(sx + Math.cos(a) * 76, sy + Math.sin(a) * 76); ctx.stroke(); } ctx.restore();
  dDew(w * 0.12, h * 0.7, w * 0.4, 28, T, 1 - u * 0.9, 4); ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); dTag('해가 뜨면 말라요', w * 0.36, h * 0.52, 28, '#C0392B'); dTag('해 뜨기 전에!', w * 0.36, h * 0.38, 30, '#2E6FB0'); ctx.restore();
}
// ── EP49 · 마른 강바닥 ──
function wadiDia(w, h, T, k) {
  dBg(w, h, '멀리 내린 비도 위험해요'); const gy = h - 60, kk = eio(clamp(k * 1.2));
  dRainCloud(w * 0.18, 150, 0.34, T, 1);
  ctx.fillStyle = '#E6BE7C'; ctx.fillRect(0, gy - 20, w, 80); ctx.beginPath(); ctx.moveTo(w * 0.38, gy - 20); ctx.lineTo(w * 0.46, gy + 26); ctx.lineTo(w * 0.86, gy + 26); ctx.lineTo(w * 0.94, gy - 20); ctx.closePath(); fs('#C9A878', 5);
  const wx = lerp(w * 0.18, w * 0.8, kk); ctx.save(); ctx.beginPath(); ctx.moveTo(w * 0.1, gy + 4); ctx.lineTo(wx, gy + 4); ctx.lineTo(wx + 10, gy - 14 - 16 * kk); ctx.lineTo(w * 0.1, gy - 4); ctx.closePath(); ctx.globalAlpha = 0.9; ctx.fillStyle = '#B98C5C'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(w * 0.66, gy + 16); ctx.scale(0.5, 0.5); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(0, -60); ctx.lineTo(40, 0); ctx.closePath(); fs('#E8574B', 6); ctx.restore();
  dArr(w * 0.25, gy + 12, w * 0.6, gy + 12, '#2E6FB0', 5); ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); dX(w * 0.66, gy - 70, 0.5); dTag('강바닥 야영', w * 0.66, 100, 24, '#C0392B'); ctx.restore();
}
function senseDia(w, h, T, k) { // 구름 · 천둥 · 물소리 징후
  dBg(w, h, '이런 신호가 오면'); const items = [['먼 먹구름', (x, y) => { ctx.save(); ctx.translate(x, y + 18); ctx.scale(0.17, 0.17); dRainCloud(0, 0, 1, T, 1); ctx.restore(); }], ['천둥소리', (x, y) => { ctx.beginPath(); ctx.moveTo(x + 6, y - 26); ctx.lineTo(x - 14, y + 4); ctx.lineTo(x, y + 4); ctx.lineTo(x - 10, y + 28); ctx.lineTo(x + 18, y - 6); ctx.lineTo(x + 4, y - 6); ctx.closePath(); fs('#FFD94A', 4); }], ['물 소리', (x, y) => { ctx.strokeStyle = '#3AA7F0'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(x - 24, y - 14 + i * 14); ctx.quadraticCurveTo(x - 8, y - 24 + i * 14, x + 8, y - 14 + i * 14); ctx.quadraticCurveTo(x + 18, y - 8 + i * 14, x + 26, y - 14 + i * 14); ctx.stroke(); } }]];
  items.forEach((it, i) => { const kk = pop2(k, i * 0.22, i * 0.22 + 0.3), cy = 118 + i * 82; ctx.save(); ctx.translate(w / 2, cy); ctx.scale(kk, kk); rrect(-170, -34, 340, 68, 20); fs('#fff', 6); ctx.save(); rrect(-170, -34, 340, 68, 20); ctx.clip(); it[1](-110, 0); ctx.restore(); txt(it[0], 40, 2, 30, OL, { stroke: null }); ctx.restore(); });
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); txt('→ 바로 높은 곳으로!', w / 2, h - 28, 30, '#C0392B', { stroke: null }); ctx.restore();
}
function escapeDia(w, h, T, k) {
  dBg(w, h, '대피 방향'); const gy = h - 70, mv = eio(seg(k, 0.15, 0.8));
  ctx.fillStyle = '#C9A878'; ctx.beginPath(); ctx.moveTo(w * 0.3, gy); ctx.lineTo(w * 0.7, gy); ctx.lineTo(w * 0.7, gy + 40); ctx.lineTo(w * 0.3, gy + 40); ctx.fill();
  ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(0, 120); ctx.lineTo(w * 0.22, 120); ctx.lineTo(w * 0.3, gy); ctx.closePath(); fs('#E6BE7C', 6); ctx.beginPath(); ctx.moveTo(w, gy); ctx.lineTo(w, 120); ctx.lineTo(w * 0.78, 120); ctx.lineTo(w * 0.7, gy); ctx.closePath(); fs('#E6BE7C', 6);
  const px = lerp(w * 0.5, w * 0.12, mv), py = lerp(gy, 120, mv); dPerson(px, py, 0.8);
  dArr(w * 0.46, gy - 30, w * 0.2, 150, '#2E9E5B', 6); ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); dTag('옆 · 위로!', w * 0.6, 170, 30, '#2E9E5B'); dX(w * 0.62, gy - 40, 0.45); dTag('물길 따라 달리기', w * 0.6, gy + 28, 20, '#C0392B'); ctx.restore();
}
// ── EP50 · SOS ──
function sosDia(w, h, T, k) {
  dBg(w, h, '하늘에서 보이게'); const gy = h - 80; ctx.fillStyle = '#E6BE7C'; ctx.fillRect(20, 80, w - 40, h - 100);
  ctx.save(); ctx.translate(w / 2, gy + 28); ctx.scale(0.26, 0.26); dSOS(0, 0, 1, clamp(k * 1.5), T); ctx.restore();
  const a = clamp(k * 2 - 1); ctx.save(); ctx.globalAlpha = a; dArr(w * 0.08, gy - 40, w * 0.08, gy - 150, '#2E6FB0', 5); dArr(w * 0.08, gy - 150, w * 0.08, gy - 40, '#2E6FB0', 5); dTag('크게', w * 0.2, gy - 96, 26, '#2E6FB0'); dTag('3m 이상', w * 0.82, 110, 26, '#C0392B'); ctx.restore();
}
function contrastDia(w, h, T, k) {
  dBg(w, h, '색 차이가 중요해요'); const k1 = pop2(k, 0, 0.3), k2 = pop2(k, 0.35, 0.65);
  for (const [cx, col, st, ok, lab, kk] of [[w * 0.27, '#E6BE7C', '#4D3C30', true, '어두운 돌', k1], [w * 0.73, '#E6BE7C', '#E0B777', false, '비슷한 색', k2]]) { ctx.save(); ctx.translate(cx, h * 0.5); ctx.scale(kk, kk); rrect(-84, -62, 168, 124, 22); fs(col, 6); for (let i = 0; i < 4; i++) { ell(-50 + i * 34, 0, 17, 13); fs(st, 4); } ctx.restore(); txt(lab, cx, h - 70, 26, OL, { stroke: null }); ctx.save(); ctx.globalAlpha = clamp((kk - 0.6) * 2.5); if (ok) { ctx.translate(cx, h - 30); checkMark(0, 0, 0.4); } else dX(cx, h - 28, 0.36); ctx.restore(); }
}
function lightDia(w, h, T, k) {
  dBg(w, h, '밤에는 불빛으로', '#10194A'); ctx.fillStyle = '#FFE066'; txt('밤에는 불빛으로', w / 2, 40, 32, '#FFE066', { stroke: null });
  const seq = [[0, 'S'], [1, 'S'], [2, 'S'], [3, 'L'], [4, 'L'], [5, 'L'], [6, 'S'], [7, 'S'], [8, 'S']]; let x = 36;
  seq.forEach(([i, t]) => { const wd = t === 'S' ? 26 : 62, on = k * 9 > i + 0.2, pulse = on ? 1 : 0.18; ctx.save(); ctx.globalAlpha = pulse; rrect(x, h * 0.46, wd, 34, 17); fs(on ? '#FFE95A' : '#5A6086', 4); if (on) { ctx.shadowColor = '#FFE95A'; ctx.shadowBlur = 24; rrect(x, h * 0.46, wd, 34, 17); ctx.fill(); } ctx.restore(); x += wd + 14; });
  txt('짧게 3 · 길게 3 · 짧게 3', w / 2, h * 0.74, 28, '#FFFFFF', { stroke: null }); ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); txt('SOS 신호', w / 2, h - 28, 30, '#FFE066', { stroke: null }); ctx.restore();
}
// ── EP51 · 구조 ──
function waveDia(w, h, T, k) {
  dBg(w, h, '크게 알려요'); const k1 = pop2(k, 0, 0.3), k2 = pop2(k, 0.35, 0.65);
  ctx.save(); ctx.translate(w * 0.27, h - 74); ctx.scale(1.5 * k1, 1.5 * k1); dPerson(0, 0, 1, '#4B6BB5', { arms: 'Y' }); ctx.restore(); txt('두 팔을 위로', w * 0.27, h - 22, 24, '#2E9E5B', { stroke: null });
  ctx.save(); ctx.translate(w * 0.73, h - 74); ctx.scale(1.5 * k2, 1.5 * k2); dPerson(0, 0, 1, '#4B6BB5', { arms: 'down' }); ctx.restore(); txt('한 손 · 작게', w * 0.73, h - 22, 24, '#C0392B', { stroke: null });
  ctx.save(); ctx.globalAlpha = clamp((k1 - 0.6) * 2.5); ctx.translate(w * 0.27, 90); checkMark(0, 0, 0.5); ctx.restore(); ctx.save(); ctx.globalAlpha = clamp((k2 - 0.6) * 2.5); dX(w * 0.73, 90, 0.5); ctx.restore();
}
function stayDia(w, h, T, k) {
  dBg(w, h, '자리를 지켜요'); const kk = eio(clamp(k * 1.2)); ctx.fillStyle = '#E6BE7C'; rrect(24, 84, w - 48, h - 108, 22); ctx.fill();
  ctx.save(); ctx.translate(w * 0.5, h * 0.55); ctx.scale(pop2(k, 0, 0.3), pop2(k, 0, 0.3)); ell(0, 30, 36, 12); ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fill(); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-46, -20, -30, -60, 0, -60); ctx.bezierCurveTo(30, -60, 46, -20, 0, 30); ctx.closePath(); fs('#E8574B', 6); ell(0, -24, 13, 13); fs('#fff', 4); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#2E6FB0'; ctx.lineWidth = 5; ctx.setLineDash([10, 10]); for (const [sx, sy] of [[w * 0.14, h * 0.3], [w * 0.88, h * 0.34], [w * 0.2, h * 0.84], [w * 0.86, h * 0.8]]) { const ex = lerp(sx, w * 0.5, kk * 0.8), ey = lerp(sy, h * 0.55, kk * 0.8); ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(ex, ey); ctx.stroke(); ell(sx, sy, 12, 12); ctx.fillStyle = '#2E6FB0'; ctx.fill(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); txt('구조대가 찾아와요', w / 2, h - 22, 28, '#2E6FB0', { stroke: null }); ctx.restore();
}
function restDia(w, h, T, k) {
  dBg(w, h, '구조된 뒤에도'); const k1 = pop2(k, 0, 0.3), k2 = pop2(k, 0.35, 0.65), k3 = pop2(k, 0.7, 1.0);
  ctx.save(); ctx.translate(w * 0.2, h * 0.5); ctx.scale(k1, k1); drawTumbler(0, 0, 0, 0.95, 0, 0); ctx.restore(); dTag('천천히 마시고', w * 0.2, h * 0.5 + 100, 24, '#2E6FB0');
  ctx.save(); ctx.translate(w * 0.5, h * 0.5); ctx.scale(k2, k2); rrect(-50, -14, 100, 44, 14); fs('#9ED8FF', 5); ctx.restore(); txt('Zzz', w * 0.5 + 20, h * 0.5 - 40 + Math.sin(T * 3) * 4, 30, '#7A4DD8', { stroke: null }); dTag('그늘에서 쉬고', w * 0.5, h * 0.5 + 100, 24, '#2E6FB0');
  ctx.save(); ctx.translate(w * 0.8, h * 0.5); ctx.scale(k3, k3); rrect(-16, -48, 32, 96, 14); fs('#fff', 5); rrect(-16, 0, 32, 48, 14); fs('#E8574B', 5); ell(0, 52, 26, 26); fs('#fff', 5); ctx.restore(); dTag('몸 상태 확인', w * 0.8, h * 0.5 + 100, 24, '#2E6FB0');
}
