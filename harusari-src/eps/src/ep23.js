'use strict';
// ───────── 쥬라기 DAY 11 (통산 23일째) · 발이 가장 큰 장비 ─────────
function haruCr(T, x, feet, sy, o) { nc(T, () => { groundShadow(x, feet + 6, 105, 0.28); jch(x, feet, 1.1, sy, Object.assign({ t: T }, o)); }); }
function thought(x, y, w, h, T, t0, t1, draw) { // 생각 구름
  if (T < t0 || T > t1) return; const k = eoBack(seg(T, t0, t0 + 0.35)) * (1 - seg(T, t1 - 0.25, t1)); if (k <= 0.01) return;
  ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.globalAlpha = clamp(k);
  for (const [bx, by, br] of [[-w * 0.5 + 30, h * 0.62, 18], [-w * 0.5 + 6, h * 0.9, 11]]) { ell(bx, by, br, br); fs('#FFFFFF', 5); }
  ell(0, 0, w / 2, h / 2); fs('#FFFFFF', 7); ctx.save(); ell(0, 0, w / 2 - 6, h / 2 - 6); ctx.clip(); draw(w, h); ctx.restore(); ctx.restore();
}
function pinProp(s = 1) { // 핀(바늘) 아이콘
  ctx.save(); ctx.scale(s, s); ctx.rotate(-0.6); ctx.lineCap = 'round';
  ctx.strokeStyle = OL; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(0, 50); ctx.lineTo(0, -40); ctx.stroke(); ctx.strokeStyle = '#D5DAE2'; ctx.lineWidth = 7; ctx.stroke();
  ell(0, -52, 14, 14); fs('#EA4A3D', 5); ctx.restore();
}
function blisterShield(x, y, s, T, o = {}) { // 물집 확대: 방어막 vs 구멍
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ell(0, 24, 130, 60); fs('#F2C9A5', 6); // 피부
  if (o.burst) { ctx.beginPath(); ctx.moveTo(-60, 20); ctx.quadraticCurveTo(-20, -4, 0, 12); ctx.quadraticCurveTo(24, -10, 60, 20); ctx.lineTo(60, 40); ctx.lineTo(-60, 40); ctx.closePath(); fs('#E86A62', 5, '#A8322D'); ell(0, 24, 30, 12); ctx.fillStyle = '#C94843'; ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(-64, 22); ctx.bezierCurveTo(-60, -66, 60, -66, 64, 22); ctx.closePath(); fs('rgba(214,236,255,.88)', 6, '#C4605A'); ell(-24, -22, 12, 20, -0.5); ctx.fillStyle = 'rgba(255,255,255,.9)'; ctx.fill(); }
  ctx.restore();
}

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '으… [[발]]이 너무 아파!', size: 76 }, { t0: 2.6, t1: 5.2, txt: '너무 [[오래]] 걸었나 봐…', size: 70 },
  { t0: 5.9, t1: 7.9, txt: '잠깐 쉬면서 [[신발]] 벗자!', size: 62 }, { t0: 8.2, t1: 10.0, txt: '양말이 [[축축]]해!', size: 82 },
  { t0: 10.3, t1: 12.1, txt: '앗! [[물집]]이다!', size: 88 }, { t0: 12.4, t1: 15.4, txt: '젖은 양말과 [[마찰]]이\n물집을 만들어요', size: 62 },
  { t0: 16.0, t1: 18.3, txt: '터뜨리면 [[시원]]할 것 같은데…', size: 58 }, { t0: 18.6, t1: 20.8, txt: '하지만 [[세균]]이\n들어가요!', size: 70 },
  { t0: 21.1, t1: 23.0, txt: '[[참자]], 참아야 해!', size: 82 }, { t0: 23.3, t1: 25.2, txt: '물집은 [[보호]]해 주세요', size: 68 },
  { t0: 25.6, t1: 27.6, txt: '[[물티슈]]로 발을 닦고!', size: 70 }, { t0: 27.9, t1: 30.0, txt: '발을 [[말린]] 다음에…', size: 74 },
  { t0: 30.3, t1: 32.1, txt: '[[마른 양말]]로 갈아 신자!', size: 58 }, { t0: 32.3, t1: 33.9, txt: '아, [[뽀송뽀송]]해!', size: 82 },
  { t0: 34.3, t1: 36.7, txt: '젖은 양말은\n[[따뜻한 곳]]에 널자!', size: 64 }, { t0: 37.1, t1: 39.4, txt: '맨발은 [[바람]]에 말려요', size: 70 },
  { t0: 39.8, t1: 42.3, txt: '아, 발이 [[편하다]]!', size: 80 },
  { t0: 43.0, t1: 46.1, txt: '걷는 사람에게\n[[발]]이 가장 큰 장비네!', size: 62 }, { t0: 46.5, t1: 48.5, txt: '오늘은 [[푹]] 쉬자!', size: 82 },
  { t0: 48.9, t1: 50.4, txt: '어? [[내 구두]]야!', size: 88 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.7, t1: 1.7, txt: '절뚝…', x: 330, y: 1010, size: 80, fill: '#FFD08A', rot: -0.05, shake: 3 },
  { t0: 2.9, t1: 3.9, txt: '절뚝…', x: 360, y: 1020, size: 76, fill: '#FFD08A', rot: 0.05, shake: 3 },
  { t0: 6.4, t1: 7.4, txt: '휙!', x: 600, y: 1180, size: 90, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 8.6, t1: 9.7, txt: '질척…', x: 640, y: 1150, size: 78, fill: '#BFEFFF', rot: -0.05 },
  { t0: 10.4, t1: 11.5, txt: '헉!', x: 140, y: 930, size: 110, fill: '#FF9A8A', rot: -0.06, shake: 8 },
  { t0: 21.4, t1: 22.4, txt: '꾹…', x: 250, y: 1120, size: 84, fill: '#FFE45E', rot: 0.05, shake: 3 },
  { t0: 26.0, t1: 27.0, txt: '쓱쓱', x: 640, y: 1130, size: 80, fill: '#BFE7FF', rot: -0.05 },
  { t0: 28.5, t1: 29.6, txt: '후우~', x: 600, y: 1150, size: 78, fill: '#FFFFFF', rot: 0.05 },
  { t0: 31.0, t1: 32.0, txt: '쑥!', x: 620, y: 1160, size: 90, fill: '#FFE45E', rot: 0.05, shake: 4 },
  { t0: 35.0, t1: 36.0, txt: '척!', x: 640, y: 1060, size: 90, fill: '#FFFFFF', rot: -0.05, shake: 4 },
  { t0: 36.2, t1: 37.6, txt: '보글보글', x: 760, y: 1330, size: 70, fill: '#BFF4EE', rot: 0.05 },
  { t0: 49.0, t1: 50.2, txt: '쿨쿨…', x: 760, y: 1160, size: 80, fill: '#BFD2FF', rot: -0.05 },
  { t0: 58.2, t1: 59.4, txt: '쿨쿨…', x: 760, y: 1160, size: 76, fill: '#BFD2FF', rot: 0.05 },
];

// ── A (0–5.4): 절뚝절뚝 걷는 하루 ──
defScene('A', 0, 5.4, (T, t) => {
  stageJ('cycad', T, 300 + 70 * t, { sunX: 760, sunY: 620 });
  const wk = walkP(T, 3.2, 10, 8), hx = 500;
  haruAt(T, hx, 1440 - wk.bob * 0.4, Object.assign({ eyes: 'tired', mouth: 'frown', open: 0.5, sweat: 1, look: [0.7, 0.3], tilt: Math.sin(T * 3.2) * 3.5, lean: 3 }, wk));
  kongiAt(250, 1442, 0.95, T, { pose: 'walk', eyes: 'open', mouth: 'smile', look: [0.8, 0], flip: 1, speed: 6 });
  jFore('cycad', T, 300); camEnd(); vignette();
  exclaim(hx, 760, T, 1.6, 2.6, 0.9, '…');
});

// ── B (5.4–15.4): 신발 벗기 · 젖은 양말 · 물집! ──
defScene('B', 5.4, 15.4, (T, t) => {
  stageJ('stream', T, 300, { sunX: 780, sunY: 600 });
  const hx = 330, bare = T >= 8.2, shock = T >= 10.3;
  let o = { eyes: 'tired', mouth: 'frown', open: 0.5, look: [0.9, 0.4], sweat: 1, shoeL: false, armL: [-30, 20], armR: [40, 70] };
  if (T < 8.2) Object.assign(o, { holdR: shoeProp, armR: [lerp(10, 70, eio(seg(T, 6.2, 7.0))), lerp(20, 110, eio(seg(T, 6.2, 7.0)))] });
  else if (T < 10.3) Object.assign(o, { shoeR: false, holdR: sockProp(1, T), armR: [60, 120], eyes: 'normal', mouth: 'flat' });
  else Object.assign(o, { shoeR: false, eyes: 'wide', mouth: 'o', armR: [-60, -40], armL: [60, 40], antStiff: 1, sweat: 1 });
  if (T < 5.9) { o.shoeL = true; o.armR = [8, 8]; o.armL = [-8, -8]; }
  haruCr(T, hx, 1440, T < 5.9 ? 1 : 0.8, o);
  if (T >= 6.9 && T < 7.9) { const u = eio(seg(T, 6.9, 7.8)); ctx.save(); ctx.translate(lerp(hx + 130, 640, u), lerp(1350, 1470, u) - Math.sin(Math.PI * u) * 160); ctx.rotate(u * 2.4); drawShoe(0, 0, 1, 0, 0, T); ctx.restore(); }
  if (T >= 7.9) { ctx.save(); ctx.translate(640, 1470); ctx.rotate(0.15); drawShoe(0, 0, 1, 0, 0, T); ctx.restore(); }
  kongiAt(930, 1442, 0.95, T, { pose: 'sit', eyes: 'open', mouth: 'smile', look: [-0.8, 0], flip: -1 });
  jFore('stream', T, 300); camEnd(); vignette();
  inset(780, 800, 480, 540, T, 8.4, 10.2, (w, h) => { ctx.fillStyle = '#FFF3DF'; ctx.fillRect(0, 0, w, h); footTop(w / 2, h / 2 + 10, 1.4, {}); sockOn(w / 2, h / 2 + 10, 1.4, { wet: 1 }); drops(w / 2 + 60, h * 0.52, T, 3, 120); txt('젖은 양말', w / 2, 56, 44, '#3B6EA5', { stroke: null }); }, '#FFF3DF');
  inset(780, 800, 480, 540, T, 10.4, 12.3, (w, h) => { ctx.fillStyle = '#FFF3DF'; ctx.fillRect(0, 0, w, h); footTop(w / 2, h / 2 + 10, 1.4, { blister: eoBack(seg(T, 10.5, 10.9)) }); txt('발뒤꿈치 물집!', w / 2, 56, 44, '#C0392B', { stroke: null }); }, '#FFF3DF');
  inset(540, 780, 880, 500, T, 12.6, 15.3, (w, h) => {
    ctx.fillStyle = '#FFF3DF'; ctx.fillRect(0, 0, w, h);
    const a = eoBack(seg(T, 12.8, 13.1)), b = eoBack(seg(T, 13.6, 13.9)), c = eoBack(seg(T, 14.4, 14.7));
    ctx.save(); ctx.translate(150, h / 2 - 10); ctx.scale(a * 1.5, a * 1.5); ctx.rotate(0.25); sockShape(1); ctx.restore(); txt('젖은 양말', 150, h - 70, 40, '#3B6EA5', { stroke: null });
    ctx.save(); ctx.translate(w / 2 - 20, h / 2 - 10); ctx.scale(b, b); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const sh2 = Math.sin(T * 14) * 8; ctx.beginPath(); ctx.moveTo(-70, -30 + sh2); ctx.lineTo(70, -10 - sh2); ctx.moveTo(70, -10 - sh2); ctx.lineTo(50, -34); ctx.moveTo(70, -10 - sh2); ctx.lineTo(48, 14); ctx.moveTo(70, 30 - sh2); ctx.lineTo(-70, 50 + sh2); ctx.moveTo(-70, 50 + sh2); ctx.lineTo(-50, 26); ctx.moveTo(-70, 50 + sh2); ctx.lineTo(-48, 74); ctx.stroke(); ctx.restore(); txt('마찰', w / 2 - 20, h - 70, 40, '#C0392B', { stroke: null });
    txt('=', w / 2 + 150, h / 2 - 10, 100, '#8A8F99', { stroke: null, sc: b });
    ctx.save(); ctx.translate(w - 130, h / 2 - 10); ctx.scale(c * 0.85, c * 0.85); blisterShield(0, 0, 1.1, T, {}); ctx.restore(); txt('물집', w - 130, h - 70, 40, '#C0392B', { stroke: null });
  }, '#FFF3DF');
  exclaim(hx, 760, T, 10.4, 11.6, 1.0, '!?');
});

// ── C (15.4–25.2): 터뜨리면 안 돼요 ──
defScene('C', 15.4, 25.2, (T, t) => {
  stageJ('stream', T, 300, { sunX: 780, sunY: 600 });
  const hx = 330; let o = { eyes: 'tired', mouth: 'frown', open: 0.5, look: [0.9, 0.5], sweat: 1, shoeL: false, shoeR: false, armL: [-30, 20], armR: [40, 70] };
  if (T >= 16.0 && T < 18.4) Object.assign(o, { eyes: 'sparkle', mouth: 'smirk', holdR: a => { ctx.save(); ctx.translate(0, -20); pinProp(1.0); ctx.restore(); }, armR: [60, 130] });
  else if (T >= 18.4 && T < 21.0) Object.assign(o, { eyes: 'wide', mouth: 'o', armR: [-20, 10], armL: [20, -10] });
  else if (T >= 21.0 && T < 23.2) Object.assign(o, { eyes: 'determined', mouth: 'flat', armR: [40, 60], armL: [-40, -40], tilt: Math.sin(T * 18) * 3 });
  else if (T >= 23.2) Object.assign(o, { eyes: 'happy', mouth: 'smile', cheeks: 0.3, armR: [50, 40], armL: [-45, 40] });
  haruCr(T, hx, 1440, 0.8, o);
  ctx.save(); ctx.translate(640, 1470); ctx.rotate(0.15); drawShoe(0, 0, 1, 0, 0, T); ctx.restore();
  kongiAt(930, 1442, 0.95, T, { pose: 'sit', eyes: T >= 18.6 && T < 21 ? 'wide' : 'open', mouth: 'smile', look: [-0.8, 0], flip: -1 });
  jFore('stream', T, 300); camEnd(); vignette();
  thought(740, 760, 440, 330, T, 16.1, 18.3, (w, h) => { ctx.translate(w / 2 + 0, h / 2 - 10); ctx.save(); ell(0, 40, 100, 50); fs('#F2C9A5', 5); blisterShield(0, 0, 1.0, T, {}); ctx.restore(); ctx.save(); ctx.translate(46 + Math.sin(T * 8) * 6, -36); pinProp(1.5); ctx.restore(); txt('팡!', 0, 98, 52, '#EA4A3D', { stroke: null }); });
  inset(540, 780, 940, 480, T, 18.6, 25.0, (w, h) => {
    ctx.fillStyle = '#FFF8EC'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#E3D3B8'; ctx.lineWidth = 6; ctx.setLineDash([12, 10]); ctx.beginPath(); ctx.moveTo(w / 2, 40); ctx.lineTo(w / 2, h - 40); ctx.stroke(); ctx.setLineDash([]);
    // 왼쪽: 터뜨리면
    blisterShield(w * 0.25, h * 0.58, 1.1, T, { burst: true });
    for (let i = 0; i < 4; i++) { const u = (T * 0.7 + i * 0.25) % 1; germ(w * 0.1 + i * 54, lerp(h * 0.24, h * 0.52, u), 0.7, T, { ph: i }); }
    txt('터뜨리면', w * 0.25, 48, 44, '#C0392B', { stroke: null }); crossMark(w * 0.25, h - 62, 0.7);
    // 오른쪽: 그대로 두면
    const k = eoBack(seg(T, 21.2, 21.55));
    ctx.save(); ctx.globalAlpha = clamp(k); ctx.translate(w * 0.75, 0); blisterShield(0, h * 0.58, 1.1 * k, T, {});
    for (let i = 0; i < 4; i++) { const u = (T * 0.7 + i * 0.25) % 1, gx = -90 + i * 60, gy = lerp(h * 0.24, h * 0.38, u); germ(gx, gy - Math.sin(u * Math.PI) * 0, 0.7, T, { ph: i }); }
    txt('그대로 두면', 0, 48, 44, '#1E8E5A', { stroke: null }); checkMark(0, h - 62, 0.7 * k); ctx.restore();
    if (k > 0.5) { ctx.save(); ctx.globalAlpha = clamp((k - 0.5) * 2) * 0.9; ctx.strokeStyle = '#6FB3E8'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(w * 0.75, h * 0.58 + 20, 150, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke(); ctx.restore(); }
  }, '#FFF8EC');
  exclaim(hx, 760, T, 18.7, 19.6, 1.0, '!');
});

// ── D (25.2–33.9): 닦고 · 말리고 · 갈아 신기 ──
defScene('D', 25.2, 33.9, (T, t) => {
  stageJ('stream', T, 300, { sunX: 780, sunY: 600 });
  const hx = 330; let o = { eyes: 'determined', mouth: 'smile', open: 0.6, look: [0.9, 0.5], shoeL: false, shoeR: false, armL: [-30, 20], armR: [40, 70] };
  if (T < 28.0) Object.assign(o, { holdR: wipeProp, armR: [60, 125 + Math.sin(T * 10) * 12] });
  else if (T < 30.2) Object.assign(o, { eyes: 'normal', mouth: 'flat', armR: [-20, 10], tilt: Math.sin(T * 5) * 2 });
  else if (T < 32.3) Object.assign(o, { holdR: sockProp(0, T), armR: [60, 120] });
  else Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armL: [-45, 40], armR: [45, -40], antWave: 0.8 });
  haruCr(T, hx, 1440, T >= 32.3 ? 0.9 : 0.8, o);
  ctx.save(); ctx.translate(640, 1470); ctx.rotate(0.15); drawShoe(0, 0, 1, 0, 0, T); ctx.restore();
  kongiAt(930, 1442, 0.95, T, { pose: 'sit', eyes: 'open', mouth: 'smile', look: [-0.8, 0], flip: -1 });
  if (T >= 28.2 && T < 30.2) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const u = (T * 1.4 + i / 3) % 1; ctx.globalAlpha = Math.sin(u * Math.PI); ctx.beginPath(); ctx.arc(480 + u * 60, 1380 + i * 28, 70 + i * 16, -0.9, 0.9); ctx.stroke(); } ctx.restore(); }
  jFore('stream', T, 300); camEnd(); vignette();
  inset(780, 800, 480, 540, T, 25.7, 28.1, (w, h) => {
    ctx.fillStyle = '#FFF3DF'; ctx.fillRect(0, 0, w, h); footTop(w / 2, h / 2 + 10, 1.4, { blister: 1 });
    const u = (T * 1.1) % 1, wy = lerp(h * 0.78, h * 0.3, Math.abs(Math.sin(T * 5))); ctx.save(); ctx.translate(w / 2 + 40, wy); ctx.rotate(-0.2); ctx.scale(1.3, 1.3); ctx.globalAlpha = 0.95; wipeShape(); ctx.restore();
    txt('물티슈로 닦기', w / 2, 52, 42, '#2F7FC0', { stroke: null });
  }, '#FFF3DF');
  inset(780, 800, 480, 540, T, 28.3, 30.1, (w, h) => {
    ctx.fillStyle = '#FFF3DF'; ctx.fillRect(0, 0, w, h); footTop(w / 2, h / 2 + 10, 1.4, { blister: 1 });
    ctx.strokeStyle = 'rgba(90,170,230,.75)'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const uu = (T * 1.3 + i / 3) % 1; ctx.globalAlpha = Math.sin(uu * Math.PI); ctx.beginPath(); ctx.moveTo(40 + uu * 40, 140 + i * 120); ctx.quadraticCurveTo(110 + uu * 40, 110 + i * 120, 180 + uu * 40, 140 + i * 120); ctx.stroke(); } ctx.globalAlpha = 1;
    txt('완전히 말리기', w / 2, 52, 42, '#2F7FC0', { stroke: null });
  }, '#FFF3DF');
  inset(780, 800, 480, 540, T, 30.4, 33.7, (w, h) => {
    ctx.fillStyle = '#FFF3DF'; ctx.fillRect(0, 0, w, h); footTop(w / 2, h / 2 + 10, 1.4, { blister: 1 });
    const u = eio(seg(T, 30.6, 32.0)); sockOn(w / 2, h / 2 + 10, 1.4, { dy: lerp(-340, 0, u) });
    txt('마른 양말', w / 2, 52, 42, '#C0392B', { stroke: null });
    if (T > 32.2) { ctx.save(); const k = eoBack(seg(T, 32.2, 32.55)); checkMark(w - 70, h - 70, 0.9 * k); ctx.restore(); }
  }, '#FFF3DF');
  if (T >= 32.3 && T < 33.2) sparkleBurst(hx, 1140, T, 32.4, 8);
});

// ── E (33.9–42.8): 따뜻한 연못가에서 말리기 ──
defScene('E', 33.9, 42.8, (T, t) => {
  stageJ('mud', T, 300, { sunX: 520, sunY: 700 });
  hotPool(720, 1235, 560, 170, T);
  const hx = 330, hang = seg(T, 34.9, 35.8);
  let o = { eyes: 'happy', mouth: 'smile', open: 0.7, look: [0.9, -0.1], shoeL: false, shoeR: false, armL: [-30, 20], armR: [40, 70] };
  if (T < 35.9) Object.assign(o, { armR: [lerp(10, 150, eio(hang)), lerp(10, 176, eio(hang))], holdR: sockProp(1, T) });
  else if (T < 39.8) Object.assign(o, { armL: [-45, 40], armR: [45, -40], antWave: 0.7, cheeks: 0.3 });
  else Object.assign(o, { eyes: 'happy', mouth: 'big', armL: [-45, 40], armR: [45, -40], cheeks: 0.4 });
  haruAt(T, hx, 1440, o);
  stickRack(630, 1440, 250, 200);
  if (T >= 35.8) { hangSock(560, 1198, T, 0, 1); hangSock(700, 1198, T, 1.4, 1); }
  for (const sx of [880, 960]) { ctx.save(); ctx.translate(sx, 1470); ctx.rotate(sx > 900 ? -0.1 : 0.12); drawShoe(0, 0, 1, 0, 0, T); ctx.restore(); }
  kongiAt(1000, 1560, 0.95, T, { pose: T > 37 ? 'sit' : 'stand', eyes: 'open', mouth: 'smile', look: [-0.8, 0], flip: -1 });
  jFore('mud', T, 300); camEnd(); vignette();
  pin('젖은 양말은', '따뜻한 곳에서 말려요', 330, 800, 640, 1130, T, 36.0, 38.4);
  pin('발은 맨발로', '바람에 말려요', 170, 1170, 262, 1452, T, 38.5, 41.2);
});

// ── F (42.8–50.5): 발이 가장 큰 장비 · 어? 내 구두! ──
defScene('F', 42.8, 50.5, (T, t) => {
  stageJ('mud', T, 300, { sunX: 520, sunY: 760 });
  hotPool(720, 1235, 560, 170, T);
  const hx = 420, surprise = T >= 48.9;
  let o = { eyes: surprise ? 'wide' : 'happy', mouth: surprise ? 'o' : 'big', open: 0.9, look: surprise ? [0.9, 0.4] : [0.3, -0.5], shoeL: false, shoeR: false, armL: [-45, 40], armR: [T < 48.9 ? 150 : -20, T < 48.9 ? 176 : 10], cheeks: surprise ? 0 : 0.4, antWave: 0.7, legL: [3 + Math.sin(T * 6) * (surprise ? 0 : 14), 0] };
  if (T >= 46.5 && T < 48.9) Object.assign(o, { eyes: 'closed', mouth: 'smile', armR: [45, -40], armL: [-45, 40] });
  haruAt(T, hx, 1440, o);
  stickRack(630, 1440, 250, 200); hangSock(560, 1198, T, 0, 0.6); hangSock(700, 1198, T, 1.4, 0.6);
  // 구두 한 짝은 콩이가 가져감
  ctx.save(); ctx.translate(880, 1470); ctx.rotate(0.12); drawShoe(0, 0, 1, 0, 0, T); ctx.restore();
  const kx = surprise ? 930 : 1000, kpose = surprise ? 'sleep' : (T > 46 ? 'sit' : 'stand');
  if (surprise) { ctx.save(); ctx.translate(930 - 46, 1442 - 36); ctx.rotate(-0.1); ctx.scale(1.9, 1.9); drawShoe(0, 0, -1, 0, 0, T); ctx.restore(); }
  kongiAt(kx, surprise ? 1446 : 1560, 0.95, T, { pose: kpose, eyes: surprise ? 'closed' : 'happy', mouth: 'smile', look: [-0.8, 0], flip: -1, wag: 0.4 });
  jFore('mud', T, 300); camEnd(); vignette();
  if (T >= 49.0 && T < 50.4) exclaim(hx, 760, T, 49.0, 50.4, 1.0, '?!');
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageJ('pond', T, 300);
  HR(T, 600, 1440, { eyes: 'happy', mouth: 'smile', open: 0.8, armL: [-45, 40], armR: [45, -40], cheeks: 0.4, antWave: 0.8, shoeL: false, shoeR: false });
  kongi(380, 1442, 1.0, T, { pose: 'stand', eyes: 'happy', mouth: 'smile', look: [0.8, 0] });
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 콩이가 구두를 베고 잠들다 ──
defScene('K', 55.5, 60, (T, t) => {
  stageJ('pond', T, 300, { moon: { x: 260, y: 420, r: 60 } });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  haruAt(T, 560, 1440, { eyes: salute ? 'determined' : 'happy', mouth: salute ? 'smirk' : 'smile', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.5, 0.2], antWave: 0.5, cheeks: 0.3, shoeL: false, shoeR: false });
  ctx.save(); ctx.translate(880 - 46, 1442 - 36); ctx.rotate(-0.1); ctx.scale(1.9, 1.9); drawShoe(0, 0, -1, 0, 0, T); ctx.restore();
  kongiAt(880, 1446, 1.0, T, { pose: 'sleep', eyes: 'closed', mouth: 'smile', look: [-0.8, 0], flip: -1, wag: 0.3 });
  jFore('pond', T, 300); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
