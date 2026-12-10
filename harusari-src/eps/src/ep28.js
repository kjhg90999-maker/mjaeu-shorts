'use strict';
// ───────── 북극 DAY 4 (통산 28일째) · 이글루는 아무나 짓나? ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '영상에서 봤어! [[이글루]]!', size: 66 }, { t0: 2.6, t1: 5.2, txt: '[[블록]]을 쌓으면 되겠지!', size: 66 },
  { t0: 5.9, t1: 7.9, txt: '자, [[블록]]을 쌓아볼까!', size: 66 }, { t0: 8.3, t1: 10.6, txt: '푸석한 눈은\n[[쉽게 부서져요]]', size: 66 },
  { t0: 11.0, t1: 12.9, txt: '어어, 자꾸 [[부서져]]!', size: 72 },
  { t0: 13.4, t1: 15.2, txt: '으아! 또 [[무너졌어]]!', size: 74 }, { t0: 15.6, t1: 17.4, txt: '그럼 눈을 [[크게]] 쌓자!', size: 68 },
  { t0: 17.8, t1: 19.6, txt: '[[쇼핑백]]으로 퍼 나르자!', size: 64 }, { t0: 20.0, t1: 22.3, txt: '눈 더미를 만들어\n[[굳혀요]]', size: 68 },
  { t0: 22.8, t1: 24.6, txt: '굳을 때까지 [[기다리자]]!', size: 64 }, { t0: 25.0, t1: 27.0, txt: '그동안 [[따뜻한 물]] 한 모금!', size: 60 },
  { t0: 27.4, t1: 29.4, txt: '한두 시간 굳히면\n[[단단해요]]', size: 66 }, { t0: 29.6, t1: 31.0, txt: '이제 [[파볼까]]!', size: 84 },
  { t0: 31.4, t1: 33.4, txt: '[[안쪽]]을 파내자!', size: 74 }, { t0: 33.8, t1: 36.2, txt: '벽은 [[30cm]]쯤\n남겨요', size: 70 },
  { t0: 36.6, t1: 39.0, txt: '단단해서 안 [[무너지네]]!', size: 64 },
  { t0: 40.4, t1: 42.4, txt: '[[숨 쉴 구멍]]도 뚫어야지!', size: 62 }, { t0: 42.8, t1: 44.4, txt: '어? [[누구]]야!', size: 90 },
  { t0: 44.8, t1: 47.0, txt: '[[여우]]다! 안녕!', size: 68 }, { t0: 47.4, t1: 50.3, txt: '오늘 밤은\n[[여기]]서 잔다!', size: 70 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.9, t1: 1.9, txt: '뽀득뽀득', x: 190, y: 1300, size: 74, fill: '#FFFFFF', rot: -0.04, shake: 3 },
  { t0: 6.1, t1: 7.2, txt: '탁!', x: 560, y: 1160, size: 88, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 9.2, t1: 10.4, txt: '와르르!', x: 700, y: 1100, size: 110, fill: '#FF9A8A', rot: -0.05, shake: 10 },
  { t0: 12.3, t1: 13.2, txt: '부스스…', x: 470, y: 1090, size: 78, fill: '#DDEBF7', rot: 0.05, shake: 4 },
  { t0: 13.5, t1: 14.8, txt: '쿵쿵!', x: 250, y: 1300, size: 96, fill: '#FF9A8A', rot: -0.05, shake: 8 },
  { t0: 18.2, t1: 19.3, txt: '푹!', x: 220, y: 1290, size: 86, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 19.9, t1: 20.9, txt: '턱!', x: 560, y: 1000, size: 86, fill: '#FFFFFF', rot: -0.05, shake: 4 },
  { t0: 26.0, t1: 27.0, txt: '꿀꺽', x: 520, y: 1100, size: 76, fill: '#FFD08A', rot: -0.05 },
  { t0: 29.8, t1: 30.9, txt: '단단~', x: 780, y: 900, size: 82, fill: '#BFE3FF', rot: 0.05 },
  { t0: 31.8, t1: 32.9, txt: '벅벅', x: 560, y: 1230, size: 80, fill: '#FFFFFF', rot: 0.05, shake: 5 },
  { t0: 37.2, t1: 38.2, txt: '쿵쿵', x: 790, y: 1000, size: 80, fill: '#BFE3FF', rot: -0.05, shake: 4 },
  { t0: 41.0, t1: 42.0, txt: '푹!', x: 900, y: 960, size: 92, fill: '#FFFFFF', rot: 0.06, shake: 6 },
  { t0: 43.0, t1: 44.2, txt: '빼꼼', x: 940, y: 860, size: 92, fill: '#FFE4A8', rot: -0.05 },
];
// ── 세계 좌표 ──
const HX = 300, MX = 730, MW = 640, MHF = 330, GY = 1380;
const VX = MX + MW * 0.1, VY = GY + xDomeY(MW, MHF, MW * 0.1) + 8;
function igloo(T, o = {}) { // 눈 더미 (h 0~1)
  const h = o.h == null ? 1 : o.h; if (h <= 0.01) return;
  xMound(MX, GY, MW * (0.3 + 0.7 * Math.min(1, h * 1.1)), MHF * h, { door: o.door || 0, vent: o.vent || 0, glow: o.glow || 0 });
}
function foxPeek(T, k, o = {}) { // 환기구에서 빼꼼
  if (k <= 0.01) return;
  ctx.save(); ctx.beginPath(); ctx.rect(VX - 220, VY - 320, 440, 320 + 4); ctx.clip();
  xFoxHead(VX, VY + 70 - 108 * eio(clamp(k)), 0.78, T, Object.assign({ look: [-0.9, 0.5], blink: true }, o));
  ctx.restore();
  ctx.beginPath(); ctx.ellipse(VX, VY + 2, 30, 14, 0, 0, Math.PI); ctx.closePath(); fs('#F8FBFE', 6, '#9DB4D2');
}
function iglooIcon(cx, cy, s) { // 생각 풍선 속 이글루
  ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 90, 80, 0, Math.PI, TAU); ctx.closePath(); fs('#FFFFFF', 6, '#7FA9D0');
  ctx.strokeStyle = '#9DB4D2'; ctx.lineWidth = 4;
  for (const [ry, a0, a1] of [[22, 0, 1], [44, 0, 1], [64, 0, 1]]) { ctx.beginPath(); ctx.ellipse(0, 0, 90 * (1 - ry / 140), 80 - ry * 0.3, 0, Math.PI, TAU); ctx.stroke(); }
  for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 28, 0); ctx.lineTo(i * 20, -70 + Math.abs(i) * 14); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-26, 0); ctx.lineTo(-26, -24); ctx.quadraticCurveTo(-26, -42, 0, -42); ctx.quadraticCurveTo(26, -42, 26, -24); ctx.lineTo(26, 0); ctx.closePath(); fs('#4A6A8C', 5, '#7FA9D0');
  ctx.restore();
}
function clockDia(w, h, T, k) { // 한두 시간
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const cx = w / 2, cy = h * 0.46, R = Math.min(w, h) * 0.26; ell(cx, cy, R, R); fs('#FFFFFF', 8, '#4F86B8');
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.strokeStyle = '#4F86B8'; ctx.lineWidth = i % 3 ? 4 : 7; ctx.beginPath(); ctx.moveTo(cx + Math.sin(a) * R * 0.82, cy - Math.cos(a) * R * 0.82); ctx.lineTo(cx + Math.sin(a) * R * 0.94, cy - Math.cos(a) * R * 0.94); ctx.stroke(); }
  const m = clamp(k) * TAU * 2, hh2 = clamp(k) * TAU / 6; ctx.lineCap = 'round'; ctx.strokeStyle = OL; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(m) * R * 0.78, cy - Math.cos(m) * R * 0.78); ctx.stroke();
  ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.sin(hh2) * R * 0.5, cy - Math.cos(hh2) * R * 0.5); ctx.stroke(); ell(cx, cy, 9, 9); ctx.fillStyle = '#E8423B'; ctx.fill();
  txt('1~2시간', w / 2, h - 52, 52, '#2F7FC0', { stroke: null });
}
// ── A (0–5.4): 걸으며 이글루 생각 ──
defScene('A', 0, 5.4, (T, t) => {
  const cam = 300 + 70 * t; stageA('plain', T, cam, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  const wk = walkP(T, 4.2, 18, 14);
  HA(T, 400, GY - wk.bob * 0.4, Object.assign({ eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, -0.3], antStiff: 1, cheeks: 0.3 }, wk));
  const bk = eoBack(seg(T, 0.5, 1.0)); if (bk > 0.01) { bubble(560, 760, 400, 280, [-40, 150], T, bk); ctx.save(); ctx.translate(560, 760); ctx.scale(bk, bk); iglooIcon(0, 50, 1.0); ctx.restore(); }
  aFore(T, cam); camEnd(); vignette();
});
// ── B (5.4–13.0): 블록 쌓기 · 와르르 ──
const RUB = [[520, GY + 12, 18], [610, GY + 18, 22], [700, GY + 8, 16], [790, GY + 16, 24], [870, GY + 10, 15]];
const BLK = [[560, GY, 0, 6.0], [680, GY, 0, 6.4], [800, GY, 0, 6.8], [620, GY - 80, 1, 7.2], [740, GY - 80, 1, 7.6], [680, GY - 160, 2, 8.0]];
defScene('B', 5.4, 13.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  const R = rng(11);
  BLK.forEach(([bx, by, lv, t0], i) => {
    if (T < t0) return; const pop = eoBack(seg(T, t0, t0 + 0.25)), u = Math.max(0, T - 9.1), r1 = R() - 0.5, r2 = R() - 0.5;
    const fall = u > 0 ? Math.min(u * u * 900, GY - by) : 0, dx = u * (r1 * 360), rot = u * r2 * 3.0;
    ctx.save(); ctx.translate(0, 0); ctx.globalAlpha = clamp(pop * 1.5); ctx.translate(bx + dx, by + fall); ctx.scale(pop, pop); xBlock(0, 0, 110, 80, { rot: rot * (fall > 0 ? 1 : 0) }); ctx.restore();
  });
  xCrumble(680, GY - 140, T, 9.1, 18, 7, 200); if (T > 10.4) { for (const [rx, ry, rr] of RUB) xSnowBall(rx, ry, rr); }
  const stack = T < 9.1, hold = T >= 11.0 && T < 12.3, a1 = Math.sin(T * 9) * 0.5 + 0.5;
  let o = { eyes: 'determined', mouth: 'smile', open: 0.7, look: [0.9, 0.2], antStiff: 1, armL: [-8, -8], armR: [lerp(30, 80, a1), lerp(40, 90, a1)] };
  if (!stack) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-50, 50], armR: [50, 50], tilt: -5 });
  if (T >= 10.6) Object.assign(o, { eyes: 'normal', mouth: 'flat', armL: [-8, -8], armR: [40, 60], tilt: 0 });
  if (hold) Object.assign(o, { holdR: a => { ctx.save(); ctx.translate(0, -30); xBlock(0, 0, 62, 46); ctx.restore(); }, armR: [60, 90] });
  if (T >= 12.3) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-40, 40], armR: [40, 40] });
  HA(T, HX, GY, o);
  xCrumble(HX + 130, GY - 180, T, 12.3, 10, 3, 120);
  if (T >= 6.0 && T < 8.6) { for (const bt of [6.0, 6.4, 6.8, 7.2, 7.6, 8.0]) if (T >= bt && T < bt + 0.5) sparkleBurst(BLK[Math.round((bt - 6.0) / 0.4)][0], BLK[Math.round((bt - 6.0) / 0.4)][1] - 60, T, bt, 6); }
  aFore(T, 400); camEnd(); vignette();
  exclaim(HX, 760, T, 9.2, 10.4, 0.9, '!!');
});
// ── C (13.0–22.4): 좌절 · 쇼핑백으로 퍼 나르기 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  const hh2 = eio(seg(T, 17.8, 22.2));
  if (T < 17.4) for (const [rx, ry, rr] of RUB) xSnowBall(rx, ry, rr);
  if (T >= 17.4) igloo(T, { h: Math.max(0.05, hh2) });
  const tantrum = T < 15.4, idea = T >= 15.6 && T < 17.8, scoop = T >= 17.8;
  const ph = ((T - 17.8) * 0.9) % 1;
  let o = { eyes: 'normal', mouth: 'flat', open: 0.7, look: [0.9, 0.2], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  let hy = GY;
  if (tantrum) { const j = Math.abs(Math.sin(T * 11)); hy = GY - j * 26; Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-110, 80], armR: [110, 80], tilt: Math.sin(T * 11) * 6, shiver: 0.2 }); }
  else if (idea) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armR: [lerp(40, 130, eio(seg(T, 15.7, 16.3))), 150], armL: [-8, -8] });
  else if (scoop) {
    const dn = ph < 0.35 ? eio(ph / 0.35) : (ph < 0.6 ? 1 - eio((ph - 0.35) / 0.25) : 0), up = ph >= 0.35 && ph < 0.7 ? eio(clamp((ph - 0.35) / 0.3)) : 0, thr = ph >= 0.65 ? eio(clamp((ph - 0.65) / 0.2)) : 0;
    Object.assign(o, { eyes: 'determined', mouth: 'smile', holdR: xBagHold({}, 0.8), lean: 10 * dn, armR: [lerp(lerp(20, 60, dn), 90, up), lerp(lerp(30, 80, dn), 110, up)], armL: [-30, 30] });
    hy = GY + 4 * dn;
  }
  if (T < 17.4) { ctx.save(); ctx.globalAlpha = 0.9; ctx.restore(); }
  HA(T, HX, hy, o);
  if (scoop && T < 22.3) { const cyc = Math.floor((T - 17.8) / 1.0 * 0.9), pp = (((T - 17.8) * 0.9) % 1); if (pp >= 0.65) { const u = (pp - 0.65) / 0.35, fx = lerp(HX + 110, MX - 40, u), fy = lerp(1230, 1100, u) - Math.sin(u * Math.PI) * 200; ctx.save(); ell(fx, fy, 22, 18); fs('#FFFFFF', 5, '#9DB4D2'); ell(fx + 24, fy + 10, 12, 10); fs('#FFFFFF', 4, '#9DB4D2'); ctx.restore(); } }
  if (T >= 13.4 && T < 14.2) sparkleBurst(HX, GY - 290, T, 13.45, 8);
  aFore(T, 400); camEnd(); vignette();
  exclaim(HX, 760, T, 13.4, 14.8, 1.0, '!!'); exclaim(HX, 740, T, 15.7, 16.9, 0.9, '!');
  pin('눈 더미', '크게 쌓아요', 760, GY - 700, 650, GY - 290, T, 20.2, 22.3);
});
// ── D (22.4–31.0): 굳기를 기다리며 따뜻한 물 ──
defScene('D', 22.4, 31.0, (T, t) => {
  const sx = lerp(260, 900, eio(seg(T, 22.6, 29.4))), sy = lerp(520, 700, seg(T, 22.6, 29.4) * seg(T, 22.6, 29.4));
  stageA('plain', T, 400, { sunX: sx, sunY: sy, sunR: 1.2, wind: 0.05 });
  igloo(T, { h: 1 });
  const sip = T >= 25.0 && T < 27.4, done = T >= 29.6;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, look: [0.9, 0], antStiff: 1, armL: [-8, -8], armR: [8, 8], tilt: Math.sin(T * 2) * 2 };
  if (T >= 24.6 && T < 25.0) Object.assign(o, { holdR: xTumblerHold(T, 0.9), armR: [40, 70] });
  if (sip) { const k = eio(seg(T, 25.2, 25.9)), k2 = 1 - eio(seg(T, 26.8, 27.3)); Object.assign(o, { holdR: xTumblerHold(T, 0.9, -0.1 - 0.9 * k * k2), armR: [lerp(40, 110, k * k2), lerp(70, 140, k * k2)], eyes: 'closed', mouth: 'sip' }); }
  if (T >= 27.4 && T < 29.6) Object.assign(o, { eyes: 'happy', mouth: 'smile', armR: [8, 8] });
  if (done) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armR: [120, 140] });
  HA(T, HX, GY, o);
  if (sip && T > 25.9 && T < 27.0) steamPuffs(HX + 130, GY - 230, T, 5, 150, 40, 0.7, 6);
  if (done && T < 30.6) sparkleBurst(MX, GY - 290, T, 29.65, 10);
  aFore(T, 400); camEnd(); vignette();
  inset(800, 740, 440, 420, T, 27.4, 29.5, (w2, h2) => clockDia(w2, h2, T, seg(T, 27.6, 29.2)), '#EAF5FD');
});
// ── E (31.0–40.0): 안쪽 파기 · 벽 두께 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 900, sunY: 700, sunR: 1.2, wind: 0.05 });
  const dg = eio(seg(T, 31.6, 34.4)); igloo(T, { h: 1, door: dg, glow: dg });
  if (T >= 31.6 && T < 34.4) for (let i = 0; i < 4; i++) { const ph = (T * 2 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ell(MX - 60 + i * 40 + ph * 80, GY - 40 - ph * 80, 11, 9); fs('#FFFFFF', 4, '#9DB4D2'); ctx.restore(); }
  const dig = T < 34.4, a1 = Math.sin(T * 10) * 0.5 + 0.5;
  let o = { eyes: 'determined', mouth: 'smile', open: 0.7, look: [0.9, 0.3], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  let hx = HX + 150 * eio(seg(T, 31.0, 31.6));
  if (dig) Object.assign(o, { lean: 8, armL: [lerp(20, 70, a1), lerp(40, 90, a1)], armR: [lerp(70, 20, a1), lerp(90, 40, a1)] });
  else Object.assign(o, { eyes: 'happy', mouth: 'smile', armR: T >= 36.6 && T < 38.6 ? [lerp(30, 70, Math.abs(Math.sin(T * 9))), 90] : [8, 8], lean: 0 });
  HA(T, hx, GY, o);
  aFore(T, 400); camEnd(); vignette();
  inset(810, 720, 520, 460, T, 33.8, 36.3, (w2, h2) => xCutaway(w2, h2, T, seg(T, 34.0, 35.8)), '#EAF5FD');
});
// ── F (40.0–50.5): 환기구 · 북극여우 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stageA('plain', T, 400, { sunX: 900, sunY: 700, sunR: 1.2, wind: 0.05 });
  const vk = eio(seg(T, 41.0, 41.5));
  igloo(T, { h: 1, door: 1, glow: 1, vent: vk });
  const pk = eio(seg(T, 42.8, 43.6)) * (1 - 0);
  foxPeek(T, pk);
  const poke = T >= 40.4 && T < 42.4, wv = T >= 44.8 && T < 47.0;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, look: [0.9, -0.2], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  let hx = 600;
  if (poke) { const pp = Math.abs(Math.sin((T - 40.6) * 5)); Object.assign(o, { eyes: 'determined', armR: [lerp(120, 150, pp), 150], holdR: xBagHold({}, 0.5) }); }
  else if (T >= 42.4 && T < 44.8) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-60, 50], armR: [60, 50], tilt: -4 });
  else if (wv) { const w = Math.sin(T * 9); Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armR: [120 + w * 14, 150], armL: [-8, -8] }); }
  else if (T >= 47.0) Object.assign(o, { eyes: 'happy', mouth: 'smile', cheeks: 0.3, armR: [120, 140] });
  HA(T, hx, GY, o);
  if (T >= 41.0 && T < 41.9) sparkleBurst(VX, VY - 40, T, 41.05, 8);
  aFore(T, 400); camEnd(); vignette();
  exclaim(hx, 760, T, 42.8, 44.2, 1.0, '!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 400, { sunX: 900, sunY: 700, sunR: 1.2, wind: 0.05 });
  igloo(T, { h: 1, door: 1, glow: 1, vent: 1 });
  HA(T, 600, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 · 여우와 눈이 마주침 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 400, { sunX: 300, sunY: 760, sunR: 1.2, wind: 0.05 });
  igloo(T, { h: 1, door: 1, glow: 1, vent: 1 });
  foxPeek(T, 1, { look: [-0.9 + 1.2 * seg(T, 57.0, 57.6), 0.5] });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 560, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  aFore(T, 400); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
