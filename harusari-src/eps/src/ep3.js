'use strict';
// ───────── DAY 3 · 물이 있는데 못 마심 ─────────
function snowPile(x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-90, -70, -20, -66); ctx.quadraticCurveTo(50, -92, 120, 0); ctx.closePath(); fs('#fff', 6, '#9DB4D2'); ctx.strokeStyle = '#D5E3F5'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-70, -22); ctx.quadraticCurveTo(0, -42, 60, -22); ctx.stroke(); ctx.restore(); }
function campFire(x, y, s, T, lvl = 1, glow = 0.55) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  drawStones(0, 0, 1); drawLogs(0, 4, 0.8);
  drawFlame(0, -10, 40 + 190 * lvl, T); drawFlame(-50, -6, 100 * lvl, T + 1.5); drawFlame(54, -6, 90 * lvl, T + 2.7);
  ctx.restore(); fireGlow(x, y - 90 * s, 480 * s, glow * lvl, T); embers(x, y - 90 * s, T, 12, 130 * s, 320 * s * lvl);
}
function splash(x, y, T, t0, n = 16, seed = 5, h = 160) {
  const u = T - t0; if (u < 0 || u > 0.8) return; const r = rng(seed); ctx.save(); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (r() - 0.5) * 1.8, sp = (0.4 + r() * 0.8) * h, px = x + Math.cos(a) * sp * u * 1.8, py = y + Math.sin(a) * sp * u * 1.8 + 520 * u * u; ell(px, py, 6 * (1 - u * 0.6), 9 * (1 - u * 0.6)); ctx.fillStyle = `rgba(150,215,255,${1 - u / 0.85})`; ctx.fill(); }
  ctx.restore();
}
function shardBurst(x, y, T, t0, n = 14, seed = 3, h = 300) {
  const u = T - t0; if (u < 0 || u > 0.9) return; const r = rng(seed); ctx.save();
  for (let i = 0; i < n; i++) { const a = (r() - 0.5) * TAU, sp = (0.5 + r() * 0.9) * h, px = x + Math.cos(a) * sp * u, py = y + Math.sin(a) * sp * u + 420 * u * u, rot = r() * 6 + u * 12; ctx.save(); ctx.translate(px, py); ctx.rotate(rot); ctx.beginPath(); ctx.moveTo(-10, 8); ctx.lineTo(0, -12); ctx.lineTo(12, 6); ctx.closePath(); ctx.globalAlpha = 1 - u / 0.95; fs('#8E96A5', 4); ctx.restore(); }
  ctx.restore();
}
function tinHeld(ang = 2.2, water = true) { return a => { ctx.save(); ctx.rotate(ang); drawTumbler(0, -12, 0, 1.0, 0, 0); ctx.restore(); }; }
function tongs(heat = 1) { return a => { ctx.save(); ctx.rotate(0.5); drawTwig(0, -4, 120, 0.12, 8); drawTwig(0, 4, 120, -0.12, 8); drawStone(52, -4, 0.5, { heat }); ctx.restore(); }; }
function micro(cx, cy, r, T, k) { // 현미경 돋보기 인셋
  if (k <= 0) return; ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
  ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(r * 0.7, r * 0.7); ctx.lineTo(r * 1.35, r * 1.4); ctx.lineWidth = 34; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 20; ctx.strokeStyle = '#B0764A'; ctx.stroke();
  ell(0, 0, r, r); fs('#E8F6FF', 14, OL); ctx.save(); ell(0, 0, r - 8, r - 8); ctx.clip();
  const g = ctx.createRadialGradient(0, 0, 10, 0, 0, r); g.addColorStop(0, '#CDEFFF'); g.addColorStop(1, '#7FC3E8'); ctx.fillStyle = g; ctx.fillRect(-r, -r, 2 * r, 2 * r);
  drawMicrobe(-r * 0.35, -r * 0.2, 1.1, T, '#7ED957', 1); drawMicrobe(r * 0.3, -r * 0.35, 0.8, T, '#F25C7A', 2); drawMicrobe(r * 0.05, r * 0.38, 1.0, T, '#B07CF2', 3); drawMicrobe(-r * 0.4, r * 0.4, 0.6, T, '#FFB020', 4);
  ctx.restore(); ell(0, 0, r, r); fs(null, 14, OL); ctx.restore();
}
const STREAM_Y = 1010;

// ── A (0–4): 아침, 바싹 마른 목 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0 + 0.02 * t, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3));
  dayStage(T, 300, 0.1); drawStones(220, 1450, 0.9); drawLogs(220, 1454, 0.7); drawFlame(220, 1440, 26, T); embers(220, 1420, T, 4, 60, 120);
  const up = eio(seg(t, 1.0, 1.6)), shake = t > 2.0 && t < 2.5;
  groundShadow(580, 1444, 120, 0.3);
  haru(580, 1440, 1.1, { t: T, wind: 0.1, snow: 0.05, shiver: 0.8, cup: 'hand', cupAng: lerp(0, 165, up) * (t > 2.5 ? 0 : 1) + (t > 2.5 ? 0 : 0), eyes: t < 1.0 ? 'tired' : (t > 2.3 ? 'dot' : 'normal'), mouth: t < 1.0 ? 'chatter' : (t < 2.3 ? 'sip' : 'wobble'), open: 0.5,
    armR: [lerp(8, 30, up), lerp(8, -150, up) + (shake ? Math.sin(t * 40) * 12 : 0)], armL: [-8, -8], tilt: lerp(0, -14, up) * (t > 2.5 ? 0 : 1), sweat: t > 2.4 ? 1 : 0, antDroop: 0.7, antWave: 0.3 });
  if (t > 2.0 && t < 2.5) for (let i = 0; i < 3; i++) { const u = ((t - 2.0) / 0.5 + i * 0.2) % 1; ell(560 + i * 8, 1090 + u * 80, 5, 8); ctx.fillStyle = 'rgba(150,215,255,0.0)'; ctx.fill(); }
  camEnd(); drawSnow(T, { b: 0.1 }); vignette();
  if (t > 2.3) { const k = eoBack(seg(t, 2.3, 2.6)); iconDrop(800, 960 - 20 * Math.sin(T * 4), 44 * k, '#9AA3B0'); txt('✕', 800, 960 - 20 * Math.sin(T * 4), 56 * k, '#EA4A3D', { sw: 10 }); }
});
SUBS = [
  { t0: 0.5, t1: 2.3, txt: '목이 [[바싹]] 말라…', size: 88 }, { t0: 2.5, t1: 3.95, txt: '[[물]]부터 찾자!', size: 92 },
  { t0: 4.1, t1: 5.95, txt: '영상에선 [[눈]]을 먹으라던데?', size: 74 }, { t0: 6.1, t1: 7.9, txt: '시원~하겠… [[으으]]', size: 84 },
  { t0: 8.2, t1: 9.6, txt: '어? 오히려 [[더 추워]]!', size: 82 }, { t0: 9.8, t1: 10.95, txt: '체온이 [[눈 녹이는 데]] 쓰여…', size: 66 },
  { t0: 11.1, t1: 12.7, txt: '[[개울]]이다! 살았다!', size: 84 }, { t0: 12.9, t1: 14.7, txt: '근데 물이… [[뿌옇네]]?', size: 84 }, { t0: 14.9, t1: 16.9, txt: '[[세균]]이 바글바글…', size: 86 },
  { t0: 19.3, t1: 20.95, txt: '[[솔]]! 물이 이래요…', size: 82 }, { t0: 21.05, t1: 23.2, txt: '(솔) [[끓여]]! [[돌]]!', size: 84, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 23.4, t1: 24.95, txt: '[[마른 돌]]만! [[젖은 돌]]은 안 돼', size: 66 },
  { t0: 25.2, t1: 27.9, txt: '[[마른 돌]]을 불에 달구고', size: 84 }, { t0: 28.0, t1: 30.9, txt: '[[그릇]]에 물을 채워서', size: 86 }, { t0: 31.0, t1: 34.9, txt: '[[달군 돌]]을 퐁당!', size: 92 },
  { t0: 35.2, t1: 37.6, txt: '나도 해볼게! 이 [[돌]]로…', size: 80 }, { t0: 38.2, t1: 40.0, txt: '(솔) [[안 돼]]!!', size: 96, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 40.3, t1: 41.95, txt: '[[젖은 돌]]은 터져요…', size: 82 },
  { t0: 42.2, t1: 44.6, txt: '[[눈]]도 이렇게 [[녹여서]]', size: 82 }, { t0: 44.8, t1: 47.0, txt: '후… 후… [[뜨거워]]', size: 88 }, { t0: 47.2, t1: 50.2, txt: '[[살았다]]… 이게 [[물]]이구나', size: 82 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.35, t1: 1.2, txt: '덜덜', x: 330, y: 760, size: 100, fill: '#BFE3FF', rot: -0.1, shake: 6 },
  { t0: 2.0, t1: 2.5, txt: '탈탈', x: 760, y: 1000, size: 90, fill: '#fff', rot: 0.08, shake: 6 },
  { t0: 7.0, t1: 8.0, txt: '아삭!', x: 700, y: 900, size: 120, fill: '#FFFFFF', rot: 0.06 },
  { t0: 12.0, t1: 12.8, txt: '벌컥!?', x: 640, y: 960, size: 90, fill: '#8FD0F5', rot: -0.05 },
  { t0: 31.8, t1: 32.9, txt: '퐁당!', x: 760, y: 1000, size: 120, fill: '#8FD0F5', rot: 0.05 },
  { t0: 32.9, t1: 34.5, txt: '보글보글', x: 740, y: 840, size: 100, fill: '#fff', rot: -0.04 },
  { t0: 38.35, t1: 39.45, txt: '탁! 탁!', x: 600, y: 900, size: 110, fill: '#FFD23F', rot: 0.06, shake: 6 },
  { t0: 39.6, t1: 40.8, txt: '펑!!', x: 560, y: 760, size: 190, fill: '#FF8A2B', rot: -0.06, shake: 10 },
  { t0: 58.2, t1: 58.9, txt: '앗!', x: 640, y: 760, size: 120, fill: '#FFD23F', rot: -0.08, shake: 4 },
  { t0: 58.7, t1: 59.95, txt: '내 구두!!', x: 540, y: 740, size: 150, fill: '#FF8A5B', rot: 0.04, shake: 6 },
];

// ── B (4–11): 눈을 먹어라 → 더 추워 ──
defScene('B', 4, 11, (T, t) => {
  camBegin(1.0, 540, 1020, 540, 1020, 0, shakeXY(T, 0.4));
  dayStage(T, 300, 0.08); snowPile(840, 1450, 1.1);
  const crouch = t > 0.9 && t < 2.0, eat = t >= 2.0 && t < 3.6;
  const sy = crouch ? 0.8 : (eat ? lerp(0.8, 1, seg(t, 2.0, 2.4)) : 1);
  const bite = t >= 2.8 && t < 3.4;
  const pain = t >= 3.6 && t < 4.2, shiv = t >= 4.0;
  const hO = { t: T, wind: 0.1, snow: 0.06, cup: 'none', eyes: pain ? 'x' : (shiv ? 'squint' : (bite ? 'closed' : 'normal')), mouth: pain ? 'big' : (shiv ? 'chatter' : (bite ? 'o' : 'smile')), open: 0.7, shiver: shiv ? 1.4 : 0.3, sweat: 0, antStiff: pain ? 1 : 0, antDroop: shiv ? 0.6 : 0, antWave: 0.3, look: [0.5, 0.4] };
  if (t < 0.9) { hO.armR = [-8, -20]; hO.armL = [-8, -8]; hO.eyes = 'normal'; hO.mouth = 'smirk'; }
  else if (crouch) { hO.armR = [lerp(10, 50, seg(t, 0.9, 1.5)), lerp(10, 60, seg(t, 0.9, 1.5))]; hO.armL = [-8, -8]; }
  else if (eat) { hO.armR = [lerp(50, -40, eio(seg(t, 2.0, 2.7))), lerp(60, -160, eio(seg(t, 2.0, 2.7)))]; hO.holdR = a => { ctx.save(); ctx.translate(-14, -50); ctx.rotate(-0.3); ell(0, 0, 26 * (1 - seg(t, 3.0, 3.4) * 0.8), 20 * (1 - seg(t, 3.0, 3.4) * 0.8)); fs('#fff', 5, '#9DB4D2'); ctx.restore(); }; hO.armL = [-8, -8]; }
  else if (pain) { hO.armR = [-30, -120]; hO.armL = [30, 120]; hO.tilt = Math.sin(t * 30) * 4; }
  else { hO.armR = [-26, -112]; hO.armL = [26, 112]; }
  groundShadow(480, 1444, 120, 0.3);
  haru(480, 1440, 1.1, Object.assign({ sy, y: 1440 - FEET_Y * 1.1 * sy }, hO));
  if (shiv) breath(520, 1080, T, 0.8, 1.0, 1, 0.8);
  camEnd(); drawSnow(T, { b: 0.08 }); vignette();
  drawTV(540, 640, 0.9, eoBack(seg(t, 0.05, 0.45)) * (1 - seg(t, 1.6, 1.9)), '생존 영상 #112', '"목마르면 눈을 먹어라" · LV.MAX');
  timeCard('체온  −0.9°C ↓', T, 8.3, 10.9, 760);
  if (shiv) { for (let i = 0; i < 3; i++) { const k = (t * 0.9 + i * 0.33) % 1; snowflake(300 + i * 280, 880 + k * 60, 26, `rgba(120,185,240,${1 - k})`, 5); } }
});

// ── C (11–17): 개울 → 세균 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.2, 540, 1200, 540, 1130, 0, shakeXY(T, 0.3));
  dayStage(T, 300, 0.05); drawStream(STREAM_Y + 130, 230, 0, T, { water: 0.6 });
  const run = eio(seg(t, 0, 1.3)), x = lerp(-120, 480, run), dip = t > 1.7 && t < 3.0, dr = t >= 3.0;
  const sy = dip ? 0.72 : 1;
  const hO = { t: T, wind: 0.05, snow: 0.04, cup: 'hand', antWave: 0.4, eyes: t < 1.7 ? 'sparkle' : (t > 3.4 ? 'wide' : 'normal'), mouth: t < 1.7 ? 'big' : (t > 3.4 ? 'wobble' : 'smile'), open: 0.6, look: [0.6, 0.5] };
  if (t < 1.3) { Object.assign(hO, walkP(T * 1.6, 8, 24, 20)); hO.armR = [-30, -30]; hO.armL = [30, 30]; }
  else if (dip) { hO.armR = [lerp(40, 60, seg(t, 1.7, 2.2)), lerp(30, 70, seg(t, 1.7, 2.2))]; hO.cupAng = 60; }
  else if (dr) { hO.armR = [lerp(60, 30, seg(t, 3.0, 3.5)), lerp(70, -140, eio(seg(t, 3.0, 3.6)))]; hO.cupAng = 20; hO.tilt = -8; }
  groundShadow(x, 1300, 110, 0.3);
  haru(x, 1296, 1.05, Object.assign({ sy, y: 1296 - FEET_Y * 1.05 * sy }, hO));
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  micro(790, 640, 170, T, eoBack(seg(t, 3.5, 3.9)) * (1 - seg(t, 5.7, 5.95)));
  if (t > 3.5 && t < 5.7) { exclaim(300, 780, T, 14.7, 16.5, 0.9, '!?'); }
});

// ── D (17–25): 솔 등장, 마른 돌 vs 젖은 돌 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.3));
  dayStage(T, 300, 0.07);
  const walk = eio(seg(t, 0, 2.4)), sx = lerp(1300, 760, walk), stop = t > 2.4;
  const bagK = eoBack(seg(t, 0.2, 0.7));
  // 하루 (왼쪽, 비닐봉지에 담아 온 물)
  const hO = { t: T, wind: 0.05, snow: 0.04, cup: 'none', eyes: t > 2.4 ? 'normal' : 'tired', mouth: t > 4.0 ? 'wobble' : 'frown', look: [0.8, 0.2], armL: [-8, -8], armR: [14, 22], antWave: 0.3 };
  hO.holdR = a => { ctx.save(); ctx.translate(0, 10); ctx.rotate(Math.sin(T * 3) * 0.04); ctx.beginPath(); ctx.moveTo(-26, -6); ctx.lineTo(26, -6); ctx.bezierCurveTo(40, 40, 36, 70, 0, 80); ctx.bezierCurveTo(-36, 70, -40, 40, -26, -6); ctx.closePath(); fs('rgba(150,205,240,.85)', 5, OL); ctx.beginPath(); ctx.moveTo(-14, -6); ctx.quadraticCurveTo(-14, -40, -2, -40); ctx.moveTo(14, -6); ctx.quadraticCurveTo(14, -40, 2, -40); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.stroke(); for (let i = 0; i < 2; i++) { const k = (T * 1.4 + i * 0.5) % 1; ell(8 + i * 6, 70 + k * 60, 5, 8); ctx.fillStyle = 'rgba(120,190,240,' + (1 - k) + ')'; ctx.fill(); } ctx.restore(); };
  if (t > 4.0 && t < 6.2) { hO.armR = [lerp(14, 60, seg(t, 4.0, 4.5)), lerp(22, 80, seg(t, 4.0, 4.5))]; }
  groundShadow(330, 1444, 120, 0.3);
  haru(330, 1440, 1.1, hO);
  // 솔 (오른쪽에서 입장, 바구니 + 돌)
  const w = solWalkP(T, 6, 26); const bob = stop ? 0 : w.bob;
  const so = { t: T, blush: 0.5, bunWave: 0.4 };
  if (!stop) Object.assign(so, { legL: w.legL, legR: w.legR, armL: w.armL, armR: w.armR, eyes: 'normal', mouth: 'flat', look: [-0.6, 0.2] });
  else if (t < 4.6) Object.assign(so, { eyes: t < 3.6 ? 'normal' : 'wide', mouth: t < 4.0 ? 'flat' : 'o', look: [-0.7, 0.3], armL: [-8, -8], armR: [8, lerp(8, 70, seg(t, 3.0, 3.5))], tilt: t < 3.6 ? 8 * Math.sin((t - 2.4) * 3) : 0 });
  else Object.assign(so, { eyes: 'smug', mouth: 'smile', look: [-0.7, 0.3], armL: [-60 - 10 * Math.sin(T * 4), -110], armR: [8, 8] });
  groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444 - bob, 1.12, so);
  // 바닥 돌 두 개
  const sk = eoBack(seg(t, 5.6, 6.1));
  if (sk > 0) {
    drawStone(540, 1440, 1.5 * sk, { wet: true, t: T }); drawStone(640, 1440, 1.5 * sk, { heat: 0 });
    pin('마른 돌 ○', '불에 OK', 700, 930, 640, 1400, T, 21.9, 24.2, '#E4F7E4'); pin('젖은 돌 ✕', '안에서 터져요', 380, 930, 540, 1400, T, 22.3, 24.4, '#FFE1DD');
  }
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  exclaim(330, 960, T, 19.3, 19.9, 0.9);
  if (t > 3.0 && t < 4.0) { const k = eoBack(seg(t, 3.0, 3.25)) * (1 - seg(t, 3.7, 3.9)); txt('?', sx - 20, 1020, 110, '#3B82C4', { sw: 18, sc: k, rot: Math.sin(T * 8) * 0.1 }); }
});

// ── E (25–35): 달군 돌 끓이기 ──
defScene('E', 25, 35, (T, t) => {
  camBegin(1.1, 620, 1250, 540, 1100, 0, shakeXY(T, 0.2));
  dayStage(T, 300, 0.06);
  const FX = 250, FY = 1470, BX = 770, BY = 1485;
  campFire(FX, FY, 1.15, T, 0.9);
  const heat = clamp(seg(t, 0.3, 3.0)), pick = 6.6, drop = 8.4;
  for (let i = 0; i < 3; i++) if (!(i === 1 && t > pick)) drawStone(FX - 54 + i * 54, FY - 22, 0.95, { heat });
  const wat = clamp(seg(t, 3.9, 5.1));
  drawBowl(BX, BY, 1.1, { water: wat, hot: t > drop, boil: t > drop + 0.2, t: T });
  if (t > 3.5 && t < 5.3) { const hx = 910, hy = 1100; ctx.save(); ctx.strokeStyle = 'rgba(140,205,250,.95)'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(BX + 70, 1230); ctx.quadraticCurveTo(BX + 50, 1300, BX + 10, 1440); ctx.stroke(); ctx.restore(); }
  if (t > drop) { steamPuffs(BX, BY - 50, T, 5, 240, 70, 0.7, 4); splash(BX, BY - 30, T, 25 + drop, 18, 5, 160); }
  // 하루 (오른쪽)
  const pour = t > 3.4 && t < 5.4;
  const hO = { t: T, wind: 0.04, snow: 0.04, cup: 'none', lean: 6, eyes: 'normal', mouth: 'smile', look: [-0.4, 0.4], armL: [-8, -8], armR: [8, 8] };
  if (t < 3.4) { hO.eyes = 'determined'; hO.look = [-0.8, 0.2]; hO.armL = [-8, -8]; }
  if (pour) { hO.armL = [lerp(-30, -75, seg(t, 3.4, 3.9)), lerp(-30, -110, seg(t, 3.4, 3.9))]; hO.holdL = a => { ctx.save(); ctx.rotate(-1.9); drawTumbler(0, -14, 0, 1.0, 0, 0); ctx.restore(); }; }
  if (t >= drop + 0.4) { hO.eyes = 'wide'; hO.mouth = 'o'; hO.armR = [20, 30]; }
  groundShadow(930, 1448, 120, 0.3);
  haru(930, 1444, 1.1, hO);
  // 솔 (중앙, 집게로 돌 운반)
  const turn = clamp(seg(t, pick + 0.6, pick + 1.0)), flip = t < pick + 0.8 ? -1 : 1;
  const carrying = t >= pick && t < drop, so = { t: T, blush: 0.5, bunWave: 0.4, lean: -4, flip, sx: t >= pick + 0.6 && t < pick + 1.0 ? Math.max(0.2, Math.abs(1 - 2 * turn)) : 1, eyes: 'normal', mouth: 'smile', look: [flip < 0 ? 0.5 : -0.5, 0.3] };
  if (t < pick - 1.2) { so.flip = -1; so.armR = [8, 8]; so.armL = [-8, -8]; so.look = [0.7, 0.2]; so.armR = [40 + 10 * Math.sin(T * 3), 55]; }
  else if (t < pick) { so.flip = -1; so.armR = [lerp(10, 72, seg(t, pick - 1.2, pick)), lerp(10, 82, seg(t, pick - 1.2, pick))]; so.holdR = tongs(heat); }
  else if (t < drop) { so.armR = [lerp(72, 62, seg(t, pick + 0.8, drop - 0.2)), lerp(82, 96, seg(t, pick + 0.8, drop - 0.2))]; so.holdR = tongs(1); so.armL = [-8, -8]; }
  else { so.armR = [20, 40]; so.armL = [-60 - 10 * Math.sin(T * 5), -110]; so.eyes = 'happy'; so.mouth = 'big'; }
  groundShadow(540, 1456, 105, 0.28);
  sol(540, 1452, 1.12, so);
  camEnd(); drawSnow(T, { b: 0.06 }); vignette();
  stepTracker(T, t, ['① 마른 돌 달구기', '② 그릇에 물', '③ 돌 퐁당'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 젖은 돌 펑! ──
defScene('F', 35, 42, (T, t) => {
  const boom = 4.4;
  camBegin(1.15, 600, 1250, 540, 1100, 0, shakeXY(T, 0.15 + (t > boom && t < boom + 0.8 ? 1.6 * (1 - (t - boom) / 0.8) : 0)));
  dayStage(T, 300, 0.06);
  const FX = 440, FY = 1470;
  campFire(FX, FY, 1.25, T, t > boom ? 0.7 : 1.0);
  if (t < 0.9) drawStone(780, 1470, 1.2, { wet: true, t: T });
  const stoneIn = t > 1.7 && t < boom;
  const toss = eio(seg(t, 1.2, 1.9));
  if (t >= 0.9 && t < boom) { const px = lerp(780, FX, toss), py = lerp(1470, FY - 30, toss) - Math.sin(toss * Math.PI) * 260; drawStone(px, py, 1.2, { wet: toss < 1, t: T, crack: t > 3.6, heat: clamp(seg(t, 1.9, 3.8)) * 0.7 }); }
  if (t > 1.9 && t < boom) steamPuffs(FX, FY - 70, T, 4, 200, 60, 0.6, 7);
  shardBurst(FX, FY - 50, T, 35 + boom, 18, 9, 520);
  if (t > boom && t < boom + 0.2) flash(T, 35 + boom, 0.14, 0.7, '#FFE9B0');
  // 하루 (오른쪽) / 솔 (왼쪽)
  const hO = { t: T, wind: 0.04, snow: 0.04, cup: 'none', lean: 6, eyes: 'determined', mouth: 'smirk', look: [-0.6, 0.3], armR: [8, 8], armL: [-8, -8] };
  if (t < 1.9) { hO.armL = [lerp(-8, -60, seg(t, 0.8, 1.3)), lerp(-8, -80, seg(t, 0.8, 1.3))]; }
  if (t >= 2.4 && t < boom) { hO.eyes = 'wide'; hO.mouth = 'o'; hO.armR = [20, 30]; }
  if (t >= boom) { Object.assign(hO, { eyes: 'spiral', mouth: 'wobble', rot: -8, armL: [-60, -120], armR: [60, 120], antStiff: 1, sweat: 1 }); }
  if (t >= boom + 1.6) Object.assign(hO, { eyes: 'x', rot: -4, antDroop: 1, armL: [-8, -8], armR: [8, 8] });
  groundShadow(850, 1448, 120, 0.3); haru(850, 1444, 1.1, hO);
  if (t >= boom + 0.2 && t < boom + 2.2) { for (let i = 0; i < 5; i++) { const k = (T * 0.8 + i * 0.2) % 1; ell(830 + (i - 2) * 30, 1000 - k * 120, 22, 18); ctx.fillStyle = `rgba(80,80,80,${0.5 * (1 - k)})`; ctx.fill(); } dizzyStars(850, 930, 80, 20, T); }
  const so = { t: T, blush: 0.5, bunWave: 0.4, look: [0.8, 0.3], eyes: 'normal', mouth: 'flat', armL: [-8, -8], armR: [8, 8] };
  if (t >= 2.4 && t < boom) { Object.assign(so, { eyes: 'wide', mouth: 'o', armL: [-70, -140], armR: [70, 140], tilt: 6 * Math.sin(t * 30) }); }
  if (t >= boom) { Object.assign(so, { eyes: 'closed', mouth: 'o', armL: [-50, -150], armR: [50, 150], lean: -18 }); }
  if (t >= boom + 1.2) { Object.assign(so, { eyes: 'smug', mouth: 'smirk', armL: [-8, -8], armR: [20, 40], lean: 0 }); }
  groundShadow(630, 1452, 105, 0.28); sol(630, 1448, 1.12, so);
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  exclaim(630, 940, T, 37.6, 38.3, 0.9, '!!');
});

// ── G (42–50.5): 눈도 녹여서, 한 모금 ──
defScene('G', 42, 50.5, (T, t) => {
  camBegin(1.15, 620, 1250, 540, 1090, 0, shakeXY(T, 0.15));
  dayStage(T, 300, 0.05);
  const FX = 250, FY = 1470, BX = 760, BY = 1485;
  campFire(FX, FY, 1.15, T, 0.9);
  const melt = clamp(seg(t, 1.4, 2.8));
  drawBowl(BX, BY, 1.1, { water: clamp(0.15 + melt * 0.7), hot: true, boil: t > 1.6, t: T });
  if (t < 1.6) { ctx.save(); ctx.translate(BX, BY - 44); ell(0, 0, 60 * (1 - melt), 26 * (1 - melt)); fs('#fff', 4, '#9DB4D2'); ctx.restore(); }
  steamPuffs(BX, BY - 50, T, 5, 250, 70, 0.6 * (t < 5 ? 1 : 0.4), 4);
  if (t > 1.3 && t < 1.7) splash(BX, BY - 30, T, 43.3, 12, 6, 120);
  // 하루
  const sip = t > 5.0, hO = { t: T, wind: 0.03, snow: 0.03, cup: 'hand', lean: 4, steam: 1, eyes: sip ? 'closed' : 'normal', mouth: sip ? 'sip' : 'smile', look: [-0.4, 0.4], armL: [-8, -8], armR: [14, 26], blush: t > 6 ? 0.8 : 0 };
  if (t >= 2.6 && t < 4.2) { hO.armR = [lerp(14, 40, seg(t, 2.6, 3.2)), lerp(26, 120, seg(t, 2.6, 3.2))]; hO.cupAng = 10; hO.eyes = 'normal'; hO.mouth = 'o'; }
  if (t >= 4.2 && t < 5.0) { hO.armR = [lerp(40, 28, seg(t, 4.2, 4.6)), lerp(120, -150, eio(seg(t, 4.2, 4.8)))]; hO.cupAng = 40; hO.tilt = -4; hO.mouth = 'o'; hO.eyes = 'closed'; }
  if (t >= 5.0) { hO.armR = [28, -150]; hO.cupAng = 55; hO.tilt = -12; hO.sparkle = clamp(seg(t, 6.2, 6.8)); }
  if (t >= 6.4) { hO.cupAng = 0; hO.tilt = 0; hO.armR = [20, 60]; hO.eyes = 'happy'; hO.mouth = 'big'; }
  groundShadow(880, 1448, 120, 0.3); haru(880, 1444, 1.1, hO);
  if (t > 4.2 && t < 5.0) breath(900, 1100, T, 0.8, 0.9, -1, 0.7);
  if (t >= 6.4) sparkle(790, 1080, 40, T, '#FFF5B0'), sparkle(960, 1050, 30, T + 1, '#FFF5B0');
  // 솔
  const so = { t: T, blush: 0.5, bunWave: 0.4, look: [0.5, 0.3], eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8] };
  if (t < 1.4) { so.armR = [lerp(10, 70, seg(t, 0.2, 0.9)), lerp(10, 80, seg(t, 0.2, 0.9))]; so.holdR = a => { ctx.save(); ctx.translate(0, -6); ell(0, 0, 36, 22); fs('#fff', 4, '#9DB4D2'); ctx.restore(); }; so.flip = 1; }
  else if (t < 3.4) { so.armR = [30, 60]; so.eyes = 'happy'; }
  if (t > 5.0) { so.eyes = 'happy'; so.mouth = 'big'; so.armL = [-30, -140]; so.armR = [20, 40]; }
  groundShadow(520, 1456, 105, 0.28); sol(520, 1452, 1.12, so);
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  if (t > 5.0 && t < 8.0) timeCard('체온  +1.2°C ↑', T, 47.8, 49.4, 700);
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); campFire(300, 1450, 1.1, T, 0.8); drawBowl(780, 1470, 1.0, { water: 1, hot: true, t: T }); steamPuffs(780, 1420, T, 4, 200, 60, 0.5, 3);
  dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 구두가 떠내려감 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2 + (t > 2.2 && t < 2.8 ? 0.8 : 0)));
  dayStage(T, 300, 0.05); drawStream(1020, 220, 0, T, { water: 1 });
  const slip = t > 2.2, lost = t > 2.8;
  const fly = seg(t, 2.3, 3.0), fx = lerp(470, 560, fly), fy = lerp(1280, 1060, Math.sin(fly * Math.PI * 0.5)) + (fly >= 1 ? 0 : 0);
  const flow = Math.max(0, t - 3.0);
  groundShadow(430, 1296, 110, 0.3);
  haru(430, 1292, 1.05, { t: T, wind: 0.03, snow: 0.03, cup: 'none', shoeR: !lost, eyes: t < 0.4 ? 'tired' : (t < 2.2 ? 'determined' : 'wide'), mouth: t < 2.2 ? 'smile' : 'big', open: 0.8,
    armR: t < 2.2 ? [lerp(10, 125, eio(seg(t, 0.2, 0.7))), lerp(10, 160, eio(seg(t, 0.2, 0.7)))] : [60 * Math.sin(T * 20), 150], armL: t < 2.2 ? [-8, -8] : [-60, -130 + 20 * Math.sin(T * 20)], rot: slip ? -10 * Math.min(1, (t - 2.2) * 3) : 0, antStiff: slip ? 1 : 0, look: [0.7, 0.2] });
  if (t > 2.3 && t < 3.0) { ctx.save(); ctx.translate(fx, fy); ctx.rotate(fly * 8); drawShoe(0, 0, 1, 0); ctx.restore(); }
  if (t >= 3.0) { const sx = 570 + flow * 120, sy = 1050 + Math.sin(flow * 4) * 6; ctx.save(); ctx.translate(sx, sy); ctx.rotate(Math.sin(flow * 3) * 0.15 - 0.2); drawShoe(0, 0, 1, 0); ctx.restore(); splash(570, 1050, T, 55.5 + 3.0, 10, 4, 100); }
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  drawNext(t, 3.0);
});
