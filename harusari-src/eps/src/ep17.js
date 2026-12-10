'use strict';
// ───────── 쥬라기 DAY 5 (통산 17일째) · 나무 위 침대 ─────────
const TX = 720, TW = 250, BRY = 860;
function climbTrunk(T) { // 오르는 큰 나무 (월드 좌표)
  jConifTrunk(TX, TW, -3400, 1520, { ol: 8, olc: '#2A1F14' });
  ctx.save(); for (let i = 0; i < 24; i++) { const y = 1400 - i * 84, x = TX + (((i * 37) % 7) - 3) * 26; ell(x, y, 22, 9); ctx.fillStyle = 'rgba(40,28,16,.34)'; ctx.fill(); } ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(TX + 100, BRY - 40); ctx.bezierCurveTo(TX + 300, BRY - 70, 1000, BRY - 50, 1260, BRY - 60); ctx.lineTo(1260, BRY + 60); ctx.bezierCurveTo(1000, BRY + 70, TX + 300, BRY + 80, TX + 100, BRY + 110); ctx.closePath();
  const bg = ctx.createLinearGradient(0, BRY - 70, 0, BRY + 110); bg.addColorStop(0, '#9C7C58'); bg.addColorStop(0.55, '#7A5C40'); bg.addColorStop(1, '#4D3A28'); fs(bg, 8, '#2A1F14'); ctx.restore();
  jFrond(1020, BRY - 55, 210, -0.9, 0.5, T, 2, { col: '#3F9A52', ol: '#17492A', lw: 9, ll: 0.2, n: 9 });
}
function climbH(T) { // 나무에 오른 높이(월드 px) — T의 순수 함수
  if (T < 7.2) return 0;
  if (T < 10.3) { const u = (T - 7.2) / 3.1; return 560 * u + 10 * Math.sin(u * 40) * Math.min(1, u * 5); }
  if (T < 10.95) { const u = (T - 10.3) / 0.65; return 560 * (1 - u * u); }
  return 0;
}
function vineP(x, y0, y1, T, ph, w = 12, sway = 1) {
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const pts = [];
  for (let i = 0; i <= 20; i++) { const u = i / 20; pts.push([x + Math.sin(T * 1.4 + ph + u * 3) * 10 * u * sway, lerp(y0, y1, u)]); }
  for (const pass of [0, 1]) { ctx.strokeStyle = pass ? '#58A653' : '#1F4A26'; ctx.lineWidth = pass ? w : w + 6; ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }
  for (let i = 3; i < 20; i += 3) { const p = pts[i], sd = (i % 2) ? 1 : -1; ctx.save(); ctx.translate(p[0], p[1]); ctx.rotate(sd * 0.7); ell(sd * 18, 0, 20, 9); fs('#4FB05C', 4, '#1F5A30'); ctx.restore(); }
  ctx.restore();
}
// 줄 그리기: 두 점 사이. mode 0 굵은 섬유 · 1 두 가닥으로 갈라짐(open) · 2 각각 꼬이는 중 · 3 반대로 감겨 완성
function ropeBetween(a, b, T, mode, ph, o = {}) {
  const x0 = a[0], y0 = a[1], x1 = b[0], y1 = b[1], len = Math.hypot(x1 - x0, y1 - y0) || 1, nx = -(y1 - y0) / len, ny = (x1 - x0) / len, sag = o.sag == null ? 24 : o.sag, N = o.n || 44, wd = o.w || 14, open = o.open == null ? 1 : o.open;
  const C = i => { const u = i / N; return [lerp(x0, x1, u) + nx * 0, lerp(y0, y1, u) + sag * Math.sin(Math.PI * u) * (o.vert ? 0 : 1)]; };
  const strand = (off, w, col, i0, i1) => { ctx.beginPath(); for (let i = i0; i <= i1; i++) { const c = C(i), f = off(i); i === i0 ? ctx.moveTo(c[0] + nx * f, c[1] + ny * f) : ctx.lineTo(c[0] + nx * f, c[1] + ny * f); } ctx.strokeStyle = '#1F4A26'; ctx.lineWidth = w + 6; ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = w; ctx.stroke(); };
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  if (mode === 0) strand(() => 0, wd * 1.5, '#6FB35A', 0, N);
  else if (mode === 1) { const g = i => 18 * open * Math.max(0, (i / N - 0.3) / 0.7); strand(i => g(i), wd, '#6FB35A', 0, N); strand(i => -g(i), wd, '#7DC166', 0, N); }
  else if (mode === 2) {
    for (const s of [-1, 1]) { const off = () => s * 30; strand(off, wd, s > 0 ? '#6FB35A' : '#7DC166', 0, N);
      ctx.save(); ctx.strokeStyle = '#2F6B37'; ctx.lineWidth = 4; for (let i = 0; i < N; i += 2) { const c = C(i), ph2 = (i * 0.9 + ph * 6) % 3; if (ph2 < 1.6) { ctx.beginPath(); ctx.moveTo(c[0] + nx * (off() - 6), c[1] + ny * (off() - 6) - 0); ctx.lineTo(c[0] + nx * (off() + 6) + (x1 - x0) / N * 0.9, c[1] + ny * (off() + 6) + (y1 - y0) / N * 0.9); ctx.stroke(); } } ctx.restore(); }
  } else {
    const k = 0.5, A = i => 9 * Math.sin(i * k + ph), B = i => -9 * Math.sin(i * k + ph);
    strand(B, wd, '#7DC166', 0, N); strand(A, wd, '#6FB35A', 0, N);
    for (let i = 0; i < N; i++) { if (Math.cos(i * k + ph) < 0) { const i1 = Math.min(N, i + 1); strand(B, wd, '#7DC166', i, i1); } }
  }
  ctx.restore();
}
function twistArrow(x, y, dir, col, r = 40) { // dir 1 시계, -1 반시계
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const a0 = -Math.PI * 0.85, a1 = Math.PI * 0.55;
  for (const pass of [0, 1]) { ctx.strokeStyle = pass ? col : OL; ctx.lineWidth = pass ? 8 : 15; ctx.beginPath(); ctx.arc(0, 0, r, dir > 0 ? a0 : Math.PI - a0, dir > 0 ? a1 : Math.PI - a1, dir < 0); ctx.stroke();
    const ae = dir > 0 ? a1 : Math.PI - a1, ex = Math.cos(ae) * r, ey = Math.sin(ae) * r, tg = ae + (dir > 0 ? Math.PI / 2 : -Math.PI / 2);
    ctx.beginPath(); ctx.moveTo(ex + Math.cos(tg + 0.5) * -22, ey + Math.sin(tg + 0.5) * -22); ctx.lineTo(ex + Math.cos(tg) * 12, ey + Math.sin(tg) * 12); ctx.lineTo(ex + Math.cos(tg - 0.5) * -22, ey + Math.sin(tg - 0.5) * -22); ctx.stroke(); }
  ctx.restore();
}
function ropePanel(cx, cy, T, sc = 0.8) {
  const t0 = 24.7, B = [24.7, 27.35, 32.25, 37.4]; if (T < t0 || T > B[3]) return;
  const k = eoBack(seg(T, t0, t0 + 0.3)) * (1 - seg(T, B[3] - 0.25, B[3]));
  ctx.save(); ctx.translate(cx, cy); ctx.scale(k * sc, k * sc); rrect(-440, -200, 880, 400, 34); fs('rgba(255,255,255,.96)', 7);
  const st = T < B[1] ? 0 : (T < B[2] ? 1 : 2), labs = ['① 두 가닥으로', '② 같은 방향 꼬기', '③ 반대로 감기'];
  for (let i = 0; i < 3; i++) {
    const sx = -290 + i * 290, on = i <= st, cur = i === st; ctx.save(); ctx.translate(sx, -22); rrect(-130, -150, 260, 300, 22); fs(cur ? '#EAFBF5' : '#F2F4F7', 5, cur ? '#13A38C' : '#C9CFD6'); ctx.globalAlpha = on ? 1 : 0.28;
    const u = clamp((T - B[i]) / (B[i + 1] - B[i])), ph = T * 5;
    if (i === 0) ropeBetween([0, -112], [0, 112], T, 1, 0, { vert: 1, sag: 0, w: 15, open: cur ? eio(seg(u, 0.1, 0.7)) : (on ? 1 : 0) });
    else if (i === 1) { ropeBetween([0, -112], [0, 112], T, 2, cur ? ph : 0, { vert: 1, sag: 0, w: 15 }); if (on) { twistArrow(-30, -100, 1, '#13A38C', 22); twistArrow(30, -100, 1, '#13A38C', 22); } }
    else { ropeBetween([0, -112], [0, 112], T, 3, cur ? -ph * 0.6 : 0, { vert: 1, sag: 0, w: 15 }); if (on) twistArrow(0, -100, -1, '#F08A24', 32); }
    ctx.restore(); ctx.save(); ctx.globalAlpha = 1; txt(labs[i], sx, 170, 36, on ? '#0E7A69' : '#9AA3AE', { stroke: null }); ctx.restore();
  }
  ctx.restore();
}
// ── 해먹(비닐 우비) ──
const HL = [160, 0], HRR = [925, 0];
function hamAy(T) { return T < 42.2 ? 1180 : lerp(1180, 900, eio(seg(T, 42.2, 44.6))); }
function hamY(x, ay, sag) { const u = (x - HL[0]) / (HRR[0] - HL[0]); return ay + sag * 4 * u * (1 - u); }
function hammockBack(ay, sag, T) {
  ctx.save(); const x0 = HL[0] + 6, x1 = HRR[0] - 6;
  for (const s of [0, 1]) { ctx.beginPath(); ctx.moveTo(s ? x1 + 4 : x0 - 4, ay - 14); ctx.lineTo(s ? x1 - 14 : x0 + 14, hamY(s ? x1 - 14 : x0 + 14, ay, sag) - 6); ctx.strokeStyle = OL; ctx.lineWidth = 15; ctx.lineCap = 'round'; ctx.stroke(); ctx.strokeStyle = '#D6B07A'; ctx.lineWidth = 8; ctx.stroke(); ell(s ? x1 + 4 : x0 - 4, ay - 14, 14, 14); fs('#C79D62', 5); }
  ctx.beginPath(); for (let i = 0; i <= 30; i++) { const x = lerp(x0, x1, i / 30), y = hamY(x, ay, sag); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  for (let i = 30; i >= 0; i--) { const x = lerp(x0, x1, i / 30), y = hamY(x, ay, sag) + 46 * Math.sin(Math.PI * i / 30) + 6; ctx.lineTo(x, y); } ctx.closePath();
  ctx.fillStyle = 'rgba(176,226,248,.78)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.restore();
}
function hammockFront(ay, sag, T) { // 앉은/누운 하루 앞쪽을 덮는 비닐 가장자리
  ctx.save(); const x0 = HL[0] + 6, x1 = HRR[0] - 6; ctx.beginPath();
  for (let i = 0; i <= 30; i++) { const x = lerp(x0, x1, i / 30), y = hamY(x, ay, sag) + 24 * Math.sin(Math.PI * i / 30); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
  for (let i = 30; i >= 0; i--) { const x = lerp(x0, x1, i / 30), y = hamY(x, ay, sag) + 50 * Math.sin(Math.PI * i / 30) + 8; ctx.lineTo(x, y); } ctx.closePath();
  ctx.fillStyle = 'rgba(196,236,252,.88)'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 6; ctx.beginPath(); for (let i = 3; i <= 14; i++) { const x = lerp(x0, x1, i / 30), y = hamY(x, ay, sag) + 24 * Math.sin(Math.PI * i / 30) + 12; i === 3 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
}
function treeSides(T) { /* 양쪽 큰 줄기는 conifer 무대의 전경 줄기가 담당 */ }
function lyingHaru(cx, cy, T, o, s = 0.9) { // 누운 하루 (머리 왼쪽)
  ctx.save(); ctx.translate(cx, cy); ctx.rotate(-Math.PI / 2 + 0.06 + (o.sway || 0)); jh(0, 274, s, Object.assign({ t: T }, o)); ctx.restore();
}

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[해]]가 지고 있네…', size: 80 }, { t0: 2.45, t1: 3.6, txt: '[[땅]]은 위험해!', size: 92 },
  { t0: 3.85, t1: 6.55, txt: '[[높은 곳]]에서 자면 포식자를 피하기 좋아요', size: 48 }, { t0: 6.8, t1: 8.75, txt: '좋아, [[나무 위]]로!', size: 86 },
  { t0: 9.0, t1: 10.9, txt: '거의 다 왔… [[으악!]]', size: 82 }, { t0: 11.3, t1: 13.0, txt: '[[아야야야]]!', size: 96 },
  { t0: 13.3, t1: 15.2, txt: '[[맨몸]]으론 무리야…', size: 82 }, { t0: 15.4, t1: 17.0, txt: '[[줄]]이 필요해!', size: 96 },
  { t0: 17.9, t1: 19.8, txt: '이 [[덩굴]]을 쓰면 되겠다!', size: 74 }, { t0: 20.1, t1: 22.0, txt: '너무 [[가늘어서]] 끊어지잖아…', size: 60 },
  { t0: 22.3, t1: 24.2, txt: '[[한 가닥]]은 약해도…', size: 80 },
  { t0: 24.7, t1: 27.0, txt: '섬유를 [[두 가닥]]으로 나눠요', size: 60 }, { t0: 27.4, t1: 29.6, txt: '둘 다 [[오른쪽]]으로 꼬고…', size: 72 }, { t0: 30.0, t1: 31.5, txt: '[[꼬고]], [[꼬고]], 또 [[꼬고]]!', size: 64 },
  { t0: 32.3, t1: 34.7, txt: '두 가닥을 [[반대로]] 감아요', size: 66 }, { t0: 35.2, t1: 37.2, txt: '풀리지 않고 [[단단해졌어]]!', size: 66 },
  { t0: 38.2, t1: 40.4, txt: '[[낮게]] 달아서 먼저 시험…', size: 70 }, { t0: 41.3, t1: 44.0, txt: '[[끄떡없네]]! 이제 높이 올리자!', size: 60 },
  { t0: 44.6, t1: 46.8, txt: '와, [[나무 위 침대]]다!', size: 76 }, { t0: 47.2, t1: 50.2, txt: '이제 [[편하게]] 잘 수 있겠어!', size: 66 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.6, t1: 1.6, txt: '어둑…', x: 840, y: 820, size: 66, fill: '#E7D6FF', rot: 0.05 },
  { t0: 2.55, t1: 3.5, txt: '쿵…', x: 250, y: 1150, size: 80, fill: '#FF9A8A', rot: -0.05, shake: 4 },
  { t0: 7.4, t1: 8.6, txt: '끙차!', x: 240, y: 1000, size: 84, fill: '#FFFFFF', rot: -0.05, shake: 3 },
  { t0: 10.35, t1: 11.1, txt: '주르륵!', x: 250, y: 1060, size: 86, fill: '#FFFFFF', rot: -0.05, shake: 6 },
  { t0: 10.95, t1: 11.9, txt: '쿵!!', x: 260, y: 1250, size: 130, fill: '#FF9A8A', rot: -0.06, shake: 10 },
  { t0: 11.4, t1: 12.4, txt: '빙글빙글', x: 960, y: 860, size: 58, fill: '#FFE45E', rot: 0.05 },
  { t0: 15.5, t1: 16.4, txt: '번쩍!', x: 850, y: 830, size: 90, fill: '#FFE08A', rot: 0.05, shake: 4 },
  { t0: 18.3, t1: 19.2, txt: '쭈욱', x: 860, y: 900, size: 70, fill: '#E9FFE0', rot: 0.05 },
  { t0: 20.3, t1: 21.2, txt: '툭!', x: 250, y: 1000, size: 120, fill: '#FFE08A', rot: -0.06, shake: 8 },
  { t0: 20.35, t1: 21.3, txt: '핑!', x: 880, y: 760, size: 100, fill: '#FFFFFF', rot: 0.06, shake: 5 },
  { t0: 23.2, t1: 24.1, txt: '번쩍', x: 820, y: 820, size: 80, fill: '#FFE08A', rot: 0.05 },
  { t0: 29.0, t1: 30.0, txt: '빙글빙글', x: 360, y: 1130, size: 60, fill: '#E9FFE0', rot: -0.04 },
  { t0: 30.2, t1: 31.4, txt: '꽈배기!', x: 360, y: 1090, size: 76, fill: '#FFE45E', rot: -0.04, shake: 3 },
  { t0: 35.3, t1: 36.4, txt: '단단!', x: 420, y: 1080, size: 90, fill: '#FFE45E', rot: 0.05, shake: 5 },
  { t0: 36.5, t1: 37.4, txt: '꽉!', x: 390, y: 1180, size: 90, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 39.8, t1: 41.0, txt: '삐걱…', x: 860, y: 1000, size: 80, fill: '#E6D2B0', rot: 0.05, shake: 3 },
  { t0: 41.35, t1: 42.2, txt: '통통!', x: 860, y: 1010, size: 90, fill: '#FFE45E', rot: 0.05, shake: 4 },
  { t0: 43.0, t1: 44.4, txt: '끙차 끙차', x: 640, y: 1050, size: 66, fill: '#FFFFFF', rot: 0.04, shake: 3 },
  { t0: 44.8, t1: 45.8, txt: '포근', x: 760, y: 700, size: 82, fill: '#FFE08A', rot: 0.05 },
  { t0: 48.3, t1: 50.2, txt: 'Zzz…', x: 250, y: 780, size: 82, fill: '#D8E6FF', rot: 0.05 },
  { t0: 58.5, t1: 59.3, txt: '쿵…!', x: 900, y: 1250, size: 110, fill: '#FF9A8A', rot: 0.04, shake: 9 },
  { t0: 59.12, t1: 59.9, txt: '쿵…!!', x: 420, y: 1250, size: 120, fill: '#FF9A8A', rot: -0.04, shake: 10 },
  { t0: 59.74, t1: 60.0, txt: '쿵!!', x: 160, y: 1260, size: 130, fill: '#FF9A8A', rot: 0.04, shake: 11 },
];

// ── A (0–3.6): 해 질 녘, 땅은 위험 ──
defScene('A', 0, 3.6, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('fern', T, 300); climbTrunk(T);
  const pk = eoBack(seg(T, 2.4, 2.7)); if (pk > 0) { print3(170, 1260, 1.5 * pk, 0.2, { sq: 0.62, crisp: 1 }); stompRings(170, 1260, T, 2.45, 2, 320); }
  const down = T >= 2.45;
  HR(T, 360, 1440, { eyes: down ? 'wide' : 'tired', mouth: down ? 'o' : 'flat', open: 0.7, look: down ? [-0.9, 0.9] : [0.9, 0.2], antStiff: down ? 1 : 0, antDroop: down ? 0 : 1, armL: [-8, -8], armR: [8, 8], sweat: down ? 1 : 0, tilt: down ? 0 : 3 });
  jFore('fern', T, 300); camEnd(); vignette();
  exclaim(360, 780, T, 2.55, 3.55, 1.0, '!!');
});

// ── B (3.6–9): 높은 곳이 안전 → 오르기 시작 ──
defScene('B', 3.6, 9, (T, t) => {
  const H = climbH(T), D = 0.85 * H;
  camBegin(1.0, 540, 1100 - D, 540, 1100, 0, shakeXY(T, 0.05)); jStage('fern', T, 300); climbTrunk(T);
  const x = T < 6.8 ? lerp(360, 520, eo3(seg(T, 3.6, 5.2))) : lerp(520, TX, eo3(seg(T, 6.8, 7.2)));
  const cl = T >= 7.2, ph = H / 55 * Math.PI, a = Math.sin(ph);
  const w = walkP(T, 5, 14, 10), walk = T < 5.2;
  const o = cl ? Object.assign(runLegs(ph, 16, 24), { eyes: 'determined', mouth: 'chatter', open: 0.6, armL: [-150 + 22 * a, -176], armR: [150 - 22 * a, 176], look: [0, -0.5], tilt: 3 * a })
    : { eyes: T >= 6.8 ? 'determined' : 'normal', mouth: T >= 6.8 ? 'smirk' : 'flat', open: 0.7, armL: T >= 6.8 ? [-45, 40] : [-8, -8], armR: T >= 6.8 ? [45, -40] : [8, 8], look: [0.7, -0.4] };
  if (walk) Object.assign(o, { legL: w.legL, legR: w.legR });
  HR(T, x, 1440 - H, o);
  jFore('fern', T, 300); camEnd(); vignette();
  pin('높은 곳 = 안전', '포식자가 닿기 어려워요', 830, 700, 1000, BRY + D, T, 4.1, 6.6);
});

// ── C (9–17.5): 으악! 추락 → 줄이 필요해 ──
defScene('C', 9, 17.5, (T, t) => {
  const H = climbH(T), D = 0.85 * H, fall = T >= 10.3 && T < 10.95, landed = T >= 10.95;
  camBegin(1.0, 540, 1100 - D, 540, 1100, 0, shakeXY(T, landed && T < 11.5 ? 5 * (1 - (T - 10.95) / 0.55) : 0.05)); jStage('fern', T, 300); climbTrunk(T);
  const x = T < 13.3 ? TX : lerp(TX, 430, eo3(seg(T, 13.3, 14.2))), ph = H / 55 * Math.PI, a = Math.sin(ph);
  let o, sy = 1, feet = 1440 - H;
  if (T < 10.2) o = Object.assign(runLegs(ph, 16, 24), { eyes: 'determined', mouth: 'chatter', open: 0.6, armL: [-150 + 22 * a, -176], armR: [150 - 22 * a, 176], look: [0.6, -0.6], sweat: 1 });
  else if (fall || T < 10.3) o = { eyes: 'wide', mouth: 'o', open: 0.9, armL: [-140 + 40 * Math.sin(T * 30), -160], armR: [140 - 40 * Math.sin(T * 30), 160], antStiff: 1, legL: [-30, -10], legR: [30, 10], tilt: 8 * Math.sin(T * 20), sweat: 1 };
  else if (T < 13.3) { o = { eyes: 'spiral', mouth: 'wobble', open: 0.7, armL: [-60, -20], armR: [60, 20], antDroop: 1, tilt: 8 * Math.sin(T * 4) }; sy = 0.72; }
  else if (T < 15.4) o = { eyes: 'tired', mouth: 'frown', open: 0.5, armL: [-45, 40], armR: [45, -40], antDroop: 1, tilt: -4, sweat: 1, look: [0, 0.3] };
  else o = { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-8, -8], armR: [150, 176], antStiff: 1, look: [0.2, -0.6], cheeks: 0.4 };
  if (sy !== 1) HR_c(T, x, feet, sy, o); else HR(T, x, feet, o);
  if (fall) { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const lx = x - 150 + i * 60 + Math.sin(T * 40 + i) * 8, ly = feet - 300 - (T * 900 + i * 90) % 300; ctx.beginPath(); ctx.moveTo(lx, ly); ctx.lineTo(lx, ly - 120); ctx.stroke(); } ctx.restore(); }
  if (T >= 10.95) { dustPuff(TX, 1450, T, 10.95, 8, 5, 1.2); stompRings(TX, 1460, T, 10.95, 3, 380); }
  if (T >= 11.2 && T < 13.3) dizzyStars(x, 925, 80, 26, T, 4, 22);
  jFore('fern', T, 300); camEnd(); vignette();
  exclaim(x, 760, T, 9.9, 10.9, 0.9, '!!'); exclaim(430, 770, T, 15.5, 16.8, 1.0, '!');
  pin('줄이 필요해', '덩굴로 튼튼한 줄을 만들어요', 800, 700, 430, 850, T, 15.6, 17.45);
});
function HR_c(T, x, feet, sy, o) { groundShadow(x, feet + 6, 105, 0.28); jch(x, feet, 1.1, sy, Object.assign({ t: T }, o)); }

// ── D (17.5–24.5): 덩굴 — 한 가닥은 끊어진다 ──
defScene('D', 17.5, 24.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, T >= 20.3 && T < 20.8 ? 3 : 0.05)); jStage('fern', T, 1100);
  for (const [vx, ph, w] of [[130, 0, 12], [330, 1.2, 13], [790, 2.1, 12], [980, 0.6, 14]]) vineP(vx, -100, 1250 + (ph * 40) % 120, T, ph, w);
  const grab = T >= 18.3 && T < 20.3, snap = T >= 20.3;
  const pose = { t: T, antWave: 0.3 };
  const cap = {}, hc = handCap(cap, ctx.getTransform());
  const hx0 = 540; ctx.save(); ctx.globalAlpha = 0; jh(hx0, 1440, 1.1, Object.assign({ armR: [150, 176], holdR: hc.R }, pose)); ctx.restore();
  const stag = snap ? eo3(seg(T, 20.3, 20.9)) : 0, x = hx0 - 40 * stag * (T < 22.2 ? 1 : 1 - seg(T, 22.2, 22.8));
  const o = snap ? (T < 22.3 ? { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, tilt: -10 * Math.max(0, 1 - (T - 20.3) * 0.8), armL: [-60, -40], armR: [60, 40], sweat: 1, look: [0.3, -0.5] }
    : { eyes: T >= 23.3 ? 'sparkle' : 'squint', mouth: T >= 23.3 ? 'smile' : 'flat', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [0.6, -0.4], tilt: -3, antStiff: T >= 23.3 ? 1 : 0 })
    : { eyes: grab ? (T >= 19.8 ? 'determined' : 'sparkle') : 'sparkle', mouth: T >= 19.8 ? 'chatter' : 'smile', open: 0.7, armR: T >= 18.2 ? [150, 176] : [10, 20], armL: [-8, -8], look: [0.2, -0.6], tilt: T >= 19.8 ? -5 : 0 };
  if (T < 18.2) o.armR = [10, 20];
  groundShadow(x, 1446, 105, 0.28); jh(x, 1440, 1.1, Object.assign(o, pose, { holdR: hc.R }));
  const hand = cap.R || [x + 150, 1000];
  if (T >= 18.3 && T < 20.3) { const tight = seg(T, 19.8, 20.3); ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(hand[0], -100); ctx.lineTo(hand[0] + Math.sin(T * 40) * 3 * tight, hand[1] - 4); ctx.strokeStyle = '#1F4A26'; ctx.lineWidth = 11; ctx.stroke(); ctx.strokeStyle = '#6FB35A'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
  if (snap) { const u = T - 20.3; ctx.save(); ctx.lineCap = 'round'; const ytop = lerp(hand[1] - 4, -100, eo3(clamp(u / 0.35))); ctx.beginPath(); ctx.moveTo(hand[0] + 10, -100); ctx.lineTo(hand[0] + 10, Math.min(ytop, hand[1] - 4)); ctx.strokeStyle = '#1F4A26'; ctx.lineWidth = 11; ctx.stroke(); ctx.strokeStyle = '#6FB35A'; ctx.lineWidth = 5; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(hand[0], hand[1] - 4); ctx.quadraticCurveTo(hand[0] + 6, hand[1] + 50, hand[0] - 6, hand[1] + 110); ctx.strokeStyle = '#1F4A26'; ctx.lineWidth = 11; ctx.stroke(); ctx.strokeStyle = '#6FB35A'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); if (u < 0.5) { ctx.save(); ctx.globalAlpha = 1 - u * 2; jSparkle(hand[0] + 40, hand[1] - 120, T, 0, 1.8); ctx.restore(); } }
  jFore('fern', T, 1100); camEnd(); vignette();
  exclaim(x, 760, T, 20.35, 21.6, 0.9, '!!');
  pin('덩굴 한 가닥', '혼자서는 금방 끊어져요', 760, 700, hand[0], hand[1] - 120, T, 20.8, 22.2);
  pin('여러 가닥이면?', '합치면 훨씬 튼튼해져요', 760, 700, 790, 1000, T, 22.5, 24.4);
});

// ── E (24.5–32) · F (32–38): 줄 꼬기 ──
function ropeScene(T) {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('conifer', T, 300 + 12 * (T - 24.5));
  const x = 210, step = T < 27.35 ? 1 : (T < 32.25 ? 2 : (T < 35.2 ? 3 : 4));
  const ph = T * 5, work = T >= 24.7 && T < 35.2, wob = Math.sin(T * 9);
  const pose = { t: T, antWave: 0.3 };
  const cap = {}, hc = handCap(cap, ctx.getTransform());
  ctx.save(); ctx.globalAlpha = 0; jh(x, 1440, 1.1, Object.assign({ armL: [-70, -20], armR: [70, 20], holdL: hc.L, holdR: hc.R }, pose)); ctx.restore();
  const done = T >= 35.2, tie = T >= 36.4 && T < 37.9;
  const o = done ? { eyes: tie ? 'determined' : 'sparkle', mouth: tie ? 'chatter' : 'cheer', open: 0.9, armL: [-80, -40], armR: [80, 40], cheeks: 0.4, antWave: 0.9 }
    : { eyes: step >= 2 ? 'squint' : 'determined', mouth: 'chatter', open: 0.6, armL: [-70 + 6 * wob, -20], armR: [70 - 6 * wob, 20], look: [0.2, 0.4], sweat: step >= 3 ? 1 : 0 };
  groundShadow(x, 1446, 105, 0.28); jh(x, 1440, 1.1, Object.assign(o, pose, { holdL: hc.L, holdR: hc.R }));
  const L = cap.L || [x - 180, 1230], R = cap.R || [x + 180, 1230];
  if (T >= 24.7) {
    const mode = step === 1 ? (T < 25.2 ? 0 : 1) : (step === 2 ? 2 : 3), ropeMode = done ? 3 : mode;
    ropeBetween(L, R, T, ropeMode, step === 2 ? ph : (step >= 3 ? (done ? 0.3 : -ph * 0.6) : 0), { sag: done ? 40 : 22, open: step === 1 ? eio(seg(T, 25.2, 26.8)) : 1, w: 14 });
    if (tie) { ctx.save(); const mx = (L[0] + R[0]) / 2; for (const e of [L, R]) { ctx.beginPath(); ctx.arc(e[0] + (e === L ? 28 : -28), e[1] + 6, 15, 0, TAU); ctx.strokeStyle = OL; ctx.lineWidth = 10; ctx.stroke(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.stroke(); } ctx.restore(); }
  }
  jFore('conifer', T, 300); camEnd(); vignette();
  ropePanel(705, 735, T, 0.8);
  if (T >= 36.4 && T < 38) pin('이어폰 줄로 묶기', '끝이 풀리지 않게 꽉!', 780, 560 + 80, (L[0] + R[0]) / 2, L[1] + 20, T, 36.5, 37.95);
}
defScene('E', 24.5, 32, (T, t) => { ropeScene(T); });
defScene('F', 32, 38, (T, t) => { ropeScene(T); });

// ── G (38–44.6): 낮게 달아 시험 → 끄떡없네 → 높이 올리기 ──
function hamStage(T, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage('conifer', T, 0); }
defScene('G', 38, 44.6, (T, t) => {
  hamStage(T);
  const ay = hamAy(T), inH = T >= 39.4 && T < 42.0;
  const sagBase = 150, wt = inH ? 40 * eo3(seg(T, 39.8, 40.4)) + (T >= 41.3 ? 14 * Math.sin((T - 41.3) * 12) * (1 - seg(T, 41.3, 42.0)) : 0) : 0, sag = sagBase + wt;
  hammockBack(ay, sag, T);
  const enter = eio(seg(T, 39.4, 40.2)) * (1 - eio(seg(T, 41.7, 42.2)));
  const x = T < 39.4 ? 330 : (T < 41.7 ? lerp(330, 540, eio(seg(T, 39.4, 40.2))) : (T < 42.3 ? lerp(540, 300, eo3(seg(T, 41.7, 42.3))) : 300));
  const feetHam = hamY(540, ay, sag) + 38, feet = lerp(1440, feetHam, enter);
  const sit = enter > 0.5;
  const pull = T >= 42.3 && T < 44.4, pa = Math.sin(T * 7);
  const o = T < 39.4 ? { eyes: 'determined', mouth: 'smirk', open: 0.7, armL: [-60 + 10 * Math.sin(T * 5), -50], armR: [60, 50], look: [0.8, -0.2] }
    : (T < 41.3 ? { eyes: T < 40.4 ? 'wide' : 'squint', mouth: T < 40.4 ? 'o' : 'flat', open: 0.6, armL: [-60, -80], armR: [60, 80], sweat: 1, antStiff: T < 40.4 ? 1 : 0, look: [0, 0.3] }
      : (T < 42.3 ? { eyes: 'happy', mouth: 'big', open: 0.9, armL: [-30, -20], armR: [150, 176], cheeks: 0.5, antWave: 1 }
        : (pull ? { eyes: 'determined', mouth: 'chatter', open: 0.6, armL: [-150 + 20 * pa, -176], armR: [150 - 20 * pa, 176], look: [0, -0.6], sweat: 1 }
          : { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, antWave: 0.8, tilt: -3 })));
  groundShadow(x, 1446, 105, enter > 0.1 ? 0.12 : 0.28);
  if (enter > 0.02) jch(x, feet, 1.1, lerp(1, 0.82, enter), Object.assign({ t: T }, o)); else jh(x, 1440, 1.1, Object.assign({ t: T }, o));
  if (enter > 0.3) hammockFront(ay, sag, T);
  if (pull) { ctx.save(); ctx.lineCap = 'round'; for (const sdx of [HL[0] - 10]) { ctx.beginPath(); ctx.moveTo(sdx + 20, ay - 14); ctx.lineTo(sdx + 24, 520 + 160); ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#D6B07A'; ctx.lineWidth = 6; ctx.stroke(); } ctx.restore(); }
  jFore('conifer', T, 0); camEnd(); vignette();
  pin('낮게 먼저 시험', '떨어져도 안전한 높이에서!', 760, 700, 540, ay + sag - 10, T, 38.5, 41.0);
  exclaim(x, 760, T, 41.4, 42.3, 0.9, '!');
});

// ── H (44.6–50.5): 나무 위 침대 ──
function hamHigh(T, lying, sag = 150, sway = 0) {
  const ay = 900; hammockBack(ay, sag, T);
  const cy = hamY(540, ay, sag) - 10;
  return { ay, cy, sag };
}
defScene('H', 44.6, 50.5, (T, t) => {
  hamStage(T);
  const sw = Math.sin(T * 1.6) * 0.02, sag = 160 + 5 * Math.sin(T * 1.6), ay = 900;
  hammockBack(ay, sag, T);
  const cy = hamY(540, ay, sag) - 120, cozy = T >= 47.2, sleepy = T >= 48.3;
  lyingHaru(540, cy, T, { eyes: sleepy ? 'closed' : (cozy ? 'happy' : 'sparkle'), mouth: sleepy ? 'smile' : (cozy ? 'smile' : 'big'), open: 0.8, armL: [-150, -176], armR: [150, 176], cheeks: 0.5, antWave: sleepy ? 0 : 0.8, antDroop: sleepy ? 1 : 0, sway: sw });
  hammockFront(ay, sag, T);
  jFore('conifer', T, 0); camEnd(); vignette();
  if (T > 44.6 && T < 47) for (const [px, py, ph] of [[300, 640, 0], [840, 600, 1.4]]) { ctx.save(); ctx.globalAlpha = seg(T, 44.7, 45.2) * (1 - seg(T, 46.6, 47)); jSparkle(px, py, T, ph, 1.6); ctx.restore(); }
  pin('나무 위 침대 완성', '땅의 포식자와 거리 두기', 800, 680, 640, cy + 10, T, 45.0, 47.0);
  pin('쉬는 것도 생존', '체온과 체력을 아껴요', 800, 680, 640, cy + 10, T, 48.0, 50.4);
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  hamStage(T);
  const sag = 160, ay = 900; hammockBack(ay, sag, T);
  lyingHaru(540, hamY(540, ay, sag) - 120, T, { eyes: 'closed', mouth: 'smile', armL: [-150, -176], armR: [150, 176], antDroop: 1 });
  hammockFront(ay, sag, T);
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 거대한 발이 해먹 아래로 ──
function stepK(T) { const x = lerp(1380, -300, seg(T, 57.9, 59.9)); const ph = (T - 57.9) / 0.62; const lift = (T < 57.9 ? 1 : Math.abs(Math.sin(Math.PI * ph))) * 0.9; return { x, lift }; }
defScene('K', 55.5, 60, (T, t) => {
  let sh = 0.05; for (const tm of [58.52, 59.14, 59.76]) { const u = T - tm; if (u >= 0 && u < 0.5) sh = Math.max(sh, 7 * (1 - u / 0.5)); }
  hamStage(T, sh);
  const f = stepK(T); const sag = 160 + (T > 58.2 ? 12 * Math.sin(T * 17) * Math.exp(-(((T - 58.52) % 0.62 + 0.62) % 0.62) * 3) : 0), ay = 900;
  if (T >= 57.9) { bigShadow(f.x, 1480, 420, 110, 0.5 * seg(T, 57.9, 58.4)); theroFoot(f.x, 1470, 2.0, f.lift, T, { sil: '#0A1220', flip: -1 }); }
  hammockBack(ay, sag, T);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), see = T > 58.2;
  const feet = hamY(540, ay, sag) + 38;
  groundShadow(540, feet + 8, 90, 0.1);
  jch(540, feet, 1.1, 0.82, { t: T, eyes: see ? 'wide' : (salute ? 'determined' : 'happy'), mouth: see ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, armR: see ? [140, 170] : (salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20]), armL: see ? [-140, -170] : [-8, -8], look: see ? [0.9, 0.6] : [0, 0.1], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.8 : 0, antWave: see ? 0 : 0.4 });
  hammockFront(ay, sag, T);
  if (T > 58.2) leavesFall(T, 58.2, 60, 18, 8, 0.9);
  jFore('conifer', T, 0); camEnd(); vignette(0.85);
  if (see) exclaim(540, 560 + 90, T, 58.4, 60, 1.0, '!!');
  drawNext(t, 3.3);
});
