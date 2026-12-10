'use strict';
// ───────── 시즌 3 · 북극 공통: 배경 · 소품 · HUD 아이콘 ─────────
const AHZ = 880;
function aSky(T, hz, o = {}) {
  const ov = o.over == null ? 0 : o.over; // 흐림(0~1)
  const g = ctx.createLinearGradient(0, -H, 0, hz + 40);
  g.addColorStop(0, ov > 0.5 ? '#AEB9C4' : '#7DB8E4'); g.addColorStop(0.55, ov > 0.5 ? '#CBD3DB' : '#BFE0F5'); g.addColorStop(1, ov > 0.5 ? '#E4E9EE' : '#F2F8FC');
  ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, hz + H + 60);
  if (o.sun !== false) { const sx = o.sunX == null ? 760 : o.sunX, sy = o.sunY == null ? 600 : o.sunY, big = o.sunR || 1;
    const hg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 420 * big); hg.addColorStop(0, `rgba(255,248,214,${0.9 - 0.5 * ov})`); hg.addColorStop(0.35, `rgba(255,244,214,${0.35 - 0.2 * ov})`); hg.addColorStop(1, 'rgba(255,244,214,0)'); ctx.fillStyle = hg; ctx.fillRect(sx - 440 * big, sy - 440 * big, 880 * big, 880 * big);
    ell(sx, sy, 56 * big, 56 * big); ctx.fillStyle = `rgba(255,252,236,${1 - 0.6 * ov})`; ctx.fill();
    ctx.save(); ctx.strokeStyle = `rgba(255,255,255,${0.35 - 0.25 * ov})`; ctx.lineWidth = 5; ell(sx, sy, 170 * big, 170 * big); ctx.stroke(); ctx.restore(); }
}
function aRidge(hz, camX, seed, col, amp, y0, par) {
  const r = rng(seed), pts = []; let x = -200; const off = -camX * par;
  while (x < W + 300) { pts.push([x + (off % 600), r()]); x += 90 + r() * 80; }
  ctx.beginPath(); ctx.moveTo(-300, hz + y0 + 4);
  pts.forEach(([px, v], i) => { const h = amp * (0.25 + v * 0.75); ctx.lineTo(px, hz + y0 - h * (i % 2 ? 1 : 0.45)); });
  ctx.lineTo(W + 400, hz + y0 + 4); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
}
function aGround(T, hz, camX, o = {}) {
  const g = ctx.createLinearGradient(0, hz, 0, H); g.addColorStop(0, o.far || '#EAF3F9'); g.addColorStop(0.35, '#F7FBFE'); g.addColorStop(1, o.near || '#E1EDF5'); ctx.fillStyle = g; ctx.fillRect(-W, hz, 3 * W, H - hz + 600);
  const vx = 540 - camX * 0.02, vy = hz - 30; ctx.save(); ctx.lineCap = 'round';
  const r = rng(21); ctx.strokeStyle = 'rgba(120,170,215,.35)'; ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) { const a = (i / 12 - 0.5) * 2.7 + (r() - 0.5) * 0.2, L = 500 + r() * 900; ctx.beginPath(); ctx.moveTo(vx + Math.sin(a) * 120, hz + 30 + r() * 20); ctx.quadraticCurveTo(vx + Math.sin(a) * L * 0.5 - camX * 0.1, hz + L * 0.35, vx + Math.sin(a) * L * 1.4 - camX * 0.18, hz + L * 0.95); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 7;
  for (let i = 0; i < 14; i++) { const yy = hz + 60 + Math.pow(i / 14, 1.7) * (H - hz), amp = 12 + i * 5, ph = r() * 6, off = (-camX * (0.08 + i * 0.05) + i * 130) % 360; ctx.globalAlpha = 0.8; for (let x = -360; x < W + 360; x += 360) { ctx.beginPath(); ctx.moveTo(x + off, yy); ctx.quadraticCurveTo(x + off + 90 * (1 + i * 0.1), yy - amp * 0.4, x + off + 200 * (1 + i * 0.12), yy); ctx.stroke(); } }
  ctx.restore();
}
function aBlocks(hz, camX, seed, par, n, s0, col = '#DCEBF6') { // 얼음 덩어리
  const r = rng(seed); for (let i = 0; i < n; i++) { const wx = r() * 1900 - 300, x = ((wx - camX * par) % 1900 + 1900) % 1900 - 360, s = s0 * (0.6 + r() * 0.8), y = hz + 40 + r() * 30;
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-44, -70); ctx.lineTo(-6, -104); ctx.lineTo(44, -62); ctx.lineTo(66, 0); ctx.closePath(); fs(col, 5, '#A9C8E0');
    ctx.beginPath(); ctx.moveTo(-6, -104); ctx.lineTo(10, -30); ctx.lineTo(66, 0); ctx.lineTo(44, -62); ctx.closePath(); ctx.fillStyle = 'rgba(160,200,235,.45)'; ctx.fill(); ctx.restore(); }
}
function aSpin(T, a = 1, wind = 0.5, seed = 5) { // 날리는 눈보라
  const r = rng(seed); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineCap = 'round';
  const n = Math.floor(50 * wind + 10);
  for (let i = 0; i < n; i++) { const ph = (T * (0.9 + wind * 1.2) + r()) % 1, x = W + 120 - ph * (W + 400), y = 300 + r() * 1500, L = 50 + r() * 110 * wind; ctx.globalAlpha = a * (0.25 + 0.5 * r()); ctx.lineWidth = 3 + r() * 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y - L * 0.12); ctx.stroke(); }
  ctx.restore();
}
function aStage(kind, T, camX = 300, o = {}) {
  const hz = o.hz || AHZ;
  aSky(T, hz, o);
  aRidge(hz, camX, 3, o.over ? '#C3CDD6' : '#D3E6F3', 120, 6, 0.03); aRidge(hz, camX, 8, o.over ? '#D5DCE3' : '#E4F0F8', 70, 18, 0.07);
  if (kind === 'edge') {
    // 바다얼음 가장자리: 오른쪽 열린 바다
    const wy = hz + 10, g = ctx.createLinearGradient(0, wy, 0, wy + 700); g.addColorStop(0, '#5FA5C8'); g.addColorStop(1, '#1F5F86'); ctx.fillStyle = g; ctx.fillRect(-W, wy, 3 * W, 760);
    const r = rng(33); for (let i = 0; i < 9; i++) { const x = ((r() * 1600 - camX * 0.15 + T * 6 * (r() - 0.5)) % 1600 + 1600) % 1600 - 260, y = wy + 30 + r() * 560, w = 80 + r() * 150; ell(x, y, w, w * 0.14); ctx.fillStyle = 'rgba(240,248,255,.9)'; ctx.fill(); }
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { const yy = wy + 40 + i * 70 + Math.sin(T * 1.5 + i) * 6; ctx.beginPath(); for (let x = -20; x <= W + 20; x += 40) ctx.lineTo(x, yy + Math.sin(x * 0.02 + T * 2 + i) * 5); ctx.stroke(); } ctx.restore();
    // 얼음판 (아래쪽)
    const iy = o.iceY || 1270; ctx.beginPath(); ctx.moveTo(-W, iy + 60); ctx.bezierCurveTo(100, iy - 20, 380, iy + 40, 640, iy - 10); ctx.bezierCurveTo(900, iy - 50, 1100, iy + 30, W + 300, iy); ctx.lineTo(W + 300, H + 400); ctx.lineTo(-W, H + 400); ctx.closePath(); fs('#F4F9FD', 6, '#B9D6EA');
    ctx.beginPath(); ctx.moveTo(-W, iy + 100); ctx.bezierCurveTo(100, iy + 20, 380, iy + 80, 640, iy + 30); ctx.bezierCurveTo(900, iy - 10, 1100, iy + 70, W + 300, iy + 40); ctx.strokeStyle = 'rgba(120,180,225,.7)'; ctx.lineWidth = 12; ctx.stroke();
  } else {
    aGround(T, hz, camX, o); aBlocks(hz, camX, 12, 0.12, 7, 0.5); aBlocks(hz, camX, 17, 0.22, 5, 0.85, '#E5F0F8');
  }
  if (o.glare) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,255,255,${0.28 * o.glare})`; ctx.fillRect(-W, -H, 3 * W, 3 * H); ctx.restore(); }
  if (o.wind) aSpin(T, 0.9, o.wind);
}
function stageA(kind, T, camX = 300, o = {}, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); aStage(kind, T, camX, o); }
function aFore(T, camX = 300, o = {}) { // 앞쪽 눈 더미
  const r = rng(41); for (let i = 0; i < 5; i++) { const x = ((r() * 1700 - camX * 0.7) % 1700 + 1700) % 1700 - 300, y = 1800 + r() * 90, w = 150 + r() * 160; ell(x, y, w, w * 0.2); ctx.fillStyle = 'rgba(248,252,255,.96)'; ctx.fill(); ctx.strokeStyle = 'rgba(160,200,230,.8)'; ctx.lineWidth = 5; ctx.stroke(); }
}
// ── 소지품 (북극 7종) ──
function drawItemIconA(i, T) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (i === 0) { drawTumbler(0, 2, 0, 0.7); }
  else if (i === 1) { // 핫팩
    ctx.rotate(-0.12); rrect(-28, -22, 56, 44, 8); fs('#F3F3EF', 5); ctx.fillStyle = '#E8423B'; ctx.fillRect(-28, -22, 56, 11); rrect(-28, -22, 56, 44, 8); fs(null, 5);
    txt('HOT', 0, 8, 17, '#E8423B', { stroke: null });
  } else if (i === 2) { // 선글라스
    ctx.beginPath(); ctx.moveTo(-34, -6); ctx.lineTo(34, -6); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 3, -10); ctx.lineTo(sd * 31, -10); ctx.quadraticCurveTo(sd * 31, 18, sd * 17, 18); ctx.quadraticCurveTo(sd * 3, 18, sd * 3, -10); ctx.closePath(); fs('#2A3447', 5); ctx.fillStyle = 'rgba(255,255,255,.35)'; ctx.fillRect(sd * 12 - 3, -6, 6, 10); }
  } else if (i === 3) { // 립밤
    rrect(-14, -6, 28, 36, 8); fs('#6FB7E8', 5); rrect(-11, -28, 22, 26, 6); fs('#F7B6C8', 5); ctx.fillStyle = '#fff'; ctx.fillRect(-14, 8, 28, 6);
  } else if (i === 4) { // 장갑 한 짝
    ctx.rotate(0.15); ctx.beginPath(); ctx.moveTo(-18, 26); ctx.lineTo(-20, -8); ctx.quadraticCurveTo(-22, -26, -10, -26); ctx.quadraticCurveTo(-4, -26, -3, -12); ctx.lineTo(-2, -28); ctx.quadraticCurveTo(6, -30, 8, -14); ctx.lineTo(10, -22); ctx.quadraticCurveTo(18, -22, 17, -6); ctx.lineTo(24, -4); ctx.quadraticCurveTo(32, 4, 20, 12); ctx.lineTo(18, 26); ctx.closePath(); fs('#D9534F', 5); ctx.fillStyle = '#8E2F2C'; ctx.fillRect(-18, 16, 36, 8);
  } else if (i === 5) { rrect(-30, -17, 60, 36, 8); fs('#3A3F4A', 5); ctx.fillStyle = '#EA4A3D'; ell(-16, 1, 4.5, 4.5); ctx.fill(); txt('0%', 8, 2, 20, '#EA4A3D', { stroke: null }); }
  else if (i === 6) { // 종이 쇼핑백
    ctx.beginPath(); ctx.moveTo(-24, -12); ctx.lineTo(24, -12); ctx.lineTo(28, 30); ctx.lineTo(-28, 30); ctx.closePath(); fs('#D8A66B', 5);
    ctx.beginPath(); ctx.moveTo(-12, -12); ctx.quadraticCurveTo(-12, -30, -2, -30); ctx.moveTo(12, -12); ctx.quadraticCurveTo(12, -30, 2, -30); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.fillRect(-12, 6, 24, 10);
  }
  ctx.restore();
}
if (typeof EP !== 'undefined' && EP.season === 3) { drawItemIcon = drawItemIconA; }

function arcticDoor(T, OX, OY, OW, OH, o = {}) { // 문 밖: 눈보라 + 하얀 곰
  const g = ctx.createLinearGradient(0, OY, 0, OY + OH); g.addColorStop(0, '#DCE6EE'); g.addColorStop(0.55, '#F1F5F9'); g.addColorStop(1, '#FFFFFF'); ctx.fillStyle = g; ctx.fillRect(OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const k = o.k == null ? 1 : o.k, bx = OX + OW * 0.46, by = OY + OH * 0.86, s = (0.95 + 0.6 * eio(clamp((T - 58.5) / 1.4))) * k;
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, s); ctx.globalAlpha = 0.95;
  const C = '#F4F7FA', E = '#B9C7D4'; ctx.lineJoin = 'round';
  ell(0, -120, 190, 110); fs(C, 8, E); for (const lx of [-120, -40, 80, 150]) { rrect(lx - 28, -90, 56, 100, 24); fs(C, 8, E); }
  ell(190, -170, 76, 68); fs(C, 8, E); ell(240, -150, 46, 36); fs(C, 8, E); ell(266, -164, 14, 11); fs('#2B3140', 4);
  ell(172, -230, 20, 20); fs(C, 8, E); ell(214, -226, 18, 18); fs(C, 8, E); ell(206, -178, 8, 10); fs('#2B3140', 3);
  ctx.restore();
  const r = rng(5); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const ph = (T * 2.2 + r()) % 1, x = OX + OW * 1.1 - ph * (OW * 1.4) + (r() - 0.5) * 120, y = OY + r() * OH + ph * 60, L = 40 + r() * 70; ctx.globalAlpha = 0.35 + 0.5 * r(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y - L * 0.22); ctx.stroke(); }
  ctx.restore();
}

// ── 하루 (시즌 3 복장: 코트) ──
const AHO = { coat: 1, hat: 0, cuff: 0, cup: 'none', vest: 0 };
function ha(x, feet, s, o) { hh(x, feet, s, Object.assign({}, AHO, o)); }
function HA(T, x, feet, o, s = 1.1) { groundShadow(x, feet + 6, 105 * s / 1.1, 0.28); ha(x, feet, s, Object.assign({ t: T }, o)); }
function haCr(T, x, feet, sy, o) { groundShadow(x, feet + 6, 105, 0.28); chh(x, feet, 1.1, sy, Object.assign({}, AHO, { t: T }, o)); }
// ── 엘리베이터 안 (북극 문 열림) ──
function elevRoomA(T, open, label, bearK = 1, bearX = 0.46) {
  const OX = 190, OY = 330, OW = 700, OH = 1010;
  const wg = ctx.createLinearGradient(0, 0, W, 0); wg.addColorStop(0, '#7D8795'); wg.addColorStop(0.5, '#B3BCC8'); wg.addColorStop(1, '#7D8795'); ctx.fillStyle = wg; ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (const x of [90, 990]) ctx.fillRect(x - 6, -H, 12, 3 * H); ctx.fillStyle = 'rgba(40,50,70,.14)'; ctx.fillRect(-W, -H, W + 150, 3 * H); ctx.fillRect(930, -H, W, 3 * H);
  const lg = ctx.createRadialGradient(540, 40, 20, 540, 40, 620); lg.addColorStop(0, 'rgba(255,248,214,.75)'); lg.addColorStop(1, 'rgba(255,248,214,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, 800);
  rrect(340, 150, 400, 96, 18); fs('#17151A', 7); ctx.save(); ctx.shadowColor = '#FF8A2B'; ctx.shadowBlur = 26; txt(label, 540, 200, 56, '#FF9A3D', { stroke: null }); ctx.shadowBlur = 0; ctx.restore();
  ctx.fillStyle = '#2A2830'; ctx.fillRect(OX, OY, OW, OH);
  if (open > 0.001) arcticDoor(T, OX, OY, OW, OH, { k: bearK });
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH);  ctx.clip();
  const pan = (x0) => { rrect(x0, OY, OW / 2, OH, 0); const g = ctx.createLinearGradient(x0, 0, x0 + OW / 2, 0); g.addColorStop(0, '#CBD4DE'); g.addColorStop(0.5, '#E6EBF1'); g.addColorStop(1, '#BFC9D5'); fs(g, 7); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 + 70, OY + 20, 26, OH - 40); ctx.fillRect(x0 + 160, OY + 20, 8, OH - 40); };
  pan(OX - open * OW / 2); pan(OX + OW / 2 + open * OW / 2); ctx.restore();
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 9; ctx.strokeRect(OX, OY, OW, OH);
  rrect(-10, 1010, 160, 20, 10); fs('#D5DAE2', 5); rrect(930, 1010, 160, 20, 10); fs('#D5DAE2', 5);
  const fg = ctx.createLinearGradient(0, 1340, 0, H); fg.addColorStop(0, '#9AA4B2'); fg.addColorStop(1, '#5B6371'); ctx.fillStyle = fg; ctx.fillRect(-W, 1340, 3 * W, H);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-W, 1340, 3 * W, 10);
}
function frostMarks(x, feet, s, a = 1) { // 코트 위 성에
  ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(235,248,255,.95)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  for (const [dx, dy, r] of [[-60, -250, 20], [48, -230, 24], [-30, -170, 16], [66, -150, 18], [-70, -110, 22], [20, -90, 18], [-8, -220, 14]]) { const cx = x + dx * s, cy = feet + dy * s; for (let k = 0; k < 3; k++) { const an = k * Math.PI / 3; ctx.beginPath(); ctx.moveTo(cx - Math.cos(an) * r, cy - Math.sin(an) * r); ctx.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); ctx.stroke(); } }
  ctx.restore();
}
function coatProp(a) { ctx.save(); ctx.translate(-6, -30); ctx.rotate(0.15); ctx.beginPath(); ctx.moveTo(-40, -48); ctx.bezierCurveTo(-60, -10, -52, 44, -20, 60); ctx.lineTo(40, 60); ctx.bezierCurveTo(64, 20, 56, -26, 36, -54); ctx.closePath(); fs(COAT_C, 6); ctx.beginPath(); ctx.moveTo(-34, -44); ctx.lineTo(0, -10); ctx.lineTo(34, -48); ctx.lineTo(10, -60); ctx.lineTo(-10, -60); ctx.closePath(); fs(COAT_H, 5); ctx.restore(); }
function tumblerProp(T, steam = 0) { return a => { ctx.save(); ctx.translate(0, -8); drawTumbler(0, 0, -0.1, 1.0, steam, T); ctx.restore(); }; }
function breath(x, y, T, a = 0.7) { steamPuffs(x, y, T, 3, 120, 34, a, 17); }
