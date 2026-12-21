'use strict';
// ───────── HUD / 자막 / 효과음 글자 / 아이콘 ─────────
const bodyTemp = T => kf(T, EP.temp);
const tempColor = v => v >= 36 ? '#3DCB74' : v >= 35 ? '#F5B82E' : '#EA4A3D';

function pill(x, y, w, h, fill, lw = 6, stroke = OL) { rrect(x, y, w, h, h / 2); fs(fill, lw, stroke); }

function snowflake(x, y, r, col, lw = 5) {
  ctx.save(); ctx.translate(x, y); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(r * .55, 0); ctx.lineTo(r * .8, -r * .25); ctx.moveTo(r * .55, 0); ctx.lineTo(r * .8, r * .25); ctx.moveTo(-r * .55, 0); ctx.lineTo(-r * .8, -r * .25); ctx.moveTo(-r * .55, 0); ctx.lineTo(-r * .8, r * .25); ctx.stroke(); }
  ctx.restore();
}

// ── DAY 배지 ──
function drawBadge(T) {
  const B0 = EP.badgeT; if (T < B0) return;
  let x = 48, y = 128, sc = 1, a = 1;
  if (T < B0 + 1.0) {
    const u = T - B0;
    const pop = eoBack(seg(u, 0, 0.25));
    const move = eio(seg(u, 0.75, 1.0));
    const cx = lerp(540, 48 + 135, move), cy = lerp(540, 128 + 50, move);
    sc = lerp(2.5 * pop, 1, move); x = cx - 135 * sc; y = cy - 50 * sc;
    if (u < 0.25) a = seg(u, 0, 0.08);
  }
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(sc, sc);
  rrect(0, 0, 270, 100, 28); fs(EP.accent || HC.orange, 7);
  ctx.beginPath(); ctx.moveTo(14, 18); ctx.lineTo(256, 18); ctx.lineWidth = 0; ctx.stroke();
  txt('DAY ' + EP.n, 135, 52, 66, '#fff', { sw: 12 });
  ctx.restore();
  if (T > B0 + 0.75) {
    const k = eoBack(seg(T, B0 + 0.75, B0 + 1.05));
    ctx.save(); ctx.translate(335, 128); ctx.scale(k, k);
    if (EP.tot) { pill(0, 8, 262, 84, EP.chipBg || '#E6FAF3', 6); txt(EP.era, 131, 37, 38, OL, { stroke: null }); txt('통산 ' + EP.tot + '일째', 131, 70, 25, EP.accent || '#13A38C', { stroke: null, weight: 800 }); }
    else { pill(0, 12, 190, 76, '#FFF4DC', 6); txt(EP.era, 95, 52, 40, OL, { stroke: null }); } ctx.restore();
  }
}
function drawEnvChip(T, a = 1) {
  const E0 = EP.badgeT + 0.85; if (T < E0) return;
  const k = eoBack(seg(T, E0, E0 + 0.3)) * a;
  ctx.save(); ctx.translate(W - 48, 128); ctx.scale(k, k);
  pill(-270, 8, 270, 84, '#E9F4FF', 6); if (EP.env.moon) { ctx.save(); ctx.translate(-228, 50); ell(0, 0, 17, 17); fs('#FFE08A', 4.5, '#C99A2B'); ell(8, -5, 14, 14); ctx.fillStyle = '#E9F4FF'; ctx.fill(); ctx.restore(); } else if (EP.env.sun) { ctx.save(); ctx.translate(-228, 50); ctx.strokeStyle = '#E8912B'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(26, 0); ctx.stroke(); } ell(0, 0, 11, 11); fs('#FFD23F', 4.5, '#E8912B'); ctx.restore(); } else snowflake(-228, 50, 20, '#3B82C4', 5);
  txt(EP.env.text, -118, 52, 52, '#1D4F86', { stroke: null });
  if (EP.env.rain) { ctx.save(); ctx.translate(-228, 50); ell(-8, -4, 17, 11); fs('#fff', 4, '#5A86B8'); ell(8, -10, 14, 12); fs('#fff', 4, '#5A86B8'); ell(0, -2, 22, 10); ctx.fillStyle = '#fff'; ctx.fill(); ctx.strokeStyle = '#4A9BEA'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const dx of [-12, 0, 12]) { ctx.beginPath(); ctx.moveTo(dx, 14); ctx.lineTo(dx - 4, 26); ctx.stroke(); } ctx.restore(); }
  ctx.restore();
}
// ── 체온 게이지 ──
function drawGauge(T, a = 1) {
  const v = bodyTemp(T), col = tempColor(v);
  const show = seg(T, EP.gaugeT0, EP.gaugeT0 + 0.5) * (1 - seg(T, EP.hudEnd + 0.1, EP.hudEnd + 0.3)) * a; if (show <= 0) return;
  const y0 = 262; ctx.save(); ctx.globalAlpha = show; ctx.translate(0, (1 - show) * -20);
  rrect(48, y0, 984, 78, 24); fs('rgba(255,255,255,.88)', 6);
  // 온도계 아이콘
  ctx.save(); ctx.translate(92, y0 + 39);
  rrect(-8, -22, 16, 36, 8); fs('#fff', 5); ell(0, 18, 14, 14); fs(col, 5); ctx.fillStyle = col; ctx.fillRect(-4, -8 + (1 - clamp((v - 33) / 4)) * 20, 8, 28 - (1 - clamp((v - 33) / 4)) * 20);
  ctx.restore();
  txt('체온', 130, y0 + 40, 32, OL, { stroke: null, align: 'left' });
  const bx = 232, bw = 600, by = y0 + 24, bh = 30;
  rrect(bx, by, bw, bh, 15); fs('#E6ECF2', 5);
  const f = clamp((v - 33) / 4); ctx.save(); rrect(bx, by, bw, bh, 15); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(bx, by, bw * f, bh); ctx.restore();
  rrect(bx, by, bw, bh, 15); fs(null, 5);
  const tx = bx + bw * (2 / 4); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 4; ctx.setLineDash([5, 4]); ctx.beginPath(); ctx.moveTo(tx, by - 8); ctx.lineTo(tx, by + bh + 8); ctx.stroke(); ctx.setLineDash([]);
  txt(v.toFixed(1) + '°C', 940, y0 + 40, 40, col, { sw: 8 });
  if (v < 35) { const bl = 0.7 + 0.3 * Math.sin(T * 9); txt('저체온 위험', bx + 16, by + bh / 2 + 1, 21, '#fff', { stroke: null, alpha: bl, align: 'left' }); }
  ctx.restore();
}

// ── 소지품 아이콘 ──
const ITEMS = ['텀블러', '우산', '손소독제', '껌', '보조배터리', '쇼핑백', '가위'];
function drawItemIcon(i, T) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  if (i === 0) { drawTumbler(0, 2, 0, 0.7); }
  else if (i === 1) { // 접이식 우산
    ctx.rotate(0.62);
    rrect(-11, -34, 22, 62, 11); fs('#2F4A8A', 5); ctx.fillStyle = '#4B6BB5'; ctx.fillRect(-5, -26, 5, 48);
    ctx.fillStyle = '#F26B21'; ctx.fillRect(-12, 0, 24, 8);
    ctx.beginPath(); ctx.moveTo(0, 28); ctx.lineTo(0, 40); ctx.quadraticCurveTo(0, 50, 10, 50); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 3.5; ctx.strokeStyle = '#6B7280'; ctx.stroke();
  } else if (i === 2) { // 손소독제
    rrect(-16, -16, 32, 48, 9); fs('#BFE9D0', 5); rrect(-9, -26, 18, 12, 4); fs('#6B7280', 4); ctx.beginPath(); ctx.moveTo(0, -26); ctx.lineTo(14, -32); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
    rrect(-11, -4, 22, 22, 5); ctx.fillStyle = '#fff'; ctx.fill(); ell(0, 7, 4, 5); ctx.fillStyle = '#4CC38A'; ctx.fill();
  } else if (i === 3) { // 껌
    ctx.rotate(-0.25); rrect(-26, -18, 52, 36, 6); fs('#8FDCC8', 5); ctx.fillStyle = '#fff'; ctx.fillRect(-26, -4, 52, 10); rrect(-26, -18, 52, 36, 6); fs(null, 5);
  } else if (i === 4) { // 보조배터리 0%
    rrect(-30, -17, 60, 36, 8); fs('#3A3F4A', 5); ctx.fillStyle = '#EA4A3D'; ell(-16, 1, 4.5, 4.5); ctx.fill();
    txt('0%', 8, 2, 20, '#EA4A3D', { stroke: null });
  } else if (i === 5) { // 비닐 쇼핑백
    ctx.beginPath(); ctx.moveTo(-22, -12); ctx.lineTo(22, -12); ctx.lineTo(28, 30); ctx.lineTo(-28, 30); ctx.closePath(); fs('rgba(255,255,255,.95)', 5);
    ctx.beginPath(); ctx.moveTo(-12, -12); ctx.quadraticCurveTo(-12, -30, -2, -30); ctx.moveTo(12, -12); ctx.quadraticCurveTo(12, -30, 2, -30); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
    ctx.fillStyle = '#F26B21'; ctx.fillRect(-14, 4, 28, 8);
  } else if (i === 6) { // 사무용 가위
    ctx.rotate(-0.6);
    ctx.beginPath(); ctx.moveTo(-4, -2); ctx.lineTo(-10, -34); ctx.lineTo(0, -34); ctx.lineTo(3, -2); ctx.closePath(); fs('#D5DAE2', 4.5);
    ctx.beginPath(); ctx.moveTo(4, -2); ctx.lineTo(10, -34); ctx.lineTo(0, -34); ctx.lineTo(-3, -2); ctx.closePath(); fs('#B8BFCA', 4.5);
    ell(-12, 18, 10, 12); fs('#F26B21', 5); ell(12, 18, 10, 12); fs('#F26B21', 5); ell(-12, 18, 4, 6); ctx.fillStyle = '#fff'; ctx.fill(); ell(12, 18, 4, 6); ctx.fill();
  }
  ctx.restore();
}
function drawItems(T, a = 1) {
  const show = seg(T, EP.itemsT0, EP.itemsT0 + 0.2) * (1 - seg(T, EP.hudEnd + 0.1, EP.hudEnd + 0.3)) * a; if (show <= 0) return;
  const y = 456, gap = 142, x0 = 540 - gap * 3;
  ctx.save(); ctx.globalAlpha = show;
  // 라벨
  txt('소지품 7', 540, 366, 30, '#fff', { sw: 9 });
  for (let i = 0; i < 7; i++) {
    const pop = eoBack(seg(T, EP.itemsT0 + i * 0.09, EP.itemsT0 + i * 0.09 + 0.3));
    let sc = pop;
    const U = (EP.use || []).find(u => u.i === i), on = U && T > U.t0, chk = U && U.chk != null && T > U.chk;
    let pulse = 0; if (on && !chk) { pulse = 0.5 + 0.5 * Math.sin(T * 7); sc *= 1 + 0.08 * pulse; }
    ctx.save(); ctx.translate(x0 + i * gap, y); ctx.scale(sc, sc);
    ell(0, 0, 54, 54); fs(on ? (U.fail && chk ? '#FFE0DC' : '#FFF1B8') : '#FFFFFF', 6);
    if (on && !chk) { ell(0, 0, 62 + pulse * 6, 62 + pulse * 6); ctx.strokeStyle = EP.accent || HC.orange; ctx.lineWidth = 5; ctx.stroke(); }
    drawItemIcon(i, T);
    if (chk) { ell(34, 36, 20, 20); fs(U.fail ? '#EA4A3D' : '#3DCB74', 5); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); if (U.fail) { ctx.moveTo(26, 28); ctx.lineTo(42, 44); ctx.moveTo(42, 28); ctx.lineTo(26, 44); } else { ctx.moveTo(25, 36); ctx.lineTo(32, 43); ctx.lineTo(44, 28); } ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}

// ── 정보 칩 ──
function infoChip(s, x, y, T, t0, t1, col = '#EA4A3D', size = 38) {
  if (T < t0 || T > t1) return;
  const k = eoBack(seg(T, t0, t0 + 0.28)) * (1 - seg(T, t1 - 0.2, t1));
  ctx.save(); ctx.font = `900 ${size}px ${FONT}`; const w = ctx.measureText(s).width + 70; ctx.restore();
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rrect(0, -34, w, 68, 22); fs('#fff', 6);
  ctx.beginPath(); ctx.arc(30, 0, 12, 0, TAU); ctx.fillStyle = col; ctx.fill();
  txt(s, 54, 2, size, col === '#EA4A3D' ? '#C0392B' : col, { stroke: null, align: 'left' });
  ctx.restore();
}

// ── 자막 ──
let SUBS = [];
function drawSubs(T) {
  for (const s of SUBS) {
    if (T < s.t0 || T > s.t1) continue;
    const u = T - s.t0, out = seg(T, s.t1 - 0.12, s.t1);
    const pop = 0.82 + 0.18 * eoBack(seg(u, 0, 0.22));
    const lines = s.txt.split('\n'); let size = s.size || 76;
    ctx.save(); ctx.font = `900 ${size}px ${FONT}`;
    const wmax = Math.max(...lines.map(l => ctx.measureText(l.replace(/\[\[|\]\]/g, '')).width)); ctx.restore();
    if (wmax > 960) size = Math.floor(size * 960 / wmax);
    const lh = size * 1.28, y0 = (s.y || 1500) - (lines.length - 1) * lh / 2;
    ctx.save(); ctx.globalAlpha = (1 - out) * clamp(u / 0.08); ctx.translate(540, y0 + (lines.length - 1) * lh / 2); ctx.scale(pop, pop); ctx.translate(-540, -(y0 + (lines.length - 1) * lh / 2));
    lines.forEach((l, i) => rich(l, 540, y0 + i * lh, size * (i > 0 && s.small ? 0.78 : 1), s.fill || '#FFFFFF', s.hi || '#FFD23F', { sw: size * 0.2, shadow: 5 }));
    ctx.restore();
  }
}
// ── 효과음 글자 ──
let SFX = [];
function drawSfx(T) {
  for (const s of SFX) {
    if (T < s.t0 || T > s.t1) continue;
    const u = T - s.t0, d = s.t1 - s.t0;
    const sc = eoElastic(seg(u, 0, 0.4)) * (1 - seg(T, s.t1 - 0.18, s.t1)) * (s.sc || 1);
    const jit = (s.shake || 0) * Math.sin(T * 60);
    txt(s.txt, s.x + jit, s.y + (s.shake ? Math.cos(T * 53) * s.shake : 0), s.size || 160, s.fill || '#FFD23F', { sw: (s.size || 160) * 0.16, rot: (s.rot || 0) + Math.sin(T * 9) * 0.02, sc, shadow: 8 });
  }
}
// ── 말풍선 ──
function bubble(x, y, w, h, tail, T, k = 1) {
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
  rrect(-w / 2, -h / 2, w, h, 36); fs('#fff', 7);
  ctx.beginPath(); ctx.moveTo(tail[0] - 24, h / 2 - 4); ctx.lineTo(tail[0], tail[1]); ctx.lineTo(tail[0] + 24, h / 2 - 4); ctx.closePath(); ctx.fillStyle = '#fff'; ctx.fill();
  ctx.beginPath(); ctx.moveTo(tail[0] - 24, h / 2 - 3); ctx.lineTo(tail[0], tail[1]); ctx.lineTo(tail[0] + 24, h / 2 - 3); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.fillStyle = '#fff'; ctx.fillRect(tail[0] - 20, h / 2 - 9, 40, 10);
  ctx.restore();
}
function exclaim(x, y, T, t0, t1, s = 1, ch = '!') {
  if (T < t0 || T > t1) return;
  const k = eoBack(seg(T, t0, t0 + 0.2)) * (1 - seg(T, t1 - 0.12, t1)) * s;
  txt(ch, x, y, 120, '#EA4A3D', { sw: 20, sc: k, rot: Math.sin(T * 14) * 0.08 });
}
