'use strict';
// ───────── 북극 DAY 6 (통산 30일째) · 곰이 오는 냄새 ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[텀블러]]를 돌려줬네!', size: 70 }, { t0: 2.6, t1: 5.2, txt: '게다가 [[생선]]까지 선물!', size: 66 },
  { t0: 5.9, t1: 7.9, txt: '눈 동굴에서 [[생선]] 파티!', size: 62 }, { t0: 8.3, t1: 10.6, txt: '음식 냄새는\n[[멀리]]까지 퍼져요', size: 66 },
  { t0: 11.0, t1: 12.9, txt: '냠냠, [[맛있다]]!', size: 78 },
  { t0: 13.4, t1: 15.2, txt: '응? [[쿵쿵]] 소리가?', size: 72 }, { t0: 15.6, t1: 17.4, txt: '[[곰]]이 오고 있어!', size: 80 },
  { t0: 17.8, t1: 19.6, txt: '[[냄새]]를 따라온 거야!', size: 66 }, { t0: 20.0, t1: 22.3, txt: '북극곰은 먼 곳의\n[[냄새]]도 맡아요', size: 64 },
  { t0: 22.8, t1: 24.6, txt: '생선을 [[멀리]] 치워야 해!', size: 62 }, { t0: 25.0, t1: 27.0, txt: '[[쇼핑백]]에 담아서!', size: 74 },
  { t0: 27.4, t1: 29.4, txt: '[[립밤]]으로 입구를 막자!', size: 64 }, { t0: 29.6, t1: 31.0, txt: '냄새 [[차단]] 완료!', size: 78 },
  { t0: 31.4, t1: 33.4, txt: '저 [[멀리]] 묻고 오자!', size: 72 }, { t0: 33.8, t1: 36.2, txt: '음식은 잠자리에서\n[[멀리]] 두세요', size: 64 },
  { t0: 36.6, t1: 39.0, txt: '[[바람]] 아래쪽에 묻자!', size: 68 },
  { t0: 40.4, t1: 42.4, txt: '자, 이제 [[안전]]해!', size: 76 }, { t0: 42.8, t1: 44.4, txt: '곰이 [[그쪽]]으로 가네!', size: 70 },
  { t0: 44.8, t1: 47.0, txt: '[[동굴]]은 무사하겠다!', size: 68 }, { t0: 47.4, t1: 50.3, txt: '먹는 곳과 자는 곳은\n[[따로]]!', size: 66 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 1.0, t1: 2.1, txt: '타닥타닥', x: 760, y: 1150, size: 76, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 3.3, t1: 4.4, txt: '반짝!', x: 580, y: 1060, size: 86, fill: '#FFF08A', rot: -0.05 },
  { t0: 6.4, t1: 7.5, txt: '냠냠', x: 560, y: 1040, size: 80, fill: '#FFD08A', rot: 0.05 },
  { t0: 8.6, t1: 9.7, txt: '킁킁…', x: 800, y: 980, size: 74, fill: '#7FD08A', rot: -0.05 },
  { t0: 13.6, t1: 14.8, txt: '쿵…쿵…', x: 790, y: 1150, size: 96, fill: '#DDEBF7', rot: 0.05, shake: 8 },
  { t0: 16.0, t1: 17.2, txt: '쿵쿵쿵!', x: 780, y: 1120, size: 104, fill: '#FF9A8A', rot: -0.05, shake: 11 },
  { t0: 20.5, t1: 21.7, txt: '킁킁킁', x: 760, y: 1060, size: 84, fill: '#7FD08A', rot: 0.05, shake: 4 },
  { t0: 26.1, t1: 27.1, txt: '쏙!', x: 560, y: 1040, size: 88, fill: '#FFD08A', rot: -0.05, shake: 4 },
  { t0: 28.0, t1: 29.1, txt: '쓱싹쓱싹', x: 640, y: 1040, size: 72, fill: '#F7B6C8', rot: 0.05, shake: 4 },
  { t0: 29.8, t1: 30.9, txt: '딱!', x: 560, y: 1000, size: 92, fill: '#BFE3FF', rot: -0.05 },
  { t0: 31.8, t1: 33.0, txt: '뽀득뽀득', x: 760, y: 1300, size: 72, fill: '#FFFFFF', rot: 0.05, shake: 3 },
  { t0: 37.0, t1: 38.0, txt: '푹푹!', x: 420, y: 1250, size: 86, fill: '#FFFFFF', rot: -0.05, shake: 6 },
  { t0: 42.8, t1: 44.0, txt: '쿵…쿵…', x: 800, y: 1130, size: 88, fill: '#DDEBF7', rot: 0.05, shake: 6 },
  { t0: 46.0, t1: 47.2, txt: '킁킁', x: 300, y: 1000, size: 78, fill: '#7FD08A', rot: -0.05 },
  { t0: 56.9, t1: 58.0, txt: '띵!', x: 880, y: 800, size: 110, fill: '#FFD08A', rot: 0.06, shake: 8 },
];
const HX = 330, GY = 1380, IX = 880;
function igBG(dx = 0) { xMound(IX + dx, GY - 12, 520, 270, { door: 1, glow: 1, vent: 1 }); }
function bearAt(T, u, o = {}) { // u: 0(멀리)~1(가까이)
  const x = o.x == null ? lerp(760, 720, u) : o.x, y = lerp(1005, 1330, u), s = lerp(0.15, 0.82, u);
  xBear(x, y, s, T, Object.assign({ flip: -1, spd: 3 }, o));
}
function eatFish(T) { return xFishHold; }
function kitchenDia(w, h, T, k) { // 먹는 곳 ↔ 자는 곳 멀리
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = '#F8FBFE'; ctx.fillRect(0, h * 0.7, w, h * 0.3); ctx.strokeStyle = '#9CC4E4'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, h * 0.7); ctx.lineTo(w, h * 0.7); ctx.stroke();
  xMound(w * 0.2, h * 0.7, 150, 78, { door: 1, glow: 1 });
  ctx.save(); ctx.translate(w * 0.82, h * 0.62); ctx.scale(0.9, 0.9); xBag(0.7, { sealed: true }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2); ctx.strokeStyle = '#E8423B'; ctx.fillStyle = '#E8423B'; ctx.lineWidth = 7; ctx.lineCap = 'round'; const a0 = w * 0.34, a1 = w * 0.7, ay = h * 0.4; ctx.beginPath(); ctx.moveTo(a0 + 14, ay); ctx.lineTo(a1 - 14, ay); ctx.stroke();
  for (const [px, d] of [[a0 + 6, 1], [a1 - 6, -1]]) { ctx.beginPath(); ctx.moveTo(px, ay); ctx.lineTo(px + d * 18, ay - 13); ctx.lineTo(px + d * 18, ay + 13); ctx.closePath(); ctx.fill(); }
  txt('멀리!', (a0 + a1) / 2, ay - 40, 48, '#E8423B', { stroke: '#fff', sw: 8 }); ctx.restore();
  txt('잠자리', w * 0.2, h * 0.9, 30, '#2F7FC0', { stroke: null }); txt('음식', w * 0.82, h * 0.9, 30, '#2F7FC0', { stroke: null });
}
function sniffDia(w, h, T, k) { // 곰의 후각
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  ctx.save(); ctx.translate(w * 0.3, h * 0.78); xBear(0, 0, 0.62, T, { walk: 0, eyes: 'closed', dip: -24 }); ctx.restore();
  ctx.save(); ctx.globalAlpha = clamp(k * 2); xScent(w * 0.66, h * 0.52, T, 4, 0.9, 0); xScent(w * 0.8, h * 0.62, T + 0.4, 4, 0.9, 0); ctx.restore();
  ctx.save(); ctx.translate(w * 0.84, h * 0.76); ctx.scale(0.8, 0.8); xFish(0.6, { frozen: true }); ctx.restore();
  txt('냄새를 따라와요', w / 2, h - 36, 34, '#2F7FC0', { stroke: null });
}
// ── A (0–5.4): 여우가 텀블러와 생선을 놓고 감 ──
defScene('A', 0, 5.4, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.08 });
  igBG();
  const drop = T >= 1.2, got = T >= 3.2;
  if (drop) { ctx.save(); drawTumbler(560, GY - 22, 0.25, 1.0, 0, T); ctx.restore(); }
  if (drop && !got) { ctx.save(); ctx.translate(640, GY - 8); xFish(0.6, { frozen: true }); ctx.restore(); }
  let fx = null, fl = -1, run = 1;
  if (T < 1.0) fx = lerp(1300, 700, eio(seg(T, 0.1, 1.0)));
  else if (T < 1.5) { fx = 700; run = 0; fl = -1; }
  else { fl = 1; fx = lerp(700, 1400, eio(seg(T, 1.5, 3.0))); }
  if (fx < 1330) xFox(fx, GY + 6, 0.9, T, { flip: fl, run, spd: 16, hop: 0 });
  let o = { eyes: 'happy', mouth: 'big', open: 0.8, look: [0.9, 0.3], antStiff: 1, cheeks: 0.4, armL: [-8, -8], armR: [8, 8] };
  if (T >= 2.6 && T < 3.2) Object.assign(o, { eyes: 'sparkle', armR: [lerp(8, 70, eio(seg(T, 2.7, 3.2))), 80] });
  if (got) Object.assign(o, { holdR: xFishHold, armR: [lerp(70, 110, eio(seg(T, 3.2, 3.9))), 120], eyes: 'sparkle' });
  HA(T, HX, GY, o);
  if (T >= 3.2 && T < 4.2) sparkleBurst(HX + 130, GY - 250, T, 3.25, 8);
  aFore(T, 400); camEnd(); vignette();
});
// ── B (5.4–13.0): 동굴 앞 생선 파티 · 냄새가 퍼짐 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.08 });
  igBG();
  if (T >= 11.0) bearAt(T, seg(T, 11.0, 22.4) * 0.05, {});
  const bite = Math.abs(Math.sin((T - 6.0) * 2.4)), a1 = T < 8.3 ? bite : 0.3 + 0.7 * bite;
  HA(T, HX, GY, { eyes: 'closed', mouth: bite > 0.7 ? 'big' : 'smile', open: 0.8, look: [0.9, 0], antStiff: 1, cheeks: 0.5, holdR: xFishHold, armR: [lerp(60, 140, a1), lerp(80, 150, a1)], armL: [-8, -8], tilt: Math.sin(T * 3) * 2 });
  if (T >= 8.0) { ctx.save(); ctx.globalAlpha = eio(seg(T, 8.0, 8.8)); xScent(HX + 120, GY - 300, T, 4, 0.9, 1); xScent(HX + 300, GY - 330, T + 0.3, 4, 0.9, 1); xScent(HX + 500, GY - 360, T + 0.6, 4, 0.8, 1); ctx.restore(); }
  aFore(T, 400); camEnd(); vignette();
});
// ── C (13.0–22.4): 곰이 다가옴 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.08 });
  igBG();
  const u = 0.05 + 0.95 * eio(seg(T, 13.0, 22.4));
  bearAt(T, u, { dip: T > 20 ? -10 + Math.sin(T * 6) * 6 : 0 });
  xScent(HX + 300, GY - 330, T, 4, 0.7, 1);
  let o = { eyes: 'wide', mouth: 'o', open: 0.7, look: [0.9, 0.2], antStiff: 1, armL: [-8, -8], armR: [8, 8], holdR: xFishHold };
  if (T < 15.4) Object.assign(o, { eyes: 'wide', mouth: 'o', armR: [60, 80], tilt: -6 });
  else if (T < 17.8) Object.assign(o, { eyes: 'wide', mouth: 'o', shiver: 0.8, armL: [-110, 100], armR: [110, 100], tilt: Math.sin(T * 12) * 4 });
  else Object.assign(o, { eyes: 'determined', mouth: 'flat', shiver: 0.3, armR: [70, 90], armL: [-30, 40] });
  HA(T, HX, GY, o);
  aFore(T, 400); camEnd(); vignette();
  exclaim(HX, 740, T, 13.4, 14.6, 0.9, '?'); exclaim(HX, 740, T, 15.6, 17.0, 1.0, '!!'); exclaim(HX, 740, T, 17.8, 18.9, 0.9, '!');
  inset(800, 700, 460, 420, T, 20.0, 22.3, (w2, h2) => sniffDia(w2, h2, T, seg(T, 20.2, 21.4)), '#EAF5FD');
});
// ── D (22.4–31.0): 쇼핑백에 담고 립밤으로 밀봉 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.08 });
  igBG();
  bearAt(T, 1, { x: lerp(720, 750, seg(T, 22.4, 31.0)), dip: -18 + Math.sin(T * 5) * 8 });
  const sealed = T >= 29.6, inBag = T >= 26.0;
  const scent = T < 29.6 ? 1 - 0.8 * eio(seg(T, 26.0, 27.3)) : 0; if (scent > 0.05) xScent(HX + 300, GY - 330, T, 4, 0.7 * scent, 1);
  let o = { eyes: 'determined', mouth: 'flat', open: 0.7, look: [0.5, 0.6], antStiff: 1, armL: [-8, -8], armR: [60, 80], holdR: xFishHold };
  if (T >= 25.0 && T < 27.4) Object.assign(o, { holdR: xBagHold({ fish: inBag }, 0.8), armR: [60, 90], eyes: 'normal' });
  else if (T >= 27.4 && T < 29.6) { const rub = Math.abs(Math.sin((T - 27.6) * 8)); Object.assign(o, { holdR: xBagHold({ sealed: T > 28.2 }, 0.8), holdL: xBalmHold, armR: [60, 90], armL: [lerp(30, 70, rub), 80], eyes: 'determined', mouth: 'smirk' }); }
  else if (sealed) Object.assign(o, { holdR: xBagHold({ sealed: true }, 0.8), armR: [60, 90], eyes: 'happy', mouth: 'big', cheeks: 0.4 });
  HA(T, HX, GY, o);
  if (T >= 26.0 && T < 26.8) sparkleBurst(HX + 130, GY - 260, T, 26.05, 6);
  if (T >= 29.6 && T < 30.6) sparkleBurst(HX + 130, GY - 260, T, 29.65, 10);
  aFore(T, 400); camEnd(); vignette();
});
// ── E (31.0–40.0): 멀리 가서 묻기 ──
defScene('E', 31.0, 40.0, (T, t) => {
  const walkT = seg(T, 31.0, 36.4), sc = 120 * walkT * walkT * 0.0 + 700 * eio(walkT); // 월드가 오른쪽으로 밀림
  stageA('plain', T, 400 - sc, { sunX: 760 + sc * 0.4, sunY: 480, sunR: 1.2, wind: 0.1 });
  igBG(sc); bearAt(T, 1, { x: 750 + sc, dip: -18 });
  const wk = walkP(T, 4.4, 20, 14), walking = T < 36.4, dig = T >= 36.6 && T < 38.4;
  const bx = 300 + 0; // 묻는 자리 화면 좌표(스크롤 후)
  if (T >= 38.4) { const pk = eoBack(seg(T, 38.4, 38.8)); ctx.save(); ctx.translate(bx, GY); ctx.scale(pk, pk); xMound(0, 0, 220, 76); ctx.restore(); }
  if (T >= 36.6 && T < 38.4) { ctx.save(); ell(bx, GY + 6, 56, 14); ctx.fillStyle = '#35506E'; ctx.fill(); ctx.restore(); }
  let o = { eyes: 'determined', mouth: 'smile', open: 0.7, antStiff: 1, look: [-0.9, 0.2], armL: [-8, -8], armR: [8, 8], flip: -1, holdR: xBagHold({ sealed: true, fish: true }, 0.7) };
  let hx = 560;
  if (walking) Object.assign(o, wk, { armR: [40 + wk.armR[0] * 0.3, 70], bob: undefined });
  else if (dig) { const d = Math.abs(Math.sin((T - 36.6) * 5)); Object.assign(o, { lean: 22, armL: [lerp(40, 90, d), 80], armR: [60, 90], eyes: 'determined' }); hx = 440; }
  else { Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, holdR: undefined, armR: [120, 140], lean: 0 }); hx = 440; }
  if (T < 36.6) hx = lerp(560, 440, eio(seg(T, 35.4, 36.4)));
  HA(T, hx, walking ? GY - wk.bob * 0.4 : GY, o);
  if (dig) for (let i = 0; i < 4; i++) { const ph = (T * 2.4 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ell(bx + 30 + i * 16, GY - 20 - ph * 90, 10, 8); fs('#FFFFFF', 4, '#9DB4D2'); ctx.restore(); }
  if (T >= 38.4 && T < 39.2) sparkleBurst(bx, GY - 60, T, 38.45, 8);
  aFore(T, 400 - sc); camEnd(); vignette();
  inset(830, 700, 500, 420, T, 33.8, 36.3, (w2, h2) => kitchenDia(w2, h2, T, seg(T, 34.0, 35.6)), '#EAF5FD');
});
// ── F (40.0–50.5): 곰이 묻은 쪽으로 감 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.1 });
  xMound(1020, 1038, 180, 78, { door: 1, glow: 1, vent: 1 });
  ctx.save(); ctx.translate(240, GY); xMound(0, 0, 220, 76); ctx.restore();
  const u = seg(T, 42.0, 46.6), bxp = lerp(1220, 270, eio(u)), sniff = T >= 46.4;
  if (T >= 42.0) xBear(bxp, 1190, 0.5, T, { flip: -1, spd: 3, walk: u < 1 ? 1 : 0, dip: sniff ? 26 + Math.sin(T * 6) * 8 : 0 });
  let o = { eyes: 'happy', mouth: 'big', open: 0.8, look: [-0.9, 0.2], antStiff: 1, cheeks: 0.3, armL: [-8, -8], armR: [8, 8], flip: -1 };
  let hx = 560;
  if (T < 42.8) Object.assign(o, { eyes: 'happy', armR: [120, 140] });
  else if (T < 44.8) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-30, 40], armR: [30, 40], flip: -1 });
  else if (T < 47.0) Object.assign(o, { eyes: 'normal', mouth: 'smile', flip: 1, look: [0.9, 0], armR: [8, 8] });
  else Object.assign(o, { eyes: 'happy', mouth: 'big', flip: 1, armR: [120, 140], cheeks: 0.4 });
  HA(T, hx, GY, o);
  aFore(T, 400); camEnd(); vignette();
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.08 });
  igBG();
  HA(T, 560, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 · 멀리서 띵 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 400, { sunX: 260, sunY: 760, sunR: 1.2, wind: 0.08 });
  const open = T < 57.0 ? 1 : 1 - eio(seg(T, 57.0, 59.2));
  ctx.save(); ell(880, 1112, 150, 20); ctx.fillStyle = 'rgba(120,150,190,.3)'; ctx.fill(); ctx.restore(); xIceElev(880, 1100, 0.58, T, open, { label: '↓' });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  const startled = T >= 57.0;
  HA(T, 500, GY, { eyes: startled ? 'wide' : 'determined', mouth: startled ? 'o' : 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, startled ? -0.3 : 0.3], antStiff: 1 });
  if (T >= 56.9 && T < 58.2) exclaim(500, 740, T, 56.95, 58.2, 1.0, '!?');
  aFore(T, 400); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
