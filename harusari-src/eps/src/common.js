'use strict';
// ───────── 2~5편 공통 도우미 ─────────
const SCENES = [];
function defScene(id, t0, t1, fn, nohud = false) { SCENES.push({ id, t0, t1, fn, nohud }); }

function pin(label, sub, x, y, tx, ty, T, t0, t1, col = '#FFFFFF') {
  if (T < t0 || T > t1) return;
  const k = eoBack(seg(T, t0, t0 + 0.28)) * (1 - seg(T, t1 - 0.2, t1));
  ctx.save(); ctx.globalAlpha = clamp(k);
  ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tx, ty); ctx.lineTo(x, y); ctx.stroke();
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.stroke();
  ell(tx, ty, 14, 14); fs('#FFD23F', 5);
  ctx.translate(x, y); ctx.scale(k, k);
  ctx.font = `900 40px ${FONT}`; const w = Math.max(ctx.measureText(label).width, sub ? ctx.measureText(sub).width * 0.62 : 0) + 56, h = sub ? 108 : 70;
  rrect(-w / 2, -h / 2, w, h, 20); fs(col, 6);
  txt(label, 0, sub ? -16 : 2, 42, OL, { stroke: null });
  if (sub) txt(sub, 0, 26, 28, '#4B5563', { stroke: null, weight: 700 });
  ctx.restore();
}
function iconDrop(x, y, r, col = '#3AA7F0') { ctx.beginPath(); ctx.moveTo(x, y - r * 1.15); ctx.quadraticCurveTo(x + r * 1.0, y + r * 0.1, x, y + r * 0.9); ctx.quadraticCurveTo(x - r * 1.0, y + r * 0.1, x, y - r * 1.15); fs(col, 5); ell(x - r * 0.28, y + r * 0.2, r * 0.14, r * 0.26); ctx.fillStyle = 'rgba(255,255,255,.8)'; ctx.fill(); }
function iconThermo(x, y, r) { rrect(x - r * 0.28, y - r * 0.95, r * 0.56, r * 1.5, r * 0.28); fs('#fff', 5); ell(x, y + r * 0.6, r * 0.5, r * 0.5); fs('#EA4A3D', 5); ctx.fillStyle = '#EA4A3D'; ctx.fillRect(x - r * 0.12, y - r * 0.4, r * 0.24, r * 0.9); }
function iconFire(x, y, r) { ctx.save(); ctx.translate(x, y + r * 0.7); ctx.scale(r / 60, r / 60); drawFlame(0, 0, 120, 0.3); ctx.restore(); }

// 걷기 포즈
function walkP(T, speed = 4.2, amp = 22, bend = 18) {
  const ph = T * speed, L = runLegs(ph, amp, bend), sw = Math.sin(ph);
  return Object.assign(L, { armL: [-8 + sw * 18, -12 + sw * 8], armR: [8 + sw * 18, 12 + sw * 8], bob: Math.abs(Math.sin(ph)) * 8 });
}
function solWalkP(T, speed = 5, amp = 24) {
  const ph = T * speed, sw = Math.sin(ph), L = runLegs(ph, amp, 20);
  return Object.assign(L, { armL: [-6 - sw * 20, -10 - sw * 10], armR: [6 - sw * 20, 10 - sw * 10], bob: Math.abs(Math.sin(ph)) * 7 });
}
// 시간 경과 카드 (예: 20분 후)
function timeCard(label, T, t0, t1, y = 700) {
  if (T < t0 || T > t1) return;
  const k = eoBack(seg(T, t0, t0 + 0.3)) * (1 - seg(T, t1 - 0.2, t1));
  ctx.save(); ctx.translate(540, y); ctx.scale(k, k);
  ctx.font = `900 72px ${FONT}`; const w = ctx.measureText(label).width + 120;
  rrect(-w / 2, -64, w, 128, 36); fs('rgba(30,36,70,.92)', 7, '#fff'); txt(label, 0, 4, 72, '#fff', { stroke: null }); ctx.restore();
}
// 영상 회상 TV
function drawTV(x, y, s, k, head, sub) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k);
  rrect(-250, -150, 500, 300, 36); fs('#2B3350', 8); rrect(-228, -128, 456, 224, 20); fs('#4FA3E8', 5);
  ctx.save(); rrect(-228, -128, 456, 224, 20); ctx.clip(); const g = ctx.createLinearGradient(0, -128, 0, 96); g.addColorStop(0, '#6DB6F2'); g.addColorStop(1, '#2F78C4'); ctx.fillStyle = g; ctx.fillRect(-228, -128, 456, 224);
  ctx.fillStyle = 'rgba(255,255,255,.14)'; ctx.fillRect(-228, -128, 456, 40); ctx.restore();
  ell(0, -22, 54, 54); fs('#fff', 5); ctx.beginPath(); ctx.moveTo(-14, -48); ctx.lineTo(30, -22); ctx.lineTo(-14, 4); ctx.closePath(); ctx.fillStyle = '#E94B3C'; ctx.fill();
  txt(head, 0, 66, 34, '#fff', { stroke: null }); txt(sub || '', 0, 128, 30, '#FFD23F', { stroke: null });
  ctx.restore();
}

// ── 오늘의 생존 스킬 카드 ──
function drawSkillCard(t) {
  const C = EP.card; const k = eoBack(seg(t, 0.0, 0.45)); const cx = 540, cy = 1000;
  ctx.save(); ctx.translate(cx, cy + (1 - clamp(k)) * 300); ctx.scale(0.9 + 0.1 * k, 0.9 + 0.1 * k); ctx.globalAlpha = clamp(k * 1.4);
  rrect(-470, -510, 940, 1000, 46); fs('#FFF9EC', 9);
  ctx.save(); rrect(-470, -510, 940, 1000, 46); ctx.clip(); ctx.fillStyle = EP.accent || HC.orange; ctx.fillRect(-470, -510, 940, 190);
  ctx.fillStyle = 'rgba(255,255,255,.14)'; for (let i = 0; i < 6; i++) { ell(-420 + i * 190, -330, 60, 60); ctx.fill(); } ctx.restore();
  rrect(-470, -510, 940, 1000, 46); fs(null, 9);
  txt('오늘의 생존 스킬', 0, -440, 78, '#fff', { sw: 0 });
  txt(C.sub, 0, -362, 38, EP.accentSub || '#FFE4CF', { stroke: null, weight: 700 });
  C.items.forEach((it, i) => {
    const kk = eoBack(seg(t, it[3], it[3] + 0.4)); const y = -170 + i * 250;
    ctx.save(); ctx.translate(0, y); ctx.globalAlpha = clamp(kk * 1.5); ctx.scale(kk, kk);
    rrect(-420, -105, 840, 210, 36); fs('#fff', 6, '#E8D9C2');
    ell(-340, 0, 54, 54); fs(EP.accent || HC.orange, 6); txt(it[0], -340, 4, 66, '#fff', { stroke: null });
    rich(it[1], 40, -30, it[4] || 54, OL, EP.accent || HC.orange, { stroke: null, sw: 0 }); txt(it[2], 40, 42, 36, '#6B7280', { stroke: null, weight: 700 });
    ctx.restore();
  });
  txt('하루살이 · 시즌' + (EP.season || 1), 0, 440, 30, '#B6A58C', { stroke: null, weight: 700 });
  ctx.restore();
  if (t > 3.2) { const q = eoBack(seg(t, 3.2, 3.6)); ctx.save(); ctx.translate(150, 575); ctx.rotate(-0.2); ctx.scale(q, q); ell(0, 0, 62, 62); fs('#3DCB74', 7); txt('✓', 0, 2, 80, '#fff', { stroke: null }); ctx.restore(); }
}
function drawNext(t, t0 = 3.0) {
  const N = EP.next, nk = eoBack(seg(t, t0, t0 + 0.5)); if (nk <= 0) return;
  ctx.save(); ctx.translate(540, N.y || 1360); ctx.scale(nk, nk);
  rrect(-440, -150, 880, 300, 44); fs('rgba(255,255,255,.95)', 8);
  ctx.save(); rrect(-440, -150, 880, 300, 44); ctx.clip(); ctx.fillStyle = EP.accent || HC.orange; ctx.fillRect(-440, -150, 880, 100); ctx.restore(); rrect(-440, -150, 880, 300, 44); fs(null, 8);
  txt(N.label || ('NEXT · DAY ' + (EP.n + 1)), 0, -100, 56, '#fff', { stroke: null });
  txt(N.title, 0, 20, N.size || 52, OL, { stroke: null });
  txt(N.sub || '구독하고 내일의 생존 보고 받기', 0, 94, 32, '#6B7280', { stroke: null, weight: 700 });
  ctx.restore();
}

window.render = function (T) {
  T = clamp(T, 0, 59.999);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1; ctx.clearRect(0, 0, W, H);
  let sc = SCENES[SCENES.length - 1];
  for (const s of SCENES) if (T >= s.t0 && T < s.t1) { sc = s; break; }
  sc.fn(T, T - sc.t0);
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalAlpha = 1;
  const ha = 1 - seg(T, EP.hudEnd, EP.hudEnd + 0.25);
  if (ha > 0.01 && !sc.nohud) { ctx.save(); ctx.globalAlpha = ha; drawBadge(T); ctx.restore(); drawEnvChip(T, ha); drawGauge(T, ha); drawItems(T, ha); }
  drawSfx(T); drawSubs(T); grade(T);
};
window.addEventListener('load', () => { buildBG(); window.READY = true; });
