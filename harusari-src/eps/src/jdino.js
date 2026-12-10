'use strict';
// ───────── 시즌 2 · 쥬라기: 공룡 · 발자국 · 소지품 · 효과 ─────────
function ptero(x, y, s, T, col = '#4A5A44') { // 하늘의 익룡 (실루엣)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = Math.sin(T * 7) * 0.35; ctx.fillStyle = col;
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-30, -26 - f * 40, -80, -6 + f * 20); ctx.quadraticCurveTo(-34, -8, 0, 10); ctx.quadraticCurveTo(34, -8, 80, -6 + f * 20); ctx.quadraticCurveTo(30, -26 - f * 40, 0, 0); ctx.fill();
  ctx.beginPath(); ctx.moveTo(8, 2); ctx.lineTo(44, 12); ctx.lineTo(10, 10); ctx.fill(); ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(-24, 22); ctx.lineTo(-2, 10); ctx.fill(); ctx.restore();
}
// 목 긴 공룡 "긴목이" (원본 캐릭터): 청록 몸 · 크림색 배 · 주황 점무늬
function sauroHead(hx, hy, rot, k, o = {}) {
  ctx.save(); ctx.translate(hx, hy); ctx.rotate(rot);
  const col = o.sil || o.col || '#7DA8A2', ol = o.sil || OL;
  ell(10, 0, 66, 42); fs(col, o.sil ? 0 : 7, ol); ell(52, 6, 44, 30); fs(o.sil ? o.sil : '#9CC3BC', 0);
  if (!o.sil) {
    ell(10, 0, 66, 42); fs(null, 7, ol); ctx.beginPath(); ctx.moveTo(42, 22); ctx.quadraticCurveTo(66, 28, 82, 14); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
    ell(20, -12, 17, 17); fs('#fff', 4); ell(24, -11, 8.5, 9); ctx.fillStyle = OL; ctx.fill(); ell(26, -14, 3, 3); ctx.fillStyle = '#fff'; ctx.fill();
    ell(78, -6, 4.5, 3.5); ctx.fillStyle = OL; ctx.fill(); ell(-24, 14, 10, 7); ctx.fillStyle = 'rgba(240,120,100,.5)'; ctx.fill();
    for (const [dx, dy] of [[-28, -26], [-6, -34]]) { ell(dx, dy, 7, 5); ctx.fillStyle = '#E88B4A'; ctx.fill(); }
  }
  ctx.restore();
}
function sauro(x, y, s, T, o = {}) {
  const fl = o.flip || 1, walk = o.walk || 0, neckK = o.neck == null ? 1 : o.neck, sil = o.sil;
  const body = sil || o.col || '#7DA8A2', dark = sil || '#5E8C88', belly = sil || '#DCE8C6', lw = sil ? 0 : 7, olc = sil || OL;
  ctx.save(); ctx.translate(x, y); ctx.scale(s * fl, s);
  const ph = T * 2.4 * walk, bob = walk ? Math.abs(Math.sin(ph)) * 5 : 0;
  const leg = (hx, hy, a, c) => { ctx.save(); ctx.translate(hx, hy - bob); ctx.rotate(a); rrect(-36, 0, 72, 150 + bob, 30); fs(c, lw, olc); if (!sil) { ctx.strokeStyle = 'rgba(30,60,60,.3)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-14, 90); ctx.lineTo(14, 90); ctx.stroke(); } ell(0, 150 + bob, 52, 22); fs(c, lw, olc); if (!sil) for (const dx of [-26, 0, 26]) { ell(dx, 158 + bob, 9, 7); ctx.fillStyle = '#F3E6C4'; ctx.fill(); } ctx.restore(); };
  leg(-110, -120, Math.sin(ph + Math.PI) * 0.2 * walk, dark); leg(110, -120, Math.sin(ph) * 0.2 * walk, dark);
  // 꼬리
  const tail = bez([-170, -215 - bob], [-300, -190], [-430, -150 + Math.sin(T * 1.4) * 10], [-560, -120 + Math.sin(T * 1.4 + 1) * 22], 18);
  tube(tail, 66, 6, body, lw, olc);
  // 목
  const nk = neckK, base = [150, -240 - bob], hd = [base[0] + 190 + 40 * nk, base[1] - 520 * nk - 40];
  const neck = bez(base, [base[0] + 90, base[1] - 120 * nk], [base[0] + 60 + 40 * nk, hd[1] + 200 * nk], [hd[0] - 20, hd[1] + 30], 22);
  neck.forEach(p => { p[1] += Math.sin(T * 1.2 + p[1] * 0.004) * 6 * nk; p[0] += Math.sin(T * 0.9 + p[1] * 0.003) * 8 * nk; });
  tube(neck, 60, 30, body, lw, olc);
  // 몸통
  ell(0, -215 - bob, 215, 125); fs(body, lw, olc);
  if (!sil) {
    ctx.save(); ell(0, -215 - bob, 215, 125); ctx.clip(); ell(10, -140 - bob, 200, 70); ctx.fillStyle = belly; ctx.fill(); ctx.restore();
    ell(0, -215 - bob, 215, 125); fs(null, lw, olc);
    for (const [dx, dy, r] of [[-110, -300, 20], [-30, -330, 24], [60, -320, 20], [130, -280, 17], [-170, -250, 15], [10, -280, 12]]) { ell(dx, dy - bob, r, r * 0.8); ctx.fillStyle = '#E88B4A'; ctx.fill(); }
    for (let i = 4; i < neck.length - 3; i += 3) { ell(neck[i][0] - 12, neck[i][1] - 8, 11, 9); ctx.fillStyle = '#E88B4A'; ctx.fill(); }
  }
  leg(-170, -120, Math.sin(ph) * 0.2 * walk, body); leg(40, -120, Math.sin(ph + Math.PI) * 0.2 * walk, body);
  const e = neck[neck.length - 1], e0 = neck[neck.length - 3];
  sauroHead(e[0] + 20, e[1] - 2, Math.atan2(e[1] - e0[1], e[0] - e0[0]) * 0.5 + 0.15 + (o.headTilt || 0), 1, { sil, col: body });
  ctx.restore();
}
// 포식자 "으르렁이" 머리 (오른쪽을 봄). open 0..1
function theroHead(x, y, s, rot, T, o = {}) {
  const sil = o.sil, C = c => sil || c, olc = sil || OL, lw = sil ? 0 : 7, open = o.open || 0;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s * (o.flip || 1), s);
  // 목
  const nk = bez([-330, 160], [-250, 80], [-180, 20], [-90, 0], 12); tube(nk, 90, 70, C('#B5683E'), lw, olc);
  // 아래턱
  ctx.save(); ctx.translate(-50, 22); ctx.rotate(open * 0.5);
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(262, -6); ctx.quadraticCurveTo(284, 10, 258, 30); ctx.lineTo(10, 52); ctx.quadraticCurveTo(-30, 48, -34, 20); ctx.closePath(); fs(C('#E5CFA0'), lw, olc);
  if (!sil) { ctx.fillStyle = '#fff'; for (let i = 0; i < 8; i++) { const tx = 40 + i * 28; ctx.beginPath(); ctx.moveTo(tx, -4); ctx.lineTo(tx + 8, -26); ctx.lineTo(tx + 17, -4); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = OL; ctx.stroke(); } ctx.fillStyle = '#B03A48'; ctx.fillRect(10, -4, 240, 5); }
  ctx.restore();
  // 두개골
  ctx.beginPath(); ctx.moveTo(-124, -10); ctx.bezierCurveTo(-120, -92, -30, -100, 40, -82); ctx.lineTo(210, -46); ctx.quadraticCurveTo(262, -34, 262, 4); ctx.lineTo(250, 26); ctx.lineTo(-56, 26); ctx.bezierCurveTo(-100, 30, -128, 14, -124, -10); ctx.closePath(); fs(C('#B5683E'), lw, olc);
  if (!sil) {
    ctx.fillStyle = '#fff'; for (let i = 0; i < 8; i++) { const tx = 50 + i * 26; ctx.beginPath(); ctx.moveTo(tx, 24); ctx.lineTo(tx + 8, 24 + (open > 0.05 ? 26 : 16)); ctx.lineTo(tx + 17, 24); ctx.closePath(); ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = OL; ctx.stroke(); }
    ctx.save(); ctx.beginPath(); ctx.moveTo(-124, -10); ctx.bezierCurveTo(-120, -92, -30, -100, 40, -82); ctx.lineTo(210, -46); ctx.quadraticCurveTo(262, -34, 262, 4); ctx.lineTo(250, 26); ctx.lineTo(-56, 26); ctx.closePath(); ctx.clip();
    ctx.fillStyle = 'rgba(90,40,20,.45)'; for (const sx of [-60, -10, 40, 90]) { ctx.beginPath(); ctx.moveTo(sx, -110); ctx.lineTo(sx + 26, -110); ctx.lineTo(sx + 6, 10); ctx.lineTo(sx - 16, 10); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(40, -82); ctx.lineTo(70, -122); ctx.lineTo(96, -74); ctx.closePath(); fs('#8E4E2E', 6); // 눈썹 뿔
    ell(62, -40, 25, 25); fs('#FFD84A', 5); ell(66, -40, 6, 19); ctx.fillStyle = OL; ctx.fill(); ell(58, -50, 5, 5); ctx.fillStyle = '#fff'; ctx.fill();
    ell(236, -16, 7, 5); ctx.fillStyle = OL; ctx.fill();
    ctx.beginPath(); ctx.moveTo(50, -66); ctx.lineTo(100, -48); ctx.lineWidth = 8; ctx.strokeStyle = '#6E3A20'; ctx.stroke();
  }
  ctx.restore();
}
// 포식자 발 (옆모습). lift 0..1
function theroFoot(x, y, s, lift, T, o = {}) {
  const sil = o.sil, C = c => sil || c, lw = sil ? 0 : 7, olc = sil || OL;
  ctx.save(); ctx.translate(x, y - lift * 120); ctx.scale(s * (o.flip || 1), s);
  ctx.save(); ctx.rotate(-0.25 * lift);
  ctx.beginPath(); ctx.moveTo(-60, -300); ctx.lineTo(60, -300); ctx.lineTo(70, -90); ctx.quadraticCurveTo(110, -60, 150, -40); ctx.lineTo(210, -20); ctx.lineTo(220, 10); ctx.lineTo(120, 12); ctx.lineTo(-70, 10); ctx.quadraticCurveTo(-90, -40, -70, -90); ctx.closePath(); fs(C('#B5683E'), lw, olc);
  if (!sil) { ctx.fillStyle = '#F4EAD0'; for (const [cx, cy] of [[214, 4], [150, 8], [86, 10]]) { ctx.beginPath(); ctx.moveTo(cx - 12, cy - 12); ctx.lineTo(cx + 26, cy + 6); ctx.lineTo(cx - 12, cy + 6); ctx.closePath(); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = OL; ctx.stroke(); } ctx.strokeStyle = 'rgba(90,40,20,.4)'; ctx.lineWidth = 5; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-50, -250 + i * 48); ctx.lineTo(50, -230 + i * 48); ctx.stroke(); } }
  ctx.restore(); ctx.restore();
}
function bigShadow(x, y, w, h, a = 0.4) { // 땅 위 거대한 그림자
  ctx.save(); const g = ctx.createRadialGradient(x, y, 10, x, y, w); g.addColorStop(0, `rgba(10,24,16,${a})`); g.addColorStop(0.7, `rgba(10,24,16,${a * 0.7})`); g.addColorStop(1, 'rgba(10,24,16,0)'); ctx.translate(x, y); ctx.scale(1, h / w); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, w, 0, TAU); ctx.fill(); ctx.restore();
}
// ── 발자국 ──
function _toePath(ang, len, wid, g) { ctx.save(); ctx.translate(0, 22); ctx.rotate(ang); ctx.moveTo(wid * g, -len / 2); ctx.ellipse(0, -len / 2, wid * g, len / 2 * g, 0, 0, TAU); ctx.restore(); }
function print3(x, y, s, rot, o = {}) { // 3발가락 발자국(위에서 본 모습, 원근 납작)
  const crisp = o.crisp == null ? 1 : o.crisp, water = o.water || 0, a = o.a == null ? 1 : o.a;
  ctx.save(); ctx.globalAlpha *= a; ctx.translate(x, y); ctx.scale(s, s * (o.sq || 0.55)); ctx.rotate(rot);
  const parts = (g) => { ctx.beginPath(); ctx.moveTo(26 * g, 58); ctx.ellipse(0, 58, 26 * g, 22 * g, 0, 0, TAU); _toePath(0, 132, 19, g); _toePath(-0.8, 106, 17, g); _toePath(0.8, 106, 17, g); };
  parts(1.0 + 0.12 * crisp); ctx.fillStyle = crisp > 0.5 ? '#8F6E4C' : 'rgba(150,120,90,.45)'; ctx.fill(); // 밀려 올라간 흙
  if (crisp > 0.5) { ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(60,40,22,.55)'; ctx.stroke(); }
  parts(1.0); ctx.fillStyle = crisp > 0.5 ? '#503724' : '#7A6046'; ctx.fill();
  if (crisp > 0.5) { ctx.save(); parts(1.0); ctx.clip(); ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillRect(-120, -120, 240, 100); ctx.restore(); }
  if (water > 0) { ctx.save(); parts(0.94); ctx.clip(); const wy = lerp(80, -70, water); const wg = ctx.createLinearGradient(0, wy, 0, 90); wg.addColorStop(0, '#CFE0E8'); wg.addColorStop(1, '#9DB6C2'); ctx.fillStyle = wg; ctx.fillRect(-120, wy, 240, 200); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-120, wy, 240, 6); ctx.restore(); }
  // 발톱 자국
  ctx.fillStyle = crisp > 0.5 ? '#3A2616' : 'rgba(90,70,50,.5)'; for (const [cx, cy, r] of [[0, -110, 0], [-74, -56, -0.8], [74, -56, 0.8]]) { ctx.save(); ctx.translate(cx, cy); ctx.rotate(r); ctx.beginPath(); ctx.moveTo(-8, 0); ctx.lineTo(0, -26); ctx.lineTo(8, 0); ctx.closePath(); ctx.fill(); ctx.restore(); }
  if (crisp <= 0.5) { const rr = rng(3); ctx.fillStyle = 'rgba(150,120,90,.5)'; for (let i = 0; i < 9; i++) { ell((rr() - 0.5) * 150, (rr() - 0.5) * 220 + 10, 5 + rr() * 9, 4 + rr() * 6); ctx.fill(); } }
  ctx.restore();
}
function printSauro(x, y, s, o = {}) { // 긴목이의 둥근 발자국
  const water = o.water || 0; ctx.save(); ctx.translate(x, y); ctx.scale(s, s * 0.5);
  ell(0, 0, 150, 120); ctx.fillStyle = '#8F6E4C'; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(60,40,22,.55)'; ctx.stroke();
  ell(0, 6, 128, 98); ctx.fillStyle = '#503724'; ctx.fill();
  if (water > 0) { ell(0, 14 + (1 - water) * 30, 118, 84 * water + 10); ctx.fillStyle = '#B7CBD4'; ctx.fill(); }
  for (let i = 0; i < 5; i++) { const a = -Math.PI + (i / 4) * Math.PI; ell(Math.cos(a) * 118, Math.sin(a) * 96 - 10, 22, 26); ctx.fillStyle = '#503724'; ctx.fill(); ctx.strokeStyle = '#8F6E4C'; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.restore();
}
function fish(x, y, s, rot, T, o = {}) {
  const w = Math.sin(T * 9 + (o.ph || 0)) * 0.35; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-62, -18 + w * 20); ctx.lineTo(-62, 18 + w * 20); ctx.closePath(); fs(o.fin || '#F2A24B', 4);
  ctx.beginPath(); ctx.moveTo(44, 0); ctx.quadraticCurveTo(10, -30, -40, -6); ctx.quadraticCurveTo(-44, 0, -40, 6); ctx.quadraticCurveTo(10, 30, 44, 0); ctx.closePath(); fs(o.col || '#8EC4D8', 4.5);
  ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-40, 4, 90, 20); ctx.fillStyle = 'rgba(40,90,120,.4)'; for (const dx of [-18, -2, 14]) ctx.fillRect(dx, -30, 6, 40); ctx.restore();
  ell(26, -5, 5.5, 5.5); ctx.fillStyle = OL; ctx.fill(); ctx.restore();
}
function archaeo(x, y, s, T, fly = 1) { // 시조새 (깃털 달린 작은 새-공룡)
  const f = Math.sin(T * 12) * fly; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const tail = bez([-20, 6], [-60, 14], [-100, 30], [-150, 26 + f * 6], 10); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 10; ctx.beginPath(); tail.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke();
  for (let i = 0; i < 5; i++) { const p = tail[3 + i]; ctx.strokeStyle = '#3B7DB0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - 6, p[1] + 20); ctx.moveTo(p[0], p[1]); ctx.lineTo(p[0] - 6, p[1] - 14); ctx.stroke(); }
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(0, -4); ctx.rotate(sd * (0.9 - f * 0.9) - 0.2); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-i * 5, -sd * 0 - 70 - i * 8); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = i % 2 ? '#E8A02E' : '#3B7DB0'; ctx.stroke(); } ctx.restore(); }
  ell(0, 4, 40, 24); fs('#F0B63A', 5); ell(40, -12, 17, 15); fs('#F0B63A', 5); ctx.beginPath(); ctx.moveTo(54, -16); ctx.lineTo(76, -8); ctx.lineTo(54, -4); ctx.closePath(); fs('#E9D6A0', 4); ell(44, -15, 4, 4); ctx.fillStyle = OL; ctx.fill();
  ctx.restore();
}
// ── 소지품 (쥬라기 7종) ──
const ITEMS_J = ['텀블러', '우비', '배터리', '물티슈', '이어폰', '양말', '포스트잇'];
function postItProp(a) { ctx.save(); ctx.rotate(0.12); rrect(-30, -62, 60, 60, 4); fs('#FFE45E', 5); ctx.strokeStyle = 'rgba(160,120,10,.5)'; ctx.lineWidth = 3; for (const yy of [-44, -34, -24]) { ctx.beginPath(); ctx.moveTo(-18, yy); ctx.lineTo(18, yy); ctx.stroke(); } ctx.restore(); }
function earbudsProp(a) { ctx.save(); ctx.rotate(0.1); ctx.beginPath(); ctx.moveTo(-14, -12); ctx.quadraticCurveTo(-30, -60, 0, -70); ctx.quadraticCurveTo(30, -60, 14, -12); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#fff'; ctx.stroke(); for (const sd of [-1, 1]) { ell(sd * 14, -10, 9, 13); fs('#fff', 4); } ctx.restore(); }
function drawItemIconJ(i, T) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (i === 0) { drawTumbler(0, 2, 0, 0.7); }
  else if (i === 1) { // 비닐 우비 (접힌 노란 비닐)
    ctx.rotate(-0.1); ctx.beginPath(); ctx.moveTo(-26, 24); ctx.lineTo(-22, -14); ctx.quadraticCurveTo(0, -36, 22, -14); ctx.lineTo(26, 24); ctx.closePath(); fs('rgba(255,224,70,.92)', 5);
    ctx.beginPath(); ctx.moveTo(-12, -14); ctx.quadraticCurveTo(0, -4, 12, -14); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-16, 4); ctx.lineTo(-14, 18); ctx.stroke();
  } else if (i === 2) { rrect(-30, -17, 60, 36, 8); fs('#3A3F4A', 5); ctx.fillStyle = '#EA4A3D'; ell(-16, 1, 4.5, 4.5); ctx.fill(); txt('5%', 8, 2, 20, '#EA4A3D', { stroke: null }); }
  else if (i === 3) { // 물티슈 팩
    rrect(-22, -24, 44, 52, 9); fs('#F3F7FB', 5); ctx.fillStyle = '#4BA8E8'; ctx.fillRect(-18, -6, 36, 16); rrect(-12, -32, 24, 12, 5); fs('#4BA8E8', 4); ell(0, 3, 6, 6); ctx.fillStyle = '#fff'; ctx.fill();
  } else if (i === 4) { // 이어폰
    ctx.beginPath(); ctx.moveTo(-14, -2); ctx.quadraticCurveTo(-30, -30, 0, -34); ctx.quadraticCurveTo(30, -30, 14, -2); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = '#fff'; ctx.stroke();
    for (const sd of [-1, 1]) { ell(sd * 14, 6, 9, 13); fs('#fff', 4.5); } ctx.beginPath(); ctx.moveTo(0, -34); ctx.quadraticCurveTo(-20, 8, 0, 26); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
  } else if (i === 5) { // 양말
    ctx.beginPath(); ctx.moveTo(-14, -30); ctx.lineTo(10, -30); ctx.lineTo(10, 4); ctx.quadraticCurveTo(10, 10, 24, 14); ctx.quadraticCurveTo(32, 18, 28, 28); ctx.lineTo(-14, 28); ctx.closePath(); fs('#F7F7F2', 5); ctx.fillStyle = '#EA4A3D'; ctx.fillRect(-12, -26, 20, 7); ctx.fillStyle = '#6FA8DC'; ctx.fillRect(-12, -14, 20, 5);
  } else if (i === 6) { ctx.rotate(0.08); rrect(-24, -24, 48, 48, 4); fs('#FFE45E', 5); ctx.strokeStyle = 'rgba(160,120,10,.55)'; ctx.lineWidth = 3; for (const yy of [-8, 2, 12]) { ctx.beginPath(); ctx.moveTo(-14, yy); ctx.lineTo(14, yy); ctx.stroke(); } }
  ctx.restore();
}
// 쥬라기 에피소드에서만 HUD 아이콘을 교체
if (typeof EP !== 'undefined' && EP.season === 2) { drawItemIcon = drawItemIconJ; }
// ── 효과 ──
function leavesFall(T, t0, t1, n = 26, seed = 4, a = 1) {
  if (T < t0 || T > t1) return; const r = rng(seed), u = T - t0; ctx.save();
  for (let i = 0; i < n; i++) { const x0 = r() * W, d = r() * 0.6, v = 220 + r() * 260, ph = r() * TAU, rot = r() * TAU + u * (2 + r() * 3), life = u - d; if (life < 0) continue; const x = x0 + Math.sin(life * 3 + ph) * 60, y = -40 + life * v; ctx.save(); ctx.globalAlpha = a * (1 - seg(T, t1 - 0.4, t1)); ctx.translate(x, y); ctx.rotate(rot); ell(0, 0, 22, 9); fs(i % 3 ? '#5DB75F' : '#8CCB5E', 3.5, '#1E5A30'); ctx.restore(); }
  ctx.restore();
}
function stompRings(x, y, T, t0, n = 3, w = 340) { const u = T - t0; if (u < 0 || u > 1.2) return; ctx.save(); ctx.lineWidth = 7; for (let i = 0; i < n; i++) { const k = u - i * 0.18; if (k < 0 || k > 0.9) continue; ctx.strokeStyle = `rgba(255,255,255,${0.7 * (1 - k / 0.9)})`; ell(x, y, w * k, w * k * 0.22); ctx.stroke(); } ctx.restore(); }
function dustPuff(x, y, T, t0, n = 7, seed = 3, sc = 1) { const u = T - t0; if (u < 0 || u > 1.0) return; const r = rng(seed); ctx.save(); for (let i = 0; i < n; i++) { const dx = (r() - 0.5) * 220 * sc, rr = (24 + r() * 30) * sc; const k = u / 1.0; ctx.fillStyle = `rgba(214,196,160,${0.7 * (1 - k)})`; ell(x + dx * (0.4 + k), y - 20 - k * 60 * (0.5 + r()), rr * (0.6 + k), rr * (0.5 + k * 0.6)); ctx.fill(); } ctx.restore(); }
