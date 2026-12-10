'use strict';
// ───────── 쥬라기 DAY 6 (통산 18일째) · 빗속에 떨어진 알 ─────────
const EX = 300, EG = 1448, ES = 1.05, EY = EG - 98;                      // 알 위치(x), 지면 y
const rainA = T => 1 - seg(T, 44.0, 47.2);        // 비의 세기
function wipePack() { ctx.save(); ctx.translate(2, -26); ctx.rotate(0.35); rrect(-26, -44, 52, 80, 8); fs('#EAF6FF', 5); ctx.fillStyle = '#4FA8E8'; ctx.fillRect(-26, -20, 52, 22); ell(0, -9, 10, 7); ctx.fillStyle = '#fff'; ctx.fill(); rrect(-26, -44, 52, 80, 8); fs(null, 5); ctx.restore(); }
function noTouch(x, y, T, t0, t1, s = 1) {
  const k = eoBack(seg(T, t0, t0 + 0.3)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k * s, k * s);
  ell(0, 0, 92, 92); fs('rgba(255,255,255,.96)', 8);
  ctx.save(); ell(0, 0, 80, 80); ctx.clip(); // 손바닥
  rrect(-28, -6, 56, 50, 16); fs('#F4C9A0', 5); for (let i = 0; i < 4; i++) { rrect(-28 + i * 15, -50 + (i === 1 || i === 2 ? -8 : 0), 14, 54, 7); fs('#F4C9A0', 5); } ctx.save(); ctx.translate(-34, 14); ctx.rotate(-0.8); rrect(-8, -26, 16, 40, 8); fs('#F4C9A0', 5); ctx.restore(); ctx.restore();
  ell(0, 0, 80, 80); ctx.strokeStyle = '#E8423B'; ctx.lineWidth = 15; ctx.stroke(); ctx.beginPath(); ctx.moveTo(-56, -56); ctx.lineTo(56, 56); ctx.stroke();
  ctx.restore();
}
// 우비 덮개(옆모습) — 막대 → 우비 → 돌 순서로 완성
function leanTo(T, t0, t1, t2, a) {
  const k1 = eoBack(seg(T, t0, t0 + 0.55)), k2 = eio(seg(T, t1, t1 + 1.2)), k3 = eoBack(seg(T, t2, t2 + 0.4));
  const Ax = EX - 110, Ay = EG - 290, Bx = EX + 215, By = EG - 38;
  ctx.save(); ctx.lineCap = 'round';
  if (k1 > 0) for (const [sx, top] of [[EX - 92, Ay + 10], [EX + 150, EG - 84]]) { const yy = lerp(EG, top, k1); ctx.beginPath(); ctx.moveTo(sx, EG); ctx.lineTo(sx, yy); ctx.strokeStyle = OL; ctx.lineWidth = 17; ctx.stroke(); ctx.strokeStyle = '#A57B4E'; ctx.lineWidth = 9; ctx.stroke(); }
  if (k2 > 0) {
    const sx = lerp(Ax - 80, 0, 1 - k2), sy = lerp(-160, 0, 1 - k2); ctx.save(); ctx.translate(sx, sy); ctx.globalAlpha = Math.min(1, k2 * 1.6);
    ctx.beginPath(); ctx.moveTo(Ax - 26, Ay - 4); ctx.lineTo(Bx + 20, By - 14); ctx.lineTo(Bx + 34, EG + 6); for (let i = 1; i <= 9; i++) ctx.lineTo(lerp(Bx + 34, Ax - 40, i / 9), EG + 6 + (i % 2 ? 12 : -4) + Math.sin(T * 4 + i) * 2); ctx.closePath();
    fs(`rgba(255,224,70,${0.58 * (a == null ? 1 : a)})`, 7); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(Ax + 20, Ay + 36); ctx.lineTo(Bx - 70, By - 14); ctx.stroke(); ctx.restore();
  }
  if (k3 > 0) for (const [sx, sy] of [[EX + 196, EG - 22], [EX - 112, EG - 22]]) { ctx.save(); ctx.translate(sx, sy - (1 - k3) * 90); stoneP(0, 0, 54, 36, sx % 7 + 1, 1); ctx.restore(); }
  ctx.restore();
}
function eggDrops(T) { drips(EX + 212, EG - 28, EG + 20, T, 3, 8); }
function coldMarks(x, y, T, a = 1) { ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const u = (T * 1.4 + i / 3) % 1; snowflake(x + (i - 1) * 90 + Math.sin(T * 9 + i) * 8, y - u * 80, 15 + i * 2, '#9FD8FF', 4); } ctx.restore(); }
function hatchBurst(x, y, T, t0) { const u = T - t0; if (u < 0 || u > 1.0) return; ctx.save(); const r = rng(11); for (let i = 0; i < 14; i++) { const a = -Math.PI * (0.1 + 0.8 * r()), d = (120 + r() * 220) * eo3(u), yy = y + Math.sin(a) * d + 300 * u * u, xx = x + Math.cos(a) * d; ctx.save(); ctx.translate(xx, yy); ctx.rotate(u * 6 * (r() - 0.5) * 3); ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.moveTo(0, -12); ctx.lineTo(11, 8); ctx.lineTo(-10, 10); ctx.closePath(); fs('#FBF4DA', 4); ctx.restore(); } ctx.restore(); }
function hearts(x, y, T, t0, t1, n = 4) { if (T < t0 || T > t1) return; for (let i = 0; i < n; i++) { const u = ((T - t0) * 0.9 + i / n) % 1; ctx.save(); ctx.globalAlpha = Math.sin(u * Math.PI); ctx.translate(x + Math.sin(u * 5 + i * 2) * 40 + (i - n / 2) * 34, y - u * 190); const s = 0.9 + (i % 2) * 0.4; ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 10); ctx.bezierCurveTo(-26, -8, -12, -30, 0, -14); ctx.bezierCurveTo(12, -30, 26, -8, 0, 10); fs('#FF6F8E', 5); ctx.restore(); } }
function rbow(T, t0) { const k = seg(T, t0, t0 + 1.2); if (k <= 0) return; ctx.save(); ctx.globalAlpha = 0.55 * k; ctx.lineWidth = 26; const cols = ['#FF6B6B', '#FFB46B', '#FFE46B', '#7FD67F', '#6BB8FF', '#8F7BFF']; cols.forEach((c, i) => { ctx.strokeStyle = c; ctx.beginPath(); ctx.arc(540, 1200, 560 - i * 24, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke(); }); ctx.restore(); }

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[비]]가 이렇게 쏟아지다니!', size: 70 }, { t0: 2.45, t1: 3.6, txt: '으으, [[너무 추워]]!', size: 82 },
  { t0: 3.85, t1: 6.55, txt: '젖은 몸은 [[체온]]을 빨리 잃어요', size: 60 }, { t0: 6.8, t1: 8.75, txt: '일단 [[옷부터]] 짜자!', size: 80 },
  { t0: 9.0, t1: 10.9, txt: '[[물기]]도 닦아야지…', size: 78 }, { t0: 11.3, t1: 13.0, txt: '어? 저게 [[뭐야]]?!', size: 86 },
  { t0: 13.3, t1: 15.2, txt: '[[알]]이다! 엄청 커!', size: 82 }, { t0: 15.4, t1: 17.0, txt: '[[비]]를 맞고 있어…', size: 80 },
  { t0: 17.9, t1: 19.8, txt: '점점 [[차가워지는데]]…', size: 72 }, { t0: 20.1, t1: 22.0, txt: '[[만지면]] 안 되는데…', size: 80 },
  { t0: 22.3, t1: 25.1, txt: '야생동물의 알과 새끼는 [[만지지]] 않아요', size: 50 }, { t0: 25.4, t1: 27.4, txt: '그럼 [[비만]] 막아 줄까?', size: 76 },
  { t0: 28.6, t1: 30.6, txt: '[[우비]]로 덮개를 만들자!', size: 70 }, { t0: 31.0, t1: 33.0, txt: '[[막대]]로 받치고…', size: 82 },
  { t0: 33.5, t1: 35.5, txt: '[[돌]]로 눌러 놓고!', size: 84 }, { t0: 36.0, t1: 37.9, txt: '[[내 우비]]인데…', size: 88 },
  { t0: 38.5, t1: 40.3, txt: '추워… [[기다려]] 보자.', size: 76 }, { t0: 41.3, t1: 42.9, txt: '어? 알이 [[깨져]]!', size: 86 },
  { t0: 43.4, t1: 45.0, txt: '이게 무슨 [[소리]]지?', size: 82 }, { t0: 45.6, t1: 47.3, txt: '[[엄마]]?! 나 아니야!', size: 78 },
  { t0: 47.7, t1: 50.2, txt: '콩처럼 동글동글… [[콩이]]!', size: 66 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.6, t1: 1.8, txt: '쏴아아!', x: 830, y: 830, size: 92, fill: '#CFE6FF', rot: 0.05, shake: 3 },
  { t0: 2.4, t1: 3.3, txt: '번쩍!', x: 230, y: 760, size: 100, fill: '#FFF3A8', rot: -0.05, shake: 5 },
  { t0: 3.0, t1: 3.9, txt: '우르릉…', x: 850, y: 1000, size: 66, fill: '#D8CCFF', rot: 0.05 },
  { t0: 4.2, t1: 6.2, txt: '덜덜덜', x: 840, y: 1160, size: 74, fill: '#CFE6FF', rot: 0.05, shake: 3 },
  { t0: 7.1, t1: 8.5, txt: '꾸욱!', x: 830, y: 1100, size: 84, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 7.6, t1: 8.8, txt: '주르륵', x: 250, y: 1310, size: 66, fill: '#CFE6FF', rot: -0.04 },
  { t0: 9.4, t1: 10.7, txt: '쓱쓱', x: 820, y: 880, size: 76, fill: '#E9F6FF', rot: 0.05 },
  { t0: 11.4, t1: 12.8, txt: '데구르르~', x: 270, y: 1060, size: 78, fill: '#FFF3C2', rot: -0.05 },
  { t0: 13.35, t1: 14.2, txt: '쿵!', x: 330, y: 1250, size: 100, fill: '#FF9A8A', rot: 0.04, shake: 7 },
  { t0: 17.5, t1: 19.5, txt: '벌벌…', x: 240, y: 1130, size: 66, fill: '#BFE3FF', rot: -0.04, shake: 2 },
  { t0: 25.5, t1: 26.5, txt: '번쩍!', x: 800, y: 960, size: 84, fill: '#FFE08A', rot: 0.05, shake: 4 },
  { t0: 31.2, t1: 32.3, txt: '콱!', x: 520, y: 1320, size: 90, fill: '#FFE45E', rot: -0.04, shake: 6 },
  { t0: 33.0, t1: 34.1, txt: '펄럭', x: 560, y: 1000, size: 78, fill: '#FFF2A0', rot: 0.05 },
  { t0: 34.7, t1: 35.8, txt: '꾸욱', x: 560, y: 1340, size: 78, fill: '#FFFFFF', rot: -0.04, shake: 4 },
  { t0: 38.6, t1: 40.4, txt: '똑, 똑…', x: 900, y: 1330, size: 64, fill: '#CFE6FF', rot: 0.04 },
  { t0: 41.4, t1: 42.8, txt: '쩍!', x: 160, y: 1080, size: 100, fill: '#FFF3C2', rot: -0.06, shake: 7 },
  { t0: 43.2, t1: 44.4, txt: '뿅!', x: 760, y: 1000, size: 110, fill: '#FFE45E', rot: 0.05, shake: 6 },
  { t0: 44.0, t1: 45.2, txt: '삐약!', x: 180, y: 1020, size: 92, fill: '#FFF3C2', rot: -0.06, shake: 4 },
  { t0: 47.8, t1: 49.8, txt: '졸졸졸', x: 260, y: 1180, size: 70, fill: '#FFE9A8', rot: -0.04 },
  { t0: 57.4, t1: 58.6, txt: '삐약♪', x: 330, y: 1130, size: 90, fill: '#FFF3C2', rot: -0.05, shake: 3 },
];

// 장면에서 공통으로 쓰는 하루의 "젖음" 표현
function wetDrips(x, feet, T, a = 1) { ctx.save(); ctx.globalAlpha = a; drips(x - 70, feet - 300, feet - 140, T, 2, 21); drips(x + 80, feet - 330, feet - 150, T, 2, 24); ctx.restore(); }
function stage18(kind, T, camX = 300, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage(kind, T, camX); }
function weather(T, tint = 0.4, dens = 1.4) { camEnd(); const a = rainA(T); if (a > 0.01) { rainTint(tint * a); rainFull(T, a, 0.2, dens); } }

// ── A (0–3.6): 폭우 ──
defScene('A', 0, 3.6, (T, t) => {
  stage18('mud', T);
  const flash = T >= 2.4;
  HR(T, 540, 1440, { eyes: flash ? 'wide' : 'tired', mouth: flash ? 'o' : 'chatter', open: 0.7, armL: [-45, 40], armR: [45, -40], shiver: 0.9, antDroop: flash ? 0 : 1, antStiff: flash ? 1 : 0, sweat: 0, look: [0.4, -0.3], tilt: 0 });
  wetDrips(540, 1440, T); jFore('mud', T, 300); weather(T, 0.45); lightning(T, 2.35, 0.85); vignette();
  exclaim(540, 780, T, 2.5, 3.5, 1.0, '!!');
});

// ── B (3.6–11): 젖은 몸 → 옷 짜기 → 물기 닦기 ──
defScene('B', 3.6, 11, (T, t) => {
  stage18('mud', T);
  const wring = T >= 6.8 && T < 9.0, wipe = T >= 9.0, w = Math.sin(T * 10);
  const o = wring ? { eyes: 'squint', mouth: 'chatter', open: 0.6, armL: [-28 + 6 * w, 70], armR: [28 - 6 * w, -70], shiver: 0.5, look: [0, 0.5], tilt: 3 * w }
    : (wipe ? { eyes: T >= 10.1 ? 'happy' : 'squint', mouth: T >= 10.1 ? 'smile' : 'chatter', open: 0.6, armL: [-45, 40], armR: [135 + 12 * Math.sin(T * 9), 165], holdR: () => wipePack(), shiver: T >= 10.1 ? 0.1 : 0.4, look: [0.3, 0], cheeks: T >= 10.1 ? 0.4 : 0 }
      : { eyes: 'tired', mouth: 'chatter', open: 0.7, armL: [-45, 40], armR: [45, -40], shiver: 0.9, antDroop: 1, look: [0.4, 0.2] });
  HR(T, 540, 1440, o);
  if (wring) { ctx.save(); ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const u = (T * 2.2 + i * 0.37) % 1, xx = 540 + (i - 3) * 22; ctx.strokeStyle = `rgba(150,205,255,${0.85 * (1 - u * 0.4)})`; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(xx, 1160 + u * 20); ctx.lineTo(xx + (i - 3) * 1.5, 1160 + 80 + u * 220); ctx.stroke(); } ell(540, 1446, 110 * Math.min(1, (T - 6.8) / 1.0), 22); ctx.fillStyle = 'rgba(120,190,255,.45)'; ctx.fill(); ctx.restore(); }
  else if (!wipe) wetDrips(540, 1440, T);
  if (T >= 9.4 && T < 10.9) for (const [px, py, ph] of [[690, 940, 0], [420, 1080, 1.4]]) { ctx.save(); ctx.globalAlpha = seg(T, 9.4, 9.8) * (1 - seg(T, 10.5, 10.9)); jSparkle(px, py, T, ph, 1.5); ctx.restore(); }
  jFore('mud', T, 300); weather(T, 0.42); vignette();
  pin('젖은 몸 = 체온 손실', '마른 상태가 가장 따뜻해요', 820, 700, 600, 1000, T, 3.9, 6.55);
  pin('옷은 짜서 말리기', '물 먹은 옷이 체온을 빼앗아요', 800, 700, 560, 1200, T, 7.0, 8.9);
  pin('물기도 닦기', '피부에 남은 물이 열을 뺏어요', 800, 700, 640, 960, T, 9.2, 10.95);
});

// ── C (11–19.9): 알이 굴러온다 → 비를 맞는 알 ──
function eggPath(T) { // 알의 중심 (x, y, rot)
  if (T < 11.0) return [-160, 1000, 0];
  if (T < 13.3) { const u = (T - 11.0) / 2.3, x = lerp(-160, EX, eio(u * 0.9 + 0.1 * u)), y = lerp(1000, EY, Math.pow(u, 1.6)) - Math.abs(Math.sin(u * 17)) * 38 * (1 - u); return [x, y, (x + 160) / 62]; }
  const w = 0.1 * Math.exp(-(T - 13.3) * 1.2) * Math.sin((T - 13.3) * 18); return [EX, EY, w];
}
defScene('C', 11, 19.9, (T, t) => {
  stage18('mud', T, 300, T >= 13.3 && T < 13.8 ? 4 : 0.05);
  const [ex, ey, er] = eggPath(T), cold = T >= 17.9;
  if (T >= 13.3) groundShadow(EX, EG + 6, 120, 0.3); else groundShadow(ex, EG + 6, 100, 0.15);
  egg(ex, ey, ES, T, { rot: er, cold: cold ? 1 : 0, wob: cold ? 0.05 : 0, wf: 26 });
  const hx = T < 13.4 ? 780 : lerp(780, 650, eio(seg(T, 13.5, 15.0)));
  const o = T < 13.3 ? { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-45, 40], armR: [45, -40], antStiff: 1, look: [-0.9, 0.2], shiver: 0.4, sweat: 1 }
    : (T < 15.4 ? { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [45, -40], look: [-0.9, 0.3], antStiff: 1, shiver: 0.3 }
      : (T < 17.9 ? { eyes: 'wide', mouth: 'o', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [-0.9, 0.5], antDroop: 1, shiver: 0.7 }
        : { eyes: 'tired', mouth: 'frown', open: 0.6, armL: [-45, 40], armR: [45, -40], look: [-0.9, 0.5], antDroop: 1, shiver: 0.8, sweat: 1 }));
  if (T >= 13.5 && T < 15.0) Object.assign(o, walkP(T, 5, 14, 10));
  HR(T, hx, 1440, o);
  if (T >= 13.3 && T < 14.4) { dustPuff(EX, EG, T, 13.3, 6, 4, 1.0); stompRings(EX, EG + 4, T, 13.3, 2, 260); }
  if (cold) coldMarks(EX, EG - 190, T, seg(T, 17.9, 18.4));
  jFore('mud', T, 300); weather(T, 0.42); vignette();
  exclaim(hx, 760, T, 11.35, 12.6, 1.0, '!!'); exclaim(hx, 760, T, 13.4, 14.5, 1.0, '!');
  pin('큰 알이 비를 맞고 있어요', '차가워지면 위험해요', 800, 700, EX + 20, EG - 200, T, 15.5, 17.0);
});

// ── D (19.9–28.2): 만지면 안 되는데… → 비만 막기 ──
defScene('D', 19.9, 28.2, (T, t) => {
  stage18('mud', T);
  groundShadow(EX, EG + 6, 120, 0.3); egg(EX, EY, ES, T, { cold: 1, wob: 0.04, wf: 24 });
  const reach = T >= 20.1 && T < 21.2, back = T >= 21.2 && T < 22.4, idea = T >= 25.4, x = 600;
  const o = idea ? { eyes: 'sparkle', mouth: 'big', open: 0.9, armL: [-45, 40], armR: [150, 176], antStiff: 1, look: [0.2, -0.6], cheeks: 0.4, shiver: 0.3 }
    : (reach ? { eyes: 'determined', mouth: 'chatter', open: 0.6, armL: [-95 + 5 * Math.sin(T * 8), -110], armR: [45, -40], look: [-0.9, 0.5], shiver: 0.5, tilt: -4 }
      : (back ? { eyes: 'wide', mouth: 'o', open: 0.7, armL: [-20, 60], armR: [45, -40], look: [-0.9, 0.3], sweat: 1, antStiff: 1, shiver: 0.5, tilt: 4 }
        : { eyes: 'squint', mouth: 'flat', open: 0.5, armL: [-45, 40], armR: [45, -40], look: [-0.9, 0.5], antDroop: 1, shiver: 0.7, tilt: -3 }));
  HR(T, x, 1440, o);
  noTouch(EX + 130, EG - 330, T, 21.0, 25.0, 1.1);
  if (T >= 17.9) coldMarks(EX, EG - 190, T);
  jFore('mud', T, 300); weather(T, 0.42); vignette();
  exclaim(x, 760, T, 25.45, 26.6, 1.0, '!');
  pin('만지지 않고, 비만 막기', '새끼·알은 거리를 두고 보호해요', 810, 700, EX + 20, EG - 220, T, 22.4, 25.2);
});

// ── E (28.2–37): 우비 덮개 만들기 (막대 → 우비 → 돌) ──
defScene('E', 28.2, 37, (T, t) => {
  stage18('cycad', T, 300);
  groundShadow(EX, EG + 6, 120, 0.3); egg(EX, EY, ES, T, { cold: T < 35 ? 1 : 0, wob: 0.03, wf: 22 });
  leanTo(T, 31.0, 32.9, 34.7); eggDrops(T);
  const x = 760, step = T < 31.0 ? 0 : (T < 33.0 ? 1 : (T < 34.7 ? 2 : 3)), w = Math.sin(T * 8);
  const o = T >= 36.0 ? { eyes: 'tired', mouth: 'frown', open: 0.6, armL: [-45, 40], armR: [45, -40], antDroop: 1, shiver: 0.9, look: [-0.7, 0.3] }
    : { eyes: 'determined', mouth: 'chatter', open: 0.7, armL: [-70 + 8 * w, step === 1 ? -80 : -20], armR: [60 - 8 * w, 30], shiver: 0.4, look: [-0.8, 0.2], tilt: -2 };
  HR(T, x, 1440, o);
  if (T < 31.0 && T >= 28.6) { // 우비를 펼치는 하루
    const k = eoBack(seg(T, 28.7, 29.3)); ctx.save(); ctx.translate(x - 20, 1180); ctx.scale(k, k); ctx.rotate(Math.sin(T * 7) * 0.06); rrect(-110, -80, 220, 160, 20); fs('rgba(255,224,70,.8)', 7); ctx.restore();
  }
  jFore('cycad', T, 300); weather(T, 0.55); vignette();
  pin('우비로 덮개 만들기', '막대로 받치고 돌로 눌러요', 820, 640, EX + 60, EG - 300, T, 31.0, 36.0);
  exclaim(x, 760, T, 36.05, 37, 0.9, '…');
});

// ── F (37–44.5): 기다림 → 알이 깨진다 ──
defScene('F', 37, 44.5, (T, t) => {
  const z = lerp(1.0, 1.28, eio(seg(T, 40.5, 42.6)));
  camBegin(z, lerp(540, EX + 90, eio(seg(T, 40.5, 42.6))), lerp(1100, 1290, eio(seg(T, 40.5, 42.6))), 540, lerp(1100, 1180, eio(seg(T, 40.5, 42.6))), 0, shakeXY(T, T >= 41.3 ? 2.5 : 0.05)); jStage('cycad', T, 300);
  const cr = T < 41.3 ? 0 : seg(T, 41.3, 42.9), hatch = T < 43.0 ? 0 : seg(T, 43.0, 44.4);
  groundShadow(EX, EG + 6, 120, 0.3);
  const wob = T >= 39.2 && T < 41.3 ? 0.04 + 0.03 * Math.sin(T * 3) : (cr > 0 ? 0.06 : 0.02);
  egg(EX, EY, ES, T, { crack: cr, hatch, wob: hatch > 0 ? 0 : wob, wf: 30 });
  if (hatch > 0) { const k = eoBack(seg(T, 43.1, 43.7)); kongi(EX + 4, EG, 0.9 * Math.max(0.01, k), T, { pose: 'sit', eyes: T < 43.6 ? 'closed' : 'open', mouth: T < 44.0 ? 'o' : 'smile', look: [0.8, 0.2], noShadow: 1 }); }
  leanTo(T, 0, 0, 0, seg(T, 43.0, 43.1) > 0 ? 0.4 : 1); eggDrops(T);
  hatchBurst(EX, EG - 140, T, 43.0);
  const hx = 740, o = T < 41.3 ? { eyes: 'tired', mouth: 'chatter', open: 0.6, armL: [-45, 40], armR: [45, -40], antDroop: 1, shiver: 0.9, look: [-0.7, 0.3], tilt: -3 }
    : { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-60, -40], armR: [60, 40], antStiff: 1, look: [-0.8, 0.1], shiver: 0.3 };
  HR(T, hx, 1440, o);
  jFore('cycad', T, 300); camEnd(); const a = rainA(T); rainTint(0.55 * a); rainFull(T, a, 0.2, 1.4); vignette();
  exclaim(hx, 760, T, 41.4, 42.5, 1.0, '!!'); if (T >= 43.4) exclaim(hx, 760, T, 43.4, 44.5, 0.9, '♪');
  pin('알 안에서 소리가 나요', '곧 부화할 것 같아요', 820, 700, EX + 20, EG - 220, T, 38.7, 40.4);
});

// ── G (44.5–50.5): 엄마? → 졸졸 따라온다 ──
defScene('G', 44.5, 50.5, (T, t) => {
  const walkOn = T >= 47.6, camX = 300 + (walkOn ? 70 * (T - 47.6) : 0);
  stage18('conifer', T, camX);
  const hx = walkOn ? 520 : lerp(560, 500, eio(seg(T, 45.6, 47.4)));
  const kx = walkOn ? lerp(250, 290, 0.5 + 0.5 * Math.sin(T * 3)) : lerp(330, 270, eio(seg(T, 45.6, 47.4)));
  const w = walkP(T, 5, 14, 10);
  const o = walkOn ? Object.assign({ eyes: 'happy', mouth: 'smile', open: 0.7, armL: [-45, 40], armR: [45, -40], look: [-0.5, 0.5], cheeks: 0.4, tilt: -2 }, w)
    : { eyes: 'wide', mouth: 'o', open: 0.8, armL: [-60 + 14 * Math.sin(T * 10), -50], armR: [60 - 14 * Math.sin(T * 10), 50], look: [-0.9, 0.4], sweat: 1, antStiff: 1, tilt: 4 * Math.sin(T * 6) };
  HR(T, hx, 1440, o);
  kongi(kx, 1442, 1.0, T, { pose: walkOn || T >= 47.4 ? 'walk' : 'stand', eyes: 'open', mouth: 'smile', look: [0.8, -0.2], hop: T < 47.4 ? 6 : 0, speed: 9 });
  hearts(kx + 40, 1150, T, 44.8, 47.6, 4);
  jFore('conifer', T, camX); weather(T, 0.3, 1.0); vignette();
  exclaim(hx, 760, T, 45.7, 46.9, 1.0, '!?');
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stage18('fern', T, 300);
  HR(T, 600, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, antWave: 0.8 });
  kongi(380, 1442, 1.0, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.8, 0] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 콩이가 졸졸 ──
defScene('K', 55.5, 60, (T, t) => {
  stage18('fern', T, 300); rbow(T, 55.6);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HR(T, 640, 1440, { eyes: salute ? 'determined' : 'happy', mouth: salute ? 'smirk' : 'smile', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [-0.5, 0.4], antWave: 0.5, cheeks: 0.3 });
  const hop = T >= 57.4 && T < 58.2;
  kongi(440 + (T >= 58.1 ? 0 : 0), 1442, 1.0, T, { pose: 'stand', eyes: hop ? 'happy' : 'open', mouth: hop ? 'smile' : 'smile', look: [0.9, 0], hop: hop ? 26 : 0, wag: 1.0, flip: 1 });
  if (T > 57.4) hearts(470, 1150, T, 57.5, 60, 3);
  jFore('fern', T, 300); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
