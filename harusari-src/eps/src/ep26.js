'use strict';
// ───────── 북극 DAY 2 (통산 26일째) · 눈이 눈을 멀게 한다 ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '와, [[눈이 부셔]]!', size: 84 }, { t0: 2.6, t1: 5.2, txt: '눈이 [[따끔따끔]]해…', size: 76 },
  { t0: 5.9, t1: 7.9, txt: '앞이 [[하얗게]]만 보여!', size: 70 }, { t0: 8.3, t1: 10.6, txt: '눈과 얼음이\n[[햇빛]]을 반사해요', size: 66 },
  { t0: 11.0, t1: 12.9, txt: '그대로 두면\n[[눈이 상해요]]', size: 66 },
  { t0: 13.4, t1: 15.2, txt: '[[선글라스]]가 있었지!', size: 70 }, { t0: 15.6, t1: 17.4, txt: '안경 위에 [[겹쳐]] 쓰자!', size: 66 },
  { t0: 17.8, t1: 19.6, txt: '오, [[훨씬]] 낫다!', size: 80 }, { t0: 20.0, t1: 22.3, txt: '앗! [[미끄러졌다]]!', size: 80 },
  { t0: 22.8, t1: 24.6, txt: '[[얼음 틈]]으로 빠졌어!', size: 68 }, { t0: 25.0, t1: 27.0, txt: '어떡하지… 아, [[쇼핑백]]!', size: 62 },
  { t0: 27.4, t1: 29.4, txt: '종이에 [[가는 틈]]을 내고…', size: 62 }, { t0: 29.6, t1: 31.0, txt: '[[눈가리개]] 완성!', size: 76 },
  { t0: 31.4, t1: 33.4, txt: '빛이 [[확]] 줄었어!', size: 80 }, { t0: 33.8, t1: 36.2, txt: '가는 틈만 있어도\n[[빛]]이 줄어요', size: 64 },
  { t0: 36.6, t1: 39.0, txt: '이제 [[똑바로]] 걸을 수 있겠어!', size: 58 },
  { t0: 40.4, t1: 42.4, txt: '앞이 [[좁게]] 보이네…', size: 72 }, { t0: 42.8, t1: 44.4, txt: '[[아야]]!', size: 100 },
  { t0: 44.8, t1: 47.0, txt: '가끔은 [[고개]]를 돌려 보자!', size: 62 }, { t0: 47.4, t1: 50.3, txt: '눈을 지키는 것도\n[[생존]]이야!', size: 70 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.8, txt: '번쩍!', x: 760, y: 560, size: 100, fill: '#FFF08A', rot: 0.05, shake: 6 },
  { t0: 3.0, t1: 4.2, txt: '따끔', x: 200, y: 1000, size: 80, fill: '#FF9A8A', rot: -0.05, shake: 4 },
  { t0: 6.0, t1: 7.2, txt: '하얘…', x: 540, y: 700, size: 100, fill: '#FFFFFF', rot: 0.03 },
  { t0: 15.9, t1: 16.8, txt: '척!', x: 800, y: 840, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 4 },
  { t0: 20.4, t1: 21.4, txt: '미끌!', x: 720, y: 1180, size: 94, fill: '#BFE3FF', rot: 0.05, shake: 6 },
  { t0: 22.3, t1: 23.5, txt: '또르르…', x: 800, y: 1330, size: 80, fill: '#DDEBF7', rot: -0.05 },
  { t0: 27.5, t1: 28.5, txt: '쭉쭉', x: 720, y: 1150, size: 84, fill: '#FFD08A', rot: 0.05, shake: 4 },
  { t0: 42.6, t1: 43.6, txt: '쿵!', x: 400, y: 1080, size: 110, fill: '#FF9A8A', rot: -0.06, shake: 10 },
];
function shadesProp(s = 1) { ctx.save(); ctx.scale(s, s); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-60, -6); ctx.lineTo(60, -6); ctx.lineWidth = 9; ctx.strokeStyle = OL; ctx.stroke();
  for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 32, 12, 32, 26, 0, 0, TAU); fs('#1B2233', 6); ctx.beginPath(); ctx.moveTo(sd * 32 - 16, 0); ctx.lineTo(sd * 32 - 4, -10); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-60, -6); ctx.lineTo(-86, -22); ctx.moveTo(60, -6); ctx.lineTo(86, -22); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke(); ctx.restore(); }
function shadesHold(a) { ctx.save(); ctx.translate(0, -40); ctx.rotate(0.2); shadesProp(0.9); ctx.restore(); }
function bagShape(s = 1, o = {}) { ctx.save(); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-52, -40); ctx.lineTo(52, -40); ctx.lineTo(62, 70); ctx.lineTo(-62, 70); ctx.closePath(); fs('#D8A66B', 7);
  ctx.beginPath(); ctx.moveTo(-26, -40); ctx.quadraticCurveTo(-26, -86, -4, -86); ctx.moveTo(26, -40); ctx.quadraticCurveTo(26, -86, 4, -86); ctx.lineWidth = 8; ctx.strokeStyle = OL; ctx.stroke();
  ctx.fillStyle = 'rgba(255,255,255,.7)'; ctx.fillRect(-26, 8, 52, 22);
  if (o.slits) { for (const sd of [-1, 1]) { rrect(sd * 22 - 14, -12, 28, 6, 3); ctx.fillStyle = '#2A1B10'; ctx.fill(); } } ctx.restore(); }
function bagHold(slits) { return a => { ctx.save(); ctx.translate(0, -50); ctx.rotate(0.15); bagShape(0.8, { slits }); ctx.restore(); }; }
function glareDiagram(w, h, T, k) { // 햇빛 → 얼음 → 눈
  const g = ctx.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#BFE6FF'); g.addColorStop(1, '#F4FAFF'); ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
  sunDisc(80, 90, T); ctx.fillStyle = '#E8F4FC'; ctx.fillRect(0, h * 0.72, w, h * 0.28); ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, h * 0.72); ctx.lineTo(w, h * 0.72); ctx.stroke();
  const ex = w * 0.8, ey = h * 0.42; ell(ex, ey, 40, 26); fs('#fff', 6); ell(ex + 8, ey, 13, 13); fs('#2A2218', 3);
  ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.strokeStyle = '#F2C230'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.setLineDash([24, 14]); ctx.lineDashOffset = -T * 130;
  const u = clamp(k * 2); ctx.beginPath(); ctx.moveTo(110, 120); ctx.lineTo(lerp(110, w * 0.45, clamp(u)), lerp(120, h * 0.72, clamp(u))); ctx.stroke();
  if (k > 0.5) { const v = clamp((k - 0.5) * 2); ctx.beginPath(); ctx.moveTo(w * 0.45, h * 0.72); ctx.lineTo(lerp(w * 0.45, ex - 40, v), lerp(h * 0.72, ey, v)); ctx.stroke(); } ctx.restore();
  txt('눈·얼음이 빛을 반사해요', w / 2, h - 36, 34, '#2F7FC0', { stroke: null });
}
// ── A (0–5.4) ──
defScene('A', 0, 5.4, (T, t) => {
  stageA('plain', T, 300 + 70 * t, { sunX: 700, sunY: 430, sunR: 1.5, glare: 0.5 + 0.2 * t / 5, wind: 0.05 });
  const wk = walkP(T, 4.2, 18, 14);
  HA(T, 520, 1440 - wk.bob * 0.4, Object.assign({ eyes: T < 2.4 ? 'wide' : 'closed', mouth: 'flat', open: 0.6, look: [0.9, -0.8], antStiff: 1, tilt: 3 }, wk, T > 0.7 ? { armL: [-30, 90], armR: [30, 90] } : {}));
  aFore(T, 300 + 70 * t); camEnd(); vignette();
});
// ── B (5.4–13.0): 하얗게만 보인다 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stageA('plain', T, 520, { sunX: 700, sunY: 430, sunR: 1.6, glare: 0.8, wind: 0.05 });
  HA(T, 500, 1440, { eyes: 'closed', mouth: 'frown', open: 0.5, look: [0.5, -0.2], antStiff: 1, armL: [-40, 120], armR: [40, 120], tilt: Math.sin(T * 3) * 3 });
  aFore(T, 520); camEnd();
  const w = eio(seg(T, 5.6, 7.4)) * (1 - 0.35 * seg(T, 8.6, 9.6)); ctx.save(); ctx.globalAlpha = 0.55 * w; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, W, H); ctx.restore();
  vignette();
  inset(840, 900, 400, 370, T, 8.3, 12.9, (w2, h2) => glareDiagram(w2, h2, T, seg(T, 8.5, 10.6)), '#BFE6FF');
});
// ── C (13.0–22.4): 선글라스 · 미끄러짐 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stageA('plain', T, 520, { sunX: 700, sunY: 430, sunR: 1.5, glare: T < 17.8 ? 0.8 : 0.45, wind: 0.05 });
  const wearing = T >= 17.6 && T < 20.4, slip = T >= 20.4;
  let o = { eyes: T < 13.4 ? 'closed' : 'happy', mouth: 'smile', open: 0.8, look: [0.9, -0.1], antStiff: 1, shades: wearing ? 1 : 0, armL: [-8, -8], armR: [8, 8] };
  if (T < 13.4) Object.assign(o, { eyes: 'closed', mouth: 'frown', armL: [-40, 120], armR: [40, 120] });
  else if (T < 17.6) Object.assign(o, { holdR: shadesHold, armR: [lerp(30, 100, eio(seg(T, 13.6, 14.4))), lerp(60, 110, eio(seg(T, 13.6, 14.4)))] });
  else if (T < 20.4) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4 });
  else Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-120, -80], armR: [120, 80], lean: -6 });
  HA(T, 520, 1440, o);
  if (T >= 20.9 && T < 22.4) { const u = seg(T, 20.9, 21.8); ctx.save(); ctx.translate(lerp(520, 640, u), lerp(1000, 1430, u * u)); ctx.rotate(u * 5); shadesProp(0.9); ctx.restore(); }
  if (T >= 17.6 && T < 18.5) sparkleBurst(520, 1000, T, 17.7, 8);
  aFore(T, 520); camEnd(); vignette();
  exclaim(520, 760, T, 20.4, 21.6, 0.9, '!!');
});
// ── D (22.4–31.0): 얼음 틈 · 쇼핑백 눈가리개 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stageA('plain', T, 520, { sunX: 700, sunY: 430, sunR: 1.5, glare: 0.8, wind: 0.05 });
  // 얼음 틈
  ctx.save(); ctx.strokeStyle = '#2C5A82'; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(610, 1440); ctx.lineTo(660, 1465); ctx.lineTo(640, 1500); ctx.lineTo(700, 1530); ctx.stroke(); ctx.strokeStyle = '#0F2C46'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore();
  let o = { eyes: 'wide', mouth: 'o', open: 0.7, look: [0.7, 0.5], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  if (T < 25.0) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-30, 60], armR: [30, 60], tilt: -6 });
  else if (T < 27.4) Object.assign(o, { eyes: 'normal', mouth: 'smile', holdR: bagHold(false), armR: [lerp(10, 70, eio(seg(T, 25.4, 26.2))), lerp(10, 100, eio(seg(T, 25.4, 26.2)))] });
  else if (T < 29.6) Object.assign(o, { eyes: 'determined', mouth: 'smirk', holdR: bagHold(T > 28.8), armR: [70, 100], armL: [-60, 80] });
  else Object.assign(o, { eyes: 'happy', mouth: 'big', goggle: 1, cheeks: 0.4 });
  HA(T, 500, 1440, o);
  if (T >= 29.5 && T < 30.5) sparkleBurst(500, 1000, T, 29.55, 8);
  aFore(T, 520); camEnd(); vignette();
});
// ── E (31.0–40.0): 눈가리개로 걷기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  const cam = 520 + 70 * t; stageA('plain', T, cam, { sunX: 700, sunY: 430, sunR: 1.5, glare: 0.25, wind: 0.05 });
  const wk = walkP(T, 4.2, 18, 14), w2 = T >= 36.6;
  HA(T, 520, 1440 - (w2 ? wk.bob * 0.4 : 0), Object.assign({ eyes: 'happy', mouth: 'big', open: 0.8, look: [0.9, 0], antStiff: 1, goggle: 1, cheeks: 0.4 }, w2 ? wk : { armR: [120, 140], armL: [-8, -8] }));
  aFore(T, cam); camEnd(); vignette();
  pin('가는 틈만 있어도', '빛이 확 줄어요', 760, 800, 560, 1000, T, 33.9, 36.2);
});
// ── F (40.0–50.5): 좁은 시야 · 쿵 ──
defScene('F', 40.0, 50.5, (T, t) => {
  const cam = 700 + 70 * Math.min(t, 3.6); stageA('plain', T, cam, { sunX: 700, sunY: 430, sunR: 1.5, glare: 0.25, wind: 0.05 });
  const bump = T >= 42.7, wk = walkP(T, 4.2, 18, 14), hx = T < 42.7 ? lerp(420, 700, seg(T, 40.0, 42.7)) : 700;
  // 큰 얼음 덩어리
  ctx.save(); ctx.translate(900, 1450); ctx.scale(1.4, 1.4); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-70, -120); ctx.lineTo(-10, -180); ctx.lineTo(70, -110); ctx.lineTo(100, 0); ctx.closePath(); fs('#DCEBF6', 6, '#A9C8E0'); ctx.restore();
  let o = { eyes: bump ? 'wide' : 'normal', mouth: bump ? 'o' : 'flat', open: 0.6, look: [0.9, 0], antStiff: 1, goggle: T < 47.4 ? 1 : 1 };
  if (T < 42.7) Object.assign(o, wk, { lean: 4 });
  else if (T < 44.8) Object.assign(o, { lean: -8, armL: [-60, 40], armR: [60, 40], eyes: 'wide', mouth: 'o', antStiff: 1, rot: 0 });
  else Object.assign(o, { armL: [-8, -8], armR: T > 47.4 ? [120, 140] : [8, 8], eyes: 'happy', mouth: 'smile', tilt: T < 47.0 ? Math.sin(T * 4) * 5 : 0, look: [0.9, 0] });
  HA(T, hx, 1440 - (T < 42.7 ? wk.bob * 0.4 : 0), o);
  if (T >= 42.7 && T < 43.8) sparkleBurst(hx + 40, 1000, T, 42.75, 8);
  aFore(T, cam); camEnd(); vignette();
  exclaim(hx, 700, T, 42.7, 44.0, 1.0, '!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 760, { sunX: 700, sunY: 430, sunR: 1.5, glare: 0.25, wind: 0.05 });
  HA(T, 520, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, goggle: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 · 얼음 덩어리에게 경례 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 760, { sunX: 300, sunY: 700, sunR: 1.3, glare: 0.25, wind: 0.05 });
  ctx.save(); ctx.translate(180, 1450); ctx.scale(1.2, 1.2); ctx.beginPath(); ctx.moveTo(-90, 0); ctx.lineTo(-70, -120); ctx.lineTo(-10, -180); ctx.lineTo(70, -110); ctx.lineTo(100, 0); ctx.closePath(); fs('#DCEBF6', 6, '#A9C8E0'); ctx.restore();
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 640, 1440, { flip: -1, eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [-0.9, 0.1], antStiff: 1, goggle: 1, shades: 1 });
  aFore(T, 760); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
