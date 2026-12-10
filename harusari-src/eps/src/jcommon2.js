'use strict';
// ───────── 쥬라기 DAY 6~10 공통 소품: 콩이 · 알 · 비 · 큰 잎 ─────────
const KC = { body: '#F6D56B', shade: '#E2B146', belly: '#FFF3C2', spot: '#E08A3A', wet: '#BFAE6A', blush: 'rgba(255,120,110,.55)' };

// 콩이: 콩 무늬 아기 초식공룡 (오른쪽을 보는 것이 기본, flip=-1 이면 왼쪽)
// o: pose 'stand'|'walk'|'sit'|'sleep' · eyes 'open'|'happy'|'closed'|'sad'|'wide' · mouth 'smile'|'o'|'cry'|'none'|'chew'
//    flip, wet(0..1), sq(찌그러짐), hop, tilt(고개 기울기), look[x,y], wag(꼬리), rot, a(투명도), speed, ph, noShadow
function kongi(x, feet, s, T, o = {}) {
  const fl = o.flip || 1, pose = o.pose || 'stand', wet = o.wet || 0, sq = o.sq || 1, A = o.a == null ? 1 : o.a;
  const walk = pose === 'walk', sleep = pose === 'sleep', sit = pose === 'sit';
  const ph = (o.ph != null ? o.ph : T) * (o.speed || 8);
  const bob = (walk ? Math.abs(Math.sin(ph)) * 9 : (sleep ? 3 * Math.sin(T * 2.2) : 2 * Math.sin(T * 3))) + (o.hop ? Math.abs(Math.sin(T * 10)) * o.hop : 0);
  const C = k => wet ? mixh(KC[k], KC.wet, wet * 0.55) : KC[k];
  if (!o.noShadow) groundShadow(x, feet + 4, 92 * s, 0.26 * A);
  ctx.save(); ctx.globalAlpha *= A; ctx.translate(x, feet); ctx.scale(fl * s, s * sq); if (o.rot) ctx.rotate(o.rot);
  const by = (sleep ? -62 : sit ? -76 : -86) - bob, bry = sleep ? 58 : 70, wag = o.wag == null ? 0.5 : o.wag;
  const leg = (lx, k, col) => {
    if (sleep) { ell(lx + 6, -11, 28, 13); fs(col, 6); return; }
    const lift = walk ? Math.max(0, Math.sin(ph + k * Math.PI)) * 24 : 0, sw = walk ? Math.cos(ph + k * Math.PI) * 14 : 0;
    ell(lx + sw, -38 - lift * 0.6 + (sit ? 8 : 0), 22, 38); fs(col, 6); ell(lx + sw + 8, -11 - lift, 30, 14); fs(C('shade'), 6);
  };
  leg(-48, 1, C('shade')); leg(42, 0, C('shade'));
  // 꼬리
  const tw = Math.sin(T * 6) * 16 * wag, tail = bez([-74, by + 8], [-112, by + 10 + tw * 0.3], [-140, by - 4 + tw * 0.8], [-138, by - 34 + tw * 0.4], 9);
  tube(tail, 24, 8, C('body'), 6);
  // 몸통
  ell(0, by, 88, bry); fs(C('body'), 7);
  ctx.save(); ell(0, by, 88, bry); ctx.clip();
  ell(0, by + bry * 0.62, 82, bry * 0.55); ctx.fillStyle = C('belly'); ctx.fill();
  for (const [sx, sy, rx, ry, r] of [[-34, -36, 17, 10, 0.5], [12, -50, 15, 9, -0.3], [-62, -8, 14, 9, 0.2], [44, -30, 13, 8, 0.4], [-10, -8, 11, 7, -0.4]]) { ell(sx, by + sy + 8, rx, ry, r); ctx.fillStyle = C('spot'); ctx.fill(); }
  ctx.restore(); ell(0, by, 88, bry); fs(null, 7);
  leg(-20, 0, C('body')); leg(66, 1, C('body'));
  // 목 · 머리
  const hx = sleep ? 98 : 108, hy = sleep ? -92 : (sit ? -150 : -164) - bob * 0.6;
  if (!sleep) tube(bez([52, by - 20], [66, by - 40], [78, by - 62], [hx - 12, hy + 14], 7), 30, 26, C('body'), 6);
  ctx.save(); ctx.translate(hx, hy); ctx.rotate((o.tilt || 0) + (sleep ? 0.3 : 0)); ctx.scale(1.16, 1.16);
  for (const [bx, by2, br] of [[-8, -48, -0.25], [20, -50, 0.15]]) { ell(bx, by2, 11, 17, br); fs(C('spot'), 6); }
  ctx.lineJoin = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 14; ell(0, 0, 54, 48); ctx.stroke(); ell(42, 12, 32, 26); ctx.stroke();
  ell(0, 0, 54, 48); ctx.fillStyle = C('body'); ctx.fill(); ell(42, 12, 32, 26); ctx.fill();
  ell(30, 24, 15, 9); ctx.fillStyle = KC.blush; ctx.fill();
  ell(66, 6, 4.5, 3.5); ctx.fillStyle = OL; ctx.fill();
  const ek = o.eyes || (sleep ? 'closed' : 'open'), lk = o.look || [0.3, 0];
  ctx.save(); ctx.translate(16, -8);
  if (ek === 'happy' || ek === 'closed') { ctx.beginPath(); if (ek === 'happy') ctx.arc(0, 6, 16, Math.PI * 1.12, Math.PI * 1.88); else ctx.arc(0, -6, 16, Math.PI * 0.12, Math.PI * 0.88); ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.stroke(); }
  else { const r = ek === 'wide' ? 22 : 19; ell(0, 0, r, r * 1.08); fs('#fff', 5); const pr = ek === 'wide' ? 8 : 12; ell(lk[0] * 6, lk[1] * 6, pr, pr * 1.1); ctx.fillStyle = OL; ctx.fill(); ell(lk[0] * 6 - 4, lk[1] * 6 - 5, 4, 4); ctx.fillStyle = '#fff'; ctx.fill();
    if (ek === 'sad') { ctx.beginPath(); ctx.moveTo(-18, -26); ctx.lineTo(14, -20); ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.stroke(); } }
  ctx.restore();
  const mk = o.mouth || 'smile';
  ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 5;
  if (mk === 'smile') { ctx.beginPath(); ctx.arc(54, 14, 13, 0.15, Math.PI * 0.75); ctx.stroke(); }
  else if (mk === 'o') { ell(58, 26, 8, 10); fs('#B8473F', 4); }
  else if (mk === 'cry') { const mo = 8 + 5 * Math.abs(Math.sin(T * 14)); ell(56, 26, 14, mo); fs('#B8473F', 5); ell(56, 26 + mo * 0.4, 8, mo * 0.4); ctx.fillStyle = '#F2858A'; ctx.fill(); for (const k of [0, 1]) { const u = (T * 1.6 + k * 0.5) % 1; ell(34 - k * 10, -2 + u * 70, 5, 8); ctx.fillStyle = 'rgba(150,215,255,' + (1 - u) + ')'; ctx.fill(); } }
  else if (mk === 'chew') { const m = Math.abs(Math.sin(T * 12)) * 8; ctx.beginPath(); ctx.moveTo(48, 26); ctx.quadraticCurveTo(58, 26 + m, 68, 22); ctx.stroke(); }
  ctx.restore();
  ctx.restore();
}

// 알: 중심 (x,y) · 높이 184·s · crack 0..1 · hatch 0..1(윗부분이 날아감) · wob 흔들림 · wet 젖음 · cold 차가움(푸른 기)
function egg(x, y, s, T, o = {}) {
  const cr = o.crack || 0, hatch = o.hatch || 0;
  const shape = () => { ctx.beginPath(); ctx.moveTo(0, -92); ctx.bezierCurveTo(54, -92, 70, -8, 70, 24); ctx.bezierCurveTo(70, 70, 38, 92, 0, 92); ctx.bezierCurveTo(-38, 92, -70, 70, -70, 24); ctx.bezierCurveTo(-70, -8, -54, -92, 0, -92); ctx.closePath(); };
  const zig = xx => -14 + Math.sin(xx * 0.33) * 12 + ((Math.round(xx / 14)) % 2 ? 7 : -7);
  const body = (clipTop) => {
    ctx.save(); shape(); ctx.clip();
    if (clipTop === 1) { ctx.beginPath(); ctx.moveTo(-90, 120); for (let xx = -90; xx <= 90; xx += 14) ctx.lineTo(xx, zig(xx)); ctx.lineTo(90, 120); ctx.closePath(); ctx.clip(); }
    if (clipTop === 2) { ctx.beginPath(); ctx.moveTo(-90, -120); for (let xx = -90; xx <= 90; xx += 14) ctx.lineTo(xx, zig(xx)); ctx.lineTo(90, -120); ctx.closePath(); ctx.clip(); }
    const g = ctx.createLinearGradient(-60, -80, 60, 90); g.addColorStop(0, o.cold ? '#E3EEF0' : '#FBF4DA'); g.addColorStop(1, o.cold ? '#B9CDD2' : '#E6D3A0'); ctx.fillStyle = g; ctx.fillRect(-90, -120, 180, 240);
    for (const [sx, sy, rx, ry, r] of [[-34, -52, 12, 8, 0.4], [26, -30, 14, 9, -0.3], [-18, 10, 15, 10, 0.2], [36, 40, 12, 8, 0.5], [-42, 52, 10, 7, -0.4], [8, 62, 13, 8, 0.1], [-10, -76, 9, 6, 0.2]]) { ell(sx, sy, rx, ry, r); ctx.fillStyle = o.cold ? '#7FA09A' : '#9DAE5C'; ctx.fill(); }
    ctx.restore(); shape(); ctx.lineJoin = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 7;
  };
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.rotate((o.rot || 0) + (o.wob ? Math.sin(T * (o.wf || 18)) * o.wob : 0));
  if (hatch <= 0) {
    body(0); ctx.stroke();
    ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, 0, 58, Math.PI * 1.15, Math.PI * 1.4); ctx.stroke(); ctx.restore();
    if (cr > 0) { const P = [[0, -92], [-12, -66], [10, -46], [-14, -22], [8, -2], [-10, 20], [12, 42]], n = Math.max(1, Math.round(cr * (P.length - 1))); ctx.beginPath(); ctx.moveTo(P[0][0], P[0][1]); for (let i = 1; i <= n; i++) ctx.lineTo(P[i][0], P[i][1]); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.lineCap = 'round'; ctx.stroke();
      if (cr > 0.5) { ctx.beginPath(); ctx.moveTo(-12, -66); ctx.lineTo(-40, -58); ctx.moveTo(8, -2); ctx.lineTo(36, 6); ctx.stroke(); } }
  } else {
    body(1); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-90, 120); for (let xx = -90; xx <= 90; xx += 14) ctx.lineTo(xx, zig(xx)); ctx.lineTo(90, 120); ctx.closePath();
    ctx.save(); shape(); ctx.clip(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.beginPath(); ctx.moveTo(-90, zig(-90)); for (let xx = -90; xx <= 90; xx += 14) ctx.lineTo(xx, zig(xx)); ctx.stroke(); ctx.restore();
    ctx.save(); ctx.translate(-hatch * 70, -hatch * 150); ctx.rotate(-hatch * 1.3); ctx.globalAlpha *= 1 - seg(hatch, 0.7, 1); body(2); ctx.stroke(); ctx.restore();
  }
  ctx.restore();
}

// 화면 전체 비 (화면 좌표) — camEnd() 뒤에 호출
function rainFull(T, a = 1, slant = 0.22, dens = 1) {
  const r = rng(321), n = Math.round(150 * dens);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) {
    const x0 = r() * (W + 500) - 250, sp = 1500 + r() * 900, len = 70 + r() * 90, off = r() * (H + 300), lw = 2.5 + r() * 3, al = 0.35 + r() * 0.4;
    const y = ((T * sp + off) % (H + 300)) - 150, x = x0 + y * slant;
    ctx.strokeStyle = `rgba(225,238,255,${al * a})`; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len * slant, y + len); ctx.stroke();
  }
  ctx.restore();
}
function rainTint(a = 0.4, col = '#8FA2BF') { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = a; ctx.fillStyle = col; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function lightning(T, t0, a = 0.9) { const u = T - t0; if (u < 0 || u > 0.5) return; const k = (u < 0.08 ? 1 : (u < 0.16 ? 0.15 : (u < 0.22 ? 0.8 : 0))) + (u >= 0.22 ? Math.max(0, 0.3 * (1 - (u - 0.22) / 0.28)) : 0); ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = a * k; ctx.fillStyle = '#F2F6FF'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function ripples(x, y, w, T, n = 4, seed = 3) {
  const r = rng(seed); ctx.save(); ctx.lineWidth = 4;
  for (let i = 0; i < n; i++) { const u = (T * 1.5 + i / n + r()) % 1, px = x + (r() - 0.5) * w, py = y + (r() - 0.5) * 24; ctx.strokeStyle = `rgba(255,255,255,${0.75 * (1 - u)})`; ell(px, py, 8 + u * 46, 3 + u * 12); ctx.stroke(); }
  ctx.restore();
}
function drips(x, y0, y1, T, n = 2, seed = 5, col = 'rgba(160,215,255,.95)') { // 똑똑 물방울
  const r = rng(seed); ctx.save();
  for (let i = 0; i < n; i++) { const per = 0.55 + r() * 0.3, u = ((T + r()) % per) / per, yy = lerp(y0, y1, u * u); ell(x + (i - n / 2) * 8, yy, 6, 10 + u * 6); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 2.5; ctx.strokeStyle = 'rgba(20,70,120,.7)'; ctx.stroke(); }
  ctx.restore();
}
// 큰 잎 한 장 (중심 기준 길이 len, 너비 wid, 회전 rot)
function bigLeaf(x, y, len, wid, rot, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.beginPath(); ctx.moveTo(-len / 2, 0); ctx.bezierCurveTo(-len * 0.25, -wid, len * 0.25, -wid * 0.9, len / 2, 0); ctx.bezierCurveTo(len * 0.25, wid * 0.9, -len * 0.25, wid, -len / 2, 0); ctx.closePath();
  const g = ctx.createLinearGradient(0, -wid, 0, wid); g.addColorStop(0, o.c0 || '#5FBF62'); g.addColorStop(1, o.c1 || '#3A9450'); fs(g, o.lw || 6, o.ol || '#17492A');
  ctx.strokeStyle = 'rgba(15,70,35,.55)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-len / 2 + 8, 0); ctx.lineTo(len / 2 - 10, 0); for (let i = -3; i <= 3; i++) { if (!i) continue; const px = i * len * 0.12; ctx.moveTo(px, 0); ctx.lineTo(px + len * 0.1, -wid * 0.62 * Math.sign(i + 0.01) * 0.8); ctx.moveTo(px, 0); ctx.lineTo(px + len * 0.1, wid * 0.62 * 0.8); } ctx.stroke();
  ctx.restore();
}
