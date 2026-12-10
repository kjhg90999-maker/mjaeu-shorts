'use strict';
// ───────── 남극 DAY 4 (통산 34일째) · 눈보라 대피 ─────────
const CARDV = ['하나, 참호를 파고 숨기', '둘, 바람 반대쪽에 웅크려요', '셋, 핫팩은 몸통에'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '휴, [[겨우]] 빼냈다!', size: 78, v: 'H' }, { t0: 2.6, t1: 5.2, txt: '어? [[하늘]]이 이상해!', size: 68, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[텐트]]가 없는데!', size: 78, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '눈보라엔\n[[참호]]를 파요', size: 66, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[바람]] 반대쪽으로!', size: 68, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '[[벅벅]], 파자!', size: 82, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '눈이 [[자꾸]] 날려!', size: 74, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[손]]이 너무 시려!', size: 70, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '[[바람 반대쪽]]에서\n몸을 낮춰요', size: 58, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[참호]] 완성!', size: 84, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[장갑]]을 끼고!', size: 76, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[핫팩]]은 몸통에!', size: 72, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '[[포근]]해졌어!', size: 78, v: 'H' },
  { t0: 31.4, t1: 33.4, txt: '[[몸]]을 낮추고!', size: 78, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '핫팩은 손발보다\n[[몸통]]에 두어요', size: 58, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[웅크리면]] 더 따뜻해!', size: 62, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '눈보라가 [[약해졌나]]?', size: 60, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[조용]]해졌어!', size: 78, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '어? 눈 속에\n[[뭔가]]…', size: 70, v: 'HS' }, { t0: 47.4, t1: 50.3, txt: '눈이 [[둘]]… 있어?!', size: 72, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 2.8, t1: 4.2, txt: '쏴아아!', x: 760, y: 880, size: 108, fill: '#FFFFFF', rot: -0.05, shake: 10 },
  { t0: 6.2, t1: 7.5, txt: '휘이잉', x: 780, y: 620, size: 92, fill: '#DDEBF7', rot: 0.05, shake: 6 },
  { t0: 13.6, t1: 14.8, txt: '벅벅', x: 640, y: 1090, size: 92, fill: '#FFFFFF', rot: -0.05, shake: 6 },
  { t0: 15.8, t1: 17.0, txt: '휘이잉', x: 800, y: 700, size: 88, fill: '#DDEBF7', rot: 0.05, shake: 6 },
  { t0: 18.0, t1: 19.2, txt: '덜덜', x: 190, y: 1000, size: 92, fill: '#9CC4E4', rot: -0.06, shake: 8 },
  { t0: 25.3, t1: 26.4, txt: '쏙', x: 600, y: 1070, size: 90, fill: '#FFB07A', rot: 0.05 },
  { t0: 27.7, t1: 28.8, txt: '꼬옥', x: 650, y: 1060, size: 84, fill: '#FFB07A', rot: -0.05 },
  { t0: 40.8, t1: 41.9, txt: '샤아악', x: 780, y: 760, size: 88, fill: '#BFE3FF', rot: -0.05 },
  { t0: 45.3, t1: 46.4, txt: '빼꼼', x: 800, y: 1020, size: 84, fill: '#FFF08A', rot: 0.05 },
  { t0: 47.6, t1: 48.8, txt: '헉!', x: 200, y: 980, size: 112, fill: '#FF9A8A', rot: -0.06, shake: 10 },
];
const HX = 330, GY = 1380, RX = 900, TX = 440;
const stormK = T => clamp(seg(T, 2.8, 5.4)) * (1 - clamp(seg(T, 40.2, 43.8)) * 0.92);
function stm(T, extra = {}) { const k = stormK(T); stageA('plain', T, 520, Object.assign({ sunX: 760, sunY: 500, sunR: 1.0, sun: k < 0.5, over: k, wind: 0.1 + 0.9 * k }, extra)); }
function ridge() { xMound(RX, GY + 10, 560, 150, {}); }
function haze2(T, a) { if (a > 0.01) { xWhiteout(T, a); } }
const flyI = (T, t0, t1, x0, y0, x1, y1, drawF) => { if (T < t0 || T > t1) return; const k = eio(seg(T, t0, t1)); ctx.save(); ctx.translate(lerp(x0, x1, k), lerp(y0, y1, k) - Math.sin(k * Math.PI) * 140); ctx.rotate(k * 3); drawF(); ctx.restore(); };
// ── A (0–5.4): 겨우 빼냈다 · 하늘이 이상해 ──
defScene('A', 0, 5.4, (T, t) => {
  stm(T); ridge();
  const k = stormK(T); xWall(T, seg(T, 3.0, 5.2), { cover: 0.6, top: 0 });
  holeAt34(HX + 80, GY + 6);
  let o = { eyes: 'closed', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, 0], sweat: 1, armL: [-8, -8], armR: [8, 8] };
  if (T < 1.3) Object.assign(o, { legR: [30, 70], lean: -4 });
  if (T >= 2.6) Object.assign(o, { eyes: 'wide', mouth: 'o', sweat: 0, look: [0.4, -1], armL: [-30, 50], armR: [30, 50], tilt: -3 });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.6 + 0.2 * k);
  exclaim(HX, 740, T, 2.7, 4.2, 0.9, '?');
});
function holeAt34(x, y) { ell(x, y + 4, 62, 34); fs('#07264A', 7, '#C6DAEE'); ell(x, y + 12, 44, 20); ctx.fillStyle = '#031630'; ctx.fill(); }
// ── B (5.4–13.0): 텐트가 없는데! · 참호를 파요 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stm(T); ridge(); holeAt34(HX + 80, GY + 6);
  haze2(T, 0.3);
  const run = T >= 11.0 && T < 12.9, wk = walkP(T, 5, 20, 14);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [0.9, 0], armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 3, shiver: 0.3 };
  if (T >= 8.3) Object.assign(o, { eyes: 'normal', mouth: 'flat', armL: [-30, 50], armR: [30, 50], tilt: 0, shiver: 0.2, look: [0.6, 0] });
  if (T >= 11.0) Object.assign(o, { eyes: 'determined', mouth: 'smirk', look: [1, 0], armL: [-8, -8], armR: [lerp(10, 100, eio(seg(T, 11.0, 11.5))), 100], shiver: 0, flip: -1 });
  HA(T, HX, GY, o);
  gust(T, 0.8 * stormK(T)); camEnd(); vignette(0.7);
  exclaim(HX, 740, T, 5.9, 7.0, 0.9, '!');
  inset(790, 740, 470, 420, T, 8.3, 10.6, (w2, h2) => trenchDia(w2, h2, T, seg(T, 8.4, 10.2)), '#EAF5FD');
});
// ── C (13.0–22.4): 벅벅 · 눈이 날려 · 손이 시려 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stm(T); ridge(); 
  const k = eio(seg(T, 13.6, 21.2));
  trench(T, TX, GY + 6, 360, k, null);
  haze2(T, 0.35);
  snowChunks(TX - 30, GY - 30, T, 13.6, 21.4, 7, 3, -1);
  const dg = Math.sin(T * 9), sh = T >= 17.8 && T < 20.0;
  let o = { eyes: 'determined', mouth: 'grit', open: 0.6, antStiff: 1, look: [0.9, 0.8], armL: [-60 + dg * 30, 110], armR: [60 - dg * 30, 110] };
  if (T >= 15.6 && T < 17.8) Object.assign(o, { eyes: 'closed', mouth: 'o', shiver: 0.3 });
  if (sh) Object.assign(o, { eyes: 'wide', mouth: 'chatter', armL: [-100, 100], armR: [90 + Math.sin(T * 20) * 20, 120], shiver: 0.6, look: [0.8, 0.5] });
  if (T >= 20.0) Object.assign(o, { eyes: 'determined', mouth: 'flat', shiver: 0.2, armL: [-60 + dg * 30, 110], armR: [60 - dg * 30, 110] });
  haCr(T, 190, GY, 0.82, o);
  gust(T, 0.8 * stormK(T)); camEnd(); vignette(0.7);
  exclaim(190, 740, T, 17.8, 19.0, 0.9, '!!');
  inset(790, 740, 470, 420, T, 20.0, 22.3, (w2, h2) => trenchDia(w2, h2, T, seg(T, 20.1, 22.0)), '#EAF5FD');
});
// ── D (22.4–31.0): 참호 완성 · 장갑 · 핫팩 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stm(T); ridge(); haze2(T, 0.3);
  const glove = T >= 26.0, hot = T >= 28.0;
  const warm = eio(seg(T, 28.0, 29.6));
  trench(T, TX, GY + 6, 360, 1, () => {
    let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, 0], armL: [-8, -8], armR: [8, 8], gloveR: glove };
    if (T >= 22.8 && T < 24.4) Object.assign(o, { armL: [-130, 150], armR: [130, 150] });
    else Object.assign(o, { eyes: 'normal', mouth: 'smile' });
    if (T >= 25.0 && T < 27.0) Object.assign(o, { eyes: 'determined', mouth: 'smirk', armR: [lerp(10, 90, eio(seg(T, 25.4, 26.0))), 100] });
    if (T >= 27.4 && T < 29.4) Object.assign(o, { eyes: 'determined', mouth: 'smirk', armR: [lerp(30, 70, eio(seg(T, 27.4, 28.0))), 120] });
    if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.5, armL: [-8, -8], armR: [8, 8] });
    HA(T, TX, GY + 78, o);
    if (hot) { ctx.save(); const g = ctx.createRadialGradient(TX, GY - 90, 10, TX, GY - 90, 150); g.addColorStop(0, `rgba(255,120,80,${0.5 * warm})`); g.addColorStop(1, 'rgba(255,120,80,0)'); ctx.fillStyle = g; ctx.fillRect(130, GY - 260, 400, 340); ctx.translate((TX + 12), GY - 78); ctx.rotate(-0.1); ctx.scale(1.2, 1.2); drawItemIconA(1, 0); ctx.restore(); }
  });
  flyI(T, 25.0, 26.0, 400, GY - 300, 380, GY - 150, () => { ctx.scale(1.6, 1.6); drawItemIconA(4, 0); });
  flyI(T, 27.4, 28.0, 450, GY - 340, (TX + 12), GY - 78, () => { ctx.scale(1.3, 1.3); drawItemIconA(1, 0); });
  if (T >= 22.8 && T < 23.9) sparkleBurst(TX, GY - 220, T, 22.8, 8);
  if (T >= 29.65 && T < 30.8) sparkleBurst(TX, GY - 260, T, 29.65, 10);
  gust(T, 0.7 * stormK(T)); camEnd(); vignette(0.7);
  exclaim(TX, 700, T, 22.8, 23.8, 0.9, '!');
});
// ── E (31.0–40.0): 몸을 낮추고 웅크린다 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stm(T); ridge(); haze2(T, 0.32);
  const cr = 1 - 0.3 * eio(seg(T, 31.6, 33.2));
  trench(T, TX, GY + 6, 360, 1, () => {
    const o = { eyes: T < 36.6 ? 'determined' : 'closed', mouth: T < 36.6 ? 'smirk' : 'smile', cheeks: 0.4, open: 0.8, antStiff: 1, look: [0.9, 0.2], armL: [-30, 150], armR: [30, -150], lean: 8 * eio(seg(T, 31.6, 33.2)), gloveR: true };
    haCr(T, TX, GY + 76, cr, o);
    ctx.save(); ctx.translate((TX + 12), GY - 78 + (1 - cr) * 120); ctx.rotate(-0.1); ctx.scale(1.0, 1.0); ctx.globalAlpha = 0.9; drawItemIconA(1, 0); ctx.restore();
  }, { drift: 0.9 });
  gust(T, 0.7 * stormK(T)); camEnd(); vignette(0.72);
  inset(790, 740, 470, 420, T, 33.8, 36.3, (w2, h2) => hotDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 잠잠해졌다 · 눈 속에 눈 두 개 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stm(T); ridge();
  const ek = eio(seg(T, 45.2, 45.9)); eyesInSnow(RX - 20, GY - 10, 1.0, T, ek, true);
  haze2(T, 0.32 * (1 - eio(seg(T, 40.4, 43.4))));
  const up = eio(seg(T, 40.2, 41.6)), cr = lerp(0.7, 1, up);
  trench(T, TX, GY + 6, 360, 1, () => {
    let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [0.9, -0.3], armL: [-8, -8], armR: [8, 8], gloveR: true };
    if (T >= 42.8) Object.assign(o, { eyes: 'happy', mouth: 'smile', cheeks: 0.3, look: [0.9, 0] });
    if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'normal', mouth: 'flat', look: [1, 0.3], tilt: -3 });
    if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, 0.3], armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 4, shiver: 0.4 });
    haCr(T, TX, GY + lerp(76, 56, up), cr, o);
  });
  gust(T, 0.7 * stormK(T)); camEnd(); vignette(0.7);
  exclaim(TX, 700, T, 44.8, 46.2, 0.9, '?'); exclaim(TX, 700, T, 47.4, 48.8, 1.0, '!!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 740, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.15 });
  xMound(RX, GY + 10, 560, 150, {}); trench(T, TX, GY + 6, 360, 1, () => HA(T, TX, GY + 56, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, gloveR: true }));
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 260, sunY: 760, sunR: 1.2, wind: 0.1 });
  xMound(RX + 40, GY + 10, 560, 150, {});
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1, gloveR: true });
  camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
