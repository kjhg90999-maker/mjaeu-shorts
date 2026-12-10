'use strict';
// ───────── 남극 DAY 3~9 (통산 33~39편) 공통: 크레바스 · 참호 · 허들링 · 동상 · 백야 · 기지 ─────────
function camWalk(T, segs, spd = 150) { let w = 0; for (const [a, b] of segs) w += clamp((T - a) / (b - a)) * (b - a); return w * spd; }
function footP(x, y, a = 0.7) { ell(x, y, 20, 8.5, -0.1); ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.25); ctx.fillStyle = 'rgba(70,115,170,1)'; ctx.fill(); ctx.restore(); }
function trailW(T, cw, hx, a0 = 0.7, from = 250) { for (let k = 0; k < 60; k++) { const wx = from + k * 70; if (wx > cw + hx - 60) break; const x = wx - cw; if (x < -40 || x > W + 40) continue; footP(x, 1396 + (k % 2) * 22, a0 * clamp(1.2 - Math.abs(x - hx) / 900)); } }

// ── 크레바스 (땅 위의 틈) x: 중심, o.reveal: 열린 정도(0=눈에 덮여 안 보임), o.hole: 발밑 구멍(0~1), o.hx: 구멍 x 오프셋, o.yb: 구멍 y ──
function xCrev(x, o = {}) {
  const y0 = 940, y1 = 1960, yb = o.yb || 1380, rv = o.reveal || 0, hole = o.hole || 0, wd = o.wide || 1;
  const wAt = y => (26 + (y - y0) / (y1 - y0) * 190) * wd;
  const edge = (side, seed) => { const r = rng(seed), P = []; for (let y = y0; y <= y1; y += 34) P.push([x + side * wAt(y) / 2 + (r() - 0.5) * 14 * (y - y0) / 400, y]); return P; };
  const L = edge(-1, 3), R = edge(1, 4);
  const slit = (dx = 0) => { ctx.beginPath(); L.forEach(([px, py], i) => i ? ctx.lineTo(px - dx, py) : ctx.moveTo(px - dx, py)); R.slice().reverse().forEach(([px, py]) => ctx.lineTo(px + dx, py)); ctx.closePath(); };
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  // 눈에 덮인 틈: 아주 희미한 자국
  ctx.save(); slit(8); ctx.fillStyle = 'rgba(185,212,238,.16)'; ctx.fill();
  ctx.strokeStyle = 'rgba(150,185,220,.38)'; ctx.lineWidth = 3; ctx.setLineDash([3, 20]);
  for (const P of [L, R]) { ctx.beginPath(); P.forEach(([px, py], i) => i ? ctx.lineTo(px, py) : ctx.moveTo(px, py)); ctx.stroke(); }
  ctx.restore();
  // 열린 부분 (구멍 주변부터 드러남)
  if (rv > 0.01) {
    const Rr = 70 + 520 * rv; ctx.save();
    ctx.beginPath(); const zig = (yy, dir) => { for (let i = 0; i <= 12; i++) ctx.lineTo(x - 300 + i * 50, yy + dir * ((i % 2) ? 14 : -10)); };
    ctx.moveTo(x - 300, yb - Rr); zig(yb - Rr, 1); ctx.lineTo(x + 300, yb + Rr); for (let i = 12; i >= 0; i--) ctx.lineTo(x - 300 + i * 50, yb + Rr + ((i % 2) ? -12 : 10)); ctx.closePath(); ctx.clip();
    slit(12); ctx.fillStyle = 'rgba(120,160,205,.35)'; ctx.fill();
    slit(0); const g = ctx.createLinearGradient(x - 120, 0, x + 120, 0); g.addColorStop(0, '#3C86C4'); g.addColorStop(0.35, '#0F3C6C'); g.addColorStop(0.65, '#07264A'); g.addColorStop(1, '#2F7DBC'); fs(g, 7, '#8FB0D4');
    ctx.save(); slit(0); ctx.clip();
    ctx.strokeStyle = 'rgba(160,215,255,.28)'; ctx.lineWidth = 5; for (let y = y0 + 40; y < y1; y += 62) { ctx.beginPath(); ctx.moveTo(x - 260, y); ctx.lineTo(x + 260, y + 10); ctx.stroke(); }
    const dg = ctx.createLinearGradient(0, y0, 0, y1); dg.addColorStop(0, 'rgba(5,20,45,.0)'); dg.addColorStop(1, 'rgba(5,20,45,.55)'); ctx.fillStyle = dg; ctx.fillRect(x - 260, y0, 520, y1 - y0);
    ctx.restore(); ctx.restore();
  }
  if (hole > 0.01) {
    const hx = x + (o.hx || 0); ell(hx, yb + 4, 70 * hole + 10, 44 * hole + 6); fs('#07264A', 7, '#C6DAEE');
    ell(hx, yb + 14, 50 * hole, 26 * hole); ctx.fillStyle = '#031630'; ctx.fill();
  }
  ctx.restore();
}
// 위험 표식 (막대 + 쇼핑백 깃발) — 땅에 꽂힌 상태
function xFlagPole(x, y, T, s = 1, a = 1, flag = 'bag') {
  if (a <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s * 1.2, s * 1.2); ctx.lineCap = 'round';
  ell(0, 4, 40, 11); fs('#FFFFFF', 4, '#9DB4D2');
  ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -200); ctx.stroke();
  ctx.strokeStyle = '#C99A5B'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -200); ctx.stroke();
  ctx.save(); ctx.translate(0, -200); ctx.rotate(Math.sin(T * 3 + x * 0.01) * 0.07);
  if (flag === 'bag') { ctx.translate(0, 58); xBag(0.62); }
  else if (flag === 'red') { ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(70, 12); ctx.lineTo(0, 40); ctx.closePath(); fs('#EA4A3D', 5); }
  else if (flag === 'orange') { ctx.beginPath(); ctx.moveTo(0, -4); ctx.lineTo(64, 10); ctx.lineTo(0, 36); ctx.closePath(); fs('#FF9A3D', 5); }
  ctx.restore(); ctx.restore();
}
// 손에 든 막대 (hand frame) — len: 길이, ang: 각도(라디안, 0=위, +는 오른쪽으로 기울임)
function holdPole(len = 330, ang = 1.0, back = 70) {
  return () => { ctx.save(); ctx.rotate(ang); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 15; ctx.beginPath(); ctx.moveTo(0, back); ctx.lineTo(0, -len); ctx.stroke(); ctx.strokeStyle = '#C99A5B'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, back); ctx.lineTo(0, -len); ctx.stroke(); ctx.restore(); };
}
// 펭귄 구경 (멀리서 고개 갸웃)
function pengWatch(x, feet, s, T, o = {}) { xPeng(x, feet, s, T, Object.assign({ still: true, flip: -1, eyes: 'wide' }, o)); }

// ── 도해: 눈다리 단면도 (mode: 'hidden' 숨은 틈 / 'probe' 막대로 확인) ──
function bridgeDia(w, h, T, k, mode = 'hidden') {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const gy = h * 0.44, gx0 = w * 0.34, gx1 = w * 0.66;
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, gy, gx0, h - gy); ctx.fillRect(gx1, gy, w - gx1, h - gy);
  ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(gx0, gy); ctx.lineTo(gx0, h); ctx.moveTo(gx1, h); ctx.lineTo(gx1, gy); ctx.lineTo(w, gy); ctx.stroke();
  const g = ctx.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#2A74B4'); g.addColorStop(1, '#06203F'); ctx.fillStyle = g; ctx.fillRect(gx0 + 2, gy + 4, gx1 - gx0 - 4, h - gy - 4);
  if (mode === 'hidden') {
    const bk = eio(clamp(k * 2.2)); ctx.save(); ctx.globalAlpha = bk; rrect(gx0 - 20, gy - 16, gx1 - gx0 + 40, 34, 14); fs('#F6FAFD', 5, '#B9D0E6'); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.7); txt('위에서 보면 평평해요', w / 2, h * 0.15, 34, '#2F7FC0', { stroke: null }); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); txt('아래는 텅 비어 있어요', w / 2, h * 0.78, 34, '#FFFFFF', { stroke: null }); ctx.restore();
  } else {
    const pk = eio(clamp(k * 1.6)), br = eio(clamp((k - 0.55) / 0.3));
    ctx.save(); rrect(gx0 - 20, gy - 16, gx1 - gx0 + 40, 34, 14); fs('#F6FAFD', 5, '#B9D0E6'); ctx.restore();
    if (br > 0) { ctx.save(); ctx.fillStyle = '#06203F'; ctx.fillRect(w / 2 - 34 * br, gy - 18, 68 * br, 40); ctx.restore(); }
    ctx.save(); ctx.lineCap = 'round'; ctx.translate(w / 2 + 6, gy - 190 + pk * 190 + br * 60); ctx.strokeStyle = OL; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, -150); ctx.lineTo(0, 0); ctx.stroke(); ctx.strokeStyle = '#C99A5B'; ctx.lineWidth = 7; ctx.stroke(); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.4); txt('막대로 먼저 찔러 봐요', w / 2, h * 0.13, 34, '#2F7FC0', { stroke: null }); ctx.restore();
    ctx.save(); ctx.globalAlpha = clamp(k * 3 - 2); txt('푹! 비었다는 신호', w / 2, h * 0.82, 34, '#FFFFFF', { stroke: null }); ctx.restore();
  }
}
function ropeDia(w, h, T, k) { // 로프로 연결한 세 사람 (점)
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('로프로 서로 연결', w / 2, 52, 36, '#2F7FC0', { stroke: null });
  const gy = h * 0.62; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, gy, w, h - gy); ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  const cx = w * 0.56, g = ctx.createLinearGradient(0, gy, 0, h); g.addColorStop(0, '#2A74B4'); g.addColorStop(1, '#06203F'); ctx.fillStyle = g; ctx.fillRect(cx - 40, gy + 3, 80, h - gy - 3);
  const xs = [w * 0.14, w * 0.3, w * 0.8], fall = eio(clamp((k - 0.45) / 0.3));
  const ys = [gy - 30, gy - 30, gy - 30];
  ys[1] = gy - 30 + 0; const mx = lerp(w * 0.46, cx, fall) , my = gy - 30 + fall * 70; xs[1] = mx; ys[1] = my;
  ctx.save(); ctx.strokeStyle = '#E8423B'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xs[0], ys[0] - 14); ctx.quadraticCurveTo((xs[0] + xs[1]) / 2, ys[0] - 4 + fall * 10, xs[1], ys[1] - 14); ctx.stroke(); ctx.beginPath(); ctx.moveTo(xs[1], ys[1] - 14); ctx.quadraticCurveTo((xs[1] + xs[2]) / 2, gy - 10 + fall * 14, xs[2], ys[2] - 14); ctx.stroke(); ctx.restore();
  xs.forEach((x, i) => { ell(x, ys[i] - 20, 16, 16); fs(i === 1 ? '#FFD23F' : '#6FB7E8', 5); rrect(x - 11, ys[i] - 8, 22, 30, 8); fs(i === 1 ? '#FFD23F' : '#6FB7E8', 5); });
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 2); txt('빠져도 붙잡아 줘요', w / 2, h - 36, 30, '#C03A2E', { stroke: null }); ctx.restore();
}

// ───────── EP34: 눈보라 참호 ─────────
// 참호: 땅에 판 구덩이. charFn 은 구덩이 안의 하루를 그림 (앞쪽 눈 턱에 하체가 가려짐)
function trench(T, x, y, w, k, charFn, o = {}) {
  const rx = w / 2 * k, ry = w * 0.17 * k;
  if (k <= 0.01) { charFn && charFn(); return; }
  ctx.save(); ctx.lineJoin = 'round';
  ell(x, y + 4, rx + 22, ry + 12); ctx.fillStyle = 'rgba(120,150,190,.28)'; ctx.fill();
  ell(x, y, rx + 12, ry + 7); fs('#F4F9FD', 7, '#9DB4D2');
  ell(x, y, rx, ry); const g = ctx.createLinearGradient(0, y - ry, 0, y + ry); g.addColorStop(0, '#5C95C8'); g.addColorStop(1, '#17426E'); fs(g, 6, '#9DB4D2');
  ctx.strokeStyle = 'rgba(190,225,255,.35)'; ctx.lineWidth = 4; for (let i = 1; i <= 3; i++) { ctx.beginPath(); ctx.ellipse(x, y - ry * 0.15, rx * (1 - i * 0.22), ry * (0.78 - i * 0.18), 0, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); }
  ctx.restore();
  const yC = y + ry * 0.28;
  ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, 3 * W, yC + H); ctx.clip(); if (charFn) charFn(); ctx.restore();
  // 앞쪽 눈 턱
  ctx.save(); ctx.beginPath(); ctx.rect(-W, yC, 3 * W, H); ctx.clip();
  ell(x, y, rx + 12, ry + 7); fs('#FBFDFF', 7, '#9DB4D2'); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx + 12, ry + 7, 0, 0.12, Math.PI - 0.12); ctx.lineWidth = 7; ctx.strokeStyle = '#9DB4D2'; ctx.stroke(); ctx.restore();
  if (o.drift) { ctx.save(); ctx.globalAlpha = o.drift; ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const ph = (T * 1.3 + i / 6) % 1, xx = x + rx * 1.3 - ph * rx * 2.8, yy = y - ry * 1.6 - i * 12; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx + 90, yy - 8); ctx.stroke(); } ctx.restore(); }
}
// 파내는 눈덩이 날림
function snowChunks(x, y, T, t0, t1, rate = 7, seed = 3, dir = -1) {
  if (T < t0 || T > t1) return; const r = rng(seed);
  for (let i = 0; i < 6; i++) { const ph = ((T - t0) * rate / 6 + i / 6) % 1, a = r(), px = x + dir * (40 + a * 160) * ph, py = y - Math.sin(ph * Math.PI) * (140 + 90 * r()) , rr = 9 + r() * 12; ctx.save(); ctx.globalAlpha = 1 - ph * 0.3; ell(px, py, rr, rr * 0.9); fs('#FFFFFF', 4, '#9DB4D2'); ctx.restore(); }
}
// 도해: 바람 반대쪽 참호 단면
function trenchDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const gy = h * 0.6;
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, gy, w, h - gy); ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w * 0.14, gy); ctx.lineTo(w * 0.14, gy + h * 0.2); ctx.lineTo(w * 0.42, gy + h * 0.2); ctx.lineTo(w * 0.42, gy); ctx.lineTo(w, gy); ctx.stroke();
  ctx.fillStyle = '#1F4F82'; ctx.fillRect(w * 0.14 + 3, gy + 3, w * 0.28 - 6, h * 0.2 - 3);
  // 눈 언덕 (바람막이)
  ctx.beginPath(); ctx.ellipse(w * 0.66, gy, w * 0.22, h * 0.26, 0, Math.PI, TAU); ctx.closePath(); fs('#F4F9FD', 6, '#9DB4D2');
  // 사람
  const pk = eoBack(clamp(k * 3 - 0.3)); ctx.save(); ctx.translate(w * 0.28, gy + h * 0.17); ctx.scale(pk, pk); ell(0, -30, 17, 17); fs('#FFD3A8', 5); rrect(-17, -14, 34, 26, 8); fs('#2A3A63', 5); ctx.restore();
  // 바람 화살표 (오른쪽 → 왼쪽, 언덕 위로 넘어감)
  const wa = clamp(k * 2 - 0.2); ctx.save(); ctx.globalAlpha = wa; ctx.strokeStyle = '#5BA7E0'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const dy of [0, 26]) { const ph = (T * 0.9) % 1; ctx.beginPath(); ctx.moveTo(w * 0.96, gy - h * 0.34 + dy); ctx.bezierCurveTo(w * 0.8, gy - h * 0.4 + dy, w * 0.5, gy - h * 0.42 + dy, w * 0.14, gy - h * 0.18 + dy); ctx.setLineDash([22, 16]); ctx.lineDashOffset = -ph * 76; ctx.stroke(); }
  ctx.setLineDash([]); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.5); txt('바람', w * 0.84, gy - h * 0.46, 32, '#2F7FC0', { stroke: null }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.0); txt('바람 반대쪽에 파요', w / 2, h * 0.9, 34, '#C03A2E', { stroke: null }); ctx.restore();
}
// 도해: 핫팩은 몸통에
function hotDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const cx = w / 2, top = h * 0.2;
  const glow = clamp(k * 2); const g = ctx.createRadialGradient(cx, top + 160, 10, cx, top + 160, 150); g.addColorStop(0, `rgba(255,120,80,${0.7 * glow})`); g.addColorStop(1, 'rgba(255,120,80,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ell(cx, top + 30, 32, 32); fs('#FFD3A8', 5); rrect(cx - 50, top + 66, 100, 150, 30); fs('#2A3A63', 5);
  ctx.strokeStyle = OL; ctx.lineWidth = 22; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + sd * 50, top + 84); ctx.lineTo(cx + sd * 92, top + 190); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx + sd * 24, top + 214); ctx.lineTo(cx + sd * 34, top + 300); ctx.stroke(); }
  ctx.strokeStyle = '#2A3A63'; ctx.lineWidth = 14; for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(cx + sd * 50, top + 84); ctx.lineTo(cx + sd * 92, top + 190); ctx.stroke(); ctx.beginPath(); ctx.moveTo(cx + sd * 24, top + 214); ctx.lineTo(cx + sd * 34, top + 300); ctx.stroke(); }
  ctx.restore();
  const hk = eoBack(clamp(k * 2.4)); ctx.save(); ctx.translate(cx, top + 130); ctx.scale(hk, hk); ctx.rotate(-0.1); rrect(-30, -22, 60, 44, 8); fs('#F3F3EF', 5); ctx.fillStyle = '#E8423B'; ctx.fillRect(-30, -22, 60, 12); rrect(-30, -22, 60, 44, 8); fs(null, 5); txt('HOT', 0, 8, 17, '#E8423B', { stroke: null }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.9); for (const [x, y] of [[cx - 108, top + 196], [cx + 108, top + 196], [cx - 44, top + 308], [cx + 44, top + 308]]) snowflake(x, y, 15, '#7FB2D6', 4); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); txt('몸통부터 따뜻하게', w / 2, h - 52, 34, '#C03A2E', { stroke: null }); ctx.restore();
}
// 눈 속에서 빼꼼 — 작은 눈 두 개
function eyesInSnow(x, y, s, T, k = 1, bare = false) {
  if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (!bare) xMound(0, 0, 360, 110, {}); const bl = (T * 1.1 % 3) < 0.14;
  ctx.globalAlpha = clamp(k * 2); for (const sd of [-1, 1]) { const ex = sd * 36, ey = -64; if (bl) { ctx.beginPath(); ctx.moveTo(ex - 13, ey); ctx.lineTo(ex + 13, ey); ctx.lineWidth = 7; ctx.strokeStyle = '#1E2431'; ctx.stroke(); } else { ell(ex, ey, 15, 18); ctx.fillStyle = '#1E2431'; ctx.fill(); ell(ex + 4, ey - 6, 5, 5); ctx.fillStyle = '#fff'; ctx.fill(); } }
  ctx.restore();
}
// 눈보라 줄기 (화면 전체, 오른쪽 → 왼쪽)
function gust(T, a, n = 110, seed = 31) {
  if (a <= 0.01) return; const r = rng(seed); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const ph = (T * (1.6 + r() * 1.4) + r()) % 1, x = W + 260 - ph * (W + 700), y = 200 + r() * 1600, L = 120 + r() * 260; ctx.globalAlpha = a * (0.25 + 0.55 * r()); ctx.strokeStyle = r() > 0.5 ? '#FFFFFF' : '#DCEBF7'; ctx.lineWidth = 4 + r() * 8; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y - L * 0.14); ctx.stroke(); }
  ctx.restore();
}

// ───────── EP35: 펭귄 허들링 ─────────
// 펭귄 무리 (옆에서 살짝 내려다봄). 바깥 ↔ 안쪽을 천천히 교대. o.still 이면 멈춤, o.back 이면 등을 돌림
function xHuddle(x, feet, s, T, o = {}) {
  const n = o.n || 18, rx = 270 * s, ry = 86 * s, P = [];
  for (let i = 0; i < n; i++) {
    const u = ((i * 0.381966 + T * (o.still ? 0 : 0.07)) % 1 + 1) % 1, rf = 0.12 + 0.88 * (0.5 + 0.5 * Math.cos(TAU * u)), a = i / n * TAU + T * (o.still ? 0 : 0.05) * 0.4;
    const px = Math.cos(a) * rx * rf, py = Math.sin(a) * ry * rf; P.push({ px, py, rf, i });
  }
  P.sort((p, q) => p.py - q.py);
  for (const p of P) { const sc = s * (0.95 + 0.25 * (p.py / ry)); xPeng(x + p.px, feet + p.py, sc, T, { flip: o.flip != null ? o.flip : (p.px >= 0 ? 1 : -1), still: true, ph: p.i, eyes: o.eyes }); }
}
// 도해: 거리 두기
function distDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const gy = h * 0.64; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, gy, w, h - gy); ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
  const pk = eoBack(clamp(k * 3)); ctx.save(); ctx.translate(w * 0.2, gy - 6); ctx.scale(pk, pk); ell(0, -62, 20, 20); fs('#FFD3A8', 5); rrect(-20, -44, 40, 56, 12); fs('#2A3A63', 5); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 0.4); for (const [dx, sc] of [[0.74, 0.34], [0.84, 0.3], [0.92, 0.26]]) xPeng(w * dx, gy + 4, sc, T, { still: true, flip: -1 }); ctx.restore();
  const ak = clamp(k * 2 - 0.8); if (ak > 0) { ctx.save(); ctx.globalAlpha = ak; ctx.strokeStyle = '#E8423B'; ctx.fillStyle = '#E8423B'; ctx.lineWidth = 6; ctx.lineCap = 'round'; const ay = gy - 150, x0 = w * 0.26, x1 = w * 0.68; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(x0, ay); ctx.lineTo(x1, ay); ctx.stroke(); ctx.setLineDash([]); for (const [px, d] of [[x0, 1], [x1, -1]]) { ctx.beginPath(); ctx.moveTo(px, ay); ctx.lineTo(px + d * 18, ay - 12); ctx.lineTo(px + d * 18, ay + 12); ctx.closePath(); ctx.fill(); } txt('멀리서 구경!', (x0 + x1) / 2, ay - 38, 36, '#E8423B', { stroke: null }); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('가까이 가지 않아요', w / 2, h - 34, 32, '#2F7FC0', { stroke: null }); ctx.restore();
}
// 도해: 허들링 위에서 본 모습 (바깥 ↔ 안쪽 교대)
function huddleDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('위에서 본 허들링', w / 2, 46, 34, '#2F7FC0', { stroke: null });
  const cx = w * 0.46, cy = h * 0.55, R = Math.min(w, h) * 0.34, n = 14;
  ctx.save(); ctx.globalAlpha = 0.55; ell(cx, cy, R + 24, R + 24); fs('#F6FAFD', 4, '#9CC4E4'); ctx.restore();
  const kk = clamp(k * 1.2);
  for (let i = 0; i < n; i++) { const u = ((i * 0.381966 + k * 0.9) % 1 + 1) % 1, rf = 0.2 + 0.8 * (0.5 + 0.5 * Math.cos(TAU * u)), a = i / n * TAU + k * 0.5, px = cx + Math.cos(a) * R * rf, py = cy + Math.sin(a) * R * rf; ctx.save(); ctx.globalAlpha = clamp(kk * 3); ell(px, py, 17, 17); fs(rf > 0.7 ? '#6FB7E8' : '#F5A24B', 4); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 0.5); ctx.strokeStyle = '#5BA7E0'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const dy of [-34, 0, 34]) { ctx.beginPath(); ctx.moveTo(w - 16, cy + dy); ctx.lineTo(w - 76, cy + dy); ctx.stroke(); } txt('바람', w - 46, cy - 62, 28, '#2F7FC0', { stroke: null }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 1.5); txt('바깥은 파랑 · 안쪽은 주황', w / 2, h - 30, 28, '#C03A2E', { stroke: null }); ctx.restore();
}
// 도해: 번갈아 바람막이 (맨 바깥 → 뒤로 이동)
function turnDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('번갈아 바람막이', w / 2, 52, 36, '#2F7FC0', { stroke: null });
  const y = h * 0.62, xs = [0.14, 0.3, 0.46, 0.62, 0.78].map(f => w * f), u = clamp(k * 1.6) % 1, c = Math.floor(clamp(k * 1.6));
  ctx.save(); ctx.strokeStyle = '#5BA7E0'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (const dy of [-20, 20]) { ctx.beginPath(); ctx.moveTo(w - 14, y + dy); ctx.lineTo(w - 70, y + dy); ctx.stroke(); } ctx.restore();
  xs.forEach((x, i) => { const front = i === 4, mv = front ? eio(u) : 0; let px = x, py = y; if (front && u > 0) { const t2 = mv; px = lerp(xs[4], xs[0] - 40, t2); py = y - Math.sin(t2 * Math.PI) * 120; } ell(px, py, 24, 24); fs(front ? '#6FB7E8' : '#F5A24B', 5); });
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.8); txt('바깥에 선 친구가 뒤로 가요', w / 2, h - 34, 28, '#C03A2E', { stroke: null }); ctx.restore();
}
// 도해: 손 클로즈업 (손끝이 하얘짐)
function handDia(w, h, T, k, o = {}) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt(o.title || '손끝이 하얘졌어요', w / 2, 50, 36, '#2F7FC0', { stroke: null });
  const cx = w / 2, cy = h * 0.66; ctx.save(); ctx.translate(cx, cy); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const skin = '#FFD3A8', pale = '#F4F7FA';
  rrect(-92, -40, 184, 150, 54); fs(skin, 6);
  const fl = [[-70, 150, -0.12], [-24, 190, -0.04], [24, 196, 0.03], [68, 160, 0.1]];
  fl.forEach(([fx, fh, ang]) => { ctx.save(); ctx.translate(fx, -30); ctx.rotate(ang); rrect(-21, -fh, 42, fh, 21); fs(skin, 6); const g = ctx.createLinearGradient(0, -fh, 0, -fh + 120); g.addColorStop(0, `rgba(240,246,252,${clamp(k) * 1.0})`); g.addColorStop(0.55, `rgba(240,246,252,${clamp(k) * 0.85})`); g.addColorStop(1, 'rgba(240,246,252,0)'); ctx.save(); rrect(-21, -fh, 42, fh, 21); ctx.clip(); ctx.fillStyle = g; ctx.fillRect(-24, -fh, 48, 130); ctx.restore(); rrect(-21, -fh, 42, fh, 21); fs(null, 6); ctx.restore(); });
  ctx.save(); ctx.translate(-104, 30); ctx.rotate(-0.75); rrect(-18, -92, 36, 92, 18); fs(skin, 6); ctx.restore();
  ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2); for (const [dx, dy] of [[-70, -170], [0, -210], [68, -180]]) snowflake(cx + dx, cy + dy, 14, '#9CC4E4', 4); ctx.restore();
  if (o.sub) { ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.8); txt(o.sub, w / 2, h - 36, 30, '#C03A2E', { stroke: null }); ctx.restore(); }
}

// ───────── EP36: 동상 ─────────
// 도해: 문지르기 ✗ / 겨드랑이에서 서서히 ✓
function warmDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#C9DCEE'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(w / 2, 40); ctx.lineTo(w / 2, h - 90); ctx.stroke();
  // 왼쪽: 문지르기 ✗
  const ak = clamp(k * 2.4);
  ctx.save(); ctx.globalAlpha = ak; ctx.translate(w * 0.25, h * 0.46);
  for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 22 + Math.sin(T * 14) * 8 * sd, 0); rrect(-26, -60, 52, 110, 24); fs('#FFD3A8', 5); ctx.restore(); }
  ctx.strokeStyle = '#E8423B'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-70, -90); ctx.lineTo(70, 90); ctx.moveTo(70, -90); ctx.lineTo(-70, 90); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalAlpha = ak; txt('문지르기', w * 0.25, h * 0.8, 34, '#E8423B', { stroke: null }); ctx.restore();
  // 오른쪽: 겨드랑이
  const bk = clamp(k * 2.4 - 0.9);
  ctx.save(); ctx.globalAlpha = bk; ctx.translate(w * 0.75, h * 0.42);
  ell(0, -62, 26, 26); fs('#FFD3A8', 5); rrect(-46, -34, 92, 130, 28); fs('#2A3A63', 5);
  ctx.save(); ctx.strokeStyle = OL; ctx.lineWidth = 24; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-42, -14); ctx.quadraticCurveTo(-18, 30, 10, 30); ctx.stroke(); ctx.strokeStyle = '#2A3A63'; ctx.lineWidth = 16; ctx.stroke(); ctx.restore();
  const g = ctx.createRadialGradient(10, 30, 4, 10, 30, 60); g.addColorStop(0, 'rgba(255,130,90,.7)'); g.addColorStop(1, 'rgba(255,130,90,0)'); ctx.fillStyle = g; ctx.fillRect(-60, -30, 140, 120);
  ctx.restore();
  ctx.save(); ctx.globalAlpha = bk; ctx.translate(w * 0.9, h * 0.22); ell(0, 0, 30, 30); fs('#3DCB74', 6); ctx.strokeStyle = '#fff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(-3, 12); ctx.lineTo(14, -10); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.globalAlpha = bk; txt('겨드랑이에서', w * 0.75, h * 0.8, 32, '#2E9E5B', { stroke: null }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.4); txt('서서히 데워요', w / 2, h - 40, 36, '#2F7FC0', { stroke: null }); ctx.restore();
}
// 도해: 먼저 어는 곳 (코·뺨·귀·손끝)
function faceDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('먼저 어는 곳', w / 2, 50, 36, '#2F7FC0', { stroke: null });
  const cx = w / 2, cy = h * 0.5;
  for (const sd of [-1, 1]) { ell(cx + sd * 92, cy + 4, 18, 26); fs('#FFD3A8', 5); }
  ell(cx, cy, 90, 100); fs('#FFD3A8', 6);
  const pulse = 0.5 + 0.5 * Math.sin(T * 6);
  for (const [dx, dy, rx, ry] of [[-52, 26, 28, 18], [52, 26, 28, 18], [0, 18, 18, 16], [-92, 4, 18, 26], [92, 4, 18, 26]]) { ctx.save(); ctx.globalAlpha = clamp(k * 2) * (0.55 + 0.25 * pulse); ell(cx + dx, cy + dy, rx, ry); ctx.fillStyle = '#7FB2E6'; ctx.fill(); ctx.restore(); }
  for (const sd of [-1, 1]) { ell(cx + sd * 34, cy - 24, 12, 14); ctx.fillStyle = OL; ctx.fill(); }
  ctx.beginPath(); ctx.arc(cx, cy + 56, 24, 0.15 * Math.PI, 0.85 * Math.PI); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.6); for (const [dx, dy] of [[-120, -60], [120, -60], [-130, 90], [130, 90]]) snowflake(cx + dx, cy + dy, 14, '#9CC4E4', 4); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('코 · 뺨 · 귀 · 손끝', w / 2, h - 82, 32, '#C03A2E', { stroke: null }); txt('덮고 보호해요', w / 2, h - 38, 30, '#2F7FC0', { stroke: null }); ctx.restore();
}

// ───────── EP37: 백야 ─────────
function shadesProp(s = 1) { ctx.save(); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, -6); ctx.lineTo(60, -6); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 32, 12, 32, 26, 0, 0, TAU); fs('#1B2233', 6); ctx.beginPath(); ctx.moveTo(sd * 32 - 16, 0); ctx.lineTo(sd * 32 - 4, -10); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-60, -6); ctx.lineTo(-86, -22); ctx.moveTo(60, -6); ctx.lineTo(86, -22); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.restore(); }
function shadesHold(a) { ctx.save(); ctx.translate(0, -40); ctx.rotate(0.2); shadesProp(0.9); ctx.restore(); }
function xBattHold(a) { ctx.save(); ctx.translate(0, -34); ctx.rotate(-0.2); ctx.scale(1.5, 1.5); drawItemIconA(5, 0); ctx.restore(); }
function xFrozenTumblerHold(T, k = 1, ang = -0.1) { return a => { ctx.save(); ctx.translate(0, -8); drawTumbler(0, 0, ang, 1.0, 0, T);
  ctx.save(); ctx.rotate(ang); ctx.globalAlpha = clamp(k); rrect(-28, -58, 56, 26, 11); ctx.fillStyle = 'rgba(226,243,255,.95)'; ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 4; for (const dx of [-16, 0, 16]) { ctx.beginPath(); ctx.moveTo(dx, -50); ctx.lineTo(dx + 4, -38); ctx.stroke(); }
  ctx.restore(); ctx.restore(); }; }
// 도해: 백야 시간표 (쉬는 시간 정하기)
function schedDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('해가 안 져도', w / 2, 48, 36, '#2F7FC0', { stroke: null });
  const cx = w / 2, cy = h * 0.5, R = 108;
  ctx.lineCap = 'butt'; ctx.lineWidth = 46; ctx.strokeStyle = '#FFE9A8'; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
  const sw = eio(clamp(k * 1.6)); const a0 = -Math.PI / 2;
  ctx.strokeStyle = '#5B9BE0'; ctx.beginPath(); ctx.arc(cx, cy, R, a0 + 0.2, a0 + 0.2 + sw * (TAU / 3)); ctx.stroke();
  ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.beginPath(); ctx.arc(cx, cy, R + 23, 0, TAU); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, R - 23, 0, TAU); ctx.stroke();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.6); txt('쉬기', cx + 76, cy - 78, 30, '#2F6FC0', { stroke: null }); txt('활동', cx - 76, cy + 92, 30, '#C98A10', { stroke: null }); ctx.restore();
  ell(cx, cy, 34, 34); fs('#FFD84D', 6); ctx.save(); ctx.translate(cx, cy); for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(44, 0); ctx.lineTo(56, 0); ctx.lineWidth = 6; ctx.strokeStyle = '#FFB020'; ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('시간을 정해서 쉬어요', w / 2, h - 36, 34, '#C03A2E', { stroke: null }); ctx.restore();
}
// 도해: 반사된 햇빛 → 선글라스가 막는다
function glareDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('눈이 다쳐요', w / 2, 48, 36, '#2F7FC0', { stroke: null });
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, h * 0.68, w, h * 0.32); ctx.strokeStyle = '#B9D3E8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, h * 0.68); ctx.lineTo(w, h * 0.68); ctx.stroke();
  const sx = 70, sy = 130; ell(sx, sy, 32, 32); fs('#FFD84D', 6);
  const ex = w - 90, ey = h * 0.5, hitx = w * 0.45, hity = h * 0.68, blocked = k > 0.62;
  ctx.lineCap = 'round'; ctx.lineWidth = 7;
  ctx.strokeStyle = '#FFC24A'; ctx.beginPath(); ctx.moveTo(sx + 26, sy + 22); ctx.lineTo(hitx, hity); ctx.stroke();
  const endx = blocked ? ex - 54 : ex - 30, endy = blocked ? lerp(hity, ey, 0.82) : ey;
  ctx.strokeStyle = blocked ? 'rgba(255,194,74,.45)' : '#FFC24A'; ctx.beginPath(); ctx.moveTo(hitx, hity); ctx.lineTo(endx, endy); ctx.stroke();
  ell(ex, ey, 36, 28); fs('#FFFFFF', 6); ell(ex + 6, ey, 14, 14); ctx.fillStyle = OL; ctx.fill();
  if (blocked) { ctx.save(); ctx.globalAlpha = eio(clamp((k - 0.62) * 4)); rrect(ex - 70, ey - 40, 34, 80, 14); fs('#1B2233', 6); ctx.restore(); }
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 0.2); txt('눈부심 · 설맹', w / 2, h * 0.86, 32, '#C03A2E', { stroke: null }); ctx.restore();
  if (blocked) { ctx.save(); ctx.globalAlpha = clamp((k - 0.7) * 4); txt('선글라스로 막기', w / 2, h - 30, 32, '#2E9E5B', { stroke: null }); ctx.restore(); }
}
// 도해: 배터리는 안주머니에 (밖 vs 안)
function battDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#C9DCEE'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(w / 2, 40); ctx.lineTo(w / 2, h - 100); ctx.stroke();
  const bat = (cx, cy, pct, col) => { rrect(cx - 52, cy - 28, 104, 56, 12); fs('#fff', 6); ctx.fillStyle = OL; ctx.fillRect(cx + 52, cy - 10, 10, 20); ctx.save(); rrect(cx - 46, cy - 22, 92, 44, 8); ctx.clip(); ctx.fillStyle = col; ctx.fillRect(cx - 46, cy - 22, 92 * pct, 44); ctx.restore(); };
  const kk = eio(clamp(k * 1.8));
  txt('밖에 두면', w * 0.25, 70, 30, '#2F7FC0', { stroke: null }); txt('안주머니에', w * 0.75, 70, 30, '#2E9E5B', { stroke: null });
  bat(w * 0.25, h * 0.4, lerp(0.8, 0.08, kk), '#E8423B'); bat(w * 0.75, h * 0.4, 0.8, '#3DCB74');
  ctx.save(); ctx.globalAlpha = clamp(k * 2); for (const [dx, dy] of [[-60, -70], [58, -62], [-40, 66]]) snowflake(w * 0.25 + dx, h * 0.4 + dy, 13, '#9CC4E4', 4); ctx.restore();
  ctx.save(); ctx.translate(w * 0.75, h * 0.64); rrect(-60, -20, 120, 80, 26); fs('#34436A', 6); ctx.fillStyle = '#26314E'; rrect(-30, -4, 60, 14, 6); ctx.fill(); ctx.restore();
  txt('추우면 빨리 닳아요', w * 0.25, h * 0.7, 26, '#C03A2E', { stroke: null });
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); txt('따뜻하게 보관해요', w / 2, h - 38, 34, '#2F7FC0', { stroke: null }); ctx.restore();
}

// ───────── EP38: 얼어붙은 텀블러 ─────────
function xHotHold(a) { ctx.save(); ctx.translate(0, -30); ctx.rotate(-0.25); ctx.scale(1.5, 1.5); drawItemIconA(1, 0); ctx.restore(); }
// 도해: 목마르지 않아도 자주 마시기
function hydDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('추워도 몸은 말라요', w / 2, 48, 34, '#2F7FC0', { stroke: null });
  const cx = w / 2, cy = h * 0.46, kk = eio(clamp(k * 1.6));
  // 몸(물방울 모양 게이지)
  ctx.beginPath(); ctx.moveTo(cx, cy - 120); ctx.bezierCurveTo(cx + 110, cy + 10, cx + 90, cy + 110, cx, cy + 110); ctx.bezierCurveTo(cx - 90, cy + 110, cx - 110, cy + 10, cx, cy - 120); ctx.closePath(); fs('#F4FAFF', 7);
  ctx.save(); ctx.clip(); const lv = lerp(cy + 110, cy - 40, kk); ctx.fillStyle = '#5FB0F0'; ctx.fillRect(cx - 120, lv, 240, 240); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(cx - 62, lv + 6, 12, 60); ctx.restore();
  ctx.beginPath(); ctx.moveTo(cx, cy - 120); ctx.bezierCurveTo(cx + 110, cy + 10, cx + 90, cy + 110, cx, cy + 110); ctx.bezierCurveTo(cx - 90, cy + 110, cx - 110, cy + 10, cx, cy - 120); ctx.closePath(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.4); txt('호흡 · 땀으로', w * 0.2, h * 0.28, 26, '#C03A2E', { stroke: null }); txt('수분이 빠져요', w * 0.2, h * 0.28 + 32, 26, '#C03A2E', { stroke: null }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('목마르지 않아도 자주!', w / 2, h - 36, 34, '#2F7FC0', { stroke: null }); ctx.restore();
}
// 도해: 얼면 힘 대신 핫팩으로 녹이기
function lidDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('얼었을 땐', w / 2, 48, 36, '#2F7FC0', { stroke: null });
  const cx = w / 2, cy = h * 0.6;
  // 텀블러
  ctx.save(); ctx.translate(cx - 40, cy); ctx.scale(2.4, 2.4); drawTumbler(0, 0, 0, 1, 0, T); ctx.restore();
  const mk = eio(clamp(k * 1.5));
  // 뚜껑 얼음 → 녹음
  ctx.save(); ctx.translate(cx - 40, cy - 125); ctx.globalAlpha = 1 - mk; rrect(-70, -22, 140, 56, 20); ctx.fillStyle = 'rgba(226,243,255,.95)'; ctx.fill(); ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  // 핫팩
  const hx = lerp(cx + 190, cx + 40, mk);
  ctx.save(); ctx.translate(hx, cy - 125); rrect(-44, -30, 88, 60, 10); fs('#E8423B', 6); txt('HOT', 0, 6, 22, '#fff', { stroke: null }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); for (let i = 0; i < 3; i++) { const ph = (T * 0.9 + i / 3) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8; ctx.strokeStyle = '#FF9A6A'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(cx - 80 + i * 40, cy - 150 - ph * 50); ctx.quadraticCurveTo(cx - 70 + i * 40, cy - 170 - ph * 50, cx - 80 + i * 40, cy - 190 - ph * 50); ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('힘 말고 열로 녹여요', w / 2, h - 36, 34, '#C03A2E', { stroke: null }); ctx.restore();
}
// 도해: 물병은 거꾸로 (얼음이 바닥 쪽에 생기게)
function flipDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  ctx.strokeStyle = '#C9DCEE'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(w / 2, 40); ctx.lineTo(w / 2, h - 100); ctx.stroke();
  txt('바로', w * 0.25, 62, 30, '#C03A2E', { stroke: null }); txt('거꾸로', w * 0.75, 62, 30, '#2E9E5B', { stroke: null });
  const bottle = (cx, cy, flip, iceTop) => { ctx.save(); ctx.translate(cx, cy); if (flip) ctx.scale(1, -1);
    rrect(-34, -90, 68, 170, 16); fs('#BFE3FF', 6); ctx.save(); rrect(-34, -90, 68, 170, 16); ctx.clip(); ctx.fillStyle = '#E8F5FF'; if (iceTop) ctx.fillRect(-36, -92, 72, 46); else ctx.fillRect(-36, 40, 72, 42); ctx.restore();
    rrect(-34, -90, 68, 170, 16); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); rrect(-24, -112, 48, 24, 8); fs('#3A3F4A', 6); ctx.restore(); };
  const kk = eio(clamp(k * 1.6));
  bottle(w * 0.25, h * 0.48, false, true); bottle(w * 0.75, h * 0.5, true, false);
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.2); txt('뚜껑이 얼어요', w * 0.25, h * 0.8, 26, '#C03A2E', { stroke: null }); txt('바닥이 먼저 얼어요', w * 0.75, h * 0.8, 24, '#2E9E5B', { stroke: null }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); txt('거꾸로 세워 보관해요', w / 2, h - 36, 34, '#2F7FC0', { stroke: null }); ctx.restore();
}
// 먼 곳의 빨간 점/깃발 + 확대 도해
function distFlagDia(w, h, T, k) {
  ctx.fillStyle = '#DFF0FB'; ctx.fillRect(0, 0, w, h);
  const g = ctx.createLinearGradient(0, h * 0.6, 0, h); g.addColorStop(0, '#F4FAFE'); g.addColorStop(1, '#DCEBF5'); ctx.fillStyle = g; ctx.fillRect(0, h * 0.6, w, h * 0.4);
  ctx.fillStyle = '#C7DDEE'; ctx.beginPath(); ctx.moveTo(0, h * 0.6); ctx.lineTo(w * 0.3, h * 0.5); ctx.lineTo(w * 0.6, h * 0.6); ctx.fill();
  const z = 1 + 1.8 * eio(clamp(k * 1.4));
  ctx.save(); ctx.translate(w * 0.62, h * 0.6); ctx.scale(z, z); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -34); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, -34); ctx.lineTo(20, -28); ctx.lineTo(0, -20); ctx.closePath(); fs('#EA4A3D', 3); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.4); txt('저 빨간 건…?', w / 2, 52, 36, '#C03A2E', { stroke: null }); ctx.restore();
}

// ───────── EP39: 연구기지 · 연구원 ─────────
function xBase(x, y, s = 1, T = 0) { // y = 지면. 로컬: 폭 520, 높이 300 (왼쪽에 문)
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 8, 330, 22); ctx.fillStyle = 'rgba(80,110,150,.22)'; ctx.fill();
  // 깃대 + 빨간 깃발
  ctx.strokeStyle = OL; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(190, -296); ctx.lineTo(190, -640); ctx.stroke(); ctx.strokeStyle = '#C99A5B'; ctx.lineWidth = 7; ctx.stroke();
  ctx.save(); ctx.translate(190, -640); ctx.rotate(Math.sin(T * 3) * 0.06); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(110, 22); ctx.lineTo(0, 62); ctx.closePath(); fs('#EA4A3D', 6); ctx.restore();
  // 빨간 컨테이너
  rrect(-260, -300, 520, 300, 16); fs('#D9453B', 8);
  ctx.save(); rrect(-260, -300, 520, 300, 16); ctx.clip(); ctx.fillStyle = '#B8362E'; for (let i = -240; i < 260; i += 52) ctx.fillRect(i, -296, 8, 296); ctx.fillStyle = '#F5EAD8'; ctx.fillRect(-260, -120, 520, 18); ctx.restore();
  rrect(-260, -300, 520, 300, 16); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke();
  // 문 (왼쪽, 열림) · 창문
  rrect(-228, -206, 96, 206, 10); fs('#FFE9A8', 6); rrect(-216, -194, 72, 182, 6); ctx.fillStyle = '#FFF6D0'; ctx.fill();
  for (const wx of [-40, 100]) { rrect(wx - 46, -236, 92, 70, 12); fs('#BFE3FF', 6); ctx.beginPath(); ctx.moveTo(wx, -236); ctx.lineTo(wx, -166); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke(); }
  // 지붕의 눈
  for (const [dx, rx, ry] of [[-170, 110, 34], [10, 130, 42], [190, 90, 30]]) { ell(dx, -304, rx, ry); fs('#FFFFFF', 6, '#9DB4D2'); }
  // 안테나 + 깃발 줄
  ctx.strokeStyle = OL; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(-120, -330); ctx.lineTo(-120, -470); ctx.stroke(); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-120, -470); ctx.lineTo(190, -620); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-150, -470); ctx.lineTo(-90, -470); ctx.lineWidth = 6; ctx.stroke();
  const cols = ['#FF9A3D', '#3DA5F0', '#FFD84D', '#4BC27A']; for (let i = 0; i < 4; i++) { const u = 0.2 + i * 0.2; const fx = lerp(-120, 190, u), fy = lerp(-470, -620, u); ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx + 26, fy + 6); ctx.lineTo(fx, fy + 34); ctx.closePath(); fs(cols[i], 4); }
  ctx.restore();
}
// 연구원 (붉은 파카) — x: 중심, feet: 발 y, o: flip(1=오른쪽 보기), wave, talk, eyes, mug
function xResearcher(x, feet, s, T, o = {}) {
  const fl = o.flip || 1, bob = Math.sin(T * 3) * 2, tk = o.talk ? Math.abs(Math.sin(T * 12)) : 0;
  ctx.save(); ctx.translate(x, feet); ctx.scale(s * fl, s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  ell(0, 4, 80, 14); ctx.fillStyle = 'rgba(80,110,150,.2)'; ctx.fill();
  for (const sd of [-1, 1]) { rrect(sd * 26 - 18, -66, 36, 62, 14); fs('#4A4F5E', 6); rrect(sd * 26 - 24, -20, 52, 24, 10); fs('#2B2F3A', 6); }
  const arm = (sx, ang, len = 96) => { ctx.save(); ctx.translate(sx * 68, -214 + bob); ctx.rotate(ang); ctx.strokeStyle = OL; ctx.lineWidth = 48; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, len); ctx.stroke(); ctx.strokeStyle = '#D9453B'; ctx.lineWidth = 36; ctx.stroke(); ell(0, len + 8, 24, 24); fs('#3B2A25', 5); ctx.restore(); };
  arm(-1, 0.12);
  rrect(-74, -252 + bob, 148, 200, 56); fs('#D9453B', 7);
  ctx.save(); rrect(-74, -252 + bob, 148, 200, 56); ctx.clip(); ctx.fillStyle = '#F5EAD8'; ctx.fillRect(-80, -120, 160, 16); ctx.restore();
  ctx.beginPath(); ctx.moveTo(0, -246 + bob); ctx.lineTo(0, -54); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
  const wv = o.wave ? 2.5 + Math.sin(T * 9) * 0.3 : -0.12; arm(1, wv);
  if (o.mug) { ctx.save(); ctx.translate(86, -140 + bob); rrect(-18, -22, 36, 40, 8); fs('#FFFFFF', 5); ctx.restore(); }
  // 머리: 모자 + 털 테두리 + 얼굴
  const hy = -306 + bob; ell(0, hy, 98, 90); fs('#D9453B', 7); ell(0, hy + 2, 78, 72); fs('#F4C9A0', 6);
  ctx.save(); ell(0, hy + 2, 78, 72); ctx.clip(); ctx.beginPath(); ctx.moveTo(-90, hy + 30); ctx.quadraticCurveTo(0, hy + 18, 90, hy + 30); ctx.lineTo(90, hy + 100); ctx.lineTo(-90, hy + 100); ctx.closePath(); ctx.fillStyle = '#C9C4BC'; ctx.fill(); ctx.restore();
  ell(0, hy + 2, 78, 72); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  ctx.save(); ell(0, hy - 2, 100, 92); ctx.lineWidth = 22; ctx.strokeStyle = '#F5EAD8'; ctx.stroke(); ctx.restore();
  ell(0, hy - 2, 108, 100); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke();
  // 고글 (이마)
  rrect(-62, hy - 70, 124, 30, 15); fs('#3A4A66', 5); ctx.fillStyle = 'rgba(190,225,255,.7)'; ctx.fillRect(-52, hy - 64, 104, 18);
  // 눈 · 코 · 입
  for (const sd of [-1, 1]) { const wide = o.eyes === 'wide'; ell(sd * 28, hy - 10, wide ? 13 : 9, wide ? 15 : 11); ctx.fillStyle = wide ? '#fff' : OL; ctx.fill(); if (wide) { ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); ell(sd * 28, hy - 8, 6, 7); ctx.fillStyle = OL; ctx.fill(); }
    ctx.beginPath(); ctx.moveTo(sd * 44, hy - 34 + (o.worry ? -6 * sd * -1 : 0)); ctx.lineTo(sd * 14, hy - 30 + (o.worry ? 8 : 0)); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); }
  ell(0, hy + 10, 12, 10); fs('#E88A78', 4);
  if (tk > 0.15 || o.mouthO) { ell(0, hy + 44, 18, 8 + tk * 12); ctx.fillStyle = '#7A2A2A'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); }
  else { ctx.beginPath(); ctx.moveTo(-16, hy + 44); ctx.quadraticCurveTo(0, hy + 52, 16, hy + 44); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke(); }
  ctx.restore();
}
function xBattFullHold(a) { ctx.save(); ctx.translate(0, -34); ctx.rotate(-0.2); ctx.scale(1.5, 1.5); drawItemIconA(5, 0); ctx.restore(); ctx.save(); ctx.translate(14, -62); ctx.rotate(-0.2); rrect(-34, -14, 68, 28, 8); fs('#3DCB74', 5); txt('100%', 0, 2, 20, '#fff', { stroke: null }); ctx.restore(); }
// 도해: 도움 요청은 이름·위치·상태를 짧게
function infoDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('짧게 말해요', w / 2, 52, 38, '#2F7FC0', { stroke: null });
  const rows = [['이름', '하루예요', '#5B9BE0'], ['위치', '깃발 앞이에요', '#E8923B'], ['상태', '추웠지만 괜찮아요', '#3DCB74']];
  rows.forEach(([a, b, c], i) => { const u = eio(clamp(k * 3 - i * 0.8)); ctx.save(); ctx.globalAlpha = u; ctx.translate(lerp(-60, 0, u), 0);
    rrect(26, 100 + i * 96, 98, 66, 18); fs(c, 6); txt(a, 75, 134 + i * 96, 32, '#fff', { stroke: null });
    rrect(138, 100 + i * 96, w - 164, 66, 18); fs('#fff', 6); txt(b, 138 + (w - 164) / 2, 134 + i * 96, 28, '#2A3A63', { stroke: null }); ctx.restore(); });
}
// 도해: 천천히 마셔서 체온 올리기
function sipDia(w, h, T, k) {
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('몸이 데워질 땐', w / 2, 52, 36, '#2F7FC0', { stroke: null });
  const cx = w * 0.34, kk = eio(clamp(k * 1.5));
  rrect(cx - 24, 100, 48, 220, 24); fs('#fff', 6); ctx.save(); rrect(cx - 24, 100, 48, 220, 24); ctx.clip(); ctx.fillStyle = '#E8423B'; const lv = lerp(300, 150, kk); ctx.fillRect(cx - 30, lv, 60, 330); ctx.restore(); ell(cx, 316, 34, 34); fs('#E8423B', 6);
  ctx.save(); ctx.translate(w * 0.7, 230); rrect(-46, -50, 92, 100, 16); fs('#FFFFFF', 7); ctx.beginPath(); ctx.arc(46, 0, 26, -1.2, 1.2); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke();
  for (let i = 0; i < 2; i++) { const ph = (T * 0.8 + i * 0.5) % 1; ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.8; ctx.strokeStyle = '#B9C9DA'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-16 + i * 32, -62 - ph * 36); ctx.quadraticCurveTo(-8 + i * 32, -80 - ph * 36, -16 + i * 32, -98 - ph * 36); ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); txt('천천히 마셔요', w / 2, h - 40, 36, '#C03A2E', { stroke: null }); ctx.restore();
}
