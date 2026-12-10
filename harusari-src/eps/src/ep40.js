'use strict';
// ───────── 사막 DAY 1 (통산 40일째) · 한낮의 사막 ─────────
const CARDV = ['하나, 한낮엔 그늘에서 쉬어요', '둘, 이동은 아침 저녁에', '셋, 물은 조금씩 자주 마셔요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[뜨거워]]!', rd: '앗, 너무 뜨거워!', size: 104, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '여긴 [[사막]]이야?!', size: 78, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[모래]]뿐이잖아…', size: 72, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '한낮의 [[땡볕]]이\n제일 위험해요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '일단 [[걷자]]!', size: 88, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '으… [[더워]]!', rd: '아, 너무 더워!', size: 94, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '[[어지러워]]…', size: 84, v: 'HC' },
  { t0: 17.8, t1: 19.6, txt: '머리가 [[빙빙]]…', size: 78, v: 'HC' }, { t0: 20.0, t1: 22.3, txt: '체온이 [[38도]]를 넘으면\n위험해요', rd: '체온이 삼십팔 도를 넘으면 위험해요', size: 50, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '맞다, [[우산]]!', size: 84, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '쫙! [[그늘]] 완성!', size: 74, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '오… [[시원]]하다!', size: 76, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[살았다]]!', size: 100, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '여기서 [[쉬자]].', size: 80, v: 'HC' }, { t0: 33.8, t1: 36.2, txt: '낮엔 [[쉬고]]\n선선할 때 [[이동]]해요', size: 54, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[꿀꺽]]… 물도 조금씩.', size: 62, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[해]]가 지면 출발!', size: 74, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '그런데 [[언제]]?', size: 82, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '저녁 [[여섯 시]]쯤\n선선해져요', size: 58, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[퇴근]] 시간이네.', size: 76, v: 'HC' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '지글지글', x: 760, y: 820, size: 84, fill: '#FFB07A', rot: 0.05, shake: 6 },
  { t0: 6.0, t1: 7.4, txt: '터벅…', x: 700, y: 1150, size: 80, fill: '#FFE3A0', rot: -0.05 },
  { t0: 13.5, t1: 14.9, txt: '지글지글', x: 760, y: 780, size: 80, fill: '#FFB07A', rot: 0.05, shake: 5 },
  { t0: 17.9, t1: 19.3, txt: '빙글빙글', x: 780, y: 840, size: 76, fill: '#FFD08A', rot: -0.06, shake: 4 },
  { t0: 25.0, t1: 26.2, txt: '쫙!', x: 800, y: 860, size: 120, fill: '#BFD4FF', rot: -0.06, shake: 6 },
  { t0: 29.7, t1: 30.9, txt: '후우', x: 560, y: 760, size: 90, fill: '#BFE9FF', rot: 0.05 },
  { t0: 36.8, t1: 38.4, txt: '꿀꺽', x: 780, y: 1000, size: 86, fill: '#FFD08A', rot: 0.05 },
  { t0: 47.6, t1: 48.8, txt: '뎅뎅', x: 560, y: 760, size: 100, fill: '#FFC8E8', rot: -0.05, shake: 5 },
];
const HX = 500, GY = 1400, HX2 = 400;
function stg(T, o = {}) { stageD('day', T, 520 + camWalk(T, [[5.9, 13.0], [13.0, 22.0]], 70), Object.assign({ sunX: 780, sunY: 520, sunR: 1.25, wind: 0 }, o)); }
// ── 도해들 ──
function heatDia(w, h, T, k) { // 한낮이 가장 뜨거워요
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('하루 중 기온', w / 2, 38, 32, '#B4561F', { stroke: null });
  const x0 = 50, x1 = w - 50, yb = h - 62, yt = 104, kk = eio(clamp(k * 1.4));
  ctx.fillStyle = 'rgba(234,74,61,.16)'; ctx.fillRect(lerp(x0, x1, 0.38), yt - 10, (x1 - x0) * 0.32, yb - yt + 10);
  ctx.strokeStyle = '#C9A06B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x0, yb); ctx.lineTo(x1, yb); ctx.stroke();
  ctx.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; if (u > kk) break; const xx = lerp(x0, x1, u), yy = yb - (yb - yt) * Math.exp(-Math.pow((u - 0.54) / 0.22, 2)); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.strokeStyle = '#EA4A3D'; ctx.stroke();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.9); txt('한낮', lerp(x0, x1, 0.54), yt - 26, 28, '#C0392B', { stroke: null }); ctx.restore();
  txt('아침', x0 + 18, yb + 34, 26, '#8A6A3A', { stroke: null }); txt('저녁', x1 - 18, yb + 34, 26, '#8A6A3A', { stroke: null });
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.1); txt('가장 위험!', w / 2, yb + 34, 28, '#C0392B', { stroke: null }); ctx.restore();
}
function bodyDia(w, h, T, k) { // 체온이 오르면
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('체온이 오르면?', w / 2, 48, 36, '#B4561F', { stroke: null });
  const kk = eio(clamp(k * 1.5)), tx = 120, ty0 = 100, ty1 = 330;
  rrect(tx - 24, ty0, 48, ty1 - ty0, 24); fs('#fff', 7); ell(tx, ty1 + 6, 38, 38); fs('#EA4A3D', 7);
  const lv = lerp(ty1, ty0 + 34, kk); ctx.save(); rrect(tx - 24, ty0, 48, ty1 - ty0, 24); ctx.clip(); ctx.fillStyle = kk > 0.85 ? '#EA4A3D' : kk > 0.5 ? '#F5B82E' : '#3DCB74'; ctx.fillRect(tx - 30, lv, 60, ty1 - lv + 10); ctx.restore(); ctx.fillStyle = '#EA4A3D'; ctx.fillRect(tx - 14, ty1 - 20, 28, 26);
  const zone = (y, c, a, b) => { ell(220, y, 12, 12); fs(c, 4); txt(a, 250, y - 2, 34, OL, { stroke: null, align: 'left' }); txt(b, 250, y + 30, 24, '#6B7280', { stroke: null, align: 'left', weight: 700 }); };
  zone(130, '#EA4A3D', '40° 위험', '열사병'); zone(220, '#F5B82E', '38° 주의', '어지러움 · 두통'); zone(310, '#3DCB74', '36° 정상', '');
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1); txt('38도 넘기 전에 식혀요', w / 2, h - 40, 30, '#C0392B', { stroke: null }); ctx.restore();
}
function restDia(w, h, T, k) { // 낮엔 쉬고, 선선할 때 이동
  ctx.fillStyle = '#FFF4DC'; ctx.fillRect(0, 0, w, h);
  txt('이렇게 움직여요', w / 2, 46, 36, '#B4561F', { stroke: null });
  const blocks = [['아침', '이동', '#4A9BEA', '🚶'], ['한낮', '그늘에서 쉬기', '#EA4A3D', ''], ['저녁', '이동', '#4A9BEA', '']];
  blocks.forEach((b, i) => {
    const kk = eoBack(seg(k, i * 0.22, i * 0.22 + 0.3)), y = 110 + i * 100; ctx.save(); ctx.translate(w / 2, y + 40); ctx.scale(kk, kk);
    rrect(-170, -40, 340, 80, 24); fs('#fff', 6); ctx.save(); rrect(-170, -40, 340, 80, 24); ctx.clip(); ctx.fillStyle = b[2]; ctx.fillRect(-170, -40, 110, 80); ctx.restore(); rrect(-170, -40, 340, 80, 24); fs(null, 6);
    txt(b[0], -115, 2, 34, '#fff', { stroke: null }); txt(b[1], 40, 2, i === 1 ? 34 : 38, OL, { stroke: null }); ctx.restore();
  });
}
// 그늘 비교 (사용 안 함 자리 확보)
// ── 장면 소품 ──
function desertDoor(T, OX, OY, OW, OH) {
  const g = ctx.createLinearGradient(0, OY, 0, OY + OH); g.addColorStop(0, '#9ED8F4'); g.addColorStop(0.5, '#FFF0C0'); g.addColorStop(1, '#F2D79B'); ctx.fillStyle = g; ctx.fillRect(OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const sx = OX + OW * 0.7, sy = OY + OH * 0.26, hg = ctx.createRadialGradient(sx, sy, 10, sx, sy, 380); hg.addColorStop(0, 'rgba(255,252,225,.95)'); hg.addColorStop(1, 'rgba(255,236,170,0)'); ctx.fillStyle = hg; ctx.fillRect(OX, OY, OW, OH); ell(sx, sy, 58, 58); ctx.fillStyle = '#FFFDF0'; ctx.fill();
  dDunes(OY + OH * 0.5, 0, 1.3, '#EBC892', '#F8E3B4', 90, 0, 0, 260); dDunes(OY + OH * 0.5, 0, 3.1, '#E6BD80', '#F6DBA2', 70, 40, 0, 200);
  const g2 = ctx.createLinearGradient(0, OY + OH * 0.58, 0, OY + OH); g2.addColorStop(0, '#EBC57C'); g2.addColorStop(1, '#D9A25A'); ctx.fillStyle = g2; ctx.fillRect(OX, OY + OH * 0.58, OW, OH * 0.42);
  dHeatBands(T, OY + OH * 0.5, 1.4, 1.2); ctx.restore();
}
function dizzy(x, y, T, a = 1) { for (let i = 0; i < 5; i++) { const an = T * 4 + i * TAU / 5; ctx.save(); ctx.globalAlpha = a; ctx.translate(x + Math.cos(an) * 90, y + Math.sin(an) * 26); ctx.rotate(an); ctx.beginPath(); for (let k = 0; k < 10; k++) { const r = k % 2 ? 7 : 15, aa = k * Math.PI / 5; ctx.lineTo(Math.cos(aa) * r, Math.sin(aa) * r); } ctx.closePath(); fs('#FFD23F', 3.5, '#C9971A'); ctx.restore(); } }
function heatVig(a) { if (a <= 0.01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); const g = ctx.createRadialGradient(540, 960, 380, 540, 960, 1150); g.addColorStop(0, 'rgba(255,90,40,0)'); g.addColorStop(1, `rgba(235,60,30,${0.45 * a})`); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function glareFlash(a) { if (a <= 0.01) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,246,210,${a})`; ctx.fillRect(0, 0, W, H); ctx.restore(); }
// ── A (0–5.4): 엘리베이터 문이 열리자 열기 ──
defScene('A', 0, 5.4, (T, t) => {
  const z = 1 + 0.5 * eio(seg(t, 3.2, 5.3)), sh = shakeXY(T, 2 + 2 * Math.sin(T * 25));
  camBegin(z, 540, 835, 540, 835, 0, sh); xElevRoom(T, 1, '사막', desertDoor);
  HD(T, 540, 1370, { eyes: t < 2.4 ? 'wide' : 'tired', mouth: t < 2.4 ? 'o' : 'wobble', open: 0.8, antStiff: 1, sweat: 1, look: [0.3, -0.2], armL: [-8, -8], armR: [8, 8], tilt: t > 2.6 ? 3 : 0 }, 1.2);
  camEnd(); dWaves(540, 1100, T, 0.7); glareFlash(0.7 * (1 - seg(t, 0, 0.9))); heatVig(0.6); vignette(0.6);
  exclaim(540, 700, T, 0.45, 1.9, 1.0, '!!');
});
// ── B (5.4–13.0): 모래 평원 · 걷기 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); const wk = walkP(T, 4.0, 16, 12), hz = T >= 11.0;
  HD(T, HX, GY - wk.bob * 0.4, Object.assign({ eyes: T < 8.3 ? 'tired' : 'normal', mouth: T < 8.3 ? 'wobble' : 'flat', open: 0.7, sweat: 1, antStiff: 1, look: [0.9, 0.1] }, wk));
  dSweat(HX - 70, 1180, T, 0.8); dFore(T, 520 + camWalk(T, [[5.9, 13.0]], 70)); camEnd(); vignette(0.5);
  inset(790, 700, 420, 260, T, 8.3, 10.6, (w2, h2) => heatDia(w2, h2, T, seg(T, 8.4, 10.2)), '#FFF4DC');
  exclaim(HX, 760, T, 11.0, 12.2, 0.9, '!');
});
// ── C (13.0–22.4): 더위 · 어지러움 · 체온 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); const wk = walkP(T, 3.4, 12, 10), sag = T >= 15.6, dz = T >= 17.8;
  HD(T, HX, GY - wk.bob * 0.3, Object.assign({ eyes: sag ? 'tired' : 'wide', mouth: sag ? 'wobble' : 'big', open: 0.7, sweat: 1.2, antStiff: 0.4, antDroop: sag ? 1 : 0, look: [0.9, 0.3], tilt: sag ? Math.sin(T * 2) * 5 : 0 }, wk, T >= 20 ? { armL: [-8, -8], armR: [8, 8], legL: [3, 0], legR: [-3, 0], bob: 0 } : {}));
  dWaves(HX, 1250, T, 0.8, 4); dSweat(HX - 60, 1160, T, 1, 5); if (dz) dizzy(HX, 1000, T, eoBack(seg(T, 17.9, 18.3)));
  dFore(T, 520 + camWalk(T, [[13.0, 22.0]], 70)); camEnd(); heatVig(0.4 + 0.45 * seg(T, 13, 21)); vignette(0.55);
  inset(790, 700, 420, 420, T, 20.0, 22.3, (w2, h2) => bodyDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
  exclaim(HX, 740, T, 13.4, 14.6, 0.9, '!');
});
// ── D (22.4–31.0): 우산 → 그늘 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T, { sunX: 740 }); const open = eoBack(seg(T, 25.0, 25.5)), shade = seg(T, 25.2, 25.9);
  const pre = T < 25.0;
  let o = { eyes: pre ? 'sparkle' : (T >= 27.4 ? 'happy' : 'normal'), mouth: T >= 29.6 ? 'big' : 'smile', open: 0.8, antStiff: 1, look: [0.6, 0], armL: [-8, -8], armR: pre ? [8, 8] : [100, 130], holdR: T >= 22.8 ? parasolHold(clamp(open), T, -0.62) : null, sweat: T < 25.6 ? 1 : 0.2 };
  if (T >= 22.8 && T < 25.0) o.holdR = closedUmbrellaHold, o.armR = [100, 110];
  dShadowPool(HX + 10, GY + 4, 190 * shade, 36 * shade, 0.38);
  HD(T, HX, GY, o);
  if (T >= 29.6) { sparkleBurst(HX + 60, 1000, T, 29.6, 8); }
  dFore(T, 520 + camWalk(T, [[13.0, 22.0]], 70)); camEnd(); heatVig(0.85 * (1 - shade) + 0.0); vignette(0.5);
  exclaim(HX, 720, T, 22.8, 24.0, 0.9, '!'); exclaim(HX + 40, 700, T, 29.7, 30.9, 1.0, '!!');
});
// ── E (31.0–40.0): 그늘에서 쉬기 · 물 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, { sunX: 740 }); const sip = T >= 36.8 && T < 39.4;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.6, 0], armL: [-8, -8], armR: [100, 130], holdR: parasolHold(1, T, -0.62), cheeks: 0.2 };
  if (sip) { const k = eio(seg(T, 37.0, 37.7)), k2 = 1 - eio(seg(T, 38.9, 39.4)); Object.assign(o, { holdL: tumblerHoldD(T, 0, -0.1 - 0.9 * k * k2), armL: [-lerp(40, 110, k * k2), lerp(70, 140, k * k2)], eyes: 'closed', mouth: 'sip', cheeks: 0.5 }); }
  dShadowPool(HX2 + 10, GY + 4, 190, 36, 0.38);
  HD(T, HX2, GY, o); dFore(T, 520 + camWalk(T, [[13.0, 22.0]], 70)); camEnd(); vignette(0.5);
  inset(800, 735, 420, 420, T, 33.8, 36.3, (w2, h2) => restDia(w2, h2, T, seg(T, 34.0, 36.0)), '#FFF4DC');
});
// ── F (40.0–50.5): 해가 기운다 · 퇴근 시간 ──
defScene('F', 40.0, 50.5, (T, t) => {
  const d = 0.75 * eio(seg(T, 40.0, 50.5));
  stg(T, { sunX: 780, sunY: lerp(520, 780, seg(T, 40, 50.5)), dusk: d, heat: 0.4 }); const glow = T >= 47.4;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.8, 0], armL: [-8, -8], armR: [100, 130], holdR: parasolHold(1, T, -0.62) };
  if (T >= 42.8 && T < 44.8) Object.assign(o, { eyes: 'dot', mouth: 'flat' });
  if (T >= 47.4) Object.assign(o, { eyes: 'sparkle', mouth: 'smirk', tilt: 3 });
  HD(T, HX2, GY, o); camEnd(); vignette(0.55);
  exclaim(HX2, 740, T, 42.8, 44.0, 0.9, '?');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, { dusk: 0.75, sunY: 780, heat: 0.3 }); HD(T, HX2, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, armR: [100, 130], holdR: parasolHold(1, T, -0.62) });
  camEnd(); dim(0.4, '30,20,60'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 780, sunY: 780, dusk: 0.75, heat: 0.3 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
