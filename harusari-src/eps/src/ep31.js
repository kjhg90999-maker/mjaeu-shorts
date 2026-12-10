'use strict';
// ───────── 남극 DAY 1 (통산 31일째) · 정반대 지구 ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '휴, [[간신히]] 탔다!', size: 78 }, { t0: 2.6, t1: 5.2, txt: '띵! 이번엔 [[어디]]일까?', size: 68 },
  { t0: 5.9, t1: 7.9, txt: '[[펭귄]]이다! 펭귄!', size: 80 }, { t0: 8.3, t1: 10.6, txt: '펭귄은\n[[남극]]에 살아요', size: 70 },
  { t0: 11.0, t1: 12.9, txt: '그런데 [[북극곰]]은?', size: 70 },
  { t0: 13.4, t1: 15.2, txt: '눈이 [[이렇게]] 많은데…', size: 66 }, { t0: 15.6, t1: 17.4, txt: '목은 [[하나도]] 안 마르네!', size: 62 },
  { t0: 17.8, t1: 19.6, txt: '어지러워… [[띵]]해!', size: 72 }, { t0: 20.0, t1: 22.3, txt: '남극은 눈이 많아도\n[[사막]]처럼 건조해요', size: 58 },
  { t0: 22.8, t1: 24.6, txt: '[[탈수]]였구나!', size: 84 }, { t0: 25.0, t1: 27.0, txt: '[[핫팩]]으로 텀블러를 데우고!', size: 54 },
  { t0: 27.4, t1: 29.4, txt: '[[따뜻한 물]]을 꿀꺽!', size: 70 }, { t0: 29.6, t1: 31.0, txt: '머리가 [[맑아졌어]]!', size: 72 },
  { t0: 31.4, t1: 33.4, txt: '[[목마르지]] 않아도 마시자!', size: 58 }, { t0: 33.8, t1: 36.2, txt: '춥고 건조하면\n[[갈증]]을 덜 느껴요', size: 64 },
  { t0: 36.6, t1: 39.0, txt: '[[한 모금씩]] 자주 마시자!', size: 62 },
  { t0: 40.4, t1: 42.4, txt: '펭귄들이 [[따라오네]]!', size: 70 }, { t0: 42.8, t1: 44.4, txt: '여긴 [[정반대]] 지구구나!', size: 66 },
  { t0: 44.8, t1: 47.0, txt: '어? 저 멀리\n[[하얀 벽]]이…', size: 68 }, { t0: 47.4, t1: 50.3, txt: '이쪽으로 [[오고]] 있어!', size: 74 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.9, txt: '덜컹덜컹', x: 180, y: 1000, size: 78, fill: '#DDEBF7', rot: -0.05, shake: 8 },
  { t0: 3.0, t1: 4.2, txt: '띵!', x: 800, y: 560, size: 110, fill: '#FFD08A', rot: 0.06, shake: 8 },
  { t0: 4.2, t1: 5.2, txt: '스르륵', x: 860, y: 900, size: 76, fill: '#FFFFFF', rot: 0.05 },
  { t0: 6.1, t1: 7.3, txt: '뒤뚱뒤뚱', x: 800, y: 1180, size: 80, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 8.6, t1: 9.8, txt: '꽥꽥', x: 800, y: 1120, size: 76, fill: '#BFE3FF', rot: -0.05, shake: 4 },
  { t0: 18.0, t1: 19.2, txt: '핑글', x: 240, y: 1000, size: 88, fill: '#FF9A8A', rot: -0.05, shake: 6 },
  { t0: 25.8, t1: 26.9, txt: '꼬옥', x: 650, y: 1090, size: 80, fill: '#FFB07A', rot: 0.05 },
  { t0: 27.8, t1: 28.9, txt: '꿀꺽꿀꺽', x: 600, y: 1090, size: 76, fill: '#FFD08A', rot: -0.05 },
  { t0: 29.8, t1: 30.9, txt: '말똥!', x: 320, y: 960, size: 90, fill: '#FFF08A', rot: 0.05 },
  { t0: 37.0, t1: 38.0, txt: '꿀꺽', x: 620, y: 1090, size: 76, fill: '#FFD08A', rot: -0.05 },
  { t0: 47.6, t1: 48.8, txt: '쏴아아!', x: 520, y: 880, size: 108, fill: '#FFFFFF', rot: -0.05, shake: 10 },
];
const HX = 330, GY = 1380;
const PGS = [[560, 1240, 0.62, 1], [780, 1300, 0.7, -1], [930, 1230, 0.55, 1], [160, 1250, 0.5, -1], [700, 1170, 0.4, 1], [1010, 1330, 0.78, -1]];
function pengs(T, cam, o = {}) { for (const [x, y, s, f] of PGS) xPeng(x + (o.dx || 0) - cam * 0.3, y, s, T, { flip: o.flip == null ? f : o.flip, ph: x * 0.01, spd: o.still ? 0 : 4, still: !!o.still, eyes: 'normal' }); }
function sipHud(T, n) { /* 마신 모금 수 */ for (let i = 0; i < n; i++) { const k = eoBack(seg(T, 36.9 + i * 0.7, 37.2 + i * 0.7)); ctx.save(); ctx.translate(380 + i * 60, 760); ctx.scale(k, k); iconDrop(0, 0, 22, '#3AA7F0'); ctx.restore(); } }
// ── A (0–5.4): 엘리베이터 · 문이 열리고 남극 ──
defScene('A', 0, 5.4, (T, t) => {
  const z = 1 + 0.9 * eio(seg(t, 3.6, 5.3)), sh = shakeXY(T, t < 2.6 ? 5 : 1);
  const open = eio(seg(t, 3.0, 4.4));
  camBegin(z, 540, 835, 540, 835, 0, sh); xElevRoom(T, open, t < 3.0 ? '?' : '남극', antDoor);
  HA(T, 540, 1370, { eyes: t < 2.6 ? 'closed' : (t < 3.0 ? 'normal' : 'wide'), mouth: t < 2.6 ? 'big' : (t < 3.6 ? 'smile' : 'o'), open: 0.8, antStiff: 1, sweat: t < 2.0 ? 1 : 0, look: [0.3, -0.1], armL: [-8, -8], armR: [8, 8], tilt: t < 2.6 ? Math.sin(T * 10) * 3 : 0 }, 1.2);
  camEnd(); vignette(0.7);
  exclaim(540, 700, T, 3.0, 4.2, 0.9, '!');
});
// ── B (5.4–13.0): 펭귄 무리 · 북극곰은? ──
defScene('B', 5.4, 13.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.05 });
  xPengRow(T, 400, AHZ, 8, 5, 0.22, 0.2);
  pengs(T, 0);
  const look = T >= 11.0, sw = Math.sin((T - 11.0) * 2.6);
  HA(T, HX, GY, { eyes: look ? 'wide' : 'sparkle', mouth: look ? 'o' : 'big', open: 0.8, look: [look ? sw : 0.9, 0.1], antStiff: 1, cheeks: look ? 0 : 0.4, tilt: look ? sw * 6 : 0, armL: [-8, -8], armR: look ? [lerp(90, 110, Math.abs(sw)), 150] : [lerp(8, 90, eio(seg(T, 5.6, 6.2))), 90], flip: look && sw < 0 ? -1 : 1 });
  aFore(T, 400); camEnd(); vignette();
  if (T >= 5.9 && T < 7.0) exclaim(HX, 740, T, 5.95, 7.0, 0.9, '!');
  if (T >= 11.2 && T < 12.8) exclaim(HX, 740, T, 11.2, 12.8, 0.9, '?');
});
// ── C (13.0–22.4): 목마르지 않은데 어지럽다 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.05 });
  xPengRow(T, 400, AHZ, 8, 5, 0.22, 0.2); pengs(T, 0);
  const dz = T >= 17.8, wob = dz ? Math.sin(T * 5) : 0;
  const wk = walkP(T, 3.6, 16, 12);
  let o = { eyes: dz ? 'spiral' : 'normal', mouth: dz ? 'wobble' : 'flat', open: 0.6, look: [0.9, 0.2], antStiff: 1, armL: [-8, -8], armR: [8, 8], tilt: wob * 8, lean: wob * 6 };
  if (T >= 15.6 && T < 17.8) Object.assign(o, { eyes: 'happy', mouth: 'smile' });
  if (dz) Object.assign(o, { armL: [-60 + wob * 20, 60], armR: [60 - wob * 20, 60], shiver: 0.2 });
  HA(T, HX + wob * 24, GY, o);
  aFore(T, 400); camEnd(); vignette();
  if (dz && T < 20.0) { ctx.save(); ctx.globalAlpha = 0.18 + 0.1 * Math.sin(T * 6); ctx.fillStyle = '#7FB2D6'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
  exclaim(HX, 740, T, 17.8, 19.0, 0.9, '!?');
  inset(790, 760, 460, 420, T, 20.0, 22.3, (w2, h2) => dryDia(w2, h2, T, seg(T, 20.2, 21.8)), '#EAF5FD');
});
// ── D (22.4–31.0): 핫팩으로 데운 물 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.05 });
  xPengRow(T, 400, AHZ, 8, 5, 0.22, 0.2); pengs(T, 0, { still: true });
  const hot = T >= 26.0, sip = T >= 27.4 && T < 29.6, ok = T >= 29.6;
  let o = { eyes: 'spiral', mouth: 'wobble', open: 0.6, look: [0.5, 0.5], antStiff: 1, armL: [-8, -8], armR: [8, 8], tilt: Math.sin(T * 5) * 4 };
  if (T >= 24.4) Object.assign(o, { eyes: 'wide', mouth: 'o', tilt: 0, holdR: xTumblerHold(T, 0), armR: [60, 90] });
  if (T >= 25.0 && T < 26.0) Object.assign(o, { holdR: xHotHold, armR: [lerp(40, 70, eio(seg(T, 25.2, 25.9))), 90], eyes: 'normal' });
  if (hot && T < 27.4) Object.assign(o, { holdR: tumbleSnow0(T, true), eyes: 'happy', mouth: 'smile' });
  if (sip) { const k = eio(seg(T, 27.6, 28.2)), k2 = 1 - eio(seg(T, 29.0, 29.5)); Object.assign(o, { holdR: tumbleSnow0(T, true, -0.1 - 0.9 * k * k2), armR: [lerp(60, 110, k * k2), lerp(90, 140, k * k2)], eyes: 'closed', mouth: 'sip' }); }
  if (ok) Object.assign(o, { holdR: tumbleSnow0(T, true), eyes: 'happy', mouth: 'big', cheeks: 0.4, armR: [60, 90], tilt: 0 });
  HA(T, HX, GY, o);
  if (T >= 25.2 && T < 26.2) sparkleBurst(HX + 130, GY - 250, T, 25.25, 6);
  if (hot) steamPuffs(HX + 150, GY - 230, T, 5, 150, 40, 0.7, 6);
  if (ok && T < 30.6) sparkleBurst(HX, GY - 330, T, 29.65, 10);
  aFore(T, 400); camEnd(); vignette();
});
function tumbleSnow0(T, hot, ang = -0.1) { return a => { ctx.save(); ctx.translate(0, -8); drawTumbler(0, 0, ang, 1.0, 0, T); if (hot) { ctx.save(); ctx.rotate(ang); ctx.translate(-26, -30); ctx.rotate(0.1); ctx.scale(1.05, 1.05); drawItemIconA(1, T); ctx.restore(); } ctx.restore(); }; }
// ── E (31.0–40.0): 목마르지 않아도 한 모금씩 ──
defScene('E', 31.0, 40.0, (T, t) => {
  const cam = 400 + 60 * t; stageA('plain', T, cam, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.05 });
  xPengRow(T, cam, AHZ, 8, 5, 0.22, 0.2); pengs(T, cam * 0.4, { flip: -1 });
  const wk = walkP(T, 3.8, 18, 14), sipP = (T - 31.4) % 2.4, sipping = sipP > 1.6;
  const k = sipping ? Math.sin((sipP - 1.6) / 0.8 * Math.PI) : 0;
  const n = T < 36.6 ? 0 : 1 + Math.floor((T - 36.9) / 0.7);
  let o = { eyes: sipping ? 'closed' : 'happy', mouth: sipping ? 'sip' : 'smile', open: 0.8, look: [0.9, 0], antStiff: 1, cheeks: 0.3 };
  Object.assign(o, wk, { armR: sipping ? [lerp(40, 110, k), lerp(70, 140, k)] : [40, 70], holdR: tumbleSnow0(T, true, -0.1 - 0.9 * k) });
  HA(T, HX + 40, GY - wk.bob * 0.4, o);
  if (sipping && k > 0.6) steamPuffs(HX + 170, GY - 330, T, 3, 90, 28, 0.5, 6);
  if (T >= 36.6) sipHud(T, Math.min(4, n));
  aFore(T, cam); camEnd(); vignette();
  inset(790, 720, 480, 440, T, 33.8, 36.3, (w2, h2) => thirstDia(w2, h2, T, seg(T, 34.0, 35.8)), '#EAF5FD');
});
// ── F (40.0–50.5): 펭귄이 따라오고 · 하얀 벽이 몰려옴 ──
defScene('F', 40.0, 50.5, (T, t) => {
  const cam = 700 + 40 * Math.min(t, 4.4); stageA('plain', T, cam, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.08 + 0.4 * seg(T, 44.8, 50) });
  xPengRow(T, cam, AHZ, 8, 5, 0.22, 0.2);
  const wallK = seg(T, 44.0, 50.4), wk = walkP(T, 3.8, 18, 14), walking = T < 44.8;
  // 펭귄 행렬
  [[HX - 150, 0.7, 0], [HX - 280, 0.62, 0.6], [HX - 400, 0.55, 1.2]].forEach(([x, s, ph], i) => xPeng(x, GY + 10 + i * 6, s, T, { flip: 1, ph, spd: walking ? 6 : 0, still: !walking, eyes: T >= 44.8 ? 'wide' : 'normal' }));
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, 0], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  if (walking) Object.assign(o, wk);
  else if (T < 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.9, -0.2], armL: [-30, 50], armR: [30, 50], tilt: -4 });
  else Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 4, shiver: 0.4 });
  if (T >= 42.8 && T < 44.4) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armR: [120, 140] });
  HA(T, HX, walking ? GY - wk.bob * 0.4 : GY, o);
  xWall(T, wallK, { cover: 0.7, top: 430 });
  aFore(T, cam); camEnd(); vignette();
  exclaim(HX, 740, T, 44.8, 46.0, 0.9, '?'); exclaim(HX, 740, T, 47.4, 48.8, 1.0, '!!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 740, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.3 });
  xWall(T, 1, { cover: 0.7, top: 430 });
  HA(T, 560, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 · 뒤에서 하얀 벽 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 260, sunY: 760, sunR: 1.2, wind: 0.3 });
  xPengRow(T, 740, AHZ, 5, 5, 0.22, 0.2);
  xWall(T, 1, { cover: 0.62 + 0.04 * Math.sin(T * 2), top: 430 });
  xPeng(HX - 190, GY + 12, 0.66, T, { flip: -1, still: true, eyes: 'wide' }); xPeng(HX - 60, GY + 22, 0.58, T, { flip: -1, still: true, eyes: 'wide' });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, HX + 130, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1, shiver: 0.2 });
  aFore(T, 740); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
