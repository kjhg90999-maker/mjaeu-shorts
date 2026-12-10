'use strict';
// ───────── 쥬라기 DAY 4 (통산 16일째) · 소리 없이 걷기 ─────────
function HE(T, x, feet, o, s = 1.1, eb = 1, sy = 1) { // 이어폰 낀 하루
  groundShadow(x, feet + 6, 105 * s / 1.1, 0.28);
  if (sy !== 1) jch(x, feet, s, sy, Object.assign({ t: T }, o)); else jh(x, feet, s, Object.assign({ t: T }, o));
  if (eb) earbudsOn(x, feet, s, sy, o.tilt || 0);
}
function budsFly(x, y, T, t0) { // 빼낸 이어폰이 튀어 나간다
  const u = T - t0; if (u < 0 || u > 1.3) return; ctx.save(); ctx.globalAlpha = 1 - seg(u, 0.9, 1.3);
  for (const sd of [-1, 1]) { const px = x + sd * (90 + 230 * u), py = y - 260 * u + 540 * u * u; ctx.save(); ctx.translate(px, py); ctx.rotate(sd * u * 9); ell(0, 0, 12, 16); fs('#fff', 4); ctx.restore(); }
  ctx.restore();
}
function birdsFlush(T, t0, x, y) { // 놀라 날아오르는 시조새들
  const u = T - t0; if (u < 0 || u > 2.4) return;
  [[0, 0, 0.55], [90, 40, 0.5], [-70, 70, 0.45]].forEach(([dx, dy, s], i) => { const k = u - i * 0.1; if (k < 0) return; archaeo(x + dx + k * (260 + i * 40), y + dy - k * (360 + i * 60) + k * k * 40, s, T + i, 1); });
}

SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[이어폰]] 끼니까 신나네!', size: 76 }, { t0: 2.45, t1: 3.6, txt: '[[룰루랄라]]~', size: 92 },
  { t0: 3.85, t1: 6.55, txt: '쥬라기에선 [[소리]]가 곧 [[생존]]이에요', size: 54 }, { t0: 6.8, t1: 8.75, txt: '응? [[뭐라고]]?', size: 90 },
  { t0: 9.0, t1: 10.9, txt: '[[아무것도]] 안 들려~', size: 82 }, { t0: 11.3, t1: 13.0, txt: '이 [[노래]] 진짜 좋다~', size: 76 },
  { t0: 13.3, t1: 15.2, txt: '어? [[땅]]이 왜 울리지?', size: 72 }, { t0: 15.4, t1: 17.0, txt: '[[뭐야]], [[뭐야]]!', size: 92 },
  { t0: 17.9, t1: 19.8, txt: '이어폰을 [[빼니까]]…!', size: 78 }, { t0: 20.1, t1: 22.0, txt: '[[으르렁]] 소리가 이렇게 컸어?!', size: 62 },
  { t0: 22.3, t1: 24.2, txt: '안 [[들렸던]] 거였네…', size: 76 },
  { t0: 24.7, t1: 27.0, txt: '야외에선 [[이어폰]]을 빼고 걸어요', size: 56 }, { t0: 27.4, t1: 29.6, txt: '[[마른 가지]]는 피해서…', size: 74 }, { t0: 30.0, t1: 31.5, txt: '[[딱!]] 밟았다!', size: 98 },
  { t0: 32.3, t1: 34.7, txt: '발 [[바깥쪽]]부터 살짝 디뎌요', size: 58 }, { t0: 35.2, t1: 37.2, txt: '[[스르륵]]… [[스르륵]]…', size: 80 },
  { t0: 38.2, t1: 40.4, txt: '[[조용히]], [[조용히]]…', size: 84 }, { t0: 41.3, t1: 44.0, txt: '[[발소리]] 하나 없이 통과!', size: 70 },
  { t0: 44.6, t1: 46.8, txt: '[[조용한 게]] 최고의 무기야!', size: 68 }, { t0: 47.2, t1: 50.2, txt: '이어폰은 [[안전한 곳]]에서만!', size: 64 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.5, t1: 1.4, txt: '♪ 룰루', x: 760, y: 780, size: 64, fill: '#FFE45E', rot: 0.05 },
  { t0: 5.0, t1: 6.2, txt: '끼야아…', x: 860, y: 680, size: 56, fill: '#E9EEF8', rot: -0.06 },
  { t0: 6.95, t1: 8.3, txt: '웅얼웅얼', x: 850, y: 860, size: 60, fill: '#E0E6F0', rot: 0.05 },
  { t0: 9.2, t1: 10.3, txt: '쿵…', x: 900, y: 1280, size: 78, fill: '#FF9A8A', rot: 0.04, shake: 3 },
  { t0: 13.4, t1: 14.4, txt: '쿵…!', x: 900, y: 1240, size: 96, fill: '#FF9A8A', rot: 0.05, shake: 6 },
  { t0: 14.2, t1: 15.2, txt: '쿵…!!', x: 180, y: 1260, size: 104, fill: '#FF9A8A', rot: -0.05, shake: 8 },
  { t0: 15.5, t1: 16.5, txt: '쿵!!', x: 900, y: 1200, size: 120, fill: '#FF9A8A', rot: 0.04, shake: 9 },
  { t0: 18.4, t1: 19.2, txt: '쏙!', x: 240, y: 840, size: 90, fill: '#FFFFFF', rot: 0.05, shake: 3 },
  { t0: 19.3, t1: 20.0, txt: '고요…', x: 240, y: 820, size: 66, fill: '#CFE2F0', rot: -0.04 },
  { t0: 20.2, t1: 21.6, txt: '그르르릉!', x: 300, y: 760, size: 100, fill: '#FFB070', rot: -0.05, shake: 8 },
  { t0: 23.3, t1: 24.2, txt: '휴…', x: 800, y: 860, size: 80, fill: '#E6F0FF', rot: 0.05 },
  { t0: 30.05, t1: 31.0, txt: '딱!', x: 250, y: 1130, size: 130, fill: '#FFE08A', rot: -0.08, shake: 8 },
  { t0: 30.15, t1: 31.2, txt: '푸드덕!', x: 840, y: 700, size: 82, fill: '#FFFFFF', rot: 0.06, shake: 4 },
  { t0: 35.3, t1: 36.3, txt: '스르륵…', x: 780, y: 1180, size: 66, fill: '#EAF4EC', rot: 0.04 },
  { t0: 36.4, t1: 37.2, txt: '스르륵…', x: 880, y: 1230, size: 60, fill: '#EAF4EC', rot: -0.04 },
  { t0: 38.4, t1: 39.6, txt: 'Zzz…', x: 800, y: 780, size: 74, fill: '#D8E6FF', rot: 0.06 },
  { t0: 40.5, t1: 41.3, txt: '크르릉…', x: 700, y: 900, size: 76, fill: '#FF9A8A', rot: -0.05, shake: 5 },
  { t0: 44.7, t1: 45.6, txt: '뿌듯', x: 840, y: 860, size: 82, fill: '#FFE08A', rot: 0.05 },
  { t0: 58.3, t1: 59.2, txt: '그르르…', x: 760, y: 840, size: 90, fill: '#FFB070', rot: 0.04, shake: 6 },
];

// ── A (0–3.6): 이어폰 끼고 룰루랄라 ──
defScene('A', 0, 3.6, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, [0, 0]); jStage('valley', T, 300 + 24 * T);
  const w = walkP(T, 7.5, 20, 16), x = lerp(140, 520, seg(T, 0, 3.6)), sing = T > 2.45, sw = Math.sin(T * 7);
  HE(T, x, 1440 - w.bob * 0.4, Object.assign({ eyes: sing ? 'closed' : 'happy', mouth: sing ? 'big' : 'smile', open: 0.8, antWave: 0.9, cheeks: 0.4, tilt: sing ? 7 * sw : 0 }, w, sing ? { armL: [-70 + 26 * sw, -40], armR: [70 + 26 * Math.sin(T * 7 + 1), 40] } : {}));
  notes(x + 40, 860, T, 4);
  jFore('valley', T, 300 + 24 * T); camEnd(); vignette();
});

// ── B (3.6–9): 소리가 곧 생존 · 응? 뭐라고? ──
defScene('B', 3.6, 9, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, [0, 0]); jStage('valley', T, 300 + 24 * T);
  const px = lerp(1060, 260, seg(T, 3.6, 9)); ptero(px, 700, 0.8, T);
  soundArcs(px, 700, T, 4.9, -1, 3, '255,255,255', 260); soundArcs(px, 700, T, 6.9, -1, 3, '255,255,255', 260);
  const walk = T < 5.6, x = lerp(520, 600, eo3(seg(T, 3.6, 5.6))), w = walkP(T, 6.5, 16, 12), ask = T >= 6.8;
  const o = { eyes: ask ? 'wide' : 'happy', mouth: ask ? 'o' : 'smile', open: 0.7, antWave: ask ? 0 : 0.7, antStiff: ask ? 1 : 0, tilt: ask ? -6 : 3 * Math.sin(T * 6), look: ask ? [0.9, -0.2] : [0, 0],
    armL: [-8, -8], armR: ask ? [140, 160] : [10, 20] };
  if (walk) HE(T, x, 1440 - w.bob * 0.4, Object.assign(w, o, { armL: w.armL, armR: ask ? o.armR : w.armR })); else HE(T, x, 1440, o);
  if (T < 4.1) notes(x + 40, 860, T, 3, 1 - seg(T, 3.6, 4.1));
  jFore('valley', T, 300 + 24 * T); camEnd(); vignette();
  pin('소리 = 생존', '귀가 위험을 먼저 알려줘요', 760, 760, x + 95, 985, T, 4.1, 6.5);
  exclaim(x, 760, T, 6.9, 8.4, 0.9, '?');
});

// ── C (9–17.5): 아무것도 안 들려 → 땅이 울린다 ──
defScene('C', 9, 17.5, (T, t) => {
  const amp = T < 13.3 ? 0.05 : T < 15.4 ? 0.5 + 3.5 * seg(T, 13.3, 15.2) : 5 + 2 * Math.sin(T * 9);
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, amp)); jStage('fern', T, 300);
  // 땅 울림: 웅덩이 파문 + 튀는 돌멩이
  if (T > 13.3) { const a = seg(T, 13.3, 13.8); for (let i = 0; i < 3; i++) { const k = ((T * 1.4 + i / 3) % 1); ctx.save(); ctx.globalAlpha = a * (1 - k) * 0.8; ctx.strokeStyle = '#DFF2FF'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(220, 1478, 40 + 120 * k, 12 + 30 * k, 0, 0, TAU); ctx.stroke(); ctx.restore(); }
    for (const [sx, ph] of [[820, 0], [900, 0.4], [150, 0.8], [700, 1.3]]) { const b = Math.abs(Math.sin(T * 9 + ph)) * 26 * a; ell(sx, 1470 - b, 11, 9); fs('#9A8468', 4); } }
  const dance = T < 13.3, hard = T >= 11.3 && T < 13.3, sw = Math.sin(T * 8);
  const lk = T >= 15.4 ? [0.9, 0.2] : (T >= 13.3 ? [0, 0.9] : [0, 0]);
  const o = T < 11.3 ? { eyes: 'closed', mouth: 'smile', open: 0.6, antWave: 0.9, cheeks: 0.4, tilt: 4 * sw, armL: [-40 + 14 * sw, -30], armR: [40 + 14 * Math.sin(T * 8 + 1), 30], look: [0, 0] }
    : hard ? { eyes: 'happy', mouth: 'big', open: 0.9, antWave: 1, cheeks: 0.5, tilt: 9 * sw, armL: sw > 0 ? [-150, -176] : [-35, -20], armR: sw > 0 ? [35, 20] : [150, 176] }
      : T < 15.4 ? { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: lk, armL: [-10, -10], armR: [10, 10], sweat: 1, shiver: 0.4 }
        : { eyes: 'wide', mouth: 'o', open: 0.9, antStiff: 1, look: lk, armL: [-30, -50], armR: [30, 50], sweat: 1, shiver: 0.8, tilt: -4 };
  HE(T, 540, 1440, o, 1.1, 1);
  if (T < 13.3) notes(570, 860, T, hard ? 6 : 3, 1);
  if (T >= 9.2 && T < 10.9) { soundArcs(1010, 1040, T, 9.3, -1, 3, '255,110,90', 360); soundArcs(1010, 1040, T, 10.1, -1, 3, '255,110,90', 360); }
  if (T >= 15.4) { stompRings(940, 1460, T, 15.5, 3, 400); stompRings(940, 1460, T, 16.3, 3, 440); bigShadow(1000, 1480, 380, 110, 0.35 * seg(T, 15.4, 16.6)); }
  if (T > 13.5 && T < 17.5) leavesFall(T, 13.5, 17.5, 14, 6, 0.9);
  jFore('fern', T, 300); camEnd(); vignette();
  exclaim(540, 780, T, 13.4, 14.8, 0.9, '?'); exclaim(540, 780, T, 15.5, 17.3, 1.0, '!!');
  if (T >= 9.2 && T < 10.9) pin('이어폰이 막아요', '진짜 소리가 안 들려요', 780, 740, 640, 990, T, 9.6, 10.9);
});

// ── D (17.5–24.5): 이어폰을 빼자 으르렁 ──
defScene('D', 17.5, 24.5, (T, t) => {
  const grow = seg(T, 20.1, 20.3) * (1 - seg(T, 22.3, 23.6));
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, T >= 20.1 && T < 22.0 ? 3.5 : 0.05)); jStage('conifer', T, 300);
  // 으르렁 포식자(뒤쪽 실루엣) — 천천히 지나간다
  const px = T < 22.3 ? 990 : lerp(990, 1500, eio(seg(T, 22.3, 24.2)));
  if (T >= 19.9) theroSil(px, 1010, 0.95, 0, T, { flip: -1, open: T >= 20.1 && T < 22.0 ? 0.8 : 0.1, glow: 1 });
  const pulled = T >= 18.4, pre = T >= 17.7 && T < 18.4, sy = T >= 20.1 && T < 22.2 ? 0.86 : 1;
  const o = pre ? { eyes: 'squint', mouth: 'flat', open: 0.6, armL: [-125, -150], armR: [125, 150], look: [0, 0] }
    : !pulled ? { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, armL: [-30, -50], armR: [30, 50], look: [0.9, 0] }
      : T < 20.1 ? { eyes: 'wide', mouth: 'o', open: 0.6, antStiff: 1, look: [0.6, 0.2], armL: [-10, -10], armR: [10, 10], sweat: 1 }
        : T < 22.3 ? { eyes: 'wide', mouth: 'wobble', open: 0.7, antStiff: 1, look: [0.9, -0.1], armL: [-40, -60], armR: [40, 60], sweat: 1, shiver: 0.9 }
          : { eyes: 'tired', mouth: 'frown', open: 0.5, antDroop: 1, look: [0.3, 0.4], armL: [-8, -8], armR: [8, 8], sweat: 0, tilt: -3 };
  HE(T, 400, 1440, o, 1.1, T < 18.4 ? 1 : 0, sy);
  budsFly(400, 975, T, 18.4);
  if (T >= 20.1 && T < 22.4) { soundArcs(px - 160, 1010, T, 20.15, -1, 4, '255,150,70', 520); soundArcs(px - 160, 1010, T, 21.0, -1, 3, '255,150,70', 520); }
  if (T >= 18.5 && T < 20.0) { const a = seg(T, 18.5, 18.9) * (1 - seg(T, 19.7, 20.0)); ctx.save(); ctx.globalAlpha = a; for (let i = 0; i < 3; i++) { const k = ((T * 1.2 + i / 3) % 1); ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(400, 980, 170 + 130 * k, -0.4, 0.4); ctx.stroke(); } ctx.restore(); }
  jFore('conifer', T, 300); camEnd(); vignette();
  if (T >= 18.6 && T < 20.0) pin('귀가 열렸어요', '주변 소리가 들려요', 760, 740, 497, 991, T, 18.6, 20.0);
  exclaim(400, 760, T, 20.15, 21.8, 1.0, '!!');
  if (grow > 0 && T > 22.4) pin('안 들렸던 거야!', '이어폰이 위험을 가렸어요', 740, 760, 497, 995, T, 22.5, 24.3);
});

// ── E (24.5–32): 이어폰 OFF · 마른 가지 · 딱! ──
const TWX = 700;
defScene('E', 24.5, 32, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, T >= 30.0 && T < 30.5 ? 2.5 : 0.05)); jStage('conifer', T, 600);
  const snapped = T >= 30.0, crack = snapped ? eo3(seg(T, 30.0, 30.3)) : 0;
  const twA = seg(T, 27.2, 27.6);
  if (twA > 0) { ctx.save(); ctx.globalAlpha = twA; twigP(TWX, 1402, 1.15, 0.03, crack); ctx.restore(); }
  const walk = T >= 27.4 && T < 29.9, x = T < 27.4 ? 400 : lerp(400, 600, eo3(seg(T, 27.4, 29.9))), w = walkP(T, 5.0, 14, 10), hold = T < 27.3;
  const peek = T >= 28.2 && T < 30.0;
  const o = { eyes: snapped ? 'wide' : (peek ? 'squint' : 'determined'), mouth: snapped ? 'o' : (peek ? 'flat' : 'smirk'), open: 0.7, antStiff: snapped ? 1 : 0, antWave: 0.3, sweat: snapped ? 1 : 0, shiver: snapped ? 0.6 : 0, look: snapped ? [0.9, 0.8] : (peek ? [0.8, 0.9] : [0.4, 0]),
    armL: [-8, -8], armR: [10, 20] };
  if (walk) Object.assign(o, { legL: w.legL, legR: w.legR, armL: [-30, -20], armR: [30, 20] });
  if (snapped) Object.assign(o, { armL: [-60, -50], armR: [60, 50] });
  const lift = snapped ? Math.max(0, 1 - (T - 30.0) * 3) * 36 : 0;
  const cap = {}, hc = handCap(cap, ctx.getTransform());
  if (hold) { o.armR = [75, 110]; o.holdR = () => { ctx.save(); ctx.translate(2, -2); ctx.scale(1.3, 1.3); earbudsProp(0); ctx.restore(); }; }
  HE(T, x, 1440 - lift - (walk ? w.bob * 0.3 : 0), o, 1.1, 0);
  if (snapped) { soundArcs(TWX, 1380, T, 30.0, 1, 3, '255,230,120', 340); soundArcs(TWX, 1380, T, 30.12, -1, 3, '255,230,120', 340); }
  birdsFlush(T, 30.1, 760, 720);
  if (T >= 24.7 && T < 27.2) { const k = eoBack(seg(T, 24.7, 25.1)) * (1 - seg(T, 26.9, 27.2)); ctx.save(); ctx.translate(700, 800); ctx.scale(2.2 * k, 2.2 * k); earbudsProp(0); ctx.strokeStyle = OL; ctx.lineWidth = 16; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-50, -80); ctx.lineTo(50, 10); ctx.moveTo(50, -80); ctx.lineTo(-50, 10); ctx.stroke(); ctx.strokeStyle = '#EA4A3D'; ctx.lineWidth = 8; ctx.stroke(); ctx.restore(); }
  jFore('conifer', T, 600); camEnd(); vignette();
  pin('이어폰 OFF', '귀를 열고 걸어요', 300, 740, 300, 920, T, 25.0, 27.1);
  pin('마른 가지', '밟으면 소리가 커요', 800, 960, TWX, 1385, T, 27.7, 29.9);
  exclaim(x, 740, T, 30.05, 31.4, 1.0, '!!');
});

// ── F (32–38): 발 바깥쪽부터 · 스르륵 ──
defScene('F', 32, 38, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, [0, 0]); jStage('conifer', T, 600 + 30 * (T - 32));
  const slow = T >= 35.2, w = walkP(T, slow ? 3.2 : 2.6, 10, 8), x = lerp(200, 640, eio(seg(T, 35.0, 38)));
  const sy = slow ? 0.9 : 1;
  const o = { eyes: slow ? 'squint' : 'determined', mouth: slow ? 'flat' : 'smirk', open: 0.6, antWave: 0.3, look: [0.6, 0.6], armL: slow ? [-34, -14] : w.armL, armR: slow ? [34, 14] : w.armR, legL: w.legL, legR: w.legR, sweat: slow ? 0.6 : 0 };
  HE(T, x, 1440 - w.bob * 0.2, o, 1.1, 0, sy);
  jFore('conifer', T, 600 + 30 * (T - 32)); camEnd(); vignette();
  footDiagram(705, 735, T, 32.3, 35.0, 0.8);
});

// ── 공통: 해질녘 고사리 숲 ──
function fernDusk(T, sh = 0.05) { camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, sh)); jStage('fern', T, 300); }
function sleeper(T, snore = 0) { // 자고 있는 포식자(뒤쪽 언덕)
  ctx.save(); ctx.translate(0, 0);
  ctx.beginPath(); ctx.ellipse(1010, 1290, 380, 150, 0, 0, TAU); ctx.fillStyle = '#6A4130'; ctx.fill(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
  ctx.fillStyle = '#7C4E3A'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(760 + i * 90, 1160 - (i % 2) * 8); ctx.lineTo(790 + i * 90, 1112 - (i % 2) * 8); ctx.lineTo(820 + i * 90, 1160); ctx.closePath(); ctx.fill(); }
  ctx.restore();
  sleepHead(640, 1250 + Math.sin(T * 2) * 5 * (1 + snore), 0.8, T, -1);
}
// ── G (38–44.6): 자는 포식자를 살금살금 ──
defScene('G', 38, 44.6, (T, t) => {
  fernDusk(T);
  const snore = T >= 40.4 && T < 41.3 ? 1 : 0;
  sleeper(T, snore);
  const freeze = T >= 40.5 && T < 41.3;
  const w = walkP(T, 3.4, 10, 8), x = lerp(180, 880, eio(seg(T, 38, 44.6)));
  const clear = T >= 43.2;
  const o = { eyes: clear ? 'happy' : (freeze ? 'wide' : 'squint'), mouth: clear ? 'smile' : (freeze ? 'o' : 'flat'), open: 0.6, antStiff: freeze ? 1 : 0, antWave: clear ? 0.8 : 0, sweat: clear ? 0 : 1, shiver: freeze ? 0.8 : 0, look: [-0.7, 0.3],
    armL: freeze ? [-20, -20] : [-38, -16], armR: freeze ? [20, 20] : [38, 16], legL: freeze ? [0, 0] : w.legL, legR: freeze ? [0, 0] : w.legR, cheeks: clear ? 0.4 : 0 };
  HE(T, x, 1440 - (freeze ? 0 : w.bob * 0.2), o, 1.1, 0, freeze ? 0.9 : 0.92);
  jFore('fern', T, 300); camEnd(); vignette();
  if (T >= 38.4 && T < 40.4) { ctx.save(); ctx.globalAlpha = seg(T, 38.4, 38.8) * (1 - seg(T, 40.1, 40.4)); for (let i = 0; i < 3; i++) { const k = (T * 0.6 + i / 3) % 1; txt('z', 760 + i * 36 + Math.sin(T * 3 + i) * 8, 1010 - k * 200, 54 + i * 10, '#D8E6FF', { sw: 9 }); } ctx.restore(); }
  pin('발소리 0', '바깥쪽부터 살짝', Math.min(x + 40, 760), 700, x, 835, T, 41.5, 43.9);
  exclaim(x, 760, T, 40.55, 41.2, 0.9, '!');
});

// ── H (44.6–50.5): 조용한 게 최고의 무기 ──
defScene('H', 44.6, 50.5, (T, t) => {
  fernDusk(T);
  const cheer = T < 47.0, zk = T >= 47.2, look = zk && T < 49.4;
  const o = cheer ? { eyes: 'sparkle', mouth: 'cheer', open: 0.8, antWave: 0.9, cheeks: 0.5, armL: [-150, -176], armR: [150, 176], look: [0.4, 0] }
    : { eyes: 'happy', mouth: 'smile', open: 0.7, antWave: 0.5, cheeks: 0.4, armL: [-45, 40], armR: look ? [85, 115] : [45, -40], look: look ? [0.6, 0.6] : [0.5, 0], tilt: -3 };
  if (look) o.holdR = () => { ctx.save(); ctx.translate(2, -2); ctx.scale(1.3, 1.3); earbudsProp(0); ctx.restore(); };
  HE(T, 560, 1440, o, 1.1, 0);
  jFore('fern', T, 300); camEnd(); vignette();
  for (const [px, py, ph] of [[300, 700, 0], [880, 640, 1.4]]) if (T > 46.8) { ctx.save(); ctx.globalAlpha = seg(T, 46.8, 47.3); jSparkle(px, py, T, ph, 1.6); ctx.restore(); }
  pin('안전한 곳에서만', '귀를 막는 건 안전할 때만', 810, 760, 640, 1100, T, 48.0, 50.4);
});

// ── J (50.5–55.5): 오늘의 생존 스킬 ──
defScene('J', 50.5, 55.5, (T, t) => {
  fernDusk(T);
  HE(T, 560, 1440, { eyes: 'happy', mouth: 'smile', armR: [10, 20] }, 1.1, 0);
  camEnd(); dim(0.46, '10,20,26'); drawSkillCard(t);
}, true);

// ── K (55.5–60): 보고 완료 → 어둠 속 낮은 울음 ──
defScene('K', 55.5, 60, (T, t) => {
  const sh = T > 58.3 ? shakeXY(T, 1.6) : shakeXY(T, 0.05);
  camBegin(1.0, 540, 1100, 540, 1100, 0, sh); jStage('fern', T, 300);
  const eyA = seg(T, 58.2, 58.6), salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), see = T > 58.7;
  if (eyA > 0) { eyesGlow(850, 1150, T, 1.15, eyA, 78); if (T > 59.0) eyesGlow(1000, 1060, T + 1.3, 0.8, seg(T, 59.0, 59.4), 78); }
  if (T >= 58.3 && T < 59.9) soundArcs(850, 1150, T, 58.3, -1, 3, '255,170,80', 420);
  HE(T, 300, 1440, { eyes: see ? 'wide' : (salute ? 'determined' : 'happy'), mouth: see ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: see ? [0.9, 0.4] : [0, 0.1], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.7 : 0, antWave: see ? 0 : 0.4 }, 1.2, 0);
  jFore('fern', T, 300); camEnd(); vignette(0.8);
  if (see) exclaim(330, 680, T, 58.8, 60, 1.0, '!!');
  drawNext(t, 3.3);
});
