'use strict';
// ───────── 북극 DAY 1 (통산 25일째) · 땀이 가장 큰 적 ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[곰]]… 곰이다!', size: 90 }, { t0: 2.6, t1: 5.2, txt: '저쪽으로 가네… [[휴]].', size: 76 },
  { t0: 5.9, t1: 7.9, txt: '으, [[춥다]]! 일단 걷자!', size: 66 }, { t0: 8.3, t1: 10.2, txt: '움직이니까 [[따뜻]]하네!', size: 68 },
  { t0: 10.6, t1: 12.9, txt: '어? [[땀]]이 나기 시작했어!', size: 62 },
  { t0: 13.4, t1: 15.6, txt: '아직 괜찮아. [[계속]] 가자!', size: 64 }, { t0: 16.0, t1: 17.9, txt: '땀이 나면\n[[옷이 젖어요]]', size: 70 },
  { t0: 18.4, t1: 20.0, txt: '잠깐 [[쉬어]] 갈까?', size: 76 }, { t0: 20.4, t1: 22.4, txt: '으… [[으슬으슬]]해!', size: 84 },
  { t0: 22.8, t1: 25.0, txt: '젖은 옷은\n[[체온]]을 빼앗아요', size: 66 },
  { t0: 25.4, t1: 27.6, txt: '열이 나기 [[전]]에\n한 겹 벗자!', size: 66 }, { t0: 28.0, t1: 29.8, txt: '[[따뜻한 물]] 한 모금!', size: 68 },
  { t0: 30.2, t1: 32.0, txt: '아, [[살 것]] 같다!', size: 84 }, { t0: 32.4, t1: 34.3, txt: '쉴 때는 [[바로]] 입어요', size: 66 },
  { t0: 34.8, t1: 37.0, txt: '벗고 걸으니 [[땀]]이 안 나네!', size: 58 }, { t0: 37.4, t1: 39.4, txt: '멈추면 [[바로]] 입자!', size: 74 },
  { t0: 39.8, t1: 41.6, txt: '[[벗고]], 걷고, 입고', size: 74 }, { t0: 42.0, t1: 44.0, txt: '이제 [[땀]] 걱정 없겠어!', size: 66 },
  { t0: 44.5, t1: 47.6, txt: '가장 큰 적은 추위가\n아니라 [[땀]]이네!', size: 62 }, { t0: 48.0, t1: 50.3, txt: '이제 [[쉴 자리]]를 찾아볼까?', size: 62 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.9, t1: 1.9, txt: '쿵…쿵…', x: 800, y: 1000, size: 84, fill: '#DDEBF7', rot: 0.04, shake: 4 },
  { t0: 3.0, t1: 4.2, txt: '휘이잉…', x: 520, y: 600, size: 84, fill: '#FFFFFF', rot: -0.04 },
  { t0: 6.0, t1: 7.2, txt: '덜덜…', x: 160, y: 1000, size: 86, fill: '#BFE3FF', rot: -0.05, shake: 6 },
  { t0: 10.8, t1: 11.9, txt: '주르륵', x: 220, y: 1090, size: 76, fill: '#9BD4FF', rot: -0.05 },
  { t0: 21.0, t1: 22.4, txt: '덜덜덜…', x: 160, y: 1000, size: 92, fill: '#BFE3FF', rot: -0.05, shake: 9 },
  { t0: 26.4, t1: 27.4, txt: '휙!', x: 700, y: 1180, size: 90, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 28.6, t1: 29.7, txt: '꿀꺽', x: 760, y: 1280, size: 78, fill: '#FFD08A', rot: 0.05 },
  { t0: 38.0, t1: 39.0, txt: '척!', x: 700, y: 1150, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 4 },
];
function sweatBurst(x, y, T, t0, a = 1) { // 땀방울
  for (let i = 0; i < 4; i++) { const ph = (T * 1.4 + i * 0.27) % 1; ctx.save(); ctx.globalAlpha = a * (1 - ph) * 0.95; iconDrop(x + (i - 1.5) * 34, y + ph * 70, 11, '#9BD4FF'); ctx.restore(); }
}
function diagram(w, h, T, k) { // 땀 → 식음 → 체온 ↓
  ctx.fillStyle = '#EAF6FF'; ctx.fillRect(0, 0, w, h);
  txt('땀이 식으면?', w / 2, 52, 44, '#2F7FC0', { stroke: null });
  const cx = [w * 0.2, w * 0.5, w * 0.8], cy = h * 0.58;
  ctx.save(); ctx.globalAlpha = clamp(k * 2); iconDrop(cx[0], cy, 44, '#3AA7F0'); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.6); ctx.strokeStyle = '#2F7FC0'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const an = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(cx[1] - Math.cos(an) * 46, cy - Math.sin(an) * 46); ctx.lineTo(cx[1] + Math.cos(an) * 46, cy + Math.sin(an) * 46); ctx.stroke(); } ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 1.2); iconThermo(cx[2], cy, 54); ctx.fillStyle = '#EAF6FF'; ctx.fillRect(cx[2] - 8, cy - 40, 16, 28); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2 - 0.3); txt('→', (cx[0] + cx[1]) / 2, cy + 4, 56, '#2F7FC0', { stroke: null }); ctx.globalAlpha = clamp(k * 2 - 0.9); txt('→', (cx[1] + cx[2]) / 2, cy + 4, 56, '#2F7FC0', { stroke: null }); ctx.restore();
}
// ── A (0–5.4): 엘리베이터 문 밖 눈보라 · 곰이 지나간다 ──
defScene('A', 0, 5.4, (T, t) => {
  const z = 1 + 0.9 * eio(seg(t, 3.6, 5.3)), sh = shakeXY(T, 3 + 3 * Math.sin(T * 27));
  const open = 1, bear = 1 - 0.85 * eio(seg(t, 1.0, 4.2));
  camBegin(z, 540, 835, 540, 835, 0, sh); elevRoomA(T, open, '북극', bear);
  HA(T, 540, 1370, { eyes: t < 2.2 ? 'wide' : 'tired', mouth: t < 2.2 ? 'o' : 'flat', open: 0.8, antStiff: 1, shiver: 0.8, sweat: t < 2.2 ? 1 : 0, look: [0.3, -0.2], armL: [-8, -8], armR: [8, 8], fog: t > 2.6 ? 0.25 : 0 }, 1.2);
  camEnd(); vignette(0.7);
  exclaim(540, 700, T, 0.45, 1.9, 1.0, '!!');
});
// ── B (5.4–13.0): 얼음 평원 · 걷다 보니 땀 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stageA('plain', T, 300 + 70 * t, { sunX: 760, sunY: 640, wind: T < 8.3 ? 0.5 : 0.15 });
  const wk = walkP(T, 4.2, 18, 14), cold = T < 8.3, sw = T >= 10.6;
  HA(T, 500, 1440 - wk.bob * 0.4, Object.assign({ eyes: cold ? 'closed' : (sw ? 'wide' : 'happy'), mouth: cold ? 'chatter' : (sw ? 'o' : 'smile'), open: 0.7, shiver: cold ? 0.8 : 0, sweat: sw ? 1 : 0, antStiff: 1, look: [0.9, 0], fog: cold ? 0.15 : 0 }, wk, cold ? { armL: [-30, 60], armR: [30, 60] } : {}));
  breath(560, 1160, T, 0.55);
  if (sw) sweatBurst(430, 1160, T, 10.6, eoBack(seg(T, 10.7, 11.2)));
  if (T >= 10.6 && T < 12.9) steamPuffs(500, 1210, T, 5, 170, 70, 0.5, 4);
  aFore(T, 300 + 70 * t); camEnd(); vignette();
  exclaim(500, 760, T, 10.6, 12.0, 0.9, '!');
});
// ── C (13.0–25.0): 계속 걷다 쉬면 으슬으슬 ──
defScene('C', 13.0, 25.0, (T, t) => {
  stageA('plain', T, 480 + (T < 18.4 ? 60 * t : 60 * 5.4), { sunX: 740, sunY: 620, wind: 0.15 });
  const walking = T < 18.4, wk = walkP(T, 4.6, 20, 14), hx = 500, chill = T >= 20.4, soaked = T >= 16.0;
  haruAt0(T, hx, walking ? 1440 - wk.bob * 0.4 : 1440, Object.assign({ eyes: chill ? 'closed' : (walking ? 'normal' : 'tired'), mouth: chill ? 'chatter' : 'flat', open: 0.6, shiver: chill ? 1 : 0, sweat: soaked && !chill ? 1 : 0, antStiff: 1, look: [0.9, 0.1] }, walking ? wk : (chill ? { armL: [-40, 70], armR: [40, 70] } : { armL: [-8, -8], armR: [8, 8], tilt: 4 })));
  if (soaked && !chill) { steamPuffs(hx, 1210, T, 5, 190, 80, 0.6, 5); sweatBurst(hx - 70, 1160, T, 16, 1); }
  if (chill) { frostMarks(hx, 1440, 1.1, eoBack(seg(T, 20.6, 22.0))); breath(hx + 60, 1160, T, 0.5); }
  aFore(T, 480); camEnd(); vignette();
  inset(810, 790, 440, 420, T, 22.8, 25.0, (w, h) => diagram(w, h, T, seg(T, 22.9, 24.3)), '#EAF6FF');
  exclaim(hx, 760, T, 20.4, 21.6, 0.9, '!?');
});
function haruAt0(T, x, feet, o) { HA(T, x, feet, o); }
// ── D (25.0–34.5): 한 겹 벗고 · 따뜻한 물 ──
defScene('D', 25.0, 34.5, (T, t) => {
  stageA('plain', T, 520, { sunX: 740, sunY: 620, wind: 0.1 });
  const off = T >= 26.3, hx = 480;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, look: [0.8, 0], antStiff: 1, shiver: T < 26.3 ? 0.8 : 0, coat: off ? 0 : 1, sweat: 0 };
  if (T < 26.3) Object.assign(o, { eyes: 'determined', mouth: 'flat', armL: [-30, 40], armR: [30, 40] });
  else if (T < 28.0) Object.assign(o, { holdR: coatProp, armR: [50, 70], armL: [-10, -10] });
  else if (T < 30.2) Object.assign(o, { holdR: tumblerProp(T, 0.9), armR: [lerp(40, 110, eio(seg(T, 28.2, 28.8))), lerp(70, 130, eio(seg(T, 28.2, 28.8)))], armL: [-60, 60], eyes: 'closed', mouth: 'smile' });
  else Object.assign(o, { eyes: 'happy', mouth: 'big', holdR: coatProp, armR: [50, 70], armL: [-10, -10], cheeks: 0.4 });
  HA(T, hx, 1440, o);
  if (T >= 26.2 && T < 27.0) sparkleBurst(hx, 1150, T, 26.25, 8);
  if (T >= 28.8 && T < 31.6) steamPuffs(hx + 130, 1210, T, 5, 150, 40, 0.7, 6);
  aFore(T, 520); camEnd(); vignette();
});
// ── E (34.5–44.0): 벗고 걷고, 쉬면 바로 입기 ──
defScene('E', 34.5, 44.0, (T, t) => {
  const walking = T < 38.0, cam = 520 + 70 * Math.min(t, 3.5);
  stageA('plain', T, cam, { sunX: 700, sunY: 640, wind: 0.1 });
  const wk = walkP(T, 4.6, 20, 14), on = T >= 38.2;
  const hx = 500;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, 0], antStiff: 1, coat: on ? 1 : 0 };
  if (walking) Object.assign(o, wk, { holdR: coatProp, armR: [40 + wk.armR[0] * 0.3, 70] });
  else if (T < 38.2) Object.assign(o, { eyes: 'determined', armL: [-40, 40], armR: [60, 70], holdR: coatProp });
  else Object.assign(o, { armL: [-8, -8], armR: [8, 8], eyes: 'happy', mouth: 'big', cheeks: 0.4 });
  HA(T, hx, walking ? 1440 - wk.bob * 0.4 : 1440, o);
  if (walking) breath(hx + 60, 1160, T, 0.4);
  if (T >= 38.1 && T < 38.9) sparkleBurst(hx, 1150, T, 38.15, 8);
  aFore(T, cam); camEnd(); vignette();
});
// ── F (44.0–50.5): 가장 큰 적은 땀 ──
defScene('F', 44.0, 50.5, (T, t) => {
  stageA('plain', T, 600, { sunX: 700, sunY: 660, wind: 0.08 });
  HA(T, 520, 1440, { eyes: T < 47.8 ? 'happy' : 'normal', mouth: 'smile', open: 0.8, look: [0.9, -0.2], antStiff: 1, armL: [-8, -8], armR: T < 47.6 ? [120, 130] : [8, 8], holdR: T < 47.6 ? tumblerProp(T, 0.7) : undefined, antWave: 0 });
  breath(580, 1160, T, 0.35); aFore(T, 600); camEnd(); vignette();
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 600, { sunX: 700, sunY: 660, wind: 0.08 });
  HA(T, 520, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, armL: [-8, -8], armR: [8, 8] });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 완료 · 앞머리 안테나가 곧게 언다 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 600, { sunX: 300, sunY: 900, sunR: 1.2, wind: 0.05 });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 560, 1440, { eyes: salute ? 'determined' : 'happy', mouth: salute ? 'smirk' : 'smile', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.4, 0.1], antStiff: 1, fog: 0.95 * eio(seg(T, 57.5, 59)), snow: 1 });
  frostMarks(560, 1440, 1.1, 0.7); aFore(T, 600); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
