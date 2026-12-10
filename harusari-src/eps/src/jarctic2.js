'use strict';
// ───────── 통산 28편~ 북극·남극 공통 2: 여우 · 곰 · 펭귄 · 눈 더미 · 소품 ─────────
const XC = '#F6FAFD', XE = '#9DB4D2', XSH = '#DCE9F4';

// ── 북극여우 (옆모습, 기본은 오른쪽을 봄) ──
function xFox(x, feet, s, T, o = {}) {
  const fl = o.flip == null ? 1 : o.flip, run = o.run || 0, ph = T * (o.spd || 13);
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.translate(0, -(run ? Math.abs(Math.sin(ph)) * 12 : 0) - (o.hop || 0));
  ctx.save(); ctx.translate(-88, -84); ctx.rotate(-0.55 + Math.sin(T * 4) * 0.1 - run * 0.3); ell(-34, 0, 68, 32); fs(XC, 6, XE); ctx.restore();
  const lg = (lx, a) => { ctx.save(); ctx.translate(lx, -50); ctx.rotate(a); rrect(-11, 0, 22, 56, 11); fs(XC, 6, XE); ctx.restore(); };
  lg(-52, run ? Math.sin(ph) * 0.8 : 0.05); lg(34, run ? -Math.sin(ph) * 0.8 : -0.05);
  ell(0, -88, 100, 46); fs(XC, 7, XE);
  ell(-10, -62, 70, 20); ctx.fillStyle = XSH; ctx.fill();
  lg(-26, run ? -Math.sin(ph + 1.2) * 0.8 : 0); lg(70, run ? Math.sin(ph + 1.2) * 0.8 : 0.04);
  ctx.save(); ctx.translate(98, -112 + (o.dip || 0)); ctx.rotate((o.headRot || 0) + (run ? Math.sin(ph) * 0.04 : 0));
  for (const ex of [-4, 22]) { ctx.beginPath(); ctx.moveTo(ex - 14, -26); ctx.lineTo(ex + 4, -66 - (ex > 0 ? 2 : 0)); ctx.lineTo(ex + 20, -26); ctx.closePath(); fs(XC, 6, XE); ctx.beginPath(); ctx.moveTo(ex - 6, -30); ctx.lineTo(ex + 4, -54); ctx.lineTo(ex + 12, -30); ctx.closePath(); ctx.fillStyle = '#F5C7CE'; ctx.fill(); }
  ell(0, 0, 42, 36); fs(XC, 7, XE);
  ell(38, 10, 30, 20); fs(XC, 6, XE); ell(62, 4, 8, 7); fs('#2B3140', 3);
  if (o.eyes === 'happy') { ctx.beginPath(); ctx.arc(10, -6, 9, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 5; ctx.strokeStyle = '#2B3140'; ctx.stroke(); }
  else { ell(10, -6, o.eyes === 'wide' ? 10 : 7, o.eyes === 'wide' ? 11 : 9); ctx.fillStyle = '#2B3140'; ctx.fill(); ell(12, -9, 3, 3); ctx.fillStyle = '#fff'; ctx.fill(); }
  if (o.carry) { ctx.save(); ctx.translate(58, 20); o.carry(); ctx.restore(); }
  ctx.restore(); ctx.restore();
}
// ── 북극여우 (정면 얼굴 · 구멍에서 빼꼼) k: 0~1 올라오는 정도 ──
function xFoxHead(x, y, s, T, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const tw = Math.sin(T * 7) * (o.twitch == null ? 1 : o.twitch) * 0.08;
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 50, -50); ctx.rotate(sd * (0.35 + tw)); ctx.beginPath(); ctx.moveTo(-26, 10); ctx.lineTo(0, -62); ctx.lineTo(26, 10); ctx.closePath(); fs(XC, 7, XE); ctx.beginPath(); ctx.moveTo(-13, 6); ctx.lineTo(0, -36); ctx.lineTo(13, 6); ctx.closePath(); ctx.fillStyle = '#F5C7CE'; ctx.fill(); ctx.restore(); }
  ell(0, 0, 84, 66); fs(XC, 7, XE);
  ell(-52, 22, 34, 24); fs(XC, 5, XE); ell(52, 22, 34, 24); fs(XC, 5, XE);
  const lx = (o.look || [0, 0])[0] * 5, ly = (o.look || [0, 0])[1] * 4, bl = o.blink && (T * 1.3 % 3) < 0.12;
  for (const sd of [-1, 1]) { if (o.eyes === 'happy') { ctx.beginPath(); ctx.arc(sd * 32, -6, 12, Math.PI * 1.1, Math.PI * 1.9); ctx.lineWidth = 6; ctx.strokeStyle = '#2B3140'; ctx.stroke(); } else if (bl) { ctx.beginPath(); ctx.moveTo(sd * 32 - 10, -4); ctx.lineTo(sd * 32 + 10, -4); ctx.lineWidth = 6; ctx.strokeStyle = '#2B3140'; ctx.stroke(); } else { ell(sd * 32 + lx, -4 + ly, 13, 15); ctx.fillStyle = '#2B3140'; ctx.fill(); ell(sd * 32 + lx + 4, -9 + ly, 4.5, 4.5); ctx.fillStyle = '#fff'; ctx.fill(); } }
  ctx.beginPath(); ctx.moveTo(-14, 20); ctx.quadraticCurveTo(0, 12, 14, 20); ctx.quadraticCurveTo(0, 36, -14, 20); ctx.closePath(); fs('#2B3140', 3);
  ctx.beginPath(); ctx.moveTo(0, 32); ctx.quadraticCurveTo(-10, 46, -20, 38); ctx.moveTo(0, 32); ctx.quadraticCurveTo(10, 46, 20, 38); ctx.lineWidth = 4; ctx.strokeStyle = '#2B3140'; ctx.stroke();
  ctx.restore();
}
// ── 북극곰 (옆모습, 오른쪽을 봄) ──
function xBear(x, feet, s, T, o = {}) {
  const fl = o.flip == null ? 1 : o.flip, ph = T * (o.spd || 3.2), walk = o.walk == null ? 1 : o.walk;
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const C = '#F4F7FA', E = '#B3C3D2';
  const leg = (lx, a) => { ctx.save(); ctx.translate(lx, -96); ctx.rotate(a); rrect(-30, 0, 60, 98, 26); fs(C, 8, E); ctx.restore(); };
  leg(-120, Math.sin(ph) * 0.35 * walk); leg(70, -Math.sin(ph) * 0.35 * walk);
  ctx.translate(0, -Math.abs(Math.sin(ph)) * 6 * walk);
  ell(0, -140, 196, 106); fs(C, 8, E);
  leg(-70, -Math.sin(ph) * 0.35 * walk); leg(124, Math.sin(ph) * 0.35 * walk);
  ctx.save(); ctx.translate(196, -178 + (o.dip || 0)); ctx.rotate((o.headRot || 0) + Math.sin(ph) * 0.03);
  ell(0, 0, 76, 66); fs(C, 8, E); ell(54, 24, 52, 38); fs(C, 7, E); ell(92, 14, 15, 12); fs('#2B3140', 4);
  ell(-18, -56, 20, 20); fs(C, 7, E); ell(22, -58, 18, 18); fs(C, 7, E);
  if (o.eyes === 'closed') { ctx.beginPath(); ctx.moveTo(18, -10); ctx.lineTo(40, -10); ctx.lineWidth = 6; ctx.strokeStyle = '#2B3140'; ctx.stroke(); } else { ell(30, -8, 8, 10); ctx.fillStyle = '#2B3140'; ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(60, 38); ctx.quadraticCurveTo(80, 44, 96, 34); ctx.lineWidth = 5; ctx.strokeStyle = '#2B3140'; ctx.stroke();
  ctx.restore(); ctx.restore();
}
// ── 펭귄 (오른쪽을 봄) ──
function xPeng(x, feet, s, T, o = {}) {
  const fl = o.flip == null ? 1 : o.flip, ph = T * (o.spd || 6) + (o.ph || 0), wad = o.still ? 0 : Math.sin(ph);
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ctx.translate(0, -Math.abs(wad) * 5); ctx.rotate(wad * 0.07);
  for (const sd of [-1, 1]) { ell(sd * 18 + 6, -4, 20, 9); fs('#F2A33A', 5); }
  ctx.save(); ctx.translate(-34, -108); ctx.rotate(0.35 + wad * 0.25 + (o.flap || 0)); ell(0, 24, 12, 38); fs('#2B3140', 5); ctx.restore();
  ell(0, -82, 50, 80); fs('#2B3140', 7);
  ell(10, -76, 33, 66); fs('#F8FAFC', 5, '#C8D3DE');
  ell(4, -156, 34, 32); fs('#2B3140', 7);
  ctx.beginPath(); ctx.moveTo(-2, -144); ctx.quadraticCurveTo(14, -130, 22, -122); ctx.quadraticCurveTo(20, -144, 4, -156); ctx.closePath(); ctx.fillStyle = '#F7C948'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(26, -162); ctx.lineTo(56, -154); ctx.lineTo(26, -146); ctx.closePath(); fs('#F2A33A', 4);
  if (o.eyes === 'wide') { ell(14, -166, 9, 9); fs('#fff', 3); ell(16, -166, 4, 4); ctx.fillStyle = OL; ctx.fill(); } else { ell(14, -166, 6.5, 6.5); ctx.fillStyle = '#fff'; ctx.fill(); ell(15, -166, 3, 3); ctx.fillStyle = OL; ctx.fill(); }
  ctx.save(); ctx.translate(30, -112); ctx.rotate(-0.35 - wad * 0.25 - (o.flap || 0)); ell(0, 24, 12, 38); fs('#2B3140', 5); ctx.restore();
  ctx.restore();
}
function xPengRow(T, camX, hz, n, seed, s0, par = 0.5, still = false) { // 먼 펭귄 무리
  const r = rng(seed);
  for (let i = 0; i < n; i++) { const wx = r() * 2000, x = ((wx - camX * par) % 2000 + 2000) % 2000 - 460, s = s0 * (0.7 + r() * 0.6), y = hz + 120 + r() * 220, fl = r() > 0.5 ? 1 : -1; xPeng(x, y, s, T, { flip: fl, ph: r() * 6, still, spd: 4 + r() * 3 }); }
}
// ── 눈 더미 / 눈 동굴 (반타원 돔) ──
function xDomeY(w, h, ux) { const k = 1 - Math.pow(ux / (w / 2), 2); return -h * Math.sqrt(Math.max(0, k)); }
function xMound(x, feet, w, h, o = {}) {
  ctx.save(); ctx.translate(x, feet); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const dome = () => { ctx.beginPath(); ctx.ellipse(0, 0, w / 2, Math.max(1, h), 0, Math.PI, TAU); ctx.closePath(); };
  ell(0, 6, w * 0.54, 20); ctx.fillStyle = 'rgba(120,150,190,.28)'; ctx.fill();
  dome(); fs(o.col || '#F8FBFE', 8, '#9DB4D2');
  ctx.save(); dome(); ctx.clip();
  const sg = ctx.createLinearGradient(-w / 2, 0, w / 2, 0); sg.addColorStop(0, 'rgba(255,255,255,0)'); sg.addColorStop(0.6, 'rgba(150,185,220,.10)'); sg.addColorStop(1, 'rgba(120,160,205,.36)'); ctx.fillStyle = sg; ctx.fillRect(-w / 2, -h - 4, w, h + 8);
  ctx.strokeStyle = 'rgba(150,185,220,.55)'; ctx.lineWidth = 4;
  for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.ellipse(0, 0, w / 2 * (i / 4.4), h * (i / 4.4), 0, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke(); }
  ctx.restore(); dome(); fs(null, 8, '#9DB4D2');
  const dk = o.door || 0;
  if (dk > 0.01) { const dw = Math.min(w * 0.17, 92) * dk, dh = Math.min(h * 0.5, 110) * dk; ctx.beginPath(); ctx.moveTo(-dw, 0); ctx.lineTo(-dw, -dh * 0.55); ctx.quadraticCurveTo(-dw, -dh, 0, -dh); ctx.quadraticCurveTo(dw, -dh, dw, -dh * 0.55); ctx.lineTo(dw, 0); ctx.closePath(); fs('#2E4A68', 7, '#9DB4D2'); ctx.save(); ctx.clip(); const g = ctx.createRadialGradient(0, -dh * 0.3, 4, 0, -dh * 0.3, dh); g.addColorStop(0, 'rgba(255,214,150,' + (0.55 * (o.glow || 0)) + ')'); g.addColorStop(1, 'rgba(255,214,150,0)'); ctx.fillStyle = g; ctx.fillRect(-dw, -dh, dw * 2, dh); ctx.restore(); }
  const vk = o.vent || 0;
  if (vk > 0.01) { const vx = w * 0.1, vy = xDomeY(w, h, vx) + 8; ell(vx, vy, 26 * vk, 17 * vk); fs('#1F3550', 6, '#9DB4D2'); }
  ctx.restore();
}
function xCutaway(w, h, T, k) { // 눈 동굴 단면도 (벽 두께 · 환기구)
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const cx = w * 0.56, gy = h * 0.84, R = w * 0.36, RH = h * 0.58, wk = 0.7;
  ctx.fillStyle = '#F8FBFE'; ctx.fillRect(0, gy, w, h - gy); ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx, gy, R, RH, 0, Math.PI, TAU); ctx.closePath(); fs('#FFFFFF', 7, '#7FA9D0');
  ctx.beginPath(); ctx.ellipse(cx, gy, R, RH, 0, Math.PI, TAU); ctx.closePath(); ctx.fillStyle = '#E3F0FA'; ctx.fill();
  ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.beginPath(); ctx.ellipse(cx, gy, R * wk, RH * wk, 0, Math.PI, TAU); ctx.closePath(); fs('#6F93B8', 6, '#7FA9D0'); ctx.restore();
  ctx.beginPath(); ctx.ellipse(cx, gy, R, RH, 0, Math.PI, TAU); ctx.closePath(); fs(null, 7, '#7FA9D0');
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.6); const ay = gy - 46, x0 = cx - R, x1 = cx - R * wk; ctx.strokeStyle = '#E8423B'; ctx.fillStyle = '#E8423B'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0 + 4, ay); ctx.lineTo(x1 - 4, ay); ctx.stroke();
  for (const [px, d] of [[x0 + 4, 1], [x1 - 4, -1]]) { ctx.beginPath(); ctx.moveTo(px, ay); ctx.lineTo(px + d * 16, ay - 12); ctx.lineTo(px + d * 16, ay + 12); ctx.closePath(); ctx.fill(); }
  txt('30cm', (x0 + x1) / 2, ay - 40, 44, '#E8423B', { stroke: '#fff', sw: 8 }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); const vx = cx + R * 0.1, vy = gy - RH * Math.sqrt(1 - 0.01) + 4; ctx.strokeStyle = '#2E9E5B'; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx, gy - RH * wk + 16); ctx.stroke(); ctx.strokeStyle = '#EAF5FD'; ctx.lineWidth = 8; ctx.stroke(); txt('환기구', vx + 6, vy - 34, 38, '#2E9E5B', { stroke: '#fff', sw: 8 }); ctx.restore();
  ell(cx, gy - 34, 30, 15); ctx.fillStyle = 'rgba(20,40,70,.25)'; ctx.fill();
}
// ── 소품 ──
function xFish(s = 1, o = {}) {
  ctx.save(); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-58, 0); ctx.lineTo(-92, -28); ctx.lineTo(-92, 28); ctx.closePath(); fs(o.tail || '#7FB2D6', 6);
  ell(0, 0, 66, 32); fs(o.col || '#A9CBE4', 7); ctx.fillStyle = 'rgba(255,255,255,.55)'; ell(4, 10, 50, 12); ctx.fill();
  ell(34, -6, 7, 7); ctx.fillStyle = '#fff'; ctx.fill(); ell(35, -6, 3.2, 3.2); ctx.fillStyle = OL; ctx.fill();
  if (o.frozen) { ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 4; for (const [a, b] of [[-30, -14], [-4, 6], [22, -12]]) { ctx.beginPath(); ctx.moveTo(a - 8, b); ctx.lineTo(a + 8, b); ctx.moveTo(a, b - 8); ctx.lineTo(a, b + 8); ctx.stroke(); } }
  ctx.restore();
}
function xFishHold(a) { ctx.save(); ctx.translate(2, -34); ctx.rotate(-0.5); xFish(0.62, { frozen: true }); ctx.restore(); }
function xBag(s = 1, o = {}) {
  ctx.save(); ctx.scale(s, s); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-52, -40); ctx.lineTo(52, -40); ctx.lineTo(62, 70); ctx.lineTo(-62, 70); ctx.closePath(); fs('#D8A66B', 7);
  ctx.beginPath(); ctx.moveTo(-26, -40); ctx.quadraticCurveTo(-26, -86, -4, -86); ctx.moveTo(26, -40); ctx.quadraticCurveTo(26, -86, 4, -86); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-26, 8, 52, 22);
  if (o.fish) { ctx.save(); ctx.translate(2, -52); ctx.rotate(-0.4); ell(-6, 0, 8, 8); ctx.restore(); }
  if (o.sealed) { ctx.strokeStyle = '#F7B6C8'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-54, -40); ctx.lineTo(54, -40); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-50, -44); ctx.lineTo(50, -44); ctx.stroke(); }
  ctx.restore();
}
function xBagHold(o = {}, s = 0.8) { return a => { ctx.save(); ctx.translate(0, -50); ctx.rotate(0.15); xBag(s, o); ctx.restore(); }; }
function xBalmHold(a) { ctx.save(); ctx.translate(0, -34); ctx.rotate(-0.3); ctx.scale(1.5, 1.5); drawItemIconA(3, 0); ctx.restore(); }
function xGloveHold(a) { ctx.save(); ctx.translate(0, -30); ctx.rotate(-0.2); ctx.scale(1.5, 1.5); drawItemIconA(4, 0); ctx.restore(); }
function xHotHold(a) { ctx.save(); ctx.translate(0, -26); ctx.rotate(-0.2); ctx.scale(1.4, 1.4); drawItemIconA(1, 0); ctx.restore(); }
function xTumblerHold(T, steam = 0, ang = -0.1) { return a => { ctx.save(); ctx.translate(0, -8); drawTumbler(0, 0, ang, 1.0, steam, T); ctx.restore(); }; }
function xSnowBall(x, y, r, a = 1) { ctx.save(); ctx.globalAlpha = a; ell(x, y, r, r * 0.92); fs('#FFFFFF', 5, '#9DB4D2'); ctx.restore(); }
function xBlock(x, y, w, h, o = {}) { // 눈 블록 (정면 + 윗면)
  ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(-w / 2, 0); ctx.lineTo(w / 2, 0); ctx.lineTo(w / 2, -h); ctx.lineTo(-w / 2, -h); ctx.closePath(); fs(o.col || '#F4F9FD', 6, '#9DB4D2');
  ctx.beginPath(); ctx.moveTo(-w / 2, -h); ctx.lineTo(-w / 2 + 22, -h - 22); ctx.lineTo(w / 2 + 22, -h - 22); ctx.lineTo(w / 2, -h); ctx.closePath(); fs('#FFFFFF', 5, '#9DB4D2');
  ctx.beginPath(); ctx.moveTo(w / 2, 0); ctx.lineTo(w / 2 + 22, -22); ctx.lineTo(w / 2 + 22, -h - 22); ctx.lineTo(w / 2, -h); ctx.closePath(); fs('#DCE9F4', 5, '#9DB4D2');
  ctx.restore();
}
function xCrumble(x, y, T, t0, n = 14, seed = 4, spread = 150) { // 부서지는 눈가루
  const u = T - t0; if (u < 0 || u > 1.3) return; const r = rng(seed);
  for (let i = 0; i < n; i++) { const a = -Math.PI * (0.15 + 0.7 * r()), v = 220 + 380 * r(), px = x + Math.cos(a) * v * u * (spread / 150), py = y + Math.sin(a) * v * u + 760 * u * u, rr = 7 + r() * 13; ctx.save(); ctx.globalAlpha = 1 - u / 1.3; ell(px, py, rr, rr * 0.9); fs('#FFFFFF', 4, '#9DB4D2'); ctx.restore(); }
}
function xScent(x, y, T, n = 4, a = 0.8, dir = 1) { // 냄새 물결
  ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ph = (T * 0.8 + i / n) % 1, yy = y - ph * 160, xx = x + dir * ph * 60 + Math.sin(T * 3 + i * 1.7) * 14; ctx.globalAlpha = a * (1 - ph) * 0.9; ctx.strokeStyle = '#7FD08A'; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(xx - 14, yy); ctx.quadraticCurveTo(xx, yy - 20, xx + 14, yy); ctx.quadraticCurveTo(xx + 28, yy + 20, xx + 42, yy); ctx.stroke(); }
  ctx.restore();
}
function xIceElev(x, feet, s, T, open, o = {}) { // 얼음 위에 서 있는 엘리베이터 문
  ctx.save(); ctx.translate(x, feet); ctx.scale(s, s); ctx.lineJoin = 'round';
  rrect(-170, -470, 340, 480, 18); fs('#8A94A3', 8);
  rrect(-132, -430, 264, 420, 8); fs('#2A2830', 6);
  if (open > 0.02) { const g = ctx.createLinearGradient(0, -430, 0, -10); g.addColorStop(0, '#FFF1C8'); g.addColorStop(1, '#FFD98A'); ctx.fillStyle = g; ctx.fillRect(-132, -430, 264, 420); }
  const hw = 132 * (1 - open), pan = (x0, w) => { ctx.fillStyle = '#C8D1DC'; ctx.fillRect(x0, -430, w, 420); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 + (w > 0 ? 18 : 0), -420, 10, 400); };
  ctx.save(); ctx.beginPath(); ctx.rect(-132, -430, 264, 420); ctx.clip(); pan(-132, hw); pan(132 - hw, hw); ctx.restore();
  rrect(-132, -430, 264, 420, 8); fs(null, 6);
  rrect(-70, -520, 140, 56, 12); fs('#17151A', 6); ctx.save(); ctx.shadowColor = '#FF8A2B'; ctx.shadowBlur = 20; txt(o.label || '↓', 0, -490, 38, '#FF9A3D', { stroke: null }); ctx.restore();
  ctx.restore();
}
function xWhiteout(T, a = 1, seed = 9) { // 눈보라 속 하얀 어둠
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a; const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#F3F7FA'); g.addColorStop(1, '#FFFFFF'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  ctx.save(); ctx.globalAlpha = a; aSpin(T, 0.9, 1.0, seed); ctx.restore();
}
function xTopView(w, h, T, k, o = {}) { // 위에서 본 발자국 · 표식 (원을 그리는 경로)
  ctx.fillStyle = '#F4F9FD'; ctx.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.54, R = Math.min(w, h) * 0.3;
  ctx.save(); ctx.strokeStyle = 'rgba(110,150,190,.9)'; ctx.lineWidth = 5; ctx.setLineDash([2, 22]); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(cx, cy, R, -Math.PI * 0.5, -Math.PI * 0.5 + TAU * clamp(k)); ctx.stroke(); ctx.restore();
  const ang = -Math.PI * 0.5 + TAU * clamp(k); ell(cx + Math.cos(ang) * R, cy + Math.sin(ang) * R, 14, 14); fs('#2B8FD8', 5);
  if (o.mark) { for (let i = 0; i < 6; i++) { const a = -Math.PI * 0.5 + i / 6 * TAU; if (i / 6 > clamp(k) + 0.001) break; ell(cx + Math.cos(a) * R, cy + Math.sin(a) * R, 12, 12); fs('#E8423B', 5); } }
  txt(o.title || '앞이 안 보이면 원을 그려요', w / 2, 50, 34, '#2F7FC0', { stroke: null });
}

// ── 남극 문 밖 풍경 (펭귄 무리) + 엘리베이터 방 ──
function antDoor(T, OX, OY, OW, OH, o = {}) {
  const g = ctx.createLinearGradient(0, OY, 0, OY + OH); g.addColorStop(0, '#BFE0F5'); g.addColorStop(0.5, '#E9F4FB'); g.addColorStop(1, '#FFFFFF'); ctx.fillStyle = g; ctx.fillRect(OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  ctx.fillStyle = '#E4F0F8'; ctx.beginPath(); ctx.moveTo(OX, OY + OH * 0.5); ctx.lineTo(OX + OW * 0.3, OY + OH * 0.42); ctx.lineTo(OX + OW * 0.62, OY + OH * 0.5); ctx.lineTo(OX + OW, OY + OH * 0.44); ctx.lineTo(OX + OW, OY + OH); ctx.lineTo(OX, OY + OH); ctx.closePath(); ctx.fill();
  const r = rng(8); for (let i = 0; i < 9; i++) { const x = OX + OW * (0.08 + r() * 0.84), y = OY + OH * (0.62 + r() * 0.3), s = 0.32 + (y - OY - OH * 0.62) / OH * 0.8; xPeng(x, y, s, T, { flip: r() > 0.5 ? 1 : -1, ph: r() * 6, spd: 3 + r() * 2 }); }
  ctx.restore();
}
function xElevRoom(T, open, label, doorFn) {
  const OX = 190, OY = 330, OW = 700, OH = 1010;
  const wg = ctx.createLinearGradient(0, 0, W, 0); wg.addColorStop(0, '#7D8795'); wg.addColorStop(0.5, '#B3BCC8'); wg.addColorStop(1, '#7D8795'); ctx.fillStyle = wg; ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (const x of [90, 990]) ctx.fillRect(x - 6, -H, 12, 3 * H); ctx.fillStyle = 'rgba(40,50,70,.14)'; ctx.fillRect(-W, -H, W + 150, 3 * H); ctx.fillRect(930, -H, W, 3 * H);
  const lg = ctx.createRadialGradient(540, 40, 20, 540, 40, 620); lg.addColorStop(0, 'rgba(255,248,214,.75)'); lg.addColorStop(1, 'rgba(255,248,214,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, 800);
  rrect(340, 150, 400, 96, 18); fs('#17151A', 7); ctx.save(); ctx.shadowColor = '#FF8A2B'; ctx.shadowBlur = 26; txt(label, 540, 200, 56, '#FF9A3D', { stroke: null }); ctx.shadowBlur = 0; ctx.restore();
  ctx.fillStyle = '#2A2830'; ctx.fillRect(OX, OY, OW, OH);
  if (open > 0.001) doorFn(T, OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const pan = (x0) => { rrect(x0, OY, OW / 2, OH, 0); const g = ctx.createLinearGradient(x0, 0, x0 + OW / 2, 0); g.addColorStop(0, '#CBD4DE'); g.addColorStop(0.5, '#E6EBF1'); g.addColorStop(1, '#BFC9D5'); fs(g, 7); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 + 70, OY + 20, 26, OH - 40); ctx.fillRect(x0 + 160, OY + 20, 8, OH - 40); };
  pan(OX - open * OW / 2); pan(OX + OW / 2 + open * OW / 2); ctx.restore();
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 9; ctx.strokeRect(OX, OY, OW, OH);
  rrect(-10, 1010, 160, 20, 10); fs('#D5DAE2', 5); rrect(930, 1010, 160, 20, 10); fs('#D5DAE2', 5);
  const fg = ctx.createLinearGradient(0, 1340, 0, H); fg.addColorStop(0, '#9AA4B2'); fg.addColorStop(1, '#5B6371'); ctx.fillStyle = fg; ctx.fillRect(-W, 1340, 3 * W, H);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-W, 1340, 3 * W, 10);
}
function xWall(T, k, o = {}) { // 지평선에서 몰려오는 하얀 눈보라 벽 (k: 0~1, 화면 오른쪽에서 왼쪽으로)
  if (k <= 0.001) return;
  ctx.save(); const x0 = W * (1 - k * (o.cover == null ? 0.75 : o.cover)), top = o.top == null ? 520 : o.top;
  const g = ctx.createLinearGradient(x0 - 220, 0, x0 + 80, 0); g.addColorStop(0, 'rgba(250,252,255,0)'); g.addColorStop(1, 'rgba(250,252,255,0.97)'); ctx.fillStyle = g; ctx.fillRect(x0 - 220, top, 300, H - top);
  ctx.fillStyle = 'rgba(250,252,255,.97)'; ctx.fillRect(x0 + 80, top, W - x0 + 200, H - top);
  ctx.globalCompositeOperation = 'source-over'; aSpin(T, 0.9, 1.0, 17);
  ctx.restore();
}
function dryDia(w, h, T, k) { // 사막 = 남극
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const pw = w * 0.4, ph = h * 0.5, py = h * 0.14;
  ctx.save(); ctx.globalAlpha = clamp(k * 3);
  rrect(w * 0.05, py, pw, ph, 22); fs('#FBE3B0', 7); ctx.save(); rrect(w * 0.05, py, pw, ph, 22); ctx.clip(); ctx.fillStyle = '#F2C879'; ctx.beginPath(); ctx.moveTo(w * 0.05, py + ph); ctx.quadraticCurveTo(w * 0.2, py + ph * 0.5, w * 0.32, py + ph * 0.75); ctx.quadraticCurveTo(w * 0.4, py + ph * 0.6, w * 0.45, py + ph); ctx.fill(); ctx.restore();
  rrect(w * 0.22, py + ph * 0.38, 18, 54, 9); fs('#4FAE6A', 5); rrect(w * 0.22 - 22, py + ph * 0.5, 14, 24, 7); fs('#4FAE6A', 5); rrect(w * 0.22 + 26, py + ph * 0.46, 14, 24, 7); fs('#4FAE6A', 5);
  ell(w * 0.37, py + 38, 24, 24); fs('#FFD84D', 5);
  rrect(w * 0.55, py, pw, ph, 22); fs('#F4F9FD', 7); ctx.save(); rrect(w * 0.55, py, pw, ph, 22); ctx.clip(); ctx.fillStyle = '#DCEBF6'; ctx.beginPath(); ctx.moveTo(w * 0.55, py + ph); ctx.quadraticCurveTo(w * 0.7, py + ph * 0.55, w * 0.95, py + ph); ctx.fill(); ctx.restore();
  snowflake(w * 0.75, py + ph * 0.4, 30, '#7FB2D6'); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 1); txt('=', w / 2, py + ph / 2, 70, '#2F7FC0', { stroke: null }); ctx.restore();
  txt('사막', w * 0.25, py + ph + 56, 38, '#B07A22', { stroke: null }); txt('남극', w * 0.75, py + ph + 56, 38, '#2F7FC0', { stroke: null });
  txt('눈은 많아도 아주 건조해요', w / 2, h - 36, 32, '#2F7FC0', { stroke: null });
}
function thirstDia(w, h, T, k) { // 몸속 물 ↓ · 목마름 신호 ↓
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const bar = (y, label, v0, v1, col) => { txt(label, w * 0.5, y - 40, 34, '#2F7FC0', { stroke: null }); rrect(w * 0.1, y, w * 0.8, 46, 23); fs('#FFFFFF', 6, '#9CC4E4'); const v = lerp(v0, v1, clamp(k * 1.4)); ctx.save(); rrect(w * 0.1, y, w * 0.8, 46, 23); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(w * 0.1, y, w * 0.8 * v, 46); ctx.restore(); rrect(w * 0.1, y, w * 0.8, 46, 23); fs(null, 6, '#9CC4E4'); };
  bar(h * 0.3, '몸속 물', 0.8, 0.3, '#3AA7F0'); bar(h * 0.62, '목마른 느낌', 0.8, 0.12, '#F2B134');
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.8); txt('느낌은 줄어도 필요한 물은 같아요', w / 2, h - 34, 30, '#C03A2E', { stroke: null }); ctx.restore();
}
