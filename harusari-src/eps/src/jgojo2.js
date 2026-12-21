'use strict';
// ───────── 시즌 5 · 고조선 도해 모음 ─────────
const gdBG = (w, h, title, col = '#2F6B3A') => { ctx.fillStyle = '#F1F8E6'; ctx.fillRect(0, 0, w, h); if (title) txt(title, w / 2, 40, 34, col, { stroke: null }); };
const gdPop = (k, a, b) => eoBack(seg(k, a, b));
function gMark(x, y, ok, s = 1, kk = 1) { if (kk <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * kk, s * kk); ell(0, 0, 26, 26); fs(ok ? '#3DCB74' : '#EA4A3D', 5); ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); if (ok) { ctx.moveTo(-11, 1); ctx.lineTo(-3, 10); ctx.lineTo(12, -9); } else { ctx.moveTo(-10, -10); ctx.lineTo(10, 10); ctx.moveTo(10, -10); ctx.lineTo(-10, 10); } ctx.stroke(); ctx.restore(); }
function gTag(x, y, s, col, kk, size = 28) { if (kk <= 0.01) return; ctx.save(); ctx.font = `900 ${size}px ${FONT}`; const w = ctx.measureText(s).width + 36; ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); rrect(-w / 2, -26, w, 52, 20); fs('#fff', 5, col); txt(s, 0, 2, size, col, { stroke: null }); ctx.restore(); }
function gSteps(w, h, T, k, title, rows) { // rows: [제목, 설명, 색]
  gdBG(w, h, title); const n = rows.length, y0 = 76, hh = Math.min(86, (h - y0 - 14) / n - 8);
  rows.forEach((r, i) => { const kk = gdPop(k, i * 0.2, i * 0.2 + 0.3), y = y0 + i * (hh + 10) + hh / 2; ctx.save(); ctx.translate(w / 2, y); ctx.scale(kk, kk);
    rrect(-w / 2 + 24, -hh / 2, w - 48, hh, 22); fs('#fff', 6); const cx = -w / 2 + 24 + hh / 2 + 4; ell(cx, 0, hh / 2 - 12, hh / 2 - 12); fs(r[2], 4); txt(String(i + 1), cx, 3, 32, '#fff', { stroke: null });
    txt(r[0], cx + hh / 2 + 6, r[1] ? -12 : 2, r[1] ? 32 : 34, OL, { stroke: null, align: 'left' }); if (r[1]) txt(r[1], cx + hh / 2 + 6, 20, 23, '#6B7280', { stroke: null, align: 'left', weight: 700 }); ctx.restore(); });
}
// ── EP52: 길 찾기 ──
function stopDia(w, h, T, k) { gSteps(w, h, T, k, '낯선 곳에서는 이렇게', [['멈추고', '숨을 크게 골라요', '#E8574A'], ['생각하고', '무슨 일인지 떠올려요', '#F5A83C'], ['살펴보고', '주변을 천천히 둘러봐요', '#4AA3E8'], ['계획해요', '해야 할 순서를 정해요', '#3DCB74']]); }
function viewDia(w, h, T, k) {
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#BFE6FA'); g.addColorStop(1, '#F1F8E6'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h); txt('높은 곳에서 찾아요', w / 2, 38, 34, '#2F6B3A', { stroke: null });
  ctx.beginPath(); ctx.moveTo(0, h * 0.66); ctx.quadraticCurveTo(w * 0.25, h * 0.42, w * 0.5, h * 0.62); ctx.quadraticCurveTo(w * 0.78, h * 0.76, w, h * 0.52); ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); fs('#9FD07A', 5);
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 0.8); ctx.beginPath(); ctx.moveTo(w * 0.16, h * 1.02); ctx.bezierCurveTo(w * 0.42, h * 0.86, w * 0.3, h * 0.74, w * 0.62, h * 0.66); ctx.lineCap = 'round'; ctx.lineWidth = 17; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = '#5BB4EC'; ctx.stroke(); ctx.restore();
  gHut(w * 0.76, h * 0.7, 0.17, {}); gSmoke(w * 0.76, h * 0.7 - 46, T, 0.55, clamp(k * 3 - 0.2));
  gTag(w * 0.7, h * 0.3, '연기 → 사람', '#E8574A', gdPop(k, 0.3, 0.55)); gTag(w * 0.3, h * 0.84, '강 → 물', '#2B8FD8', gdPop(k, 0.6, 0.85));
}
function followDia(w, h, T, k) {
  gdBG(w, h, '강을 따라 걸어요'); const P = u => { const m = 1 - u, a = [w * 0.1, h * 0.28], b = [w * 0.58, h * 0.3], c = [w * 0.28, h * 0.72], d = [w * 0.82, h * 0.8]; return [m * m * m * a[0] + 3 * m * m * u * b[0] + 3 * m * u * u * c[0] + u * u * u * d[0], m * m * m * a[1] + 3 * m * m * u * b[1] + 3 * m * u * u * c[1] + u * u * u * d[1]]; };
  ctx.beginPath(); ctx.moveTo(w * 0.1, h * 0.28); ctx.bezierCurveTo(w * 0.58, h * 0.3, w * 0.28, h * 0.72, w * 0.82, h * 0.8); ctx.lineCap = 'round'; ctx.lineWidth = 30; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#6EC1F0'; ctx.stroke();
  gHut(w * 0.86, h * 0.9, 0.15, { smoke: 1, T }); gHut(w * 0.66, h * 0.94, 0.12, {});
  const u = eio(seg(k, 0.25, 0.95)), p = P(u); ell(p[0], p[1] - 4, 20, 20); fs('#fff', 5); ell(p[0] - 7, p[1] - 6, 3.5, 3.5); ctx.fillStyle = OL; ctx.fill(); ell(p[0] + 7, p[1] - 6, 3.5, 3.5); ctx.fill();
  gTag(w * 0.22, h * 0.14 + 36, '물을 구해요', '#2B8FD8', gdPop(k, 0.15, 0.4)); gTag(w * 0.7, h * 0.64, '마을이 나와요', '#E8574A', gdPop(k, 0.8, 1.0), 26);
}
// ── EP53: 불 피우기 ──
function fireDia(w, h, T, k) {
  gdBG(w, h, '불 피우는 순서'); const y = h * 0.62, items = [w * 0.17, w * 0.5, w * 0.83], lab = ['마른 풀', '잔가지', '굵은 장작'];
  ctx.save(); ctx.translate(items[0], y); const a0 = gdPop(k, 0.05, 0.3); ctx.scale(a0, a0); gGrassTuft(0, 0, 1.0, '#D9C27A'); ctx.restore();
  ctx.save(); ctx.translate(items[1], y); const a1 = gdPop(k, 0.3, 0.55); ctx.scale(a1, a1); ctx.lineCap = 'round'; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 24, 0); ctx.lineTo(i * 5, -96); ctx.lineWidth = 11; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#B07A46'; ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.translate(items[2], y); const a2 = gdPop(k, 0.55, 0.8); ctx.scale(a2, a2); gLogs(0, 0, 0.62); ctx.restore();
  for (let i = 0; i < 3; i++) { const kk = gdPop(k, 0.05 + i * 0.25, 0.3 + i * 0.25); if (kk > 0.01) { ctx.save(); ctx.translate(items[i], y + 52); ctx.scale(kk, kk); ell(-62, 0, 22, 22); fs('#F26B21', 4); txt(String(i + 1), -62, 2, 28, '#fff', { stroke: null }); txt(lab[i], 14, 2, 30, OL, { stroke: null }); ctx.restore(); } }
  if (k > 0.82) { ctx.save(); ctx.globalAlpha = clamp((k - 0.82) * 6); txt('가는 것부터, 굵은 순서로', w / 2, h - 30, 27, '#B4561F', { stroke: null }); ctx.restore(); }
}
function windDia(w, h, T, k) {
  gdBG(w, h, '바람을 막아요'); const fx = w * 0.62, fy = h * 0.74;
  ctx.save(); ctx.strokeStyle = '#5BA9E0'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = (T * 0.9 + i * 0.33) % 1, yy = h * 0.34 + i * 48, x0 = 20 + ph * 60; ctx.globalAlpha = clamp(k * 3) * (1 - ph * 0.5); ctx.beginPath(); ctx.moveTo(x0, yy); ctx.bezierCurveTo(x0 + 60, yy - 16, x0 + 110, yy + 16, x0 + 170, yy); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x0 + 150, yy - 14); ctx.lineTo(x0 + 172, yy); ctx.lineTo(x0 + 150, yy + 14); ctx.stroke(); } ctx.restore();
  gStones(fx, fy, 0.9, -1, clamp(k * 2.2)); gFire(fx, fy - 4, 0.55, T, clamp(k * 3 - 0.4));
  gTag(w * 0.28, h * 0.9, '돌로 막아요', '#7A7A72', gdPop(k, 0.5, 0.75), 26); gTag(w * 0.7, h * 0.2 + 38, '바람을 등져요', '#2B8FD8', gdPop(k, 0.7, 0.95), 26);
}
function outDia(w, h, T, k) { gSteps(w, h, T, k, '불 끄는 순서', [['물을 부어요', '천천히 충분히', '#4AA3E8'], ['재를 뒤섞어요', '속까지 식게', '#F5A83C'], ['식은 걸 확인해요', '연기가 없어야 해요', '#3DCB74']]); }
// ── EP54: 물 ──
function bugDia(w, h, T, k) {
  gdBG(w, h, '맑아 보여도?'); const cx = w / 2, cy = h * 0.58, kk = gdPop(k, 0.05, 0.4);
  ctx.save(); ctx.translate(cx, cy); ctx.scale(kk, kk); ctx.beginPath(); ctx.moveTo(0, -120); ctx.bezierCurveTo(26, -70, 96, -20, 96, 30); ctx.bezierCurveTo(96, 86, 52, 112, 0, 112); ctx.bezierCurveTo(-52, 112, -96, 86, -96, 30); ctx.bezierCurveTo(-96, -20, -26, -70, 0, -120); ctx.closePath(); fs('#BFE6FA', 7);
  for (const [dx, dy, c] of [[-36, 22, '#8FD16A'], [30, 6, '#F29DB8'], [10, 66, '#B9A0E8'], [-12, -22, '#8FD16A']]) { const wg = Math.sin(T * 6 + dx) * 4; ctx.save(); ctx.translate(dx, dy + wg); ell(0, 0, 18, 15); fs(c, 4.5); for (let i = 0; i < 6; i++) { const a = i * TAU / 6 + T; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 18, Math.sin(a) * 15); ctx.lineTo(Math.cos(a) * 26, Math.sin(a) * 22); ctx.lineWidth = 4; ctx.strokeStyle = OL; ctx.stroke(); } ell(-6, -2, 2.6, 2.6); ctx.fillStyle = OL; ctx.fill(); ell(6, -2, 2.6, 2.6); ctx.fill(); ctx.restore(); }
  ctx.restore(); if (k > 0.55) { ctx.save(); ctx.globalAlpha = clamp((k - 0.55) * 4); txt('눈에 안 보이는 세균!', w / 2, h - 28, 30, '#C0392B', { stroke: null }); ctx.restore(); }
}
function boilDia(w, h, T, k) {
  gdBG(w, h, '팔팔 끓여서 식혀요'); const fk = clamp(k * 3), bk = clamp(k * 2.4 - 0.5);
  gFire(w * 0.34, h * 0.82, 0.5, T, fk); gPot(w * 0.34, h * 0.66, 0.78, T, { kind: 'steel', bubbles: bk, steam: bk * 0.9 });
  gTag(w * 0.74, h * 0.38, '1분 이상', '#E8574A', gdPop(k, 0.45, 0.7), 32);
  const ak = gdPop(k, 0.75, 0.95); if (ak > 0.01) { ctx.save(); ctx.translate(w * 0.74, h * 0.6); ctx.scale(ak, ak); ctx.beginPath(); ctx.moveTo(0, -36); ctx.lineTo(0, 22); ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.strokeStyle = '#2B8FD8'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-18, 6); ctx.lineTo(0, 26); ctx.lineTo(18, 6); ctx.stroke(); txt('식힌 뒤 마셔요', 0, 62, 28, '#1D4F86', { stroke: null }); ctx.restore(); }
}
function upDia(w, h, T, k) {
  gdBG(w, h, '물은 윗물에서'); ctx.save(); ctx.beginPath(); ctx.moveTo(w * 0.62, 66); ctx.lineTo(w * 0.86, 66); ctx.bezierCurveTo(w * 0.86, h * 0.5, w * 0.5, h * 0.52, w * 0.58, h - 12); ctx.lineTo(w * 0.3, h - 12); ctx.bezierCurveTo(w * 0.2, h * 0.5, w * 0.62, h * 0.46, w * 0.62, 66); ctx.closePath(); ctx.fillStyle = '#8ED2F0'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { const ph = (T * 0.5 + i * 0.25) % 1, yy = 80 + ph * (h - 110); ctx.beginPath(); ctx.moveTo(w * (0.7 - 0.2 * ph), yy); ctx.lineTo(w * (0.7 - 0.2 * ph) + 30, yy + 8); ctx.stroke(); } ctx.restore();
  const a = gdPop(k, 0.1, 0.4); ctx.save(); ctx.translate(w * 0.2, 118); ctx.scale(a, a); ell(0, 0, 28, 12); fs('#fff', 5); ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-18, 36); ctx.lineTo(18, 36); ctx.lineTo(26, 0); ctx.closePath(); fs('#EAF6FF', 5); txt('맑은 윗물', 0, 70, 28, '#1D4F86', { stroke: null }); ctx.restore(); gMark(w * 0.2 + 52, 96, true, 0.8, gdPop(k, 0.4, 0.6));
  const b = gdPop(k, 0.55, 0.85); ctx.save(); ctx.translate(w * 0.14, h - 66); ctx.scale(b, b); gHut(34, 22, 0.13, {}); txt('아랫물', 0, 36, 26, '#6B7280', { stroke: null }); ctx.restore(); gMark(w * 0.14 + 62, h - 96, false, 0.8, gdPop(k, 0.8, 1.0));
}
// ── EP55: 쑥 · 곰 ──
function plantDia(w, h, T, k) {
  gdBG(w, h, '모르는 풀은 먹지 않아요'); const a = gdPop(k, 0.05, 0.35), b = gdPop(k, 0.35, 0.65);
  ctx.save(); ctx.translate(w * 0.27, h * 0.78); ctx.scale(a, a); gMugwort(0, 0, 1.05); txt('아는 풀', 0, 40, 28, '#2F6B3A', { stroke: null }); ctx.restore(); gMark(w * 0.27, h * 0.3, true, 0.85, a);
  ctx.save(); ctx.translate(w * 0.73, h * 0.78); ctx.scale(b, b); ctx.filter = 'hue-rotate(45deg) saturate(1.25)'; gMugwort(0, 0, 1.05); ctx.filter = 'none'; txt('모르는 풀', 0, 40, 28, '#C0392B', { stroke: null }); ctx.restore(); gMark(w * 0.73, h * 0.3, false, 0.85, b);
  if (k > 0.78) { ctx.save(); ctx.globalAlpha = clamp((k - 0.78) * 5); txt('비슷한 독초도 있어요', w / 2, h - 26, 27, '#B4561F', { stroke: null }); ctx.restore(); }
}
function askDia(w, h, T, k) {
  gdBG(w, h, '아는 사람에게 먼저'); const face = (x, y, elder, kk) => { ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); ell(0, 0, 50, 46); fs('#F4C9A0', 6); ell(0, -34, 46, 22); fs(elder ? '#EDEDED' : '#2B2020', 5); if (elder) { ctx.beginPath(); ctx.moveTo(-34, 22); ctx.quadraticCurveTo(0, 96, 34, 22); ctx.quadraticCurveTo(0, 38, -34, 22); fs('#F2F2F2', 5); } for (const sd of [-1, 1]) { ell(sd * 18, -2, 5, 6); ctx.fillStyle = OL; ctx.fill(); } if (!elder) { ctx.lineWidth = 4; ctx.strokeStyle = OL; for (const sd of [-1, 1]) { ell(sd * 18, -2, 13, 13); ctx.stroke(); } } ctx.restore(); };
  face(w * 0.2, h * 0.62, false, gdPop(k, 0.05, 0.3)); face(w * 0.8, h * 0.62, true, gdPop(k, 0.05, 0.3));
  const bub = (x, y, s, kk, col) => { if (kk <= 0.01) return; ctx.save(); ctx.font = `900 28px ${FONT}`; const bw = ctx.measureText(s).width + 40; ctx.restore(); ctx.save(); ctx.translate(x, y); ctx.scale(kk, kk); rrect(-bw / 2, -34, bw, 68, 26); fs('#fff', 6, col); txt(s, 0, 2, 28, col, { stroke: null }); ctx.restore(); };
  bub(w * 0.36, h * 0.3, '이거 먹어도 돼요?', gdPop(k, 0.3, 0.55), '#2B8FD8'); bub(w * 0.64, h * 0.46, '이건 괜찮아', gdPop(k, 0.6, 0.85), '#E8574A');
}
function bearDia(w, h, T, k) {
  gdBG(w, h, '곰을 만나면'); gBear(w * 0.2, h * 0.84, 0.46, T, {}); const px = lerp(w * 0.62, w * 0.8, eio(seg(k, 0.3, 0.9))), py = h * 0.84;
  ctx.save(); ctx.translate(px, py); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, -66); ctx.lineTo(0, -20); ctx.moveTo(-10, 0); ctx.lineTo(0, -20); ctx.lineTo(10, 0); ctx.lineWidth = 11; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#4B6BB5'; ctx.stroke(); ell(0, -82, 17, 17); fs('#F4C9A0', 5); ctx.restore();
  gMark(w * 0.36, h * 0.3, false, 0.8, gdPop(k, 0.1, 0.3)); txt('뛰지 말고', w * 0.36, h * 0.3 + 52, 27, '#C0392B', { stroke: null });
  gMark(w * 0.7, h * 0.3, true, 0.8, gdPop(k, 0.5, 0.7)); txt('천천히 뒤로', w * 0.7, h * 0.3 + 52, 27, '#2F6B3A', { stroke: null });
}
// ── EP56: 소나기 · 번개 ──
function lightDia(w, h, T, k) {
  ctx.fillStyle = '#C9D3E6'; ctx.fillRect(0, 0, w, h); txt('번개가 칠 때', w / 2, 38, 34, '#33405E', { stroke: null }); ctx.fillStyle = '#9CC96A'; ctx.fillRect(0, h * 0.78, w, h * 0.22);
  gTree(w * 0.26, h * 0.82, 0.5, 0); const f = Math.sin(T * 17) > 0.2 ? 1 : 0.35; ctx.save(); ctx.globalAlpha = clamp(k * 4) * f; ctx.translate(w * 0.26, 70); ctx.beginPath(); ctx.moveTo(10, 0); ctx.lineTo(-24, 84); ctx.lineTo(0, 84); ctx.lineTo(-30, 170); ctx.lineTo(34, 66); ctx.lineTo(10, 66); ctx.lineTo(34, 0); ctx.closePath(); fs('#FFE95A', 5); ctx.restore();
  gMark(w * 0.26, h * 0.36, false, 0.85, gdPop(k, 0.35, 0.6)); txt('큰 나무 밑 ✕', w * 0.26, h * 0.96, 24, '#C0392B', { stroke: null });
  gHut(w * 0.74, h * 0.84, 0.26, {}); gMark(w * 0.74, h * 0.36, true, 0.85, gdPop(k, 0.65, 0.9)); txt('지붕 아래 ✓', w * 0.74, h * 0.96, 24, '#2F6B3A', { stroke: null });
}
function shelterDia(w, h, T, k) { gSteps(w, h, T, k, '이렇게 피해요', [['지붕 있는 곳으로', '움집 · 건물 안', '#4AA3E8'], ['낮게 웅크려요', '탁 트인 곳이라면', '#F5A83C'], ['천둥이 그친 뒤에 나와요', '조금 더 기다려요', '#3DCB74']]); }
function shirtP(c) { ctx.beginPath(); ctx.moveTo(-34, -40); ctx.lineTo(-18, -52); ctx.quadraticCurveTo(0, -38, 18, -52); ctx.lineTo(34, -40); ctx.lineTo(56, -8); ctx.lineTo(38, 6); ctx.lineTo(28, -8); ctx.lineTo(28, 48); ctx.lineTo(-28, 48); ctx.lineTo(-28, -8); ctx.lineTo(-38, 6); ctx.lineTo(-56, -8); ctx.closePath(); fs(c, 6); }
function warmDia(w, h, T, k) {
  gdBG(w, h, '젖은 옷은 갈아입어요'); const a = gdPop(k, 0.05, 0.35), b = gdPop(k, 0.45, 0.75);
  ctx.save(); ctx.translate(w * 0.27, h * 0.52); ctx.scale(a, a); shirtP('#7FA7D8'); gDrip(0, 40, T, 1, 3); ctx.restore(); gMark(w * 0.27, h * 0.86, false, 0.8, a);
  ctx.save(); ctx.translate(w * 0.73, h * 0.52); ctx.scale(b, b); shirtP('#F6EFD9'); ctx.restore(); gMark(w * 0.73, h * 0.86, true, 0.8, b);
  ctx.save(); ctx.globalAlpha = clamp(k * 3 - 1.2); ctx.beginPath(); ctx.moveTo(w * 0.42, h * 0.52); ctx.lineTo(w * 0.58, h * 0.52); ctx.lineWidth = 11; ctx.lineCap = 'round'; ctx.strokeStyle = '#6B7280'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(w * 0.55, h * 0.46); ctx.lineTo(w * 0.59, h * 0.52); ctx.lineTo(w * 0.55, h * 0.58); ctx.stroke(); ctx.restore();
}
