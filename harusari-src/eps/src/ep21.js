'use strict';
// ───────── 쥬라기 DAY 9 (통산 21일째) · 강 건너기 ─────────
function stage21(kind, T, camX = 300, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage(kind, T, camX); }

// ── 강 (카메라 쪽으로 흘러오는 원근 띠) ──
const RHZ = 930, RCX = 575;
function rHW(y, k) { return (96 + (y - RHZ) * 0.25) * k; }
function rWob(y) { return Math.sin(y * 0.0048 + 1.0) * 20; }
function rxl(y, k) { return RCX - rHW(y, k) + rWob(y); }
function rxr(y, k) { return RCX + rHW(y, k) + rWob(y) * 0.6; }
function riverPath(k) {
  ctx.beginPath(); for (let y = RHZ; y <= 2000; y += 40) { const x = rxl(y, k); y === RHZ ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
  for (let y = 2000; y >= RHZ; y -= 40) ctx.lineTo(rxr(y, k), y); ctx.closePath();
}
function riverEdges(k, side) {
  ctx.beginPath(); for (let y = RHZ; y <= 2000; y += 40) { const x = side < 0 ? rxl(y, k) : rxr(y, k); y === RHZ ? ctx.moveTo(x, y) : ctx.lineTo(x, y); }
}
function river(T, k = 1, flow = 120, o = {}) {
  ctx.save(); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  for (const s of [-1, 1]) { riverEdges(k, s); ctx.strokeStyle = o.bank || '#D7C592'; ctx.lineWidth = 46; ctx.stroke(); }
  riverPath(k); const g = ctx.createLinearGradient(0, RHZ, 0, 1960); g.addColorStop(0, o.c0 || '#A9E0D8'); g.addColorStop(0.35, o.c1 || '#6CC3CB'); g.addColorStop(1, o.c2 || '#2E8DA8'); ctx.fillStyle = g; ctx.fill();
  ctx.save(); riverPath(k); ctx.clip();
  const sg = ctx.createLinearGradient(0, RHZ, 0, RHZ + 320); sg.addColorStop(0, 'rgba(255,250,215,.55)'); sg.addColorStop(1, 'rgba(255,250,215,0)'); ctx.fillStyle = sg; ctx.fillRect(0, RHZ, W, 320);
  const r = rng(o.seed || 31), n = o.n || 70;
  for (let i = 0; i < n; i++) {
    const u0 = r(), xr0 = r(), ph = r() * TAU;
    const u = mod(u0 + T * flow / 1070 * (0.6 + 0.8 * u0), 1), y = RHZ + 10 + Math.pow(u, 1.25) * 1060, sc = (y - RHZ) / 1060 + 0.12;
    const xa = rxl(y, k), xb = rxr(y, k), x = lerp(xa + 24, xb - 24, xr0), L = (40 + 120 * sc) * (o.len || 1);
    const a = (0.25 + 0.5 * Math.sin(u * Math.PI)) * 0.8;
    ctx.strokeStyle = `rgba(255,255,255,${a})`; ctx.lineWidth = 2 + sc * 5; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + L * 0.2 + Math.sin(T * 2 + ph) * 3, y - 6 * sc - 3, x + L * 0.5, y + 2); ctx.stroke();
  }
  ctx.restore();
  for (const s of [-1, 1]) { riverEdges(k, s); ctx.lineWidth = 7; ctx.strokeStyle = 'rgba(32,70,64,.65)'; ctx.stroke(); }
  ctx.restore();
}
function rapids(T, k = 0.42) { // 좁은 곳: 바위와 하얀 물거품
  const rocks = [[0.48, 1130, 130, 62, 4], [0.62, 1290, 170, 80, 9], [0.4, 1470, 220, 100, 6], [0.58, 1640, 280, 120, 2]];
  ctx.save(); riverPath(k); ctx.clip();
  for (const [u, y, w, h, sd] of rocks) {
    const x = lerp(rxl(y, k), rxr(y, k), u);
    jRock(x, y + h * 0.4, w, h, sd, { c0: '#B9B2A0', c1: '#6D675C' });
    for (let i = 0; i < 3; i++) { const q = (T * 1.2 + i / 3 + sd) % 1; ctx.globalAlpha = 0.85 * (1 - q); ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(x, y + h * 0.4 + 6, w * 0.6 + q * 70, h * 0.2 + q * 20, 0, 0, TAU); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }
  const r = rng(77);
  for (let i = 0; i < 46; i++) { // 빠른 흰 물살
    const u0 = r(), xr0 = r(), u = mod(u0 + T * 0.9 * (0.7 + u0), 1), y = RHZ + 20 + Math.pow(u, 1.2) * 1050, sc = (y - RHZ) / 1060 + 0.12;
    const x = lerp(rxl(y, k) + 14, rxr(y, k) - 14, xr0), L = 50 + 150 * sc;
    ctx.globalAlpha = 0.65 * Math.sin(u * Math.PI); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3 + sc * 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x, y - L * 0.5); ctx.lineTo(x + 4, y + L * 0.5); ctx.stroke();
  }
  ctx.restore();
}
const WCV = document.createElement('canvas'); WCV.width = 520; WCV.height = 330; const WC = WCV.getContext('2d');
function wade(T, hx, feet, depth, k = 1) { // 다리가 물에 잠긴 표현 (강 안에서만)
  const w = 520, h = 330, ox = hx - 260, oy = feet - depth - 40, y0 = 40;
  WC.clearRect(0, 0, w, h); WC.save();
  WC.beginPath(); WC.moveTo(0, y0); for (let x = 0; x <= w; x += 16) WC.lineTo(x, y0 + Math.sin((x + ox) * 0.045 + T * 5) * 5); WC.lineTo(w, h); WC.lineTo(0, h); WC.closePath();
  const g = WC.createLinearGradient(0, y0, 0, h); g.addColorStop(0, 'rgba(130,210,220,.8)'); g.addColorStop(1, 'rgba(40,130,165,.72)'); WC.fillStyle = g; WC.fill();
  WC.strokeStyle = 'rgba(255,255,255,.95)'; WC.lineWidth = 5; WC.lineCap = 'round'; WC.beginPath(); for (let x = 0; x <= w; x += 16) { const yy = y0 + Math.sin((x + ox) * 0.045 + T * 5) * 5; x === 0 ? WC.moveTo(x, yy) : WC.lineTo(x, yy); } WC.stroke();
  for (let i = 0; i < 2; i++) { const u = (T * 1.3 + i * 0.5) % 1; WC.globalAlpha = 0.75 * (1 - u); WC.strokeStyle = '#fff'; WC.lineWidth = 4; WC.beginPath(); WC.ellipse(260 + (i ? 52 : -52), y0 + depth + 12, 46 + u * 62, 11 + u * 14, 0, 0, TAU); WC.stroke(); }
  WC.globalAlpha = 1; WC.globalCompositeOperation = 'destination-in';
  const m = WC.createLinearGradient(0, 0, w, 0); m.addColorStop(0, 'rgba(0,0,0,0)'); m.addColorStop(0.2, 'rgba(0,0,0,1)'); m.addColorStop(0.8, 'rgba(0,0,0,1)'); m.addColorStop(1, 'rgba(0,0,0,0)'); WC.fillStyle = m; WC.fillRect(0, 0, w, h);
  WC.restore();
  ctx.save(); riverPath(k); ctx.clip(); ctx.drawImage(WCV, ox, oy); ctx.restore();
}
function farBank(T, camX = 300) { // 건너편 숲 (오른쪽 둑)
  jCycad(930, 1150, 360, 1.15, T, 1, {}); jTreeFern(800, 1090, 300, 1.0, T, 2, { lean: -6, fl: 190 });
  jCycad(1040, 1260, 300, 1.0, T, 3, {}); jHorsetail(740, 1190, 210, 0.9, T, 1, { n: 3 }); jTreeFern(1000, 1010, 240, 0.9, T, 4, { lean: 8, fl: 190 });
}
function stickW(x0, y0, x1, y1, lw = 14) { ctx.save(); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = lw + 6; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = '#B07A42'; ctx.lineWidth = lw; ctx.stroke(); ctx.restore(); }
function beltW(hx, feet, open, T, hang = 1) { // 가방 허리벨트
  const y = feet - 190; ctx.save();
  if (open < 1) { ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 28; ctx.beginPath(); ctx.moveTo(hx - 98, y); ctx.lineTo(hx + 98, y); ctx.stroke(); ctx.strokeStyle = '#4B5260'; ctx.lineWidth = 17; ctx.stroke(); rrect(hx - 20, y - 18, 40, 36, 8); fs('#F58A2B', 5); }
  else { ctx.lineCap = 'round'; for (const s of [-1, 1]) { const sw = Math.sin(T * 3 + s) * 3; ctx.beginPath(); ctx.moveTo(hx + s * 98, y); ctx.quadraticCurveTo(hx + s * 96, y + 22, hx + s * 84 + sw, y + 62); ctx.strokeStyle = OL; ctx.lineWidth = 32; ctx.stroke(); ctx.strokeStyle = '#4B5260'; ctx.lineWidth = 20; ctx.stroke(); rrect(hx + s * 84 + sw - 16, y + 54, 32, 34, 7); fs('#F58A2B', 5); } }
  ctx.restore();
}
function inset(x, y, w, h, T, t0, t1, draw) {
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.35)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha = clamp(k);
  rrect(-w / 2, -h / 2, w, h, 30); fs('#FFFDF4', 8);
  ctx.save(); rrect(-w / 2, -h / 2, w, h, 30); ctx.clip(); ctx.translate(-w / 2, -h / 2); draw(w, h, T); ctx.restore();
  ctx.restore();
}
function drawFoot(x, y, rot = 0, col = '#F58A2B') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ell(0, 0, 22, 36); fs(col, 5); ctx.restore(); }
function arrowDown(x, y, len, col, lw = 8) { ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round'; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + len); ctx.moveTo(x - 14, y + len - 18); ctx.lineTo(x, y + len); ctx.lineTo(x + 14, y + len - 18); ctx.stroke(); ctx.restore(); }
function sparkleBurst(x, y, T, t0, n = 8) { const u = T - t0; if (u < 0 || u > 0.9) return; ctx.save(); ctx.globalAlpha = 1 - u / 0.9; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 40 + u * 120; jSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r, i + 1.57, 0, 1.5); } ctx.restore(); }
function tears(x, y, T, a = 1) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const u = (T * 1.3 + i / 3) % 1; ell(x + (i - 1) * 24 + u * 8, y + u * 70, 7, 11); fs('#8BD3FF', 3); } ctx.restore(); }
function bundle(x, y, T, st) { // 양말을 우비로 돌돌 만 꾸러미
  const roll = eio(seg(T, st + 0.9, st + 1.7)); ctx.save(); ctx.translate(x, y);
  if (roll < 1) { // 우비 펼침 + 양말 두 짝
    ctx.save(); ctx.rotate(-0.05); rrect(-92, -64 + roll * 40, 184, 128 * (1 - roll * 0.55), 18); fs('#F6D44A', 6); ctx.restore();
    for (const dx of [-34, 34]) { ctx.save(); ctx.translate(dx, -4 - roll * 12); ctx.rotate(dx > 0 ? 0.2 : -0.2); rrect(-16, -30, 32, 54, 10); fs('#FFFFFF', 5); ctx.fillStyle = '#E4573D'; ctx.fillRect(-14, -18, 28, 9); ctx.restore(); }
  } else { rrect(-96, -26, 192, 54, 26); fs('#F6D44A', 6); ctx.fillStyle = 'rgba(255,255,255,.4)'; ctx.fillRect(-70, -16, 140, 8); ctx.fillStyle = '#4B5260'; ctx.fillRect(-12, -26, 24, 54); }
  ctx.restore();
}

SUBS = [
  { t0: 0.45, t1: 1.95, txt: '우와, [[강]]이다!', size: 86 }, { t0: 2.2, t1: 4.85, txt: '건너편 [[숲]]이 더\n안전해 보여!', size: 64 },
  { t0: 5.4, t1: 7.1, txt: '[[막대]]를 던져 볼까?', size: 70 }, { t0: 7.9, t1: 9.6, txt: '앗! [[쓸려가]]!', size: 88 },
  { t0: 9.9, t1: 12.0, txt: '[[좁은 곳]]은\n깊고 빨라요', size: 66 }, { t0: 12.3, t1: 14.0, txt: '여긴 [[넓은데]]?', size: 84 },
  { t0: 14.3, t1: 16.1, txt: '막대로 [[재 보자]]!', size: 78 }, { t0: 16.35, t1: 17.65, txt: '물이 [[무릎]] 밑이야!', size: 70 },
  { t0: 17.85, t1: 19.75, txt: '[[넓은 곳]]은\n얕고 느려요', size: 66 }, { t0: 20.1, t1: 21.9, txt: '양말은 [[우비]]로 돌돌!', size: 70 },
  { t0: 22.15, t1: 23.85, txt: '[[신발]]은 신고 건너자!', size: 66 }, { t0: 24.1, t1: 26.4, txt: '가방 [[허리벨트]]는\n풀어요', size: 62 },
  { t0: 26.9, t1: 28.3, txt: '자, [[출발]]!', size: 88 }, { t0: 28.6, t1: 31.3, txt: '막대와 두 발,\n[[세 점]]을 지켜요', size: 62 },
  { t0: 31.6, t1: 33.3, txt: '[[천천히]]… 천천히…', size: 76 }, { t0: 33.7, t1: 35.3, txt: '건너편 [[도착]]!', size: 84 },
  { t0: 35.9, t1: 37.6, txt: '이제 [[안전]]해!', size: 84 }, { t0: 38.1, t1: 40.3, txt: '앗, [[콩이]]가\n아직 저쪽에!', size: 70 },
  { t0: 41.0, t1: 42.9, txt: '내가 [[데리러]] 갈게!', size: 70 }, { t0: 43.9, t1: 45.9, txt: '콩이, [[꽉]] 잡아!', size: 78 },
  { t0: 46.8, t1: 48.5, txt: '[[무사히]] 도착!', size: 86 }, { t0: 48.85, t1: 50.35, txt: '이제 [[괜찮]]지?', size: 82 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.6, t1: 1.8, txt: '쏴아~', x: 860, y: 1060, size: 80, fill: '#E3F6FF', rot: -0.04 },
  { t0: 6.1, t1: 7.0, txt: '휙!', x: 560, y: 1080, size: 100, fill: '#BFEFA0', rot: -0.05, shake: 4 },
  { t0: 7.0, t1: 8.2, txt: '풍덩!', x: 800, y: 1250, size: 96, fill: '#FFFFFF', rot: 0.05, shake: 6 },
  { t0: 8.3, t1: 9.8, txt: '콸콸콸', x: 870, y: 1190, size: 88, fill: '#E3F6FF', rot: -0.05, shake: 3 },
  { t0: 15.9, t1: 16.9, txt: '쿡!', x: 560, y: 1330, size: 92, fill: '#FFE45E', rot: 0.05, shake: 4 },
  { t0: 21.7, t1: 22.7, txt: '돌돌!', x: 760, y: 1120, size: 84, fill: '#FFE45E', rot: -0.04, shake: 3 },
  { t0: 24.9, t1: 25.9, txt: '딸깍!', x: 860, y: 1090, size: 96, fill: '#FFFFFF', rot: -0.05, shake: 5 },
  { t0: 29.6, t1: 30.9, txt: '찰박찰박', x: 880, y: 1330, size: 76, fill: '#E3F6FF', rot: 0.04 },
  { t0: 36.8, t1: 38.2, txt: '끼잉…', x: 190, y: 1020, size: 84, fill: '#CDE7FF', rot: -0.05 },
  { t0: 44.3, t1: 45.2, txt: '폴짝!', x: 650, y: 1060, size: 84, fill: '#FFF2A0', rot: -0.05, shake: 3 },
  { t0: 49.0, t1: 50.2, txt: '꺄르륵', x: 560, y: 1060, size: 74, fill: '#FFE9A8', rot: 0.04 },
];

// ── A (0–5.0): 강가에 도착 ──
defScene('A', 0, 5.0, (T, t) => {
  stage21('valley', T, 300);
  farBank(T);
  river(T, 1, 120);
  const hx = lerp(70, 235, eio(seg(T, 0.0, 1.0)));
  const look = T > 2.2;
  const o = T < 1.0 ? Object.assign({ eyes: 'wide', mouth: 'o', open: 0.8, look: [0.9, 0] }, walkP(T, 5, 14, 10))
    : (look ? { eyes: 'sparkle', mouth: 'smile', open: 0.8, armL: [-8, -8], armR: [lerp(10, 120, eio(seg(T, 2.2, 2.7))), lerp(20, 165, eio(seg(T, 2.2, 2.7)))], look: [0.9, -0.4], cheeks: 0.3, antWave: 0.6 }
      : { eyes: 'wide', mouth: 'o', open: 0.9, armL: [-45, 40], armR: [45, -40], look: [0.9, -0.1], antStiff: 1 });
  HR(T, hx, 1440, o);
  beltW(hx, 1440, 0, T);
  kongi(hx - 135, 1462, 0.88, T, { pose: T < 1.0 ? 'walk' : 'stand', eyes: 'wide', mouth: 'o', look: [0.9, -0.1], speed: 5 });
  sparkleBurst(900, 1000, T, 2.4, 8);
  jFore('valley', T, 300); camEnd(); vignette();
  pin('건너편 안전한 숲', '과일나무와 마른 땅', 800, 700, 900, 980, T, 2.9, 4.95);
  exclaim(hx, 760, T, 0.9, 1.9, 1.0, '!');
});

// ── B (5.0–11.8): 좁은 곳은 깊고 빠르다 ──
defScene('B', 5.0, 11.8, (T, t) => {
  stage21('canyon', T, 300);
  river(T, 0.42, 420, { c0: '#8CCFD0', c1: '#4FA8B9', c2: '#256F8F', n: 90, len: 1.3, bank: '#C9A27A' });
  rapids(T, 0.42);
  const hx = 235;
  const th = seg(T, 5.7, 6.4), thrown = T >= 6.3;
  const o = T < 5.7 ? { eyes: 'determined', mouth: 'smirk', open: 0.7, armL: [-45, 40], armR: [60, 120], look: [0.9, 0] }
    : (T < 7.9 ? { eyes: 'determined', mouth: 'o', open: 0.7, armL: [-45, 40], armR: [lerp(150, 60, eio(th)), lerp(176, 60, eio(th))], look: [0.9, -0.2], tilt: -2 }
      : { eyes: 'wide', mouth: 'o', open: 0.9, armL: [-60, -50], armR: [60, 50], antStiff: 1, sweat: 1, look: [0.9, 0.4] });
  HR(T, hx, 1440, o);
  beltW(hx, 1440, 0, T);
  kongi(hx - 135, 1462, 0.88, T, { pose: 'stand', eyes: T < 7.9 ? 'open' : 'wide', mouth: T < 7.9 ? 'smile' : 'o', look: [0.9, 0] });
  if (T < 6.3) { const rr = eio(seg(T, 5.2, 5.6)); stickW(hx + 150, 1190, hx + 150 + 40 * Math.sin(T * 0), 1190 - 190 * rr, 14); }
  else if (T < 7.2) { const u = seg(T, 6.3, 7.2), x = lerp(hx + 170, 548, u), y = lerp(1140, 1330, u) - Math.sin(Math.PI * u) * 240; ctx.save(); ctx.translate(x, y); ctx.rotate(u * 5); stickW(-110, 0, 110, 0, 14); ctx.restore(); }
  else if (T < 9.4) { const u = seg(T, 7.2, 9.4), q = u * u * 1.3 + u * 0.25, y = lerp(1330, 2150, Math.min(1, q)), x = lerp(548, 470, u), sc = 1 + u * 0.6; ctx.save(); ctx.translate(x, y); ctx.rotate(0.9 + u * 2.4); ctx.scale(sc, sc); stickW(-110, 0, 110, 0, 14); ctx.restore(); }
  if (T >= 7.1 && T < 7.9) { const u = seg(T, 7.1, 7.9); ctx.save(); ctx.globalAlpha = 1 - u; ctx.strokeStyle = '#fff'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * 0.5; ctx.beginPath(); ctx.moveTo(550 + Math.cos(a) * 30, 1335 + Math.sin(a) * 30); ctx.lineTo(550 + Math.cos(a) * (60 + u * 90), 1335 + Math.sin(a) * (60 + u * 110)); ctx.stroke(); } ctx.restore(); }
  jFore('canyon', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 8.0, 9.3, 1.0, '!!');
  pin('좁은 곳 = 깊고 빨라요', '물이 한 줄로 몰려 세져요', 780, 700, 560, 1280, T, 9.9, 11.75);
});

// ── C (11.8–19.5): 넓은 곳 · 막대로 깊이 재기 ──
defScene('C', 11.8, 19.5, (T, t) => {
  stage21('fern', T, 300);
  farBank(T);
  river(T, 1, 90);
  const hx = 235;
  const probe = T >= 15.0 && T < 17.6, pk = eio(seg(T, 14.6, 15.2)) * (1 - eio(seg(T, 17.3, 17.8)));
  const o = T < 14.3 ? { eyes: 'wide', mouth: 'o', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [0.9, -0.1], tilt: 1 }
    : { eyes: T < 16.3 ? 'determined' : 'sparkle', mouth: T < 16.3 ? 'flat' : 'big', open: 0.8, armL: [-45, 40], armR: [lerp(60, 80, pk), lerp(120, 55, pk)], look: [0.9, 0.5], cheeks: T >= 16.3 ? 0.4 : 0 };
  HR(T, hx, 1440, o);
  beltW(hx, 1440, 0, T);
  kongi(hx - 135, 1462, 0.88, T, { pose: 'stand', eyes: 'open', mouth: 'smile', look: [0.9, 0.1] });
  if (T >= 14.3) { const a = T < 14.6 ? eio(seg(T, 14.3, 14.6)) : 1, tipx = lerp(hx + 190, 470, pk), tipy = lerp(1230, 1500 + Math.sin(T * 9) * 3 * pk, pk); stickW(hx + 150, 1215, tipx, tipy - 20 * (1 - a), 14); if (pk > 0.5) { ctx.save(); ctx.globalAlpha = 0.9 * (pk - 0.5) * 2; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(tipx, tipy + 4, 24 + 12 * Math.sin(T * 6) * 0 + ((T * 2) % 1) * 30, 7 + ((T * 2) % 1) * 9, 0, 0, TAU); ctx.stroke(); ctx.restore(); } }
  jFore('fern', T, 300); camEnd(); vignette();
  inset(790, 700, 430, 340, T, 16.1, 17.8, (w, h) => {
    ctx.fillStyle = '#E8F6FF'; ctx.fillRect(0, 0, w, h);
    const wy = h * 0.62, kx = h * 0.36;
    ctx.fillStyle = '#C9AE82'; ctx.fillRect(0, h * 0.9, w, h * 0.1);
    const g = ctx.createLinearGradient(0, wy, 0, h * 0.9); g.addColorStop(0, '#8FD6DF'); g.addColorStop(1, '#3E9BB5'); ctx.fillStyle = g; ctx.fillRect(0, wy, w, h * 0.9 - wy);
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 5; ctx.beginPath(); for (let x = 0; x <= w; x += 12) { const yy = wy + Math.sin(x * 0.05 + T * 4) * 3; x === 0 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke();
    ctx.setLineDash([14, 10]); ctx.strokeStyle = '#E8423B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(18, kx + 40); ctx.lineTo(w - 18, kx + 40); ctx.stroke(); ctx.setLineDash([]);
    txt('무릎', 80, kx + 6, 40, '#E8423B', { sw: 0 });
    stickW(w * 0.62, 20, w * 0.62, h * 0.9, 16);
    ctx.fillStyle = 'rgba(70,150,180,.55)'; ctx.fillRect(w * 0.62 - 12, wy, 24, h * 0.9 - wy);
    ctx.strokeStyle = '#12926E'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(w * 0.8, wy + 4); ctx.lineTo(w * 0.8, h * 0.9 - 4); ctx.moveTo(w * 0.8 - 12, wy + 18); ctx.lineTo(w * 0.8, wy + 4); ctx.lineTo(w * 0.8 + 12, wy + 18); ctx.moveTo(w * 0.8 - 12, h * 0.9 - 18); ctx.lineTo(w * 0.8, h * 0.9 - 4); ctx.lineTo(w * 0.8 + 12, h * 0.9 - 18); ctx.stroke();
    txt('깊이', w * 0.8, wy - 22, 36, '#12926E', { sw: 0 });
    txt('✓ 무릎 아래', w * 0.3, 44, 42, '#12926E', { sw: 0 });
  });
  pin('넓은 곳 = 얕고 느려요', '물이 퍼져서 느려져요', 560, 640, 700, 1130, T, 17.85, 19.45);
});

// ── D (19.5–26.5): 양말·우비 꾸러미 · 신발 · 허리벨트 ──
defScene('D', 19.5, 26.5, (T, t) => {
  stage21('cycad', T, 300);
  farBank(T);
  river(T, 1, 100);
  const hx = 235;
  const beltOpen = T >= 24.9 ? 1 : 0;
  let o;
  if (T < 22.0) o = { eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-45, 40], armR: [60, 120], look: [0.6, 0.3], tilt: 1 };
  else if (T < 24.1) o = { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-8, -8], armR: [-8, -8], look: [0.6, 0.9], cheeks: 0.3, tilt: 1.5 * Math.sin(T * 14) };
  else o = { eyes: 'determined', mouth: 'smirk', open: 0.7, armL: [20, 100], armR: [-8, -8], look: [0.5, 0.7] };
  HR(T, hx, 1440, o);
  beltW(hx, 1440, beltOpen, T);
  kongi(hx - 135, 1462, 0.88, T, { pose: 'stand', eyes: 'open', mouth: 'smile', look: [0.9, 0.1] });
  if (T >= 20.2 && T < 22.6) { const fly = eio(seg(T, 22.0, 22.6)); ctx.save(); const bx = lerp(hx + 190, hx - 60, fly), by = lerp(1170, 1090, fly), sc = 1 - 0.6 * fly; ctx.globalAlpha = 1 - 0.8 * fly; ctx.translate(bx, by); ctx.scale(sc, sc); bundle(0, 0, T, 20.4); ctx.restore(); }
  if (T >= 22.15 && T < 24.0) { const s1 = eoBack(seg(T, 22.15, 22.45)); ctx.save(); ctx.globalAlpha = s1; for (let i = 0; i < 3; i++) jSparkle(hx + (i - 1) * 60, 1440 + 20, 0.3 * i + 1, 0, 1.5); ctx.restore(); }
  jFore('cycad', T, 300); camEnd(); vignette();
  pin('신발은 그대로!', '바닥 돌이 날카로워요', 760, 1060, hx + 40, 1425, T, 22.3, 24.0);
  inset(790, 700, 400, 300, T, 24.5, 26.45, (w, h) => {
    ctx.fillStyle = '#EAF2FF'; ctx.fillRect(0, 0, w, h);
    const op = eio(seg(T, 24.9, 25.4)) * 70; ctx.lineCap = 'round';
    ctx.strokeStyle = OL; ctx.lineWidth = 42; ctx.beginPath(); ctx.moveTo(10, h * 0.55); ctx.lineTo(w - 10, h * 0.55); ctx.stroke(); ctx.strokeStyle = '#4B5260'; ctx.lineWidth = 28; ctx.stroke();
    for (const s of [-1, 1]) { rrect(w / 2 + s * (28 + op) - 28 + (s > 0 ? 0 : 0), h * 0.55 - 30, 56, 60, 10); fs('#F58A2B', 6); }
    ctx.fillStyle = OL; ctx.fillRect(w / 2 - 14 - op, h * 0.55 - 6, 28, 12);
    if (T > 24.9) txt('딸깍!', w / 2, h * 0.24, 54, '#E8423B', { sw: 0 });
    txt('허리벨트 풀기', w / 2, h * 0.86, 40, '#2A2F3A', { sw: 0 });
  });
});

// ── E (26.5–35.5): 막대와 두 발로 강 건너기 ──
const EV = 92;
defScene('E', 26.5, 35.5, (T, t) => {
  stage21('valley', T, 900);
  farBank(T);
  river(T, 1, 120);
  const t1 = 27.3, mv = clamp((T - t1) / 7.3), hx = lerp(235, 880, eio(mv) * 0.55 + mv * 0.45);
  const p = Math.max(0, (T - t1) / (100 / EV)), ip = Math.floor(p), fr = p - ip, tipX = 235 + 250 + 100 * (ip + eio(clamp((fr - 0.65) / 0.35))) ;
  const moving = T >= t1 && T < 34.6;
  const slip = (T > 31.6 && T < 33.4) ? Math.sin((T - 31.6) * 6) * 6 * Math.sin(Math.PI * seg(T, 31.6, 33.4)) : 0;
  kongi(150, 1442, 0.95, T, { pose: 'sit', eyes: 'sad', mouth: 'cry', look: [0.9, 0.2], flip: 1 });
  let o;
  if (T < t1) o = { eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-45, 40], armR: [60, 120], look: [0.9, 0], antStiff: 1 };
  else if (T < 34.6) o = Object.assign({ eyes: 'determined', mouth: T > 31.6 && T < 33.4 ? 'chatter' : 'flat', open: 0.6, armL: [-30, 30], armR: [60, 90], look: [0.9, 0.5], tilt: slip, sweat: T > 31.6 && T < 33.4 ? 1 : 0 }, walkP(T, 3.2, 9, 7), { armL: [-30 + slip * 4, 30], armR: [60, 90] });
  else o = { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [150, 176], armR: [150, 176], cheeks: 0.4, antStiff: 1, look: [0.5, -0.3] };
  HR(T, hx, 1440, o);
  beltW(hx, 1440, 1, T);
  if (T < 34.6) { const tx = T < t1 ? 485 : Math.min(tipX, 1000); stickW(hx + 150, 1215, tx, 1485, 14); ctx.save(); ctx.globalAlpha = 0.8; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(tx, 1490, 26 + ((T * 1.5) % 1) * 28, 7 + ((T * 1.5) % 1) * 8, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  wade(T, hx, 1440, 112, 1);
  if (T >= 34.6) sparkleBurst(hx, 880, T, 34.7, 8);
  jFore('valley', T, 300); camEnd(); vignette();
  inset(790, 725, 440, 350, T, 28.7, 31.3, (w, h) => {
    ctx.fillStyle = '#CFEFF6'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { const x = 40 + i * 68, u = (T * 0.8 + i * 0.17) % 1; ctx.beginPath(); ctx.moveTo(x, 40 + u * 220); ctx.lineTo(x + 6, 40 + u * 220 + 46); ctx.stroke(); }
    arrowDown(w * 0.86, 90, 100, '#2A8FB0', 9); txt('물살', w * 0.86, 76, 32, '#2A8FB0', { sw: 0 });
    const cx = w * 0.44, cy = h * 0.66, pa = [cx - 62, cy], pb = [cx + 62, cy], pc = [cx, cy - 104];
    ctx.setLineDash([12, 9]); ctx.strokeStyle = '#E8423B'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(...pa); ctx.lineTo(...pb); ctx.lineTo(...pc); ctx.closePath(); ctx.stroke(); ctx.setLineDash([]);
    drawFoot(pa[0], pa[1], 0.2); drawFoot(pb[0], pb[1], 0.2); ell(pc[0], pc[1], 15, 15); fs('#B07A42', 5);
    txt('막대', pc[0] + 60, pc[1] - 4, 34, '#7A4E24', { sw: 0 }); txt('발', pa[0] - 4, pa[1] + 64, 32, '#2A2F3A', { sw: 0 }); txt('발', pb[0] + 4, pb[1] + 64, 32, '#2A2F3A', { sw: 0 });
    txt('위(상류)를 보고 옆으로', w / 2, 30, 30, '#2A2F3A', { sw: 0 });
  });
  exclaim(hx, 760, T, 34.65, 35.2, 0.8, '♪');
});

// ── F (35.5–40.5): 건너편 도착 · 콩이는 못 건넜다 ──
defScene('F', 35.5, 40.5, (T, t) => {
  stage21('conifer', T, 300);
  river(T, 1, 120);
  const hx = 880, turn = T >= 37.9;
  kongi(150, 1442, 0.95, T, { pose: 'sit', eyes: 'sad', mouth: 'cry', look: [0.9, 0.2], flip: 1 });
  tears(175, 1250, T, 1);
  const o = T < 37.9 ? { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, look: [-0.2, 0.2], flip: 1 }
    : { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-60, -50], armR: [60, 50], antStiff: 1, sweat: 1, look: [-0.9, 0.2], flip: -1 };
  HR(T, hx, 1440, o);
  jFore('conifer', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 38.0, 39.2, 1.0, '!?');
  exclaim(135, 1010, T, 36.6, 37.8, 0.9, '…');
});

// ── G (40.5–50.5): 콩이를 데리러 가서 안고 건너기 ──
defScene('G', 40.5, 50.5, (T, t) => {
  stage21('cycad', T, 800);
  farBank(T);
  river(T, 1, 120);
  const goL = T < 43.7, pick = T >= 43.9 && T < 44.9;
  let hx, flip, kx = 150, ky = 1442;
  if (T < 43.7) { hx = lerp(880, 270, eio(seg(T, 40.8, 43.7))); flip = -1; }
  else if (T < 45.0) { hx = 270; flip = T < 44.1 ? -1 : 1; }
  else if (T < 48.3) { hx = lerp(270, 840, eio(seg(T, 45.0, 48.3))); flip = 1; }
  else { hx = 840; flip = 1; }
  const carry = T >= 44.7 && T < 48.7;
  const jumping = T >= 44.4 && T < 44.8; let kDraw = null;
  if (!carry) {
    const hop = T >= 48.7 ? 0 : 0; const kxx = T >= 48.7 ? lerp(hx + 90, hx + 118, eio(seg(T, 48.7, 49.2))) : (T < 44.4 ? 150 : lerp(150, hx + 50, eio(seg(T, 44.4, 44.8))));
    const jump = T >= 44.4 && T < 44.8 ? Math.sin(Math.PI * seg(T, 44.4, 44.8)) * 150 : 0;
    kDraw = () => kongi(kxx, 1442 - jump, 0.95, T, { pose: T >= 48.7 ? 'stand' : 'sit', eyes: T >= 48.7 ? 'happy' : 'sad', mouth: T >= 48.7 ? 'smile' : 'cry', look: [0.9, 0.2], flip: 1, wag: T >= 48.7 ? 1 : 0 });
    if (!jumping) kDraw();
    if (T < 44.4) tears(175, 1250, T, 1 - seg(T, 43.5, 44.0));
  }
  const walking = (T >= 40.8 && T < 43.7) || (T >= 45.0 && T < 48.3);
  let o;
  if (walking) o = Object.assign({ eyes: T < 43.7 ? 'determined' : 'determined', mouth: 'flat', open: 0.6, look: [flip * 0.9, 0.5], flip }, walkP(T, 4.2, 10, 8), T >= 45.0 ? { armL: [60, 100], armR: [60, 100] } : { armL: [-30, 30], armR: [60, 90] });
  else if (T < 40.8) o = { eyes: 'determined', mouth: 'smirk', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [-0.9, 0.2], flip: -1 };
  else if (pick) o = { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [lerp(-20, 80, eio(seg(T, 43.9, 44.6))), 100], armR: [lerp(-20, 80, eio(seg(T, 43.9, 44.6))), 100], look: [0.5, 0.5], flip, cheeks: 0.3 };
  else if (T >= 44.9 && T < 45.0) o = { eyes: 'determined', mouth: 'smile', open: 0.7, armL: [80, 100], armR: [80, 100], flip: 1 };
  else o = { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [10, 20], armR: [10, 20], cheeks: 0.4, look: [0.4, 0.4], flip: 1, antWave: 0.7 };
  HR(T, hx, 1440, o);
  beltW(hx, 1440, 1, T);
  if (jumping && kDraw) kDraw();
  if (carry) kongi(hx + 40, 1290 + Math.sin(T * 7) * 3, 0.62, T, { pose: 'stand', eyes: T < 48.3 ? 'closed' : 'happy', mouth: T < 48.3 ? 'cry' : 'smile', look: [0.9, 0.2], flip: 1 });
  wade(T, hx, 1440, 112, 1);
  if (T >= 48.3 && T < 49.2) sparkleBurst(hx, 880, T, 48.4, 6);
  jFore('cycad', T, 300); camEnd(); vignette();
  exclaim(270, 760, T, 43.9, 44.8, 0.9, '!');
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stage21('pond', T, 300);
  HR(T, 600, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, antWave: 0.8 });
  kongi(380, 1442, 1.0, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.8, 0] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 저녁 · 첫 별 ──
defScene('K', 55.5, 60, (T, t) => {
  stage21('valley', T, 300);
  river(T, 1, 90);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), up = T >= 57.9;
  HR(T, 830, 1440, { eyes: up ? 'wide' : (salute ? 'determined' : 'happy'), mouth: up ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: up ? [0.2, -1] : [-0.5, 0.4], antWave: 0.5, cheeks: 0.3 });
  kongi(985, 1452, 0.9, T, { pose: 'stand', eyes: up ? 'wide' : 'happy', mouth: up ? 'o' : 'smile', look: up ? [-0.3, -1] : [-0.9, 0], wag: up ? 0.2 : 1.0, flip: -1 });
  if (T >= 57.2) { const a = eio(seg(T, 57.2, 58.4)); ctx.save(); ctx.globalAlpha = a; const r = rng(5); for (let i = 0; i < 12; i++) jSparkle(80 + r() * 920, 180 + r() * 560, i * 0.9, 0, 0.9 + r() * 0.9); ctx.restore(); }
  jFore('valley', T, 300); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
