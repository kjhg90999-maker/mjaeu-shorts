'use strict';
// ───────── 남극 DAY 2 (통산 32일째) · 하얀 어둠 ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '앗, [[눈보라]]다!', size: 84 }, { t0: 2.6, t1: 5.2, txt: '앞이 [[하나도]] 안 보여!', size: 70 },
  { t0: 5.9, t1: 7.9, txt: '일단 [[직진]]하자!', size: 78 }, { t0: 8.3, t1: 10.6, txt: '눈보라엔\n[[기다리는]] 게 최선이에요', size: 58 },
  { t0: 11.0, t1: 12.9, txt: '괜찮아, [[쭉쭉]] 가자!', size: 70 },
  { t0: 13.4, t1: 15.2, txt: '한참 [[왔는데]]…', size: 80 }, { t0: 15.6, t1: 17.4, txt: '어? 저 [[발자국]]은?', size: 72 },
  { t0: 17.8, t1: 19.6, txt: '[[내]] 발자국이잖아!', size: 70 }, { t0: 20.0, t1: 22.3, txt: '앞이 안 보이면\n[[원]]을 그리며 걸어요', size: 58 },
  { t0: 22.8, t1: 24.6, txt: '[[같은 자리]]였어!', size: 78 }, { t0: 25.0, t1: 27.0, txt: '[[쇼핑백]]을 표식으로!', size: 64 },
  { t0: 27.4, t1: 29.4, txt: '[[장갑]]도 표식으로!', size: 68 }, { t0: 29.6, t1: 31.0, txt: '이제 [[안 헷갈려]]!', size: 72 },
  { t0: 31.4, t1: 33.4, txt: '표식까지만 [[가보자]]!', size: 66 }, { t0: 33.8, t1: 36.2, txt: '표식을 남기며\n[[짧게]] 이동해요', size: 64 },
  { t0: 36.6, t1: 39.0, txt: '다음 표식으로 [[한 걸음]]!', size: 60 },
  { t0: 40.4, t1: 42.4, txt: '어? 눈보라가 [[걷히네]]!', size: 64 }, { t0: 42.8, t1: 44.4, txt: '[[표식]]이 줄줄이!', size: 72 },
  { t0: 44.8, t1: 47.0, txt: '어? 근데\n[[둥글게]]…', size: 72 }, { t0: 47.4, t1: 50.3, txt: '또 [[원]]을 그렸어?!', size: 74 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.5, t1: 1.8, txt: '쏴아아!', x: 700, y: 880, size: 110, fill: '#FFFFFF', rot: -0.05, shake: 10 },
  { t0: 2.8, t1: 4.0, txt: '휘이잉', x: 780, y: 620, size: 92, fill: '#DDEBF7', rot: 0.05, shake: 6 },
  { t0: 6.3, t1: 7.5, txt: '뚜벅뚜벅', x: 760, y: 1160, size: 76, fill: '#9CC4E4', rot: 0.04 },
  { t0: 15.7, t1: 16.8, txt: '멈칫', x: 800, y: 1090, size: 84, fill: '#FF9A8A', rot: 0.05, shake: 4 },
  { t0: 26.3, t1: 27.3, txt: '꾹!', x: 760, y: 1130, size: 96, fill: '#FFD08A', rot: -0.05, shake: 6 },
  { t0: 28.3, t1: 29.3, txt: '꾹!', x: 900, y: 960, size: 96, fill: '#FFD08A', rot: 0.05, shake: 6 },
  { t0: 34.5, t1: 35.4, txt: '꾹', x: 860, y: 1100, size: 76, fill: '#FFD08A', rot: -0.05 },
  { t0: 41.0, t1: 42.2, txt: '샤아악', x: 760, y: 820, size: 90, fill: '#BFE3FF', rot: -0.05 },
  { t0: 47.6, t1: 48.8, txt: '헉!', x: 190, y: 980, size: 112, fill: '#FF9A8A', rot: -0.06, shake: 10 },
];
const HX = 330, GY = 1380;
// 월드 스크롤: 6.2~15.6 · 31.4~40.0 걷는다 (150px/s)
function camW(T) { const a = clamp((T - 6.2) / 9.4) * 9.4, b = clamp((T - 31.4) / 8.6) * 8.6; return 150 * (a + b); }
function foot(x, y, a = 0.75) { ell(x, y, 20, 8.5, -0.1); ctx.save(); ctx.globalAlpha = Math.min(1, a * 1.25); ctx.fillStyle = 'rgba(70,115,170,1)'; ctx.fill(); ctx.restore(); }
function trail(T, tEnd) { const cw = camW(T), hw = HX + cw; for (let k = 0; k < 40; k++) { const wx = 280 + k * 70; if (wx > hw - 60) break; const x = wx - cw; if (x < -40 || x > W + 40) continue; foot(x, GY + 16 + (k % 2) * 22, 0.7 * clamp(1.2 - Math.abs(x - HX) / 900)); } }
function mk(x, y, kind, s = 1, a = 1, T = 0) { // 표식: 막대 + 쇼핑백/장갑
  if (a <= 0.01 || s <= 0.01) return;
  ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s * 1.3, s * 1.3); ctx.lineCap = 'round';
  ell(0, 4, 42, 12); fs('#FFFFFF', 4, '#9DB4D2');
  ctx.strokeStyle = OL; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -190); ctx.stroke();
  ctx.strokeStyle = '#C99A5B'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -190); ctx.stroke();
  ctx.save(); ctx.translate(0, -190); ctx.rotate(Math.sin(T * 3 + x * 0.01) * 0.06);
  if (kind === 0) { ctx.translate(0, 56); xBag(0.62); } else { ctx.translate(0, -12); ctx.scale(1.7, 1.7); drawItemIconA(4, 0); }
  ctx.restore(); ctx.restore();
}
function ringMarks(T, a = 1, cx = 540, cy = GY - 24, rx = 450, ry = 78) {
  const L = []; for (let i = 0; i < 6; i++) { const ang = i / 6 * TAU + 0.12; L.push([cx + Math.cos(ang) * rx, cy + Math.sin(ang) * ry, [0, 1, 0, 1, 1, 0][i], 0.95 + 0.2 * Math.sin(ang), Math.sin(ang)]); }
  L.sort((p, q) => p[1] - q[1]); return L;
}
function drawRing(T, a, back) {
  if (back) { ctx.save(); ctx.globalAlpha = a; ctx.strokeStyle = 'rgba(70,115,170,.75)'; ctx.lineWidth = 7; ctx.setLineDash([2, 24]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(540, GY - 24, 450, 78, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
  for (const [x, y, k, s, sn] of ringMarks(T)) { if ((sn < 0) === back) mk(x, y, k, s, a, T); }
}
function whiteDia(w, h, T, k) { // 눈보라엔 멈춤
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const s = eoBack(seg(k, 0, 0.35)); ctx.save(); ctx.translate(w / 2, h * 0.38); ctx.scale(s, s);
  ell(0, 0, 84, 84); fs('#E8423B', 8, '#FFFFFF'); ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-52, -14, 104, 28); ctx.restore();
  txt('눈보라엔 멈춰요', w / 2, h * 0.74, 40, '#2F7FC0', { stroke: null }); txt('걷히길 기다리기', w / 2, h * 0.88, 34, '#E8423B', { stroke: null });
}
function markDia(w, h, T, k) { // 보이는 표식까지만
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  txt('보이는 표식까지만!', w / 2, 52, 36, '#2F7FC0', { stroke: null });
  const y = h * 0.6, xs = [0.14, 0.38, 0.62, 0.86].map(f => w * f), hx = lerp(xs[0], xs[2], eio(k));
  ctx.save(); ctx.strokeStyle = 'rgba(110,150,190,.9)'; ctx.lineWidth = 5; ctx.setLineDash([2, 18]); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(xs[0], y); ctx.lineTo(hx, y); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.strokeStyle = 'rgba(43,143,216,.55)'; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.arc(hx, y, w * 0.26, 0, TAU); ctx.stroke(); ctx.restore();
  xs.forEach((x, i) => { const on = Math.abs(x - hx) < w * 0.26 + 4; ell(x, y, 14, 14); fs(on ? '#E8423B' : '#C9D6E2', 5); });
  ell(hx, y, 17, 17); fs('#2B8FD8', 5);
  txt('시야', hx, y - w * 0.26 - 18, 28, '#2B8FD8', { stroke: null });
}
function haze(T, a) { if (a > 0.01) xWhiteout(T, a); }
// ── A (0–5.4): 눈보라가 덮친다 ──
defScene('A', 0, 5.4, (T, t) => {
  stageA('plain', T, 300, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.1 + 0.6 * seg(T, 0.5, 3.0) });
  xWall(T, seg(T, 0.4, 3.0), { cover: 1.3, top: 300 });
  haze(T, 0.94 * eio(seg(T, 2.3, 3.6)));
  const sw = Math.sin(T * 7);
  let o = { eyes: 'normal', mouth: 'flat', open: 0.8, look: [0.9, 0], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  if (T >= 1.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.9, -0.2], armL: [-30, 50], armR: [30, 50], tilt: -3 });
  if (T >= 2.6) Object.assign(o, { armL: [-20 - sw * 24, 70], armR: [20 + sw * 24, 70], tilt: sw * 4, shiver: 0.3, look: [0.4, 0] });
  HA(T, HX, GY, o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 0.5, 1.8, 0.9, '!'); exclaim(HX, 740, T, 2.6, 4.0, 0.9, '?!');
});
// ── B (5.4–13.0): 일단 직진! ──
defScene('B', 5.4, 13.0, (T, t) => {
  stageA('plain', T, 300 + camW(T) * 0.5, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.5 });
  haze(T, 0.9);
  trail(T);
  const wlk = T >= 7.9, wk = walkP(T, 3.8, 18, 14);
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, look: [0.9, 0], antStiff: 1, armL: [-8, -8], armR: [8, 8], shiver: 0.2 };
  if (T >= 5.9) Object.assign(o, { eyes: 'determined', mouth: 'smirk', armR: [lerp(10, 100, eio(seg(T, 5.9, 6.4))), 100], shiver: 0 });
  if (T >= 6.2) Object.assign(o, wk, { armR: [60, 90] });
  if (T >= 11.0) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.3 });
  HA(T, HX, GY - (T >= 6.2 ? wk.bob * 0.4 : 0), o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 5.9, 7.0, 0.9, '!');
  inset(790, 740, 440, 420, T, 8.3, 10.6, (w2, h2) => whiteDia(w2, h2, T, seg(T, 8.4, 10.2)), '#EAF5FD');
});
// ── C (13.0–22.4): 어? 내 발자국 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stageA('plain', T, 300 + camW(T) * 0.5, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.5 });
  haze(T, 0.9);
  trail(T);
  // 앞쪽에 보이는 발자국 (= 내 발자국)
  const ak = eio(seg(T, 15.8, 16.8));
  for (let i = 0; i < 6; i++) { const x = 560 + i * 78; foot(x, GY + 16 + (i % 2) * 22, 0.75 * ak * clamp(seg(T, 15.8 + i * 0.12, 16.6 + i * 0.12))); }
  const walking = T < 15.6, wk = walkP(T, 3.8, 18, 14), shock = T >= 17.8 && T < 19.8;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, 0], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  if (walking) Object.assign(o, wk);
  else if (T < 17.8) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.9, 0.5], armL: [-30, 50], armR: [30, 50], tilt: -3 });
  else if (shock) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.9, 0.6], armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 3 });
  else Object.assign(o, { eyes: 'normal', mouth: 'flat', look: [0.6, -0.2], armL: [-8, -8], armR: [8, 8] });
  HA(T, HX, GY - (walking ? wk.bob * 0.4 : 0), o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 17.8, 19.2, 0.9, '!?'); exclaim(HX, 740, T, 15.7, 16.8, 0.9, '?');
  inset(790, 730, 480, 440, T, 20.0, 22.3, (w2, h2) => xTopView(w2, h2, T, eio(seg(T, 20.2, 22.0)), { title: '앞이 안 보이면 원을 그려요' }), '#F4F9FD');
});
// ── D (22.4–31.0): 쇼핑백과 장갑으로 표식 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stageA('plain', T, 300 + camW(T) * 0.5, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.5 });
  haze(T, 0.9);
  trail(T);
  const p1 = eoBack(seg(T, 26.5, 26.9)), p2 = eoBack(seg(T, 28.5, 28.9));
  mk(650, GY - 18, 0, 0.9 * p1, 1, T); mk(920, GY - 4, 1, 0.95 * p2, 1, T);
  // 날아가는 소지품
  const fly = (t0, t1, x1, y1, drawF) => { if (T < t0 || T > t1) return; const k = eio(seg(T, t0, t1)), x = lerp(HX + 150, x1, k), y = lerp(GY - 260, y1, k) - Math.sin(k * Math.PI) * 140; ctx.save(); ctx.translate(x, y); ctx.rotate(k * 3); drawF(); ctx.restore(); };
  fly(25.9, 26.5, 650, GY - 180, () => xBag(0.55)); fly(28.0, 28.55, 920, GY - 200, () => { ctx.scale(1.6, 1.6); drawItemIconA(4, 0); });
  let o = { eyes: 'closed', mouth: 'wobble', open: 0.6, look: [0.5, 0.3], antStiff: 1, armL: [-8, -8], armR: [8, 8], tilt: Math.sin(T * 5) * 3 };
  if (T >= 24.0) Object.assign(o, { eyes: 'wide', mouth: 'o', tilt: 0, look: [0.9, -0.3] });
  if (T >= 24.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big' });
  if (T >= 25.0 && T < 25.9) Object.assign(o, { holdR: xBagHold({}, 0.8), armR: [lerp(30, 80, eio(seg(T, 25.1, 25.8))), 90], eyes: 'determined', mouth: 'smirk' });
  if (T >= 25.9 && T < 27.4) Object.assign(o, { armR: [lerp(120, 20, eio(seg(T, 25.9, 26.6))), 100], eyes: 'determined', mouth: 'smirk' });
  if (T >= 27.4 && T < 28.0) Object.assign(o, { holdR: xGloveHold, armR: [lerp(30, 80, eio(seg(T, 27.5, 27.95))), 90], eyes: 'determined', mouth: 'smirk' });
  if (T >= 28.0 && T < 29.6) Object.assign(o, { armR: [lerp(120, 20, eio(seg(T, 28.0, 28.7))), 100], eyes: 'determined', mouth: 'smirk' });
  if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armR: [60, 90], armL: [-60, 90] });
  HA(T, HX, GY, o);
  if (T >= 29.65 && T < 30.8) sparkleBurst(HX, GY - 330, T, 29.65, 10);
  if (T >= 26.5 && T < 27.2) sparkleBurst(650, GY - 160, T, 26.5, 5); if (T >= 28.5 && T < 29.2) sparkleBurst(920, GY - 160, T, 28.5, 5);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 24.6, 25.4, 0.9, '!'); exclaim(HX, 740, T, 22.8, 23.9, 0.8, '…');
});
// ── E (31.0–40.0): 표식을 남기며 짧게 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stageA('plain', T, 300 + camW(T) * 0.5, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.5 });
  haze(T, 0.9);
  const cw = camW(T), C0 = camW(31.0);
  trail(T);
  const L = [[640 + C0, 0, 0, 31], [910 + C0, 1, 0, 31], [camW(34.6) + HX + 430, 0, 1, 34.6], [camW(36.6) + HX + 430, 1, 1, 36.6], [camW(38.6) + HX + 430, 0, 1, 38.6]];
  for (const [wx, kind, nw, tp] of L) { const x = wx - cw, s = nw ? eoBack(seg(T, tp, tp + 0.4)) : 1, a = clamp(1.3 - Math.abs(x - HX) / 520); mk(x, GY - 18 + kind * 14, kind, 0.95 * s, a, T); }
  const wk = walkP(T, 3.8, 18, 14), planting = [34.6, 36.6, 38.6].some(p => T > p - 0.4 && T < p + 0.6);
  let o = { eyes: 'determined', mouth: 'smirk', open: 0.8, look: [0.9, 0], antStiff: 1 };
  Object.assign(o, wk); if (T >= 31.4 && T < 34.0) Object.assign(o, { eyes: 'happy', mouth: 'smile' });
  if (planting) Object.assign(o, { armR: [100, 100], mouth: 'big' });
  HA(T, HX, GY - wk.bob * 0.4, o);
  camEnd(); vignette(0.6);
  inset(790, 740, 480, 420, T, 33.8, 36.3, (w2, h2) => markDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 눈보라가 걷히자 표식이 원 모양 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stageA('plain', T, 740, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.5 - 0.35 * seg(T, 41, 44) });
  drawRing(T, 1, true);
  const hx = lerp(HX + 100, 540, eio(seg(T, 40, 41.6))), sw = Math.sin((T - 42.8) * 2.2);
  const wk = walkP(T, 3.8, 18, 14), walking = T < 41.6;
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, 0], antStiff: 1 };
  if (walking) Object.assign(o, wk);
  if (T >= 42.8 && T < 44.8) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [sw, 0], tilt: sw * 5, flip: sw < 0 ? -1 : 1 });
  else if (T >= 44.8 && T < 47.4) Object.assign(o, { eyes: 'normal', mouth: 'flat', look: [0.8, 0.5], armL: [-30, 50], armR: [30, 50], tilt: -3, sweat: 1 });
  else if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 4, shiver: 0.4 });
  HA(T, hx, walking ? GY - wk.bob * 0.4 : GY, o);
  drawRing(T, 1, false);
  haze(T, 0.92 * (1 - eio(seg(T, 40.4, 43.6))));
  camEnd(); vignette(0.7);
  exclaim(540, 740, T, 44.8, 46.0, 0.9, '?'); exclaim(540, 740, T, 47.4, 48.8, 1.0, '!!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 740, { sunX: 760, sunY: 500, sunR: 1.2, wind: 0.2 });
  drawRing(T, 1, true);
  HA(T, 540, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1 });
  drawRing(T, 1, false);
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 · 표식의 원 한가운데 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 260, sunY: 760, sunR: 1.2, wind: 0.15 });
  drawRing(T, 1, true);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  drawRing(T, 1, false);
  camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
