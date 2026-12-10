'use strict';
// ───────── 남극 DAY 5 (통산 35일째) · 펭귄처럼 ─────────
const CARDV = ['하나, 야생동물과 거리 두기', '둘, 번갈아 바깥쪽 맡기', '셋, 몸을 붙여 바람 막기'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '너였구나, [[펭귄]]!', size: 72, v: 'H' }, { t0: 2.6, t1: 5.2, txt: '[[어디]] 가는 거야?', size: 70, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '저기 [[무리]]다!', size: 80, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '야생동물과는\n[[거리]]를 둬요', size: 62, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '[[멀리서]] 구경하자!', size: 70, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '다들 [[딱 붙어]] 있네!', size: 66, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[바깥쪽]]은 춥겠다!', size: 68, v: 'H' },
  { t0: 17.8, t1: 19.6, txt: '어? [[자리]]를 바꾸네!', size: 66, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '[[번갈아]]\n바깥쪽을 맡아요', size: 62, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[교대]]하는 거구나!', size: 70, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[핫팩]]아, 안아줘!', size: 70, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[텀블러]]도 꼭!', size: 76, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '우린 [[한 팀]]이야!', size: 68, v: 'H' },
  { t0: 31.4, t1: 33.4, txt: '[[번갈아]] 서 보자!', size: 72, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '동료와 [[몸을 붙이고]]\n번갈아 바람막이', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '이번엔 [[내 차례]]!', size: 70, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '자, [[허들링]] 시작!', size: 72, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '…[[아무도]] 안 와!', size: 70, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '펭귄이\n[[외면]]하네…', size: 70, v: 'H' }, { t0: 47.4, t1: 50.3, txt: '어? [[손끝]]이 하얘!', size: 76, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.9, t1: 2.0, txt: '빼꼼', x: 800, y: 1020, size: 84, fill: '#FFF08A', rot: 0.05 },
  { t0: 3.2, t1: 4.4, txt: '뒤뚱뒤뚱', x: 800, y: 1120, size: 78, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 8.5, t1: 9.7, txt: '꽥꽥', x: 800, y: 1010, size: 76, fill: '#BFE3FF', rot: -0.05, shake: 4 },
  { t0: 15.8, t1: 16.8, txt: '휘이잉', x: 640, y: 760, size: 84, fill: '#DDEBF7', rot: 0.05, shake: 4 },
  { t0: 18.0, t1: 19.2, txt: '뒤뚱뒤뚱', x: 640, y: 1000, size: 76, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 25.3, t1: 26.4, txt: '꼬옥', x: 640, y: 1070, size: 90, fill: '#FFB07A', rot: 0.05 },
  { t0: 27.7, t1: 28.8, txt: '꼬옥', x: 650, y: 1060, size: 86, fill: '#FFD08A', rot: -0.05 },
  { t0: 38.0, t1: 39.0, txt: '휘이잉', x: 700, y: 780, size: 84, fill: '#DDEBF7', rot: 0.05, shake: 4 },
  { t0: 44.6, t1: 45.8, txt: '휙', x: 700, y: 1000, size: 90, fill: '#FF9A8A', rot: -0.05, shake: 6 },
  { t0: 47.6, t1: 48.8, txt: '헉!', x: 200, y: 980, size: 112, fill: '#FF9A8A', rot: -0.06, shake: 10 },
];
const HX = 330, GY = 1380, RX = 900;
const cam = T => camWalk(T, [[3.2, 8.0]]);
const HUD_X = 800; // 펭귄 무리 화면 위치 (정지 후)
const HWX = HUD_X + 720; // 무리의 월드 x
function stg(T, wind = 0.1) { stageA('plain', T, 520 + cam(T) * 0.5, { sunX: 760, sunY: 500, sunR: 1.2, wind }); }
function hug(o = {}) { return Object.assign({ armL: [-30, 150], armR: [30, -150] }, o); }
// ── A (0–5.4): 눈 속의 눈은 펭귄! ──
defScene('A', 0, 5.4, (T, t) => {
  const cw = cam(T); stg(T, 0.08);
  xMound(RX - cw, GY + 10, 560, 150, {});
  const ek = 1 - eio(seg(T, 0.7, 1.1)); eyesInSnow(RX - cw - 20, GY - 10, 1.0, T, ek, true);
  // 펭귄이 눈 더미 뒤에서 나타나 뒤뚱뒤뚱 오른쪽으로
  const pk = eoBack(seg(T, 0.8, 1.4)), pxo = T < 2.8 ? 0 : (T - 2.8) * 150;
  if (T >= 0.8) xPeng(RX - cw + 60 + pxo, GY + 34, 0.74 * pk, T, { flip: 1, still: T < 2.8, spd: 7, eyes: T < 2.8 ? 'wide' : 'normal', flap: T < 2.8 ? Math.sin(T * 14) * 0.15 : 0 });
  let o = { eyes: 'happy', mouth: 'big', open: 0.8, antStiff: 1, look: [0.9, 0], armL: [-8, -8], armR: [8, 8], cheeks: 0.3 };
  if (T >= 0.45 && T < 2.3) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-30, 50], armR: [30, 50] });
  if (T >= 1.6 && T < 2.6) Object.assign(o, { eyes: 'happy', mouth: 'big', armL: [-60, 90], armR: [60, 90] });
  if (T >= 2.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', look: [1, 0.1] });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 0.9, 1.9, 0.9, '!');
});
// ── B (5.4–13.0): 따라가다 무리 발견 · 거리 두기 ──
defScene('B', 5.4, 13.0, (T, t) => {
  const cw = cam(T); stg(T, 0.08);
  xMound(RX - cw, GY + 10, 560, 150, {});
  const hx = HWX - cw; xHuddle(hx, 1230, 0.72, T, {});
  const walking = T < 8.0, wk = walkP(T, 3.8, 18, 14);
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.1], armL: [-8, -8], armR: [8, 8] };
  if (walking) Object.assign(o, wk);
  if (T >= 5.9 && T < 8.0) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [lerp(10, 100, eio(seg(T, 5.9, 6.4))), 100] });
  if (T >= 8.3 && T < 11.0) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [8, 8] });
  if (T >= 11.0) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armL: [-70, 90], armR: [70, 90] });
  HA(T, HX, GY - (walking ? wk.bob * 0.4 : 0), o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 5.9, 7.0, 0.9, '!');
  inset(790, 740, 470, 420, T, 8.3, 10.6, (w2, h2) => distDia(w2, h2, T, seg(T, 8.4, 10.2)), '#EAF5FD');
});
// ── C (13.0–22.4): 딱 붙은 무리 · 번갈아 자리 교대 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T, 0.1);
  xMound(RX - cam(8), GY + 10, 560, 150, {});
  xHuddle(HUD_X, 1230, 0.72, T, {});
  const sw = Math.sin(T * 1.6);
  let o = { eyes: 'wide', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0.2], armL: [-8, -8], armR: [8, 8], cheeks: 0.3 };
  if (T >= 15.6 && T < 17.8) Object.assign(o, { eyes: 'normal', mouth: 'flat', shiver: 0.2, look: [1, 0.3], armL: [-30, 150], armR: [30, -150] });
  if (T >= 17.8 && T < 20.0) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, 0.2], armR: [100, 100] });
  if (T >= 20.0) Object.assign(o, { eyes: 'happy', mouth: 'smile', look: [1, 0.2] });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 17.8, 19.0, 0.9, '!'); exclaim(HX, 740, T, 13.4, 14.4, 0.8, '!');
  inset(790, 740, 470, 420, T, 20.0, 22.3, (w2, h2) => huddleDia(w2, h2, T, seg(T, 20.1, 22.1)), '#EAF5FD');
});
// ── D (22.4–31.0): 핫팩 · 텀블러와 허들링 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T, 0.1);
  xMound(RX - cam(8), GY + 10, 560, 150, {});
  xHuddle(HUD_X + 40, 1230, 0.66, T, {});
  let o = { eyes: 'sparkle', mouth: 'big', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] };
  if (T >= 22.8 && T < 24.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [100, 100] });
  if (T >= 24.6) Object.assign(o, hug({ eyes: 'determined', mouth: 'smirk' }));
  if (T >= 29.6) Object.assign(o, hug({ eyes: 'happy', mouth: 'big', cheeks: 0.5 }));
  HA(T, HX, GY, o);
  // 가슴에 안은 핫팩 · 텀블러
  const hk = eoBack(seg(T, 25.2, 25.7)), tk = eoBack(seg(T, 27.6, 28.1));
  if (hk > 0.01) { ctx.save(); ctx.translate(HX - 22, GY - 166 + (T >= 29.6 ? Math.sin(T * 8) * 3 : 0)); ctx.rotate(-0.25); ctx.scale(1.3 * hk, 1.3 * hk); drawItemIconA(1, 0); ctx.restore(); }
  if (tk > 0.01) { ctx.save(); ctx.translate(HX + 30, GY - 160); ctx.rotate(0.22); ctx.scale(1.35 * tk, 1.35 * tk); drawItemIconA(0, 0); ctx.restore(); }
  if (T >= 29.65 && T < 30.8) sparkleBurst(HX, GY - 330, T, 29.65, 10);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 22.8, 23.8, 0.9, '!');
});
// ── E (31.0–40.0): 번갈아 서 보기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T, 0.3);
  xMound(RX - cam(8), GY + 10, 560, 150, {});
  xHuddle(HUD_X + 40, 1230, 0.66, T, {});
  const sh = Math.sin(T * 3.2), x = HX + 110 * (0.5 + 0.5 * Math.sin((T - 31.4) * 1.5));
  let o = hug({ eyes: 'determined', mouth: 'smirk', open: 0.8, antStiff: 1, look: [1, 0.2], tilt: sh * 3 });
  if (T >= 36.6) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4 });
  HA(T, x, GY, o);
  ctx.save(); ctx.translate(x - 22, GY - 166); ctx.rotate(-0.25); ctx.scale(1.3, 1.3); drawItemIconA(1, 0); ctx.restore();
  ctx.save(); ctx.translate(x + 30, GY - 160); ctx.rotate(0.22); ctx.scale(1.35, 1.35); drawItemIconA(0, 0); ctx.restore();
  camEnd(); vignette(0.6);
  inset(790, 740, 470, 420, T, 33.8, 36.3, (w2, h2) => turnDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 혼자 허들링 · 외면 · 손끝이 하얘 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T, 0.25);
  xMound(RX - cam(8), GY + 10, 560, 150, {});
  const back = T >= 44.4; xHuddle(HUD_X + 40, 1230, 0.66, T, { flip: back ? -1 : undefined, still: back });
  // 가까운 펭귄 한 마리가 휙 돌아섬
  const tk = eio(seg(T, 44.6, 45.4)); xPeng(640, GY - 20, 0.5, T, { flip: lerp(-1, 1, clamp(tk * 1.2)) < 0 ? -1 : 1, still: true, eyes: 'normal' });
  const sh = Math.sin(T * 14);
  let o = hug({ eyes: 'determined', mouth: 'smirk', open: 0.8, antStiff: 1, look: [1, 0.2], shiver: 0.25 });
  if (T >= 42.8 && T < 44.8) Object.assign(o, { eyes: 'normal', mouth: 'flat', look: [1, 0.5], sweat: 1 });
  if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'tired', mouth: 'frown', look: [1, 0.6], shiver: 0.3 });
  if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-100 + sh * 10, 100], armR: [30, -150], look: [-0.4, 0.8], shiver: 0.5, tilt: sh * 3 });
  HA(T, HX, GY, o);
  if (T < 47.4) { ctx.save(); ctx.translate(HX - 22, GY - 166); ctx.rotate(-0.25); ctx.scale(1.3, 1.3); drawItemIconA(1, 0); ctx.restore(); ctx.save(); ctx.translate(HX + 30, GY - 160); ctx.rotate(0.22); ctx.scale(1.35, 1.35); drawItemIconA(0, 0); ctx.restore(); }
  camEnd(); vignette(0.65);
  exclaim(HX, 740, T, 42.8, 43.8, 0.8, '…'); exclaim(HX, 740, T, 47.4, 48.8, 1.0, '!!');
  inset(790, 760, 460, 420, T, 47.6, 50.2, (w2, h2) => handDia(w2, h2, T, eio(seg(T, 47.8, 49.0)), { title: '어? 손끝이…' }), '#EAF5FD');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T, 0.12); xMound(RX - cam(8), GY + 10, 560, 150, {}); xHuddle(HUD_X + 40, 1230, 0.66, T, {});
  HA(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 260, sunY: 760, sunR: 1.2, wind: 0.1 });
  xHuddle(850, 1200, 0.6, T, { still: true });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 400, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
