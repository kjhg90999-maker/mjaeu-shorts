'use strict';
// ───────── DAY 8 · 겹쳐 입기 ─────────
function drawUmbrella(x, y, s, ang, o = {}) { // 원점 = 손잡이 쥔 곳, 샤프트 아래 +70 ~ 위 -130
  const op = o.open || 0, fl = o.flip || 0, v = o.vinyl == null ? 1 : o.vinyl;
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, -130); ctx.lineWidth = 12; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 6; ctx.strokeStyle = '#8A8F9C'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, 30); ctx.lineTo(0, 56); ctx.arc(-18, 56, 18, 0, Math.PI, false); ctx.lineWidth = 15; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#E8912B'; ctx.stroke();
  const wid = lerp(12, 150, op), yb = -130 + lerp(120, 60, op), cy = -130 - 100 * op * (1 - 2 * fl);
  if (v > 0) { ctx.beginPath(); ctx.moveTo(0, -134); ctx.lineTo(-wid, yb); ctx.quadraticCurveTo(0, cy - 20 * op, wid, yb); ctx.closePath(); ctx.fillStyle = `rgba(190,228,255,${0.5 * v})`; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = `rgba(30,50,80,${v})`; ctx.stroke(); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(255,255,255,${0.85 * v})`; ctx.beginPath(); ctx.moveTo(-wid * 0.5, yb - 14 - 30 * op); ctx.quadraticCurveTo(-wid * 0.25, yb - 40 - 60 * op * (1 - 2 * fl), 0, yb - 56 - 70 * op * (1 - 2 * fl)); ctx.stroke(); }
  ctx.lineWidth = 4; ctx.strokeStyle = '#4A4F5C'; for (let k = -3; k <= 3; k++) { ctx.beginPath(); ctx.moveTo(0, -132); ctx.quadraticCurveTo(k * wid / 6, (yb - 132) / 2 - 20 * op * (1 - 2 * fl) - 132 / 2 + 66, k * wid / 3, yb); ctx.stroke(); }
  ctx.restore();
}
function ponchoShape(x, feet, s, w0, w1, y0o, y1o) { const y0 = feet - y0o * s, y1 = feet - y1o * s; ctx.beginPath(); ctx.moveTo(x - 62 * s, y0); ctx.quadraticCurveTo(x - w0 * s, y0 + 6 * s, x - w1 * s, y1); for (let i = 0; i <= 6; i++) ctx.lineTo(x - w1 * s + (2 * w1 * s) * i / 6, y1 + (i % 2 ? 9 : 0) * s); ctx.quadraticCurveTo(x + w0 * s, y0 + 6 * s, x + 62 * s, y0); ctx.quadraticCurveTo(x, y0 + 26 * s, x - 62 * s, y0); ctx.closePath(); return [y0, y1]; }
function poncho(x, feet, s, T, o = {}) { // 투명 비닐 우비
  const a = o.a == null ? 1 : o.a; if (a <= 0) return;
  ctx.save(); ctx.globalAlpha = a; const [y0, y1] = ponchoShape(x, feet, s, 150, 185, 332, 112);
  ctx.fillStyle = 'rgba(180,225,255,.42)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(40,70,110,.75)'; ctx.lineJoin = 'round'; ctx.stroke(); ctx.lineWidth = 3.5; ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.stroke();
  ctx.save(); ctx.clip(); ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (const k of [-0.7, -0.3]) { ctx.beginPath(); ctx.moveTo(x + k * 150 * s, y0 + 30 * s); ctx.lineTo(x + k * 175 * s - 20 * s, y1 - 30 * s); ctx.stroke(); } ctx.restore();
  if (o.drops) { const r = rng(11); for (let i = 0; i < o.drops; i++) { const px = x + (r() - 0.5) * 300 * s, py = y0 + 40 * s + r() * (y1 - y0 - 70 * s) + ((T * 24 + i * 13) % 16); ell(px, py, 7, 10); ctx.fillStyle = 'rgba(70,150,235,.95)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5; ctx.stroke(); } }
  ctx.restore();
}
function cape(x, feet, s, T, o = {}) { // 겉옷(바람막이 가죽 망토)
  const k = o.k == null ? 1 : o.k; if (k <= 0) return; const op = o.open || 0;
  ctx.save(); ctx.translate(x, feet - 332 * s); ctx.scale(1, k); ctx.translate(-x, -(feet - 332 * s));
  const y0 = feet - 332 * s, y1 = feet - 112 * s, g = op * 150 * s, sway = Math.sin(T * 3) * 3 * s;
  const panel = sd => { ctx.beginPath(); ctx.moveTo(x + sd * 62 * s, y0); ctx.quadraticCurveTo(x + sd * 150 * s, y0 + 6 * s, x + sd * (185 * s + g * 0.5), y1 + sway * sd); ctx.lineTo(x + sd * (g / 2 + 6 * s), y1); ctx.quadraticCurveTo(x + sd * (g / 2 + 4 * s), (y0 + y1) / 2, x + sd * (22 * s + g / 2), y0 + 24 * s); ctx.closePath(); ctx.fillStyle = '#8A5A33'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.stroke(); ctx.strokeStyle = 'rgba(60,35,18,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (const [px, py] of [[0.55, 0.2], [0.75, 0.45], [0.5, 0.62], [0.8, 0.8], [0.45, 0.85]]) { const xx = x + sd * (lerp(40 * s, 170 * s, px) + g * 0.3 * py), yy = lerp(y0, y1, py); ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - sd * 12, yy + 9); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(x + sd * (185 * s + g * 0.5), y1 + sway * sd); ctx.lineTo(x + sd * (g / 2 + 6 * s), y1); ctx.lineWidth = 14; ctx.strokeStyle = '#E9D2A8'; ctx.stroke(); };
  panel(-1); panel(1);
  ctx.beginPath(); ctx.moveTo(x - 70 * s, y0 + 6 * s); ctx.quadraticCurveTo(x, y0 + 34 * s, x + 70 * s, y0 + 6 * s); ctx.lineWidth = 16; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 9; ctx.strokeStyle = '#E9D2A8'; ctx.stroke();
  ctx.restore();
}
function steamUp(x, y, T, a = 1, n = 5) { ctx.save(); for (let i = 0; i < n; i++) { const u = (T * 0.8 + i / n) % 1; ell(x + Math.sin(u * 6 + i * 2) * 14 + (i - n / 2) * 24, y - u * 150, 14 + u * 12, 14 + u * 12); ctx.fillStyle = `rgba(255,255,255,${0.7 * a * (1 - u)})`; ctx.fill(); } ctx.restore(); }
function swatch(x, y, w, h, col, fur, seed) { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); rrect(-w / 2, -h / 2, w, h, 26); fs(col, 6); ctx.save(); ctx.clip(); ctx.strokeStyle = fur; ctx.lineWidth = 4; ctx.lineCap = 'round'; const r = rng(seed); for (let i = 0; i < 28; i++) { const px = (r() - 0.5) * w * 0.9, py = (r() - 0.5) * h * 0.8; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 10, py + 8); ctx.stroke(); } ctx.restore(); ctx.restore(); }
function walkHaru(x, T, o, feet = 1440) { const wk = solWalkP(T, 6, 20); groundShadow(x, feet + 4, 120, 0.3); hh(x, feet - wk.bob * 0.6, 1.1, Object.assign({ t: T, wind: 0.05, snow: 0.04, cup: 'none', legL: wk.legL, legR: wk.legR, armR: [10, 20], armL: [-8, -8] }, o)); }

// ── A (0–4): 진눈깨비 + 비닐우산 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3)); dayStage(T, 300, 0.1);
  const spot = t >= 2.3, aR = [20, 30], hp = haruHand(360, 1440, 1.1, aR, 1);
  groundShadow(360, 1444, 120, 0.3);
  hh(360, 1440, 1.1, { t: T, wind: 0.08, snow: 0.06, cup: 'none', eyes: spot ? 'sparkle' : 'tired', mouth: spot ? 'big' : 'chatter', open: 0.8, armR: spot ? [60, 120] : aR, armL: spot ? [-10, 80] : [-10, 80], shiver: spot ? 0 : 1, antDroop: spot ? 0 : 0.8, look: [0.6, 0.3], lean: spot ? 0 : 4 });
  const up = spot ? haruHand(360, 1440, 1.1, [60, 120], 1) : hp; drawUmbrella(up[0] + 8, up[1] + 24, 1.0, spot ? -0.3 : 0.12, { open: 0, vinyl: 1 });
  camEnd(); drawSnow(T, { b: 0.3 }); vignette();
  exclaim(360, 800, T, 2.3, 3.3, 0.9);
});
SUBS = [
  { t0: 0.5, t1: 2.2, txt: '진눈깨비… [[너무 추워]]…', size: 80 }, { t0: 2.45, t1: 3.95, txt: '이 [[비닐우산]]이다!', size: 92 },
  { t0: 4.15, t1: 5.9, txt: '우산을 [[펴면]]…', size: 90 }, { t0: 6.2, t1: 8.2, txt: '으악! [[뒤집혔어]]!', size: 100 }, { t0: 8.4, t1: 9.9, txt: '그럼 [[비닐]]만 뜯어서…', size: 80 }, { t0: 10.0, t1: 10.95, txt: '[[우비]] 완성!', size: 100 },
  { t0: 11.15, t1: 12.45, txt: '[[방수]] 완벽!', size: 104 }, { t0: 12.7, t1: 14.5, txt: '근데 왜 이렇게 [[더워]]…', size: 80 }, { t0: 14.8, t1: 16.9, txt: '안이 [[축축]]해… 더 춥다…', size: 76 },
  { t0: 18.0, t1: 19.5, txt: '[[솔]]! 도와주세요!', size: 90 }, { t0: 20.4, t1: 22.0, txt: '(솔) [[땀]]이 못 나가요!', size: 84, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 22.4, t1: 24.9, txt: '(솔) [[겹쳐]] 입어요!', size: 88, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.25, t1: 27.9, txt: '비닐은 [[땀]]이 갇혀요', size: 84 }, { t0: 28.0, t1: 30.9, txt: '속·중간·겉 [[세 겹]]으로', size: 80 }, { t0: 31.0, t1: 34.9, txt: '땀나면 [[벗고]], 식으면 [[입어요]]', size: 72 },
  { t0: 35.25, t1: 37.4, txt: '속엔 [[마른 가죽]] 한 겹!', size: 80 }, { t0: 37.6, t1: 39.6, txt: '겉엔 [[바람막이]] 한 겹!', size: 80 }, { t0: 39.8, t1: 41.95, txt: '걸으니 덥다… [[벗자]]!', size: 84 },
  { t0: 44.3, t1: 45.9, txt: '[[따뜻]]하다…', size: 100 }, { t0: 46.1, t1: 47.9, txt: '땀나면 [[벗고]], 식으면 [[입고]]', size: 70 }, { t0: 48.1, t1: 50.2, txt: '이게 [[진짜 옷]]이구나!', size: 80 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.3, t1: 1.3, txt: '덜덜…', x: 640, y: 1000, size: 90, fill: '#CFE0FF', rot: -0.05 },
  { t0: 5.2, t1: 6.0, txt: '촤악', x: 620, y: 960, size: 90, fill: '#E8F4FF', rot: 0.05 },
  { t0: 6.7, t1: 7.6, txt: '휘익!!', x: 760, y: 900, size: 130, fill: '#FFD23F', rot: -0.07, shake: 8 },
  { t0: 8.8, t1: 9.7, txt: '찌익~', x: 640, y: 1130, size: 86, fill: '#E7ECF5', rot: -0.05 },
  { t0: 13.0, t1: 14.1, txt: '푹푹…', x: 700, y: 1000, size: 76, fill: '#E8F4FF', rot: 0.04 },
  { t0: 15.0, t1: 16.2, txt: '주르륵', x: 700, y: 1300, size: 80, fill: '#BFE3FF', rot: 0.04 },
  { t0: 39.8, t1: 40.8, txt: '펄럭', x: 700, y: 1000, size: 80, fill: '#fff', rot: -0.05 },
  { t0: 41.0, t1: 42.0, txt: '후우~', x: 700, y: 1000, size: 90, fill: '#fff', rot: 0.04 },
  { t0: 44.6, t1: 45.7, txt: '포근…', x: 760, y: 1000, size: 86, fill: '#FFE3B0', rot: -0.04 },
  { t0: 46.3, t1: 47.0, txt: '파~', x: 690, y: 1020, size: 80, fill: '#fff', rot: 0.05 },
  { t0: 58.1, t1: 58.9, txt: '퍽!', x: 560, y: 720, size: 120, fill: '#FFD23F', rot: -0.06, shake: 8 },
  { t0: 58.9, t1: 59.6, txt: '펄럭펄럭', x: 790, y: 1100, size: 70, fill: '#fff', rot: 0.05 },
];

// ── B (4–11): 우산 펴기 → 뒤집힘 → 비닐 뜯기 → 우비 ──
defScene('B', 4, 11, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.3 + (t > 2.6 && t < 3.4 ? 1.2 : 0))); dayStage(T, 300, 0.1);
  const opn = eio(seg(t, 0.4, 1.0)), flip = t < 2.6 ? 0 : eio(seg(t, 2.6, 3.0)), tear = seg(t, 4.5, 5.6), rip = eio(seg(t, 4.4, 5.4)), ponA = eio(seg(t, 5.7, 6.4));
  const aUp = [lerp(20, 155, opn), lerp(30, 178, opn)], hasU = t < 4.4;
  const bobx = t > 2.6 && t < 4.0 ? Math.sin(T * 14) * 5 : 0;
  groundShadow(360 + bobx, 1444, 120, 0.3);
  const aR = t < 4.4 ? aUp : [lerp(20, 140, rip), lerp(30, 130, rip)];
  hh(360 + bobx, 1440, 1.1, { t: T, wind: 0.1, snow: 0.06, cup: 'none', eyes: t < 2.6 ? 'determined' : (t < 4.4 ? 'wide' : (t < 5.7 ? 'squint' : 'happy')), mouth: t < 2.6 ? 'smirk' : (t < 4.4 ? 'o' : (t < 5.7 ? 'chatter' : 'big')), open: 0.8,
    armR: aR, armL: t > 5.7 ? [-60, 100] : [-10, 80], shiver: t < 2.6 || (t > 4.4 && t < 5.7) ? 0.6 : 0, look: [0.4, -0.4], lean: flip > 0 && t < 4.0 ? 8 * Math.sin(T * 12) : 0 });
  if (hasU) { const hp = haruHand(360 + bobx, 1440, 1.1, aUp, 1); drawUmbrella(hp[0], hp[1] + 4, 1.45, flip * 0.18 * Math.sin(T * 14), { open: opn, flip, vinyl: 1 }); }
  else if (tear < 1) { // 비닐이 프레임에서 떨어져 나옴
    const hp = haruHand(360, 1440, 1.1, aR, 1), vx = lerp(hp[0] + 40, 560, eio(tear)), vy = lerp(hp[1] - 150, 1180, eio(tear));
    drawUmbrella(hp[0], hp[1] + 4, 1.3, 0.3, { open: 0.9, flip: 1, vinyl: 0 });
    ctx.save(); ctx.translate(vx, vy); ctx.rotate(0.5 * tear); ctx.scale(1.0 - 0.3 * tear, 1.0 - 0.3 * tear); ctx.beginPath(); ctx.ellipse(0, 0, 150, 70, 0, 0, TAU); ctx.fillStyle = 'rgba(190,228,255,.55)'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = 'rgba(30,50,80,.9)'; ctx.stroke(); ctx.restore();
  }
  if (t >= 5.6) poncho(360, 1440, 1.1, T, { a: ponA });
  if (t >= 5.7) { // 곁에 남은 우산 뼈대
    ctx.save(); ctx.translate(210, 1452); ctx.rotate(-1.3); drawUmbrella(0, 0, 0.8, 0, { open: 0.9, flip: 1, vinyl: 0 }); ctx.restore();
  }
  camEnd(); drawSnow(T, { b: 0.3 }); vignette();
  if (t > 2.6 && t < 3.6) exclaim(360, 760, T, 6.6, 7.5, 1.0, '!!');
  if (t > 5.7) bigNum('👍', 600, 900, T, 9.8, 10.9);
});

// ── C (11–17): 비닐 우비 입고 걷기 → 안쪽 축축 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.3)); dayStage(T, 300 + 80 * t, 0.12);
  const hx = lerp(240, 560, seg(t, 0, 3.3)), walking = t < 3.3, drops = Math.round(lerp(0, 26, seg(t, 0.4, 4.0))), sweat = t > 1.5;
  const stand = !walking;
  if (walking) walkHaru(hx, T, { eyes: t < 1.2 ? 'happy' : 'squint', mouth: t < 1.2 ? 'big' : 'chatter', open: 0.7, sweat: sweat ? 1 : 0, look: [0.7, 0.2] });
  else { groundShadow(hx, 1444, 120, 0.3); hh(hx, 1440, 1.1, { t: T, wind: 0.05, snow: 0.04, cup: 'none', eyes: t < 4.4 ? 'dot' : 'squint', mouth: t < 4.4 ? 'wobble' : 'chatter', open: 0.8, sweat: 1, shiver: t > 3.6 ? 1 : 0.3, antDroop: 0.8, armR: [60, 120], armL: [-60, 100], look: [0.5, 0.6] }); }
  poncho(hx, 1440, 1.1, T, { drops });
  if (t > 3.0) { ctx.save(); const a = Math.min(1, (t - 3.0) / 0.5); ctx.globalAlpha = a; for (let i = 0; i < 4; i++) { const u = (T * 1.2 + i / 4) % 1; ell(hx - 150 + i * 100, 1330 + u * 110, 5, 8); ctx.fillStyle = 'rgba(170,225,255,.9)'; ctx.fill(); } ctx.restore(); }
  camEnd(); drawSnow(T, { b: 0.3 }); vignette();

  if (t > 3.3) exclaim(hx, 800, T, 14.4, 15.4, 0.9, '?');
});

// ── D (17–25): 솔이 와서 만져 봄 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.25)); dayStage(T, 300, 0.1);
  const sx = lerp(1250, 900, eio(seg(t, 0.2, 1.6))), walking = t < 1.6, touch = eio(seg(t, 2.8, 3.4)) * (1 - seg(t, 4.2, 4.6));
  groundShadow(380, 1444, 120, 0.3);
  hh(380, 1440, 1.1, { t: T, wind: 0.05, snow: 0.04, cup: 'none', eyes: t < 2.8 ? 'tired' : 'wide', mouth: 'wobble', open: 0.7, sweat: 1, shiver: 0.8, antDroop: 0.8, armR: [60, 120], armL: [-60, 100], look: [0.8, 0.4] });
  poncho(380, 1440, 1.1, T, { drops: 22 });
  groundShadow(sx, 1448, 105, 0.28);
  const wk = solWalkP(T, 6, 22), sc = t > 2.4;
  sol(sx, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: sc ? 'squint' : 'normal', mouth: sc ? 'o' : 'flat', look: [-0.7, 0.3], legL: walking ? wk.legL : [3, 0], legR: walking ? wk.legR : [-3, 0], armL: [-8, -8], armR: sc ? [-70 - 20 * touch, -60] : [8, 8], tilt: sc ? 3 : 0 });
  if (t > 3.4) { for (let i = 0; i < 5; i++) { const u = ((T * 1.4 + i / 5) % 1); ell(430 + i * 36, 1230 + u * 120, 5, 8); ctx.fillStyle = 'rgba(170,225,255,.9)'; ctx.fill(); } }
  camEnd(); drawSnow(T, { b: 0.3 }); vignette();
  if (t > 3.2) pin('안쪽 물방울', '땀이 못 나가요', 600, 960, 450, 1250, T, 20.2, 22.4, '#E4F0FF');
  // 겹 3종 swatch
  const a1 = eoBack(seg(t, 5.0, 5.4)), a2 = eoBack(seg(t, 5.5, 5.9)), a3 = eoBack(seg(t, 6.0, 6.4));
  for (const [i, a, col, fur, lab] of [[0, a1, '#E7C79A', '#B58A55', '속'], [1, a2, '#D9DCE3', '#9AA0AD', '중간'], [2, a3, '#8A5A33', '#4F3018', '겉']]) { if (a <= 0) continue; ctx.save(); ctx.translate(730, 1330 - i * 92); ctx.scale(a, a); swatch(0, 0, 230, 72, col, fur, 4 + i); txt(lab, 0, 6, 40, i === 1 ? '#3B4A66' : '#fff', { sw: 9 }); ctx.restore(); }
});

// ── E (25–35): 도해 ──
defScene('E', 25, 35, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.15)); dayStage(T, 300, 0.1); camEnd(); dim(0.4, '10,14,30');
  const pk = eoBack(seg(t, 0.1, 0.5)); panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    if (t < 2.95) { // ① 비닐: 땀 갇힘
      const k = eoBack(seg(t, 0.2, 0.7)); ctx.save(); ctx.translate(540, 1070); ctx.scale(k, k);
      ctx.beginPath(); ctx.moveTo(-130, -150); ctx.quadraticCurveTo(-210, -140, -250, 160); for (let i = 0; i <= 8; i++) ctx.lineTo(-250 + 500 * i / 8, 160 + (i % 2 ? 12 : 0)); ctx.quadraticCurveTo(210, -140, 130, -150); ctx.quadraticCurveTo(0, -110, -130, -150); ctx.closePath();
      ctx.fillStyle = 'rgba(180,225,255,.55)'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#2B4A7A'; ctx.stroke();
      { const r = rng(11); for (let i = 0; i < 22; i++) { const px = (r() - 0.5) * 380, py = (r() - 0.3) * 240 + ((T * 24 + i * 13) % 16); ell(px, py, 8, 12); ctx.fillStyle = 'rgba(70,150,235,.95)'; ctx.fill(); ctx.strokeStyle = '#fff'; ctx.lineWidth = 3; ctx.stroke(); } }
      for (let i = 0; i < 4; i++) { const u = (T * 0.8 + i / 4) % 1; ctx.strokeStyle = `rgba(230,90,60,${1 - u})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-60 + i * 40, 60 - u * 80); ctx.lineTo(-60 + i * 40, 20 - u * 80); ctx.lineTo(-70 + i * 40, 34 - u * 80); ctx.moveTo(-60 + i * 40, 20 - u * 80); ctx.lineTo(-50 + i * 40, 34 - u * 80); ctx.stroke(); }
      ctx.restore(); txt('비닐 = 땀이 갇혀요', 540, 880, 56, '#2E5AAC', { sw: 11, sc: eoBack(seg(t, 0.8, 1.3)) });
      ctx.save(); ctx.translate(840, 920); const ck = eoBack(seg(t, 1.4, 1.9)); ctx.scale(ck, ck); ell(0, 0, 46, 46); fs('#EA4A3D', 6); txt('✕', 0, 4, 60, '#fff', { stroke: null }); ctx.restore();
    }
    if (t >= 2.9 && t < 6.05) { // ② 세 겹
      const u = t - 2.9;
      for (const [i, col, fur, lab, sub, d] of [[0, '#8A5A33', '#4F3018', '겉', '바람막이', 0.1], [1, '#D9DCE3', '#9AA0AD', '중간', '털 · 따뜻한 공기층', 0.7], [2, '#E7C79A', '#B58A55', '속', '마른 가죽', 1.3]]) {
        const a = eoBack(seg(u, d, d + 0.45)); if (a <= 0) continue;
        ctx.save(); ctx.translate(430, 940 + i * 150); ctx.scale(a, a); swatch(0, 0, 340, 100, col, fur, 5 + i); txt(lab, 0, 4, 48, i === 1 ? '#3B4A66' : '#fff', { sw: 9 }); ctx.restore();
        ctx.save(); ctx.globalAlpha = Math.min(1, a); txt(sub, 780, 944 + i * 150, 40, '#2E5AAC', { sw: 9 }); ctx.restore();
      }
      txt('세 겹', 540, 800, 58, '#2E8B4A', { sw: 11, sc: eoBack(seg(u, 1.8, 2.3)) });
    }
    if (t >= 6.0) { // ③ 땀나면 벗고 식으면 입기
      const u = t - 6.0;
      const k1 = eoBack(seg(u, 0.1, 0.6)); ctx.save(); ctx.translate(280, 1080); ctx.scale(k1, k1);
      ell(0, 20, 60, 60); fs('#EA4A3D', 7); ctx.save(); ctx.fillStyle = '#EA4A3D'; ctx.fillRect(-12, -150, 24, 170); ctx.restore(); rrect(-14, -170, 28, 190, 14); fs('#fff', 6); rrect(-8, -60 - 70 * (1 - Math.min(1, u / 1.5)), 16, 80 + 70 * (1 - Math.min(1, u / 1.5)), 8); fs('#EA4A3D', 0);
      ctx.restore(); txt('땀나면 벗기', 280, 1250, 48, '#D83B2B', { sw: 10, sc: k1 });
      const k2 = eoBack(seg(u, 1.4, 1.9)); ctx.save(); ctx.translate(700, 1070); ctx.scale(k2, k2);
      const op = 0.5 + 0.5 * Math.sin(u * 2.4); cape(0, 190, 0.9, T, { open: op, k: 1 }); ctx.restore();
      txt('식으면 입기', 700, 1250, 48, '#2E5AAC', { sw: 10, sc: k2 });
      ctx.save(); ctx.strokeStyle = '#2E8B4A'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(400, 1060); ctx.lineTo(520, 1060); ctx.moveTo(490, 1034); ctx.lineTo(520, 1060); ctx.lineTo(490, 1086); ctx.stroke(); ctx.restore();
    }
    ctx.restore();
  }
  stepTracker(T, t, ['① 비닐은 위험', '② 세 겹', '③ 벗고 입기'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 세 겹 입기 → 걷다 더워서 열기 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.25)); dayStage(T, 300 + 20 * t, 0.1);
  const vest = eio(seg(t, 0.3, 1.0)), capeK = eoBack(seg(t, 2.3, 3.0)), op = eio(seg(t, 5.0, 5.6)), walk = t > 3.6;
  const sw = walk ? 1 : 0;
  if (walk) walkHaru(450, T, { eyes: op > 0.2 ? 'happy' : 'squint', mouth: op > 0.2 ? 'big' : 'chatter', open: 0.7, vest, sweat: op > 0.2 ? 0 : sw, look: [0.5, 0.2] });
  else { groundShadow(450, 1444, 120, 0.3); hh(450, 1440, 1.1, { t: T, wind: 0.05, snow: 0.04, cup: 'none', eyes: t < 2.3 ? 'determined' : 'smug', mouth: t < 2.3 ? 'smirk' : 'smile', open: 0.7, vest, armR: [lerp(10, 90, vest) * (t < 1.4 ? 1 : 0.4) + 6, 20], armL: [-8, -8], look: [0.6, 0.3] }); }
  cape(450, 1440, 1.1, T, { k: capeK, open: op });
  if (op > 0.1) steamUp(450, 1100, T, op, 6);
  groundShadow(180, 1448, 105, 0.28);
  sol(180, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 5.0 ? 'happy' : 'normal', mouth: t > 5.0 ? 'smile' : 'flat', look: [0.7, 0.2], armL: [-8, -8], armR: t > 5.2 ? [-60, -100] : [8, 8] });
  camEnd(); drawSnow(T, { b: 0.3 }); vignette();
  pin('속: 마른 가죽', '땀이 번져요', 700, 940, 450, 1160, T, 35.3, 37.0, '#FFF1B8');
  pin('겉: 바람막이', '바람을 막아요', 720, 1000, 520, 1200, T, 37.4, 39.3, '#E4F0FF');
  if (t > 5.2) bigNum('👍', 800, 860, T, 40.3, 41.9);
});

// ── G (42–50.5): 한참 뒤… → 포근 ──
defScene('G', 42, 50.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.05);
  const op = t < 4.0 ? 0.2 : 0.5 + 0.5 * Math.sin((t - 4.0) * 2.2), sleep = t > 7.3;
  groundShadow(440, 1444, 120, 0.3);
  hh(440, 1440, 1.1, { t: T, wind: 0.04, snow: 0.02, cup: 'none', vest: 1, eyes: t < 1.8 ? 'happy' : (sleep ? 'closed' : 'happy'), mouth: 'smile', open: 0.7, armR: [10, 20], armL: [-8, -8], look: [0.6, 0.1], antWave: 0.5 });
  cape(440, 1440, 1.1, T, { open: op });
  if (op > 0.45) steamUp(440, 1100, T, (op - 0.45) * 2, 6);
  groundShadow(760, 1448, 105, 0.28);
  sol(760, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 4.0 ? 'happy' : 'normal', mouth: t > 4.0 ? 'smile' : 'flat', look: [-0.7, 0.2], armL: [-8, -8], armR: [8, 8] });
  camEnd(); drawSnow(T, { b: 0.15 }); vignette();
  timeCard('한참 뒤…', T, 42.1, 43.6, 700);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,200,130,${0.14 * seg(t, 1, 3)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); camp5(T, 1.3);
  dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 신발 밑창 펄럭 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2 + (t > 2.6 && t < 2.9 ? 1.0 : 0))); dayStage(T, 300, 0.05);
  const salute = t > 0.4 && t < 2.0, step = t > 2.5, hx = 360 + (step ? 0 : 0), wk = solWalkP(T, 5, 20);
  groundShadow(hx, 1444, 120, 0.3);
  hh(hx, 1440 - (t > 3.0 ? Math.abs(Math.sin(T * 6)) * 14 : 0), 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', vest: 1, eyes: step ? 'wide' : 'determined', mouth: step ? 'o' : 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, eio(seg(t, 0.4, 0.9))), lerp(20, 165, eio(seg(t, 0.4, 0.9)))] : [10, 20], armL: [-8, -8],
    soleL: step ? 1 : 0, legL: t > 3.0 ? [30 * Math.sin(T * 8), 0] : [3, 0], look: step ? [-0.4, 1] : [0.5, 0.2], sweat: step ? 1 : 0, antDroop: step ? 0.8 : 0 });
  cape(hx, 1440, 1.1, T, { open: 0.2 });
  groundShadow(980, 1448, 100, 0.28);
  sol(980, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: step ? 'closed' : 'smug', mouth: step ? 'o' : 'smile', look: [-0.7, 0.2], armL: [-8, -8], armR: step ? [-170, -170] : [8, 8], tilt: step ? 8 * Math.sin((t - 2.7) * 3) : 0 });
  camEnd(); drawSnow(T, { b: 0.1 }); vignette();
  if (t > 2.5) { const k = eoBack(seg(t, 2.5, 2.9)); ctx.save(); ctx.translate(790, 870); ctx.scale(k, k); ctx.beginPath(); ctx.arc(0, 0, 170, 0, TAU); ctx.fillStyle = '#EAF2FF'; ctx.fill(); ctx.lineWidth = 12; ctx.strokeStyle = '#fff'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = OL; ctx.stroke();
    ctx.save(); ctx.clip(); ctx.translate(-6, -22); ctx.scale(3.4, 3.4); drawShoe(0, 0, -1, 0.05 * Math.sin(T * 10), 1, T); ctx.restore(); ctx.restore(); }
  drawNext(t, 3.0);
});
