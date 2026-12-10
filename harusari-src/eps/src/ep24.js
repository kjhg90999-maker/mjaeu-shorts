'use strict';
// ───────── 쥬라기 DAY 12 (통산 24일째) · 안녕, 콩이 ─────────
function phoneW(x, y, s, rot, T, o = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  if (o.glow) { const g = ctx.createRadialGradient(0, 0, 20, 0, 0, 260); g.addColorStop(0, 'rgba(160,200,255,.45)'); g.addColorStop(1, 'rgba(160,200,255,0)'); ctx.fillStyle = g; ctx.fillRect(-260, -260, 520, 520); }
  rrect(-56, -98, 112, 196, 16); fs('#262B36', 7);
  ctx.save(); rrect(-47, -86, 94, 172, 9); ctx.clip();
  if (o.mode === 'map') { ctx.translate(-47, -86); starMap(94, 172, 'map', T); } else if (o.mode === 'low') { ctx.fillStyle = '#10172E'; ctx.fillRect(-47, -86, 94, 172); } else { ctx.fillStyle = '#1B2238'; ctx.fillRect(-47, -86, 94, 172); }
  ctx.restore();
  if (o.mode === 'low') { rrect(-24, -22, 48, 24, 5); fs('#10172E', 4); ctx.fillStyle = '#E8423B'; ctx.fillRect(-20, -18, 11, 16); txt('5%', 4, -9, 19, '#FF8F8F', { sw: 0 }); }
  if (o.pct != null) { rrect(-24, -22, 48, 24, 5); fs('#10172E', 4); ctx.fillStyle = '#44D17E'; ctx.fillRect(-20, -18, 40 * o.pct, 16); }
  ctx.restore();
}
function powerBank(x, y, s, T, on) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rrect(-38, -62, 76, 124, 14); fs('#3A8FE0', 6); ctx.fillStyle = 'rgba(255,255,255,.3)'; ctx.fillRect(-26, -50, 10, 92); for (let i = 0; i < 3; i++) { ell(18, -30 + i * 20, 6, 6); ctx.fillStyle = on ? '#9BFFB0' : '#27425F'; ctx.fill(); } ctx.restore(); }
function cable(x0, y0, x1, y1, sag = 60) { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(x0 + (x1 - x0) * 0.2, y0 + sag, x0 + (x1 - x0) * 0.8, y1 + sag, x1, y1); ctx.strokeStyle = OL; ctx.lineWidth = 11; ctx.stroke(); ctx.strokeStyle = '#EDEDED'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
function tears(x, y, T, a = 1) { // 솔 눈물 (머리 위치 x,y = 솔 발 기준)
  if (a <= 0.01) return; for (let i = 0; i < 2; i++) for (const sd of [-1, 1]) { const ph = (T * 1.3 + i * 0.5 + (sd > 0 ? 0.2 : 0)) % 1; ctx.save(); ctx.globalAlpha = a * (1 - ph); iconDrop(x + sd * 26, y + ph * 70, 10, '#9BD4FF'); ctx.restore(); }
}
function elevAt(dx, dy, o) { ctx.save(); ctx.translate(dx, dy); elevBack(o); ctx.restore(); }
function elevDoorsAt(dx, dy, o) { ctx.save(); ctx.translate(dx, dy); elevDoors(o); ctx.restore(); }

// ── 소품 ──
function earShape(s = 1) { // 이어폰 (중심 0,0)
  ctx.save(); ctx.scale(s, s); ctx.lineCap = 'round';
  const cab = () => { ctx.beginPath(); ctx.moveTo(-34, -10); ctx.bezierCurveTo(-34, 56, 34, 56, 34, -10); };
  cab(); ctx.strokeStyle = OL; ctx.lineWidth = 13; ctx.stroke(); cab(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.stroke();
  for (const sx of [-34, 34]) { ell(sx, -22, 15, 20); fs('#FFFFFF', 6); ell(sx + (sx < 0 ? 4 : -4), -26, 5, 7); ctx.fillStyle = '#D9DEE6'; ctx.fill(); }
  ctx.restore();
}
function earProp(a) { ctx.save(); ctx.translate(0, -44); ctx.rotate(0.2); earShape(1.15); ctx.restore(); }
function leafProp(a) { ctx.save(); ctx.translate(0, -50); ctx.rotate(-0.5); ctx.beginPath(); ctx.moveTo(0, 50); ctx.bezierCurveTo(-64, 14, -54, -64, 0, -86); ctx.bezierCurveTo(54, -64, 64, 14, 0, 50); ctx.closePath(); fs('#3FAF58', 6); ctx.strokeStyle = '#2C7F3F'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 50); ctx.lineTo(0, -70); ctx.stroke(); ctx.restore(); }
function phoneProp(o = {}) { return a => { ctx.save(); ctx.translate(0, -50); ctx.rotate(o.rot || 0.25); phoneW(0, 0, 0.62, 0, o.T || 0, o.mode ? { mode: o.mode } : { pct: o.pct == null ? 1 : o.pct }); ctx.restore(); }; }
function bankProp(a) { ctx.save(); ctx.translate(0, -44); ctx.rotate(0.2); powerBank(0, 0, 0.55, 0, true); ctx.restore(); }
function smokeCol(x, y, T, a = 1, h = 760, thick = 1) { // 연기 기둥
  ctx.save(); const r = rng(11);
  for (let i = 0; i < 16; i++) { const ph = (T * 0.38 + i / 16) % 1, px = x + Math.sin(T * 1.3 + i * 1.9) * 28 * ph + ph * ph * 110, py = y - ph * h, rad = (26 + ph * 78) * (0.7 + 0.5 * thick);
    const g = ctx.createRadialGradient(px, py, 0, px, py, rad); const al = a * (1.0 - 0.9 * ph) * (0.45 + 0.55 * thick); g.addColorStop(0, `rgba(238,240,242,${al})`); g.addColorStop(0.7, `rgba(210,214,220,${al * 0.6})`); g.addColorStop(1, 'rgba(210,214,220,0)'); ctx.fillStyle = g; ctx.fillRect(px - rad, py - rad, rad * 2, rad * 2); }
  ctx.restore();
}
function puff(x, y, T, t0, dur = 1.7) { // 신호 연기 뭉치
  const u = (T - t0) / dur; if (u < 0 || u > 1) return; ctx.save(); const py = y - eo3(u) * 520, rad = 60 + u * 110, al = (1 - u * u) * 0.95;
  for (const [dx, dy, k] of [[0, 0, 1], [-46, 30, 0.7], [50, 26, 0.75], [10, -40, 0.65]]) { ell(x + dx * (0.6 + u) + u * 90, py + dy, rad * k, rad * k * 0.86); ctx.fillStyle = `rgba(236,239,242,${al})`; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = `rgba(150,158,170,${al * 0.7})`; ctx.stroke(); }
  ctx.restore();
}
function farHerd(T, a, called) { // 먼 언덕 위 콩이 가족
  if (a <= 0.01) return; ctx.save(); ctx.globalAlpha = a;
  const call = called ? Math.max(0, Math.sin((T - 35.0) * 9)) : 0;
  const H = [[800, 1052, 0.3, 1, 'stand'], [868, 1044, 0.36, -1, 'stand'], [946, 1034, 0.5, -1, 'stand'], [1010, 1050, 0.32, 1, 'stand'], [1056, 1040, 0.38, -1, 'stand']];
  H.forEach(([x, y, s, fl, pose], i) => kongi(x, y, s, T + i * 0.7, { pose, flip: fl, eyes: called ? 'happy' : 'open', mouth: called && (T > 35.0 && T < 37.0) ? 'o' : 'smile', noShadow: true, look: [-0.8 * fl, -0.2], hop: called && i % 2 ? 16 * call : 0, wag: 0.8 }));
  ctx.restore();
}
function htears(x, y, T, a = 1) { if (a <= 0.01) return; for (let i = 0; i < 2; i++) for (const sd of [-1, 1]) { const ph = (T * 1.2 + i * 0.5 + (sd > 0 ? 0.25 : 0)) % 1; ctx.save(); ctx.globalAlpha = a * (1 - ph); iconDrop(x + sd * 40, y + ph * 80, 11, '#9BD4FF'); ctx.restore(); } }
function arcticDoor(T, OX, OY, OW, OH, o = {}) { // 문 밖: 눈보라 + 하얀 곰
  const g = ctx.createLinearGradient(0, OY, 0, OY + OH); g.addColorStop(0, '#DCE6EE'); g.addColorStop(0.55, '#F1F5F9'); g.addColorStop(1, '#FFFFFF'); ctx.fillStyle = g; ctx.fillRect(OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const k = o.k == null ? 1 : o.k, bx = OX + OW * 0.46, by = OY + OH * 0.86, s = (0.95 + 0.6 * eio(clamp((T - 58.5) / 1.4))) * k;
  ctx.save(); ctx.translate(bx, by); ctx.scale(s, s); ctx.globalAlpha = 0.95;
  const C = '#F4F7FA', E = '#B9C7D4'; ctx.lineJoin = 'round';
  ell(0, -120, 190, 110); fs(C, 8, E); for (const lx of [-120, -40, 80, 150]) { rrect(lx - 28, -90, 56, 100, 24); fs(C, 8, E); }
  ell(190, -170, 76, 68); fs(C, 8, E); ell(240, -150, 46, 36); fs(C, 8, E); ell(266, -164, 14, 11); fs('#2B3140', 4);
  ell(172, -230, 20, 20); fs(C, 8, E); ell(214, -226, 18, 18); fs(C, 8, E); ell(206, -178, 8, 10); fs('#2B3140', 3);
  ctx.restore();
  const r = rng(5); ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  for (let i = 0; i < 70; i++) { const ph = (T * 2.2 + r()) % 1, x = OX + OW * 1.1 - ph * (OW * 1.4) + (r() - 0.5) * 120, y = OY + r() * OH + ph * 60, L = 40 + r() * 70; ctx.globalAlpha = 0.35 + 0.5 * r(); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + L, y - L * 0.22); ctx.stroke(); }
  ctx.restore();
}

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '어? [[무슨 소리]]지?', size: 80 }, { t0: 2.6, t1: 5.2, txt: '[[콩이]]야, 방금 들었어?', size: 70 },
  { t0: 5.9, t1: 8.0, txt: '저건… 콩이 [[가족]] 소리?!', size: 66 }, { t0: 8.3, t1: 10.4, txt: '멀리서 [[무리]]가\n부르고 있어요', size: 66 },
  { t0: 10.8, t1: 12.9, txt: '[[신호]]를 보내서 알리자!', size: 64 },
  { t0: 13.3, t1: 15.2, txt: '[[연기]]부터 올려 보자!', size: 70 }, { t0: 15.6, t1: 17.4, txt: '[[불]]을 피우고!', size: 86 },
  { t0: 17.8, t1: 20.2, txt: '초록 잎을 얹으면\n[[연기]]가 짙어요', size: 64 }, { t0: 20.6, t1: 22.3, txt: '한 번, 두 번, [[세 번]]!', size: 66 },
  { t0: 22.7, t1: 24.5, txt: '[[보조배터리]] 연결!', size: 68 }, { t0: 24.9, t1: 27.2, txt: '화면에 [[햇빛]]을 비추면…', size: 62 },
  { t0: 27.6, t1: 29.6, txt: '[[반사광]]은\n아주 멀리 닿아요', size: 64 }, { t0: 30.0, t1: 31.7, txt: '반짝, 반짝, [[반짝]]!', size: 70 },
  { t0: 32.2, t1: 33.8, txt: '어? [[뭔가]] 보인다!', size: 76 }, { t0: 34.2, t1: 36.4, txt: '저 멀리서 무리가\n[[대답]]해요', size: 64 },
  { t0: 36.8, t1: 38.6, txt: '[[콩이]]야, 가족이야!', size: 70 }, { t0: 39.0, t1: 40.8, txt: '이제 가족 곁으로 [[가렴]]', size: 60 },
  { t0: 41.4, t1: 43.6, txt: '이건 [[선물]]이야!', size: 80 }, { t0: 43.9, t1: 46.2, txt: '심심할 땐\n[[물고 놀아]]!', size: 70 },
  { t0: 46.6, t1: 48.4, txt: '[[안녕]], 콩이야…', size: 80 }, { t0: 48.8, t1: 50.3, txt: '[[잘 가]]!', size: 96 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.9, t1: 2.0, txt: '뿌우…', x: 900, y: 880, size: 80, fill: '#FFD08A', rot: 0.05 }, { t0: 2.9, t1: 4.0, txt: '뿌우…', x: 900, y: 860, size: 76, fill: '#FFD08A', rot: -0.05 },
  { t0: 6.1, t1: 7.2, txt: '뿌우!!', x: 820, y: 940, size: 100, fill: '#FFE45E', rot: -0.06, shake: 6 }, { t0: 8.9, t1: 10.1, txt: '뿌우~', x: 900, y: 840, size: 84, fill: '#FFD08A', rot: 0.05 },
  { t0: 17.0, t1: 17.9, txt: '화륵!', x: 700, y: 1130, size: 96, fill: '#FFB347', rot: 0.05, shake: 5 },
  { t0: 20.6, t1: 21.4, txt: '퐁!', x: 560, y: 920, size: 84, fill: '#FFFFFF', rot: -0.05, shake: 4 }, { t0: 21.2, t1: 22.0, txt: '퐁!', x: 640, y: 780, size: 84, fill: '#FFFFFF', rot: 0.05, shake: 4 }, { t0: 21.8, t1: 22.4, txt: '퐁!', x: 720, y: 660, size: 84, fill: '#FFFFFF', rot: -0.05, shake: 4 },
  { t0: 23.2, t1: 24.1, txt: '삑!', x: 150, y: 960, size: 90, fill: '#9BFFB0', rot: -0.06, shake: 4 },
  { t0: 30.05, t1: 30.55, txt: '번쩍!', x: 300, y: 960, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 6 }, { t0: 30.55, t1: 31.05, txt: '번쩍!', x: 300, y: 960, size: 90, fill: '#FFFFFF', rot: 0.05, shake: 6 }, { t0: 31.05, t1: 31.7, txt: '번쩍!', x: 300, y: 960, size: 100, fill: '#FFF08A', rot: -0.05, shake: 6 },
  { t0: 34.9, t1: 35.6, txt: '뿌우!', x: 880, y: 880, size: 80, fill: '#FFE45E', rot: 0.05 }, { t0: 35.6, t1: 36.3, txt: '뿌우!', x: 900, y: 860, size: 84, fill: '#FFE45E', rot: -0.05 }, { t0: 36.3, t1: 37.2, txt: '뿌우!', x: 880, y: 840, size: 92, fill: '#FFE45E', rot: 0.05 },
  { t0: 47.2, t1: 48.6, txt: '뿌우…', x: 900, y: 1100, size: 76, fill: '#FFD08A', rot: 0.05 },
  { t0: 49.25, t1: 50.4, txt: '띵!', x: 900, y: 700, size: 110, fill: '#FFE45E', rot: -0.04, shake: 4 },
  { t0: 58.25, t1: 59.3, txt: '띵!', x: 540, y: 300, size: 120, fill: '#FFE45E', rot: -0.04, shake: 5 }, { t0: 58.9, t1: 60, txt: '휘이잉~', x: 540, y: 600, size: 96, fill: '#FFFFFF', rot: 0.04 },
];

const EDX = -330, EDY = 90, SKY = [{ s: 'valley' }];
// ── A (0–5.4): 아침 · 먼 소리 ──
defScene('A', 0, 5.4, (T, t) => {
  stageJ('pond', T, 300 + 15 * t, { sunX: 780, sunY: 640 });
  const hear = T > 1.4, hx = 400;
  haruAt(T, hx, 1440, { eyes: hear ? 'normal' : 'happy', mouth: hear ? 'flat' : 'smile', open: 0.8, look: hear ? [0.9, -0.2] : [0.2, 0], armL: [-8, -8], armR: T < 0.9 ? [150, 170] : [8, 8], antWave: T < 1.4 ? 0.8 : 0.3, tilt: hear ? 4 : 0 });
  kongiAt(760, 1442, 0.95, T, { pose: 'stand', eyes: hear ? 'wide' : 'happy', mouth: hear ? 'o' : (T < 1.2 ? 'chew' : 'smile'), look: [0.9, -0.3], flip: 1, tilt: hear ? -0.12 : 0, wag: hear ? 0.1 : 0.7 });
  jFore('pond', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 2.6, 3.9, 0.9, '?');
});
// ── B (5.4–13): 콩이 가족 소리! ──
defScene('B', 5.4, 13.0, (T, t) => {
  stageJ('valley', T, 300, { sunX: 700, sunY: 600 });
  const run = seg(T, 5.7, 6.5), kx = lerp(760, 860, eio(run)), hx = 380, shock = T >= 5.9;
  haruAt(T, hx, 1440, { eyes: shock ? 'wide' : 'normal', mouth: shock ? 'o' : 'flat', open: 0.8, look: [0.9, -0.2], armL: [-8, -8], armR: T > 10.8 ? [70, 100] : [8, 8], antWave: 0.6, antStiff: T < 6.6 && shock ? 1 : 0 });
  kongiAt(kx, 1442, 0.95, T, { pose: run > 0 && run < 1 ? 'walk' : 'stand', eyes: 'wide', mouth: T > 6.3 && T < 10.6 ? 'cry' : 'o', look: [0.9, -0.3], flip: 1, hop: T > 7 ? 18 : 0, speed: 10, wag: 0.9 });
  steamPuffs(990, 1040, T, 5, 140, 80, 0.4, 7);
  jFore('valley', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 5.9, 7.2, 1.0, '!?');
});
// ── C (13–22.4): 연기 신호 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stageJ('valley', T, 300, { sunX: 700, sunY: 600 });
  const lvl = T < 15.6 ? 0 : (T < 17.0 ? 0.0 : lerp(0.35, 1, eio(seg(T, 17.0, 17.8)))), hx = 360, fx = 640;
  if (T >= 15.6) drawLogs(fx, 1446, 1.2);
  if (T >= 17.0) drawCampfire(fx, 1446, 1.2, T, lvl);
  const col = T < 17.8 ? 0.35 : 1, cut = T >= 20.4 ? 1 - seg(T, 20.4, 20.8) : 1;
  if (T >= 17.4) smokeCol(fx + 10, 1330, T, 0.9 * cut, 720, T < 18.2 ? 0.2 : 1);
  for (const p of [20.6, 21.2, 21.8]) puff(fx + 10, 1290, T, p, 1.9);
  const lay = T >= 18.2, beat = [20.6, 21.2, 21.8].some(p => T > p - 0.15 && T < p + 0.2);
  haruAt(T, hx, 1440, { eyes: T >= 20.5 ? 'determined' : 'happy', mouth: T >= 20.5 ? 'smirk' : 'smile', open: 0.8, look: [0.8, 0.3], armL: [-8, -8], armR: lay ? [beat ? 50 : 20, beat ? 90 : 60] : [8, 8], holdR: lay ? leafProp : undefined, antWave: 0.5 });
  kongiAt(930, 1442, 0.95, T, { pose: 'sit', eyes: 'open', mouth: 'o', look: [-0.2, -0.3], flip: -1, wag: 0.5 });
  jFore('valley', T, 300); camEnd(); vignette();
  if (T >= 17.0 && T < 17.8) sparkleBurst(fx, 1240, T, 17.1, 8);
});
// ── D (22.4–31.8): 빛 신호 ──
defScene('D', 22.4, 31.8, (T, t) => {
  stageJ('valley', T, 300, { sunX: 760, sunY: 560 });
  const hx = 400, charged = T >= 24.4, flash = [30.05, 30.55, 31.05].some(p => T > p && T < p + 0.3);
  const fl = [30.05, 30.55, 31.05].find(p => T > p && T < p + 0.3);
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, look: [0.9, -0.2], armL: [-8, -8], armR: [60, 90], antWave: 0.4 };
  if (T < 24.6) Object.assign(o, { eyes: 'determined', holdR: bankProp });
  else if (T < 30.0) Object.assign(o, { holdR: phoneProp({ pct: 1, T }), armR: [lerp(60, 120, eio(seg(T, 24.8, 25.6))), lerp(90, 120, eio(seg(T, 24.8, 25.6)))] });
  else Object.assign(o, { eyes: 'closed', mouth: 'smile', holdR: phoneProp({ pct: 1, T }), armR: [120, 120] });
  haruAt(T, hx, 1440, o);
  kongiAt(700, 1442, 0.95, T, { pose: 'sit', eyes: 'open', mouth: 'smile', look: [0.9, -0.3], flip: 1, wag: 0.6 });
  if (fl != null) { const u = (T - fl) / 0.3; ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.globalAlpha = Math.sin(u * Math.PI); const g = ctx.createRadialGradient(560, 1020, 10, 560, 1020, 220); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(1, 'rgba(255,255,255,0)'); ctx.fillStyle = g; ctx.fillRect(300, 780, 520, 480); ctx.beginPath(); ctx.moveTo(570, 1010); ctx.lineTo(1100, 940); ctx.lineTo(1100, 1040); ctx.closePath(); ctx.fillStyle = 'rgba(255,252,220,.75)'; ctx.fill(); ctx.restore(); jSparkle(560, 1000, 3, 0, 2.2); }
  jFore('valley', T, 300); camEnd(); vignette();
  inset(560, 705, 860, 400, T, 22.7, 24.9, (w, h) => {
    ctx.fillStyle = '#EAF6FF'; ctx.fillRect(0, 0, w, h);
    const pc = eio(seg(T, 23.3, 24.4)); phoneW(w * 0.28, h * 0.55, 1.5, 0.1, T, { pct: lerp(0.05, 1, pc) }); powerBank(w * 0.72, h * 0.55, 1.4, T, true); cable(w * 0.38, h * 0.62, w * 0.64, h * 0.62, 50);
    txt('5%  →  100%', w / 2, 56, 46, '#2F7FC0', { stroke: null });
    if (T > 24.45) { ctx.save(); const k = eoBack(seg(T, 24.45, 24.8)); checkMark(w - 80, h - 80, 0.9 * k); ctx.restore(); }
  }, '#EAF6FF');
  inset(560, 705, 860, 400, T, 25.0, 30.0, (w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#BFE6FF'); g.addColorStop(1, '#E8F6FF'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    sunDisc(110, 110, T); ctx.beginPath(); ctx.moveTo(w * 0.52, h); ctx.quadraticCurveTo(w * 0.78, h * 0.52, w, h * 0.6); ctx.lineTo(w, h); ctx.closePath(); fs('#8CC58A', 6);
    for (const [dx, dy, s] of [[0.84, 0.6, 0.18], [0.92, 0.58, 0.14]]) kongi(w * dx, h * dy, s, T, { pose: 'stand', noShadow: true, flip: -1, mouth: 'smile' });
    phoneW(w * 0.2, h * 0.7, 1.0, -0.5, T, { pct: 1 });
    const u = clamp(seg(T, 26.5, 28.5)); ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.strokeStyle = 'rgba(255,248,170,.95)'; ctx.lineWidth = 12; ctx.setLineDash([22, 14]); ctx.lineDashOffset = -T * 120; ctx.beginPath(); ctx.moveTo(110, 110); ctx.lineTo(w * 0.2, h * 0.7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(w * 0.2 + 20, h * 0.7 - 30); ctx.lineTo(lerp(w * 0.2, w * 0.82, eio(u)), lerp(h * 0.7, h * 0.5, eio(u))); ctx.stroke(); ctx.restore();
    txt('반사광은 멀리까지!', w / 2, 52, 42, '#2F7FC0', { stroke: null });
  }, '#BFE6FF');
});
// ── E (31.8–40.8): 무리가 대답한다 ──
defScene('E', 31.8, 40.8, (T, t) => {
  stageJ('valley', T, 300, { sunX: 760, sunY: 560 });
  const a = eio(seg(T, 32.4, 33.2)), hx = 380, called = T > 34.9;
  farHerd(T, a, true);
  haruAt(T, hx, 1440, { eyes: T < 34.2 ? 'wide' : 'sparkle', mouth: T < 34.2 ? 'o' : 'big', open: 0.9, look: [0.9, -0.2], armL: T > 36.6 ? [-150, -160] : [-8, -8], armR: T > 36.6 ? [150, 160] : [8, 8], antWave: 0.9, antStiff: T < 33.0 ? 1 : 0 });
  kongiAt(700, 1442, 0.95, T, { pose: 'stand', eyes: T < 34.2 ? 'wide' : 'happy', mouth: called ? 'cry' : 'o', look: [0.9, -0.3], flip: 1, hop: T > 36.6 ? 30 : (called ? 14 : 0), wag: 0.9 });
  jFore('valley', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 32.3, 33.6, 1.0, '!');
  if (T >= 36.6 && T < 37.5) sparkleBurst(380, 1050, T, 36.7, 8);
});
// ── F (40.8–50.5): 선물 · 이별 · 엘리베이터 ──
defScene('F', 40.8, 50.5, (T, t) => {
  stageJ('valley', T, 300, { sunX: 760, sunY: 640 });
  const ea = eio(seg(T, 46.3, 47.0)), open = eio(seg(T, 49.2, 49.9));
  if (ea > 0.01) { ctx.save(); ctx.globalAlpha = ea; elevAt(EDX, EDY, { T, open, ind: true }); elevDoorsAt(EDX, EDY, { open }); ctx.restore(); if (T > 46.3 && T < 47.2) sparkleBurst(210, 1180, T, 46.35, 10); }
  const gave = T >= 43.9, hx = 700, leave = seg(T, 47.0, 50.0), kx = T < 44.2 ? 900 : lerp(900, 1300, eio(leave));
  const kwalk = T >= 47.0 && T < 50.0;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, -0.1], armL: [-8, -8], armR: [8, 8], antWave: 0.6 };
  if (T < 41.4) Object.assign(o, { eyes: 'normal', mouth: 'smile' });
  else if (T < 43.9) Object.assign(o, { eyes: 'happy', mouth: 'big', holdR: earProp, armR: [60, 100] });
  else if (T < 46.6) Object.assign(o, { eyes: 'happy', mouth: 'big', armR: [20, 40] });
  else if (T < 48.8) Object.assign(o, { eyes: 'closed', mouth: 'smile', armR: [lerp(10, 120, eio(seg(T, 46.8, 47.4))), lerp(20, 165, eio(seg(T, 46.8, 47.4)))], look: [0.9, -0.2] });
  else Object.assign(o, { eyes: 'closed', mouth: 'big', armR: [150 + Math.sin(T * 9) * 12, 165] });
  haruAt(T, hx, 1440, o);
  const kpose = kwalk ? 'walk' : 'stand';
  kongiAt(kx, 1442, 0.95, T, { pose: kpose, eyes: T < 44.2 ? 'sad' : 'happy', mouth: T < 44.2 ? 'smile' : 'smile', look: [-0.9, -0.1], flip: kwalk ? 1 : -1, speed: 8, wag: 0.7, tilt: T > 44.3 && T < 46 ? 0.1 : 0 });
  if (T >= 44.2 && kx < 1150) { ctx.save(); const sx = kx, fl = kwalk ? 1 : -1; ctx.translate(sx + fl * 74 * 0.95, 1442 - 150 * 0.95); ctx.scale(0.95, 0.95); earShape(0.9); ctx.restore(); }
  jFore('valley', T, 300); camEnd(); vignette();
  if (T >= 46.6) htears(hx, 1440 - 300, T, eoBack(seg(T, 46.6, 47.2)));
  if (T >= 44.2 && T < 45.2) sparkleBurst(kx, 1250, T, 44.3, 8);
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageJ('valley', T, 300, { sunX: 760, sunY: 640 });
  elevAt(EDX, EDY, { T, open: 1, ind: true }); elevDoorsAt(EDX, EDY, { open: 1 });
  haruAt(T, 700, 1440, { eyes: 'closed', mouth: 'big', open: 0.8, armL: [-8, -8], armR: [150 + Math.sin(T * 9) * 12, 165], antWave: 0.6, look: [0.9, -0.2] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 엘리베이터 안 → 띵 → 북극 ──
const DING = 58.25;
defScene('K', 55.5, 60, (T, t) => {
  const st1 = (T > 58.7 && T < 59.0) ? 1 : 0, st2 = (T > 59.3 && T < 59.6) ? 1 : 0, shk = (st1 + st2) * 7 + (T > DING ? 1.2 : 0);
  const sh = shakeXY(T, shk * 0.5), open = eio(seg(T, DING + 0.1, DING + 0.9));
  ctx.save(); ctx.translate(sh[0], sh[1]);
  const wg = ctx.createLinearGradient(0, 0, W, 0); wg.addColorStop(0, '#7D8795'); wg.addColorStop(0.5, '#B3BCC8'); wg.addColorStop(1, '#7D8795'); ctx.fillStyle = wg; ctx.fillRect(-20, -20, W + 40, H + 40);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (const x of [90, 990]) ctx.fillRect(x - 6, 0, 12, H); ctx.fillStyle = 'rgba(40,50,70,.14)'; ctx.fillRect(0, 0, 150, H); ctx.fillRect(930, 0, 150, H);
  const lg = ctx.createRadialGradient(540, 40, 20, 540, 40, 620); lg.addColorStop(0, 'rgba(255,248,214,.75)'); lg.addColorStop(1, 'rgba(255,248,214,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, 800);
  rrect(340, 150, 400, 96, 18); fs('#17151A', 7);
  const ding = T > DING; ctx.save(); ctx.shadowColor = '#FF8A2B'; ctx.shadowBlur = 26; txt(ding ? '북극' : '쥬라기', 540, 200, 56, '#FF9A3D', { stroke: null }); ctx.shadowBlur = 0; ctx.restore();
  const OX = 190, OY = 330, OW = 700, OH = 1010;
  ctx.fillStyle = '#2A2830'; ctx.fillRect(OX, OY, OW, OH);
  if (open > 0.001) arcticDoor(T, OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const pan = (x0) => { rrect(x0, OY, OW / 2, OH, 0); const g = ctx.createLinearGradient(x0, 0, x0 + OW / 2, 0); g.addColorStop(0, '#CBD4DE'); g.addColorStop(0.5, '#E6EBF1'); g.addColorStop(1, '#BFC9D5'); fs(g, 7); ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(x0 + 70, OY + 20, 26, OH - 40); ctx.fillRect(x0 + 160, OY + 20, 8, OH - 40); };
  pan(OX - open * OW / 2); pan(OX + OW / 2 + open * OW / 2); ctx.restore();
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 9; ctx.strokeRect(OX, OY, OW, OH);
  rrect(-10, 1010, 160, 20, 10); fs('#D5DAE2', 5); rrect(930, 1010, 160, 20, 10); fs('#D5DAE2', 5);
  const fg = ctx.createLinearGradient(0, 1340, 0, H); fg.addColorStop(0, '#9AA4B2'); fg.addColorStop(1, '#5B6371'); ctx.fillStyle = fg; ctx.fillRect(-20, 1340, W + 40, H - 1340);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-20, 1340, W + 40, 10); ctx.strokeStyle = 'rgba(40,46,60,.25)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 230, 1350); ctx.lineTo(540 + (i - 2.5) * 520, H); ctx.stroke(); }
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), see = T > DING + 0.1;
  groundShadow(540, 1376, 130, 0.3);
  jh(540, 1370, 1.2, { t: T, eyes: see ? 'wide' : (salute ? 'determined' : 'happy'), mouth: see ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: see ? [0, -0.1] : [0, 0.1], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.9 : 0, antWave: see ? 0 : 0.5 });
  ctx.restore();
  vignette(0.8);
  if (see) exclaim(540, 760, T, 58.5, 59.6, 1.0, '!!');
  drawNext(t, 3.3);
});
