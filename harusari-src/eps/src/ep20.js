'use strict';
// ───────── 쥬라기 DAY 8 (통산 20일째) · 하늘의 도둑 ─────────
function stage20(kind, T, camX = 300, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage(kind, T, camX); }
function tumblerJ(x, y, s, ang = 0, open = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  rrect(-24, -44, 48, 92, 14); fs('#F6C945', 6); ctx.fillStyle = 'rgba(255,255,255,.5)'; rrect(-14, -34, 8, 62, 4); ctx.fill();
  ctx.save(); ctx.translate(open * 22, -open * 54); ctx.rotate(open * 0.9); rrect(-26, -58, 52, 22, 8); fs('#3B404B', 5); ctx.restore();
  ctx.restore();
}
function smell(x, y, T, a = 1, h = 220) {
  if (a <= 0.01) return; ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let i = 0; i < 3; i++) {
    const u = (T * 0.6 + i / 3) % 1, xx = x + (i - 1) * 38; ctx.globalAlpha = a * Math.sin(u * Math.PI); ctx.beginPath();
    for (let k = 0; k <= 20; k++) { const v = k / 20, px = xx + Math.sin(v * 7 + T * 4 + i * 2) * 14, py = y - u * h - v * 90; if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = '#FFA24B'; ctx.lineWidth = 8; ctx.stroke();
  }
  ctx.restore();
}
function fishBone(x, y, s, rot) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(56, 0); for (let i = -4; i <= 3; i++) { ctx.moveTo(i * 14, 0); ctx.lineTo(i * 14 - 6, -22); ctx.moveTo(i * 14, 0); ctx.lineTo(i * 14 - 6, 22); }
  ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#FFF6E2'; ctx.lineWidth = 6; ctx.stroke();
  ell(70, 0, 20, 15); fs('#FFF6E2', 5); ell(76, -3, 3.5, 3.5); ctx.fillStyle = OL; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-100, -20); ctx.lineTo(-100, 20); ctx.closePath(); fs('#FFF6E2', 5); ctx.restore();
}
function distMark(x0, x1, y, T, t0, t1, label, col) {
  const k = eoBack(seg(T, t0, t0 + 0.4)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = Math.min(1, k); ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 14;
  const m = (x0 + x1) / 2, hw = (x1 - x0) / 2 * k, a = m - hw, b = m + hw;
  const arrow = () => { ctx.beginPath(); ctx.moveTo(a, y); ctx.lineTo(b, y); ctx.moveTo(a + 26, y - 22); ctx.lineTo(a, y); ctx.lineTo(a + 26, y + 22); ctx.moveTo(b - 26, y - 22); ctx.lineTo(b, y); ctx.lineTo(b - 26, y + 22); };
  arrow(); ctx.stroke(); ctx.strokeStyle = col; ctx.lineWidth = 8; arrow(); ctx.stroke();
  txt(label, m, y - 54, 52, col, { sw: 14 }); ctx.restore();
}
function bedP(x, feet) { // 잠자리 (잎 더미)
  for (let i = 0; i < 4; i++) bigLeaf(x + (i - 1.5) * 30, feet - 22 - (i % 2) * 14, 210, 46, (i - 1.5) * 0.12);
  ell(x + 40, feet - 56, 60, 24); fs('#7FCB6A', 5);
}
function hangTree(T) { // 오른쪽 큰 나무와 굵은 가지
  const tx = 930;
  ctx.save(); ctx.beginPath(); ctx.moveTo(tx - 70, 1470); ctx.bezierCurveTo(tx - 66, 1000, tx - 54, 500, tx - 46, 130); ctx.lineTo(tx + 60, 130); ctx.bezierCurveTo(tx + 62, 500, tx + 72, 1000, tx + 80, 1470); ctx.closePath();
  const g = ctx.createLinearGradient(tx - 70, 0, tx + 80, 0); g.addColorStop(0, '#8C6A47'); g.addColorStop(0.55, '#6F5236'); g.addColorStop(1, '#4C3826'); fs(g, 8, '#2A1F14');
  ctx.clip(); ctx.strokeStyle = 'rgba(40,28,16,.38)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(tx - 50 + i * 24, 1450); ctx.bezierCurveTo(tx - 54 + i * 24, 1000, tx - 40 + i * 24, 500, tx - 36 + i * 24, 140); ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(tx - 20, 640); ctx.bezierCurveTo(tx - 200, 612, tx - 330, 586, tx - 470, 574); ctx.lineTo(tx - 470, 622); ctx.bezierCurveTo(tx - 330, 640, tx - 200, 676, tx - 20, 700); ctx.closePath();
  const bg = ctx.createLinearGradient(0, 570, 0, 700); bg.addColorStop(0, '#9C7C58'); bg.addColorStop(1, '#5B432E'); fs(bg, 7, '#2A1F14'); ctx.restore();
  jFrond(tx - 450, 586, 190, -0.5, 0.5, T, 1, { col: '#3F9A52', ol: '#17492A', lw: 8, ll: 0.2, n: 8 });
}
const PX = 480, PY = 548;       // 덩굴이 넘어가는 가지 위 지점
function vineScene(T, hx, hy, tx, ty, over) { // 덩굴: 하루 손 → 가지 → 텀블러
  ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const seg1 = () => { ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo((hx + PX) / 2 + 10, (hy + PY) / 2 + 40, PX, PY); };
  if (over > 0) {
    if (over < 1) { // 던져 올리는 중: 가지 위로 호
      const u = eio(over); ctx.beginPath(); ctx.moveTo(hx, hy); ctx.quadraticCurveTo(lerp(hx, PX, 0.5), lerp(hy, PY - 220, 1) , lerp(hx, PX + 70, u), lerp(hy, PY - 4, u)); ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#7BB85B'; ctx.lineWidth = 6; ctx.stroke();
    } else {
      seg1(); ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#7BB85B'; ctx.lineWidth = 6; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(PX, PY); ctx.quadraticCurveTo(PX + 36, (PY + ty) / 2, tx, ty - 72); ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#7BB85B'; ctx.lineWidth = 6; ctx.stroke();
    }
  }
  ctx.restore();
}
function sparkleBurst(x, y, T, t0, n = 8) { const u = T - t0; if (u < 0 || u > 0.9) return; ctx.save(); ctx.globalAlpha = 1 - u / 0.9; for (let i = 0; i < n; i++) { const a = i / n * TAU, r = 40 + u * 120; jSparkle(x + Math.cos(a) * r, y + Math.sin(a) * r, T * 0 + i + 1.57, 0, 1.5); } ctx.restore(); }
function feathers(x, y, T, t0) { const u = T - t0; if (u < 0 || u > 1.3) return; ctx.save(); const r = rng(14); for (let i = 0; i < 7; i++) { ctx.globalAlpha = 1 - u / 1.3; ctx.save(); ctx.translate(x + (r() - 0.5) * 220 * u, y + (r() * 60 - 30) + u * 140 * (0.5 + r())); ctx.rotate(u * 5 * (r() - 0.5)); ell(0, 0, 18, 6); fs('#FFFFFF', 3); ctx.restore(); } ctx.restore(); }
function pteroO(x, y, s, T, col) { ptero(x, y, s * 1.13, T, 'rgba(255,255,255,.9)'); ptero(x, y, s, T, col); }
function circlePteros(T, t0, t1, cx, cy, rx, ry, n = 3, s = 1.7, shadowY = 1430) {
  const k = seg(T, t0, t0 + 0.8) * (1 - seg(T, t1 - 0.8, t1)); if (k <= 0) return;
  ctx.save(); ctx.globalAlpha = k;
  for (let i = 0; i < n; i++) { const a = T * 0.9 + i * TAU / n, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; ptero(x, y, s * (0.9 + 0.2 * Math.sin(a)), T + i, '#2A3730'); }
  ctx.restore();
}

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '드디어 [[물고기 구이]]다!', size: 72 }, { t0: 2.5, t1: 3.55, txt: '[[냄새]] 최고!', size: 84 },
  { t0: 3.9, t1: 5.4, txt: '자, [[한 입]]…', size: 86 }, { t0: 5.75, t1: 7.35, txt: '앗! 내 [[물고기]]!', size: 86 },
  { t0: 7.7, t1: 10.6, txt: '음식 [[냄새]]는 하늘의\n사냥꾼도 불러요', size: 58 }, { t0: 11.3, t1: 13.2, txt: '또 [[몰려온다]]!', size: 86 },
  { t0: 13.6, t1: 16.4, txt: '자는 곳이랑 너무 [[가까웠어]]!', size: 60 }, { t0: 16.7, t1: 19.5, txt: '[[요리]]는 멀리서 해야겠어!', size: 62 },
  { t0: 20.1, t1: 22.2, txt: '불은 저 [[멀리서]] 피우자!', size: 68 }, { t0: 22.5, t1: 24.9, txt: '물고기는 [[텀블러]]에 쏙!', size: 68 },
  { t0: 25.3, t1: 28.0, txt: '[[뚜껑]]을 닫으면\n냄새가 줄어요', size: 60 }, { t0: 28.5, t1: 30.4, txt: '이번엔 [[높이]] 매달자!', size: 72 },
  { t0: 30.85, t1: 33.2, txt: '[[덩굴]]을 가지 위로 넘기고…', size: 62 }, { t0: 33.6, t1: 36.6, txt: '음식은 [[높이 매달아]] 두어요', size: 58 },
  { t0: 37.4, t1: 39.4, txt: '또 왔다! [[괜찮을까]]?', size: 76 }, { t0: 39.7, t1: 41.9, txt: '[[냄새]]를 못 찾네!', size: 82 },
  { t0: 42.3, t1: 44.4, txt: '냄새 작전 [[대성공]]!', size: 82 }, { t0: 44.9, t1: 46.7, txt: '이제 [[안심]]하고 먹자!', size: 76 },
  { t0: 47.0, t1: 48.7, txt: '어? [[시조새]]잖아!', size: 84 }, { t0: 49.0, t1: 50.4, txt: '[[뼈]]만 가져가네.', size: 82 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.6, t1: 1.9, txt: '지글지글', x: 800, y: 1090, size: 72, fill: '#FFD08A', rot: -0.04, shake: 2 },
  { t0: 3.0, t1: 3.6, txt: '슈우…', x: 800, y: 760, size: 70, fill: '#2F3D35', rot: 0.05 },
  { t0: 5.0, t1: 6.2, txt: '휙!', x: 700, y: 860, size: 110, fill: '#FFFFFF', rot: 0.05, shake: 6 },
  { t0: 8.0, t1: 9.4, txt: '끼룩~', x: 880, y: 560, size: 80, fill: '#E3F1FF', rot: 0.05, shake: 2 },
  { t0: 11.6, t1: 12.8, txt: '끼룩끼룩!', x: 820, y: 640, size: 84, fill: '#E3F1FF', rot: 0.05, shake: 4 },
  { t0: 23.3, t1: 24.2, txt: '쏙!', x: 860, y: 1040, size: 96, fill: '#FFE45E', rot: 0.05, shake: 4 },
  { t0: 24.3, t1: 25.3, txt: '딸깍!', x: 940, y: 1010, size: 92, fill: '#FFFFFF', rot: -0.05, shake: 5 },
  { t0: 31.2, t1: 32.2, txt: '휙!', x: 700, y: 520, size: 90, fill: '#BFEFA0', rot: -0.04, shake: 3 },
  { t0: 34.0, t1: 36.0, txt: '영차!', x: 140, y: 1150, size: 90, fill: '#FFE45E', rot: -0.05, shake: 4 },
  { t0: 38.4, t1: 39.6, txt: '킁킁', x: 800, y: 790, size: 76, fill: '#FFD08A', rot: 0.05 },
  { t0: 41.6, t1: 42.8, txt: '휘이잉~', x: 800, y: 560, size: 76, fill: '#E3F1FF', rot: 0.05 },
  { t0: 47.8, t1: 48.8, txt: '사뿐', x: 420, y: 1190, size: 70, fill: '#FFF2A0', rot: -0.04 },
  { t0: 58.0, t1: 59.4, txt: '유유히~', x: 330, y: 700, size: 72, fill: '#FFE9A8', rot: -0.04 },
];

// ── A (0–3.6): 물고기 구이 ──
defScene('A', 0, 3.6, (T, t) => {
  stage20('stream', T);
  campFire(760, 1470, 1.0, T, 0.8, 0.3);
  const hx = 340;
  HR(T, hx, 1440, { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [60, 120], holdR: fishStickHold(T, 0.25, 1), cheeks: 0.4, antWave: 0.7, look: [0.6, 0.2], tilt: 2 * Math.sin(T * 5) });
  smell(hx + 160, 1130, T, seg(T, 0.6, 1.2));
  if (T >= 2.6) { const u = seg(T, 2.6, 3.7); bigShadow(lerp(1250, -150, u), 1436, 420, 52, 0.38 * Math.sin(u * Math.PI)); }
  jFore('stream', T, 300); camEnd(); vignette();
});

// ── B (3.6–11): 낚아채는 익룡 ──
defScene('B', 3.6, 11, (T, t) => {
  stage20('stream', T);
  campFire(760, 1470, 1.0, T, 0.8, 0.3);
  const hx = 340, grabbed = T >= 5.15;
  const fp = [hx + 150, 1190];
  const o = T < 5.15 ? { eyes: 'happy', mouth: 'o', open: 0.8, armL: [-45, 40], armR: [60, 120], holdR: fishStickHold(T, 0.25, 1), cheeks: 0.4, look: [0.6, 0.2] }
    : (T < 7.7 ? { eyes: 'wide', mouth: 'o', open: 0.9, armL: [-60, -50], armR: [60, 70], holdR: fishStickHold(T, 0.25, 0), antStiff: 1, sweat: 1, look: [0.8, -0.7], tilt: -3 }
      : { eyes: 'tired', mouth: 'frown', open: 0.6, armL: [-45, 40], armR: [45, -40], antDroop: 1, look: [0.8, -0.6] });
  HR(T, hx, 1440, o);
  if (T < 5.15) smell(fp[0] + 10, 1130, T, 1);
  // 익룡: 먼 하늘에서 급강하 → 낚아채기 → 날아감
  if (T >= 4.4) {
    let px, py, fa = 0;
    if (T < 5.15) { const u = seg(T, 4.4, 5.15); px = lerp(1300, fp[0] + 6, eio(u)); py = lerp(560, fp[1] - 24, u * u); }
    else { const u = seg(T, 5.15, 8.4); px = lerp(fp[0] + 6, 1350, eio(u)); py = lerp(fp[1] - 24, 480, u); fa = 1; }
    ptero(px, py, 2.1, T, '#2A3730'); if (fa) fish(px - 6, py + 26, 1.0, 0.3, T, { col: '#E0A458', fin: '#C47A30' });
  }
  feathers(fp[0], fp[1], T, 5.15);
  if (T >= 5.15 && T < 5.9) { ctx.save(); ctx.globalAlpha = 1 - seg(T, 5.15, 5.9); ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(fp[0] + 60 + i * 26, fp[1] - 90 + i * 40); ctx.lineTo(fp[0] + 190 + i * 26, fp[1] - 130 + i * 40); ctx.stroke(); } ctx.restore(); }
  if (T >= 7.7 && T < 10.6) smell(fp[0] + 70, 1000, T, eoBack(seg(T, 7.7, 8.2)) * (1 - seg(T, 10.2, 10.6)), 300);
  jFore('stream', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 5.2, 6.4, 1.0, '!!');
  pin('음식 냄새 = 초대장', '냄새를 따라 사냥꾼이 와요', 780, 700, fp[0] + 70, 960, T, 8.0, 10.55);
});

// ── C (11–19.8): 몰려오는 익룡 · 잠자리와 요리 거리 ──
defScene('C', 11, 19.8, (T, t) => {
  stage20('valley', T);
  const bx = 150, fx = 600, hx = 360;
  bedP(bx, 1448); campFire(fx, 1470, 0.9, T, 0.7, 0.28);
  smell(fx, 1230, T, 1, 260);
  circlePteros(T, 11.2, 19.6, 540, 700, 420, 90, 3, 1.7);
  kongi(800, 1442, 0.95, T, { pose: 'sit', eyes: 'sad', mouth: 'cry', flip: -1, look: [-0.3, 0.2] });
  const o = T < 13.6 ? { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-60, -50], armR: [60, 50], antStiff: 1, sweat: 1, look: [0.2, -0.8], tilt: 3 * Math.sin(T * 8) }
    : { eyes: T < 16.7 ? 'determined' : 'sparkle', mouth: T < 16.7 ? 'flat' : 'big', open: 0.8, armL: [-45, 40], armR: T < 16.7 ? [45, -40] : [150, 176], look: [0.4, -0.3], antStiff: T >= 16.7 ? 1 : 0, cheeks: T >= 16.7 ? 0.4 : 0 };
  HR(T, hx, 1440, o);
  distMark(bx + 20, fx, 700, T, 13.6, 16.5, '너무 가까워요!', '#E8423B');
  if (T >= 16.7 && T < 19.6) { const k = eoBack(seg(T, 16.7, 17.2)) * (1 - seg(T, 19.3, 19.6)); ctx.save(); ctx.globalAlpha = 0.55 * k; campFire(930, 1470, 0.8, T, 0.6, 0.0); ctx.restore(); distMark(bx + 20, 900, 700, T, 17.2, 19.6, '멀리 떨어뜨리기', '#12926E'); }
  jFore('valley', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 11.35, 12.6, 1.0, '!!');
});

// ── D (19.8–28.2): 멀리서 불 피우기 · 텀블러에 밀봉 ──
defScene('D', 19.8, 28.2, (T, t) => {
  stage20('cycad', T, 300);
  campFire(860, 1470, 0.85, T, 0.75, 0.25);
  const walk = T < 22.4, fsp = eio(seg(T, 19.8, 22.4));
  const hx = lerp(240, 560, fsp);
  let o;
  if (walk) o = Object.assign({ eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-60, -50], armR: [60, 120], holdR: fishStickHold(T, 0.25, 1), look: [0.8, 0.1] }, walkP(T, 5, 14, 10));
  else { const pour = T >= 23.0 && T < 24.3; o = { eyes: T >= 24.3 ? 'happy' : 'determined', mouth: T >= 24.3 ? 'smile' : 'smirk', open: 0.7, armL: [-45, 40], armR: pour ? [100, 150] : [45, -40], look: [0.8, 0.5], cheeks: T >= 24.3 ? 0.4 : 0 }; }
  HR(T, hx, 1440, o);
  if (T >= 22.5) { // 텀블러 + 물고기
    const tx = hx + 240, ty = 1190, open = T < 24.2 ? 1 : 1 - eoBack(seg(T, 24.2, 24.6));
    tumblerJ(tx, ty, 2.0, 0, T < 24.2 ? 1 : Math.max(0, open));
    if (T >= 23.0 && T < 23.7) { const u = seg(T, 23.0, 23.7); fish(lerp(hx + 80, tx, u), lerp(1250, ty - 80, u) - Math.sin(Math.PI * u) * 90, 0.9 * (1 - u * 0.5), 0.3 + u * 1.2, T, { col: '#E0A458', fin: '#C47A30' }); }
    smell(tx, ty - 120, T, T < 24.3 ? seg(T, 23.4, 23.9) : 1 - seg(T, 24.3, 24.9));
    if (T >= 24.3 && T < 25.0) sparkleBurst(tx, ty, T, 24.3, 6);
  } else smell(hx + 160, 1130, T, 1);
  if (T >= 24.4) { const k = eoBack(seg(T, 24.4, 24.9)) * (1 - seg(T, 27.7, 28.0)); ctx.save(); ctx.globalAlpha = k; const px = hx + 240; txt('냄새 차단!', px, 930, 56, '#12926E', { sw: 14 }); ctx.restore(); }
  jFore('cycad', T, 300); camEnd(); vignette();
  pin('뚜껑을 꼭 닫기', '냄새가 새어 나가는 걸 줄여요', 790, 640, hx + 240, 1100, T, 25.3, 28.0);
});

// ── E (28.2–37): 덩굴을 가지 위로 → 높이 매달기 ──
defScene('E', 28.2, 37, (T, t) => {
  stage20('fern', T, 300);
  hangTree(T);
  const hx = 420, overP = seg(T, 31.0, 32.8), hoist = eio(seg(T, 33.6, 36.4));
  const ty = lerp(1380, 700, hoist), tx = PX + 60;
  tumblerJ(tx, ty + 0, 2.0, 0, 0);
  const hy = lerp(1130, 1230, hoist);
  vineScene(T, hx + 80, hy, tx, ty, T < 33.0 ? overP : 1);
  if (T >= 33.0 && T < 33.6) { const k = seg(T, 33.0, 33.4); ctx.save(); ctx.globalAlpha = 1 - seg(T, 33.4, 33.8); txt('꽉!', tx + 10, ty - 120, 54, '#FFE45E', { sw: 12 }); ctx.restore(); }
  const w = Math.sin(T * 3.2);
  const o = T < 31.0 ? { eyes: 'determined', mouth: 'smile', open: 0.7, armL: [-45, 40], armR: [150, 176], antStiff: 1, look: [0.5, -0.8] }
    : (T < 33.6 ? { eyes: 'determined', mouth: 'chatter', open: 0.6, armL: [-45, 40], armR: [130, 150], look: [0.6, -0.9], tilt: -2 }
      : (T < 36.4 ? { eyes: 'squint', mouth: 'chatter', open: 0.6, armL: [110 - 40 * Math.max(0, w), 140], armR: [110 + 40 * Math.min(0, w), 140], look: [0.6, -0.8], tilt: 2 * w }
        : { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [150, 176], cheeks: 0.4, antStiff: 1, look: [0.6, -0.7] }));
  HR(T, hx, 1440, o);
  if (T >= 36.5) sparkleBurst(tx, ty, T, 36.5, 8);
  jFore('fern', T, 300); camEnd(); vignette();
  pin('높이 매달아요', '동물 손이 닿지 않는 곳으로', 300, 660, tx - 20, ty - 20, T, 33.7, 36.6);
  exclaim(hx, 760, T, 36.55, 37, 0.8, '♪');
});

// ── F (37–44.5): 냄새를 못 찾는 익룡 ──
defScene('F', 37, 44.5, (T, t) => {
  stage20('canyon', T, 300);
  hangTree(T);
  const tx = PX + 60, ty = 700 + Math.sin(T * 1.6) * 6;
  ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(PX, PY); ctx.quadraticCurveTo(PX + 36, (PY + ty) / 2, tx, ty - 72); ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.stroke(); ctx.strokeStyle = '#7BB85B'; ctx.lineWidth = 6; ctx.stroke(); ctx.restore();
  tumblerJ(tx, ty, 2.0, 0.04 * Math.sin(T * 1.6), 0);
  // 익룡: 다가와 킁킁 → 못 찾고 떠남
  const u1 = seg(T, 37.2, 38.6), hov = T >= 38.6 && T < 41.0, u3 = seg(T, 41.0, 42.8);
  let px, py;
  if (T < 38.6) { px = lerp(1250, 720, eio(u1)); py = lerp(420, 620, eio(u1)); } else if (T < 41.0) { px = 720 + Math.sin(T * 3) * 30; py = 620 + Math.sin(T * 2.4) * 22; } else { px = lerp(720, -250, eio(u3)); py = lerp(620, 380, u3); }
  if (T >= 37.2) pteroO(px, py, 2.0, T, '#2A3730');
  if (hov) { ctx.save(); ctx.globalAlpha = eoBack(seg(T, 38.8, 39.2)) * (1 - seg(T, 40.7, 41.0)); txt('?', px - 10, py - 120 + Math.sin(T * 8) * 6, 96, '#FFFFFF', { sw: 16 }); ctx.restore(); }
  kongi(560, 1442, 1.0, T, { pose: 'stand', eyes: T < 42.2 ? 'wide' : 'happy', mouth: T < 42.2 ? 'o' : 'smile', flip: 1, look: [0.6, -0.7], hop: T >= 42.3 ? 22 : 0 });
  const hx = 330, o = T < 41.5 ? { eyes: 'wide', mouth: 'o', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [0.8, -0.8], antStiff: 1, sweat: T < 39.7 ? 1 : 0 }
    : { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [150, 176], armR: [150, 176], cheeks: 0.4, antStiff: 1, look: [0.5, -0.5] };
  HR(T, hx, 1440, o);
  if (T >= 42.3 && T < 44.5) sparkleBurst(hx, 880, T, 42.3, 8);
  jFore('canyon', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 37.5, 38.6, 1.0, '!');
});

// ── G (44.5–50.5): 저녁 · 시조새가 뼈만 가져간다 ──
defScene('G', 44.5, 50.5, (T, t) => {
  stage20('conifer', T, 300);
  campFire(540, 1470, 0.85, T, 0.8, 0.35);
  if (T < 48.4) fishBone(260, 1432, 1.0, 0.1);
  // 하루와 콩이: 멀리 떨어진 불가에서 식사
  const hx = 840;
  const o = T < 47.0 ? { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [60, 120], holdR: fishStickHold(T, 0.25, 1), cheeks: 0.4, look: [-0.5, 0.2] }
    : { eyes: 'wide', mouth: 'o', open: 0.7, armL: [-45, 40], armR: [120, 160], look: [-0.9, 0.0], antStiff: 1 };
  HR(T, hx, 1440, o);
  kongi(680, 1442, 0.95, T, { pose: 'sit', eyes: 'happy', mouth: 'chew', flip: 1, look: [0.2, 0] });
  // 시조새: 날아와서 뼈를 물고 간다
  if (T >= 46.5) {
    let ax, ay, hold = 0, fly = 1;
    if (T < 47.9) { const u = seg(T, 46.5, 47.9); ax = lerp(-150, 330, eio(u)); ay = lerp(520, 1280, u * u); }
    else if (T < 48.8) { ax = 330; ay = 1330 + Math.sin(T * 14) * 3; fly = 0.2; if (T > 48.4) hold = 1; }
    else { const u = seg(T, 48.8, 50.5); ax = lerp(330, 1250, eio(u)); ay = lerp(1330, 520, u); hold = 1; }
    archaeo(ax, ay, 0.85, T, fly);
    if (hold) fishBone(ax + 82 * 0.85, ay + 18, 0.42, -0.35);
  }
  jFore('conifer', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 47.05, 48.2, 1.0, '!?');
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stage20('pond', T, 300);
  HR(T, 600, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, antWave: 0.8 });
  kongi(380, 1442, 1.0, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.8, 0] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 시조새가 뼈를 물고 유유히 ──
defScene('K', 55.5, 60, (T, t) => {
  stage20('valley', T, 300);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HR(T, 640, 1440, { eyes: salute ? 'determined' : 'happy', mouth: salute ? 'smirk' : 'smile', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [-0.5, 0.4], antWave: 0.5, cheeks: 0.3 });
  kongi(440, 1442, 1.0, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.9, 0], wag: 1.0, flip: 1 });
  if (T >= 56.0) { const u = seg(T, 56.0, 59.8), ax = lerp(1250, -250, eio(u)), ay = 560 + Math.sin(u * 5) * 26; ctx.save(); ctx.translate(ax, ay); ctx.scale(-1, 1); archaeo(0, 0, 1.15, T, 1); fishBone(82 * 1.15, 22, 0.55, -0.35 + Math.sin(T * 5) * 0.05); ctx.restore(); }
  jFore('valley', T, 300); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
