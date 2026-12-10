'use strict';
// ───────── DAY 9 · 동굴 안전 확인 ─────────
const CX = 820, CW = 760, CH = 620;
function tumbler9(x, y, s, ang = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); rrect(-24, -44, 48, 92, 14); fs('#F6C945', 6); rrect(-26, -58, 52, 22, 8); fs('#3B404B', 5); ctx.fillStyle = 'rgba(255,255,255,.5)'; rrect(-14, -34, 8, 62, 4); ctx.fill(); ctx.restore(); }
function glowEyes(x, y, a, T) { if (a <= 0) return; const bl = (T % 2.6) > 2.45 ? 0.15 : 1; ctx.save(); ctx.globalAlpha = a; ctx.globalCompositeOperation = 'lighter'; for (const sx of [-1, 1]) { const g = ctx.createRadialGradient(x + sx * 40, y, 4, x + sx * 40, y, 60); g.addColorStop(0, 'rgba(255,220,80,.8)'); g.addColorStop(1, 'rgba(255,200,60,0)'); ctx.fillStyle = g; ctx.fillRect(x + sx * 40 - 60, y - 60, 120, 120); } ctx.globalCompositeOperation = 'source-over'; for (const sx of [-1, 1]) { ell(x + sx * 40, y, 20, 13 * bl); ctx.fillStyle = '#FFE35C'; ctx.fill(); ell(x + sx * 40, y, 5, 12 * bl); ctx.fillStyle = '#1A1208'; ctx.fill(); } ctx.restore(); }
function rings(x, y, T, t0, n = 3) { ctx.save(); ctx.lineCap = 'round'; for (let k = 0; k < n; k++) { const u = (T - t0 - k * 0.38) / 1.3; if (u < 0 || u > 1) continue; ctx.beginPath(); ctx.arc(x, y, 50 + u * 330, Math.PI - 0.9, Math.PI + 0.9); ctx.lineWidth = 12 * (1 - u) + 3; ctx.strokeStyle = `rgba(255,255,255,${0.85 * (1 - u)})`; ctx.stroke(); } ctx.restore(); }
function caveScene(T, o = {}) { // 동굴 + 흔적
  drawCaveMouth(CX, 1452, CW, CH, T, { glow: o.glow || 0 });
  if (o.claw !== false) for (const [dx, dy, a] of [[-290, -300, 0.2], [-340, -250, 0.1]]) drawClaw(CX + dx, 1452 + dy, 1.3, a);
  if (o.prints !== false) drawFootprints(CX - 560, 1484, 1.5, 'bear', 4, 80, 1);
  if (o.poop !== false) drawPoop(CX - 190, 1456, 1.6);
}
function bearPaw(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 14, 62, 50); fs('#8A6446', 7); for (const [dx, dy] of [[-76, -34], [-38, -72], [0, -84], [38, -72], [76, -34]]) { ell(dx, dy, 17, 20); fs('#8A6446', 6); } ctx.restore(); }
function stepPrint(x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ell(0, 0, 22, 36); fs('#B9CBE3', 5, '#7F9AC0'); ell(0, -50, 18, 14); fs('#B9CBE3', 5, '#7F9AC0'); ctx.restore(); }
function stink(x, y, T, a = 1) { ctx.save(); ctx.strokeStyle = `rgba(110,160,60,${0.8 * a})`; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const ph = T * 3 + i * 2; ctx.beginPath(); ctx.moveTo(x + i * 30 - 30, y); for (let k = 1; k <= 5; k++) ctx.lineTo(x + i * 30 - 30 + Math.sin(ph + k) * 10, y - k * 22); ctx.stroke(); } ctx.restore(); }
function hhWalk(x, T, o, feet = 1440, face = 1) { const wk = solWalkP(T, 6, 20); groundShadow(x, feet + 4, 120, 0.3); hh(x, feet - wk.bob * 0.6, 1.1, Object.assign({ t: T, wind: 0.05, snow: 0.03, cup: 'none', legL: wk.legL, legR: wk.legR, armR: [10, 20], armL: [-8, -8] }, o)); }

// ── A (0–4): 동굴 발견 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.25)); dayStage(T, 300, 0.1);
  caveScene(T, { glow: 0.5 });
  const spot = t >= 2.3, jump = spot ? Math.abs(Math.sin((t - 2.3) * 7)) * 22 : 0;
  groundShadow(260, 1444, 120, 0.3);
  hh(260, 1440 - jump, 1.1, { t: T, wind: 0.06, snow: 0.03, cup: 'none', eyes: spot ? 'sparkle' : 'tired', mouth: spot ? 'big' : 'chatter', open: 0.8, armR: spot ? [100, 100] : [10, -80], armL: spot ? [20, 130] : [-10, 80], shiver: spot ? 0 : 1, antDroop: spot ? 0 : 0.8, look: [0.8, 0.2] });
  camEnd(); drawSnow(T, { b: 0.12 }); vignette();
  exclaim(260, 800, T, 2.3, 3.3, 0.9);
});
SUBS = [
  { t0: 0.5, t1: 2.2, txt: '[[동굴]]이다!', size: 110 }, { t0: 2.45, t1: 3.95, txt: '[[따뜻]]하겠다!', size: 104 },
  { t0: 4.15, t1: 6.0, txt: '들어가서 [[불]] 피우자!', size: 84 }, { t0: 6.2, t1: 8.2, txt: '으악! [[미끄러]]!', size: 100 }, { t0: 8.4, t1: 10.9, txt: '으… 냄새… [[똥]]이잖아…', size: 80 },
  { t0: 11.15, t1: 12.7, txt: '벽에 [[긁힌]] 자국…', size: 84 }, { t0: 12.95, t1: 14.6, txt: '발자국도 [[엄청]] 크네…', size: 80 }, { t0: 14.85, t1: 16.9, txt: '[[으르렁]] 소리가?!', size: 96 },
  { t0: 18.0, t1: 19.5, txt: '(솔) 쉿! [[천천히]] 물러나요!', size: 74, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 20.4, t1: 22.0, txt: '솔… [[곰]]이에요?', size: 90 }, { t0: 22.4, t1: 24.9, txt: '(솔) 먼저 [[흔적]]을 봐요!', size: 78, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.25, t1: 27.9, txt: '들어가기 전에 [[흔적]]부터!', size: 76 }, { t0: 28.0, t1: 30.9, txt: '멀리서 [[소리]]로 확인하고', size: 80 }, { t0: 31.0, t1: 34.9, txt: '이상하면 [[조용히]] 물러나요', size: 76 },
  { t0: 35.25, t1: 37.4, txt: '멀리서 [[소리]]를 내 볼게요!', size: 76 }, { t0: 37.6, t1: 39.5, txt: '…아무 [[반응]]이?', size: 92 }, { t0: 39.7, t1: 41.95, txt: '진짜 [[있었잖아]]요!', size: 90 },
  { t0: 44.3, t1: 45.9, txt: '여긴 [[아무도]] 없네…', size: 82 }, { t0: 46.1, t1: 47.9, txt: '불 피우니 [[포근]]하다…', size: 82 }, { t0: 48.1, t1: 50.2, txt: '근데 내 [[텀블러]]…', size: 92 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.3, t1: 1.3, txt: '덜덜…', x: 500, y: 960, size: 90, fill: '#CFE0FF', rot: -0.05 },
  { t0: 6.1, t1: 7.0, txt: '미끌!!', x: 220, y: 830, size: 130, fill: '#FFD23F', rot: -0.07, shake: 8 },
  { t0: 7.1, t1: 8.1, txt: '철퍼덕', x: 930, y: 1320, size: 76, fill: '#E8D8B8', rot: 0.05 },
  { t0: 9.0, t1: 10.0, txt: '꾸물…', x: 930, y: 1380, size: 76, fill: '#C9D8A0', rot: -0.04 },
  { t0: 13.1, t1: 14.1, txt: '그르르…', x: 930, y: 1010, size: 90, fill: '#FFB3B3', rot: -0.05, shake: 4 },
  { t0: 15.0, t1: 16.2, txt: '으르렁…', x: 940, y: 960, size: 100, fill: '#FF9A8A', rot: 0.04, shake: 5 },
  { t0: 19.0, t1: 19.9, txt: '스윽', x: 380, y: 1340, size: 90, fill: '#fff', rot: -0.05 },
  { t0: 36.9, t1: 37.9, txt: '쨍그랑!', x: 640, y: 1050, size: 120, fill: '#FFD23F', rot: -0.07, shake: 8 },
  { t0: 38.0, t1: 39.3, txt: '쩡…쩡…', x: 560, y: 1100, size: 70, fill: '#E8F4FF', rot: 0.05 },
  { t0: 39.8, t1: 40.8, txt: '그르르릉!', x: 700, y: 980, size: 110, fill: '#FF9A8A', rot: -0.05, shake: 8 },
  { t0: 46.3, t1: 47.2, txt: '탁탁…', x: 540, y: 1250, size: 70, fill: '#FFE3B0', rot: 0.04 },
  { t0: 49.0, t1: 50.1, txt: '훌쩍…', x: 560, y: 1000, size: 80, fill: '#CFE0FF', rot: -0.04 },
  { t0: 58.0, t1: 59.0, txt: '꿀꺽꿀꺽', x: 760, y: 800, size: 76, fill: '#fff', rot: -0.05 },
];

// ── B (4–11): 달려가다 똥 밟음 ──
defScene('B', 4, 11, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.25 + (t > 2.1 && t < 2.6 ? 1.2 : 0))); dayStage(T, 300, 0.1);
  caveScene(T, { glow: 0.5, claw: true });
  const run = seg(t, 0.2, 2.2), hx = lerp(150, CX - 190 - 40, eio(run)) + (t > 2.2 ? lerp(0, 36, seg(t, 2.2, 2.8)) : 0);
  const slip = seg(t, 2.2, 2.9), fall = seg(t, 2.9, 3.4), rotA = t < 2.2 ? 0 : (t < 3.4 ? -38 * eo3(slip) * (1 - fall * 0.6) : -8 + Math.sin(T * 5) * 2);
  const jumpy = t > 2.2 && t < 2.9 ? -Math.sin(slip * Math.PI) * 70 : 0;
  if (t < 2.2) hhWalk(hx, T, { eyes: 'happy', mouth: 'big', open: 0.8, armR: [-40, 20], armL: [40, -20], look: [0.9, 0.1], antWave: 0.8 }, 1440);
  else { groundShadow(hx, 1444, 120, 0.3); hh(hx, 1440 + jumpy, 1.1, { t: T, wind: 0.05, snow: 0.03, cup: 'none', rot: rotA, eyes: t < 3.4 ? 'wide' : 'dot', mouth: t < 3.4 ? 'o' : 'wobble', open: 0.9, armR: [150, 170], armL: [-150, -170], look: [0.2, 0.9], sweat: t > 3.2 ? 1 : 0 }); }
  if (t > 2.4) drawPoop(hx - 20, 1458, 0.5);
  if (t > 3.6) stink(hx - 10, 1380, T, Math.min(1, (t - 3.6) / 0.6));
  camEnd(); drawSnow(T, { b: 0.12 }); vignette();
  if (t > 3.4) exclaim(hx, 800, T, 7.4, 8.4, 0.9, '!?');
});

// ── C (11–17): 긁힌 자국 → 눈빛 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2 + (t > 2.0 ? 0.3 : 0))); dayStage(T, 300, 0.1);
  caveScene(T, { glow: 0.5 });
  const eyes = eio(seg(t, 2.0, 2.6)), freeze = t > 2.2;
  glowEyes(CX, 1180, eyes, T);
  groundShadow(640, 1444, 120, 0.3);
  hh(640, 1440, 1.1, { t: T, wind: 0.05, snow: 0.03, cup: 'none', eyes: freeze ? 'dot' : (t < 1.2 ? 'tired' : 'wide'), mouth: freeze ? 'wobble' : (t < 1.2 ? 'wobble' : 'o'), open: 0.8, armR: freeze ? [20, 20] : [10, 20], armL: [-8, -8], shiver: freeze ? 1 : 0, sweat: freeze ? 1 : 0, antStiff: freeze ? 1 : 0, look: freeze ? [0.9, 0.1] : [0.5, -0.2] });
  camEnd(); drawSnow(T, { b: 0.12 }); vignette();
  pin('긁힌 자국', '발톱 자국이에요', 300, 880, 480, 1190, T, 11.2, 13.0, '#FFF1B8');
  pin('큰 발자국', '곰 발자국', 230, 1130, 420, 1480, T, 12.9, 14.7, '#E4F0FF');
  if (freeze) exclaim(640, 800, T, 13.4, 14.4, 1.0, '!!');
});

// ── D (17–25): 솔이 데려감 + 설명 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.1);
  caveScene(T, { glow: 0.3 });
  glowEyes(CX, 1180, 0.6 * (1 - seg(t, 3.0, 4.0)), T);
  const back = eio(seg(t, 0.4, 2.6)), hx = lerp(640, 400, back), sx = lerp(430, 190, back), moving = t > 0.4 && t < 2.6;
  const wk = solWalkP(T, 6, 22);
  groundShadow(hx, 1444, 120, 0.3);
  hh(hx, 1440 - (moving ? wk.bob * 0.4 : 0), 1.1, { t: T, wind: 0.05, snow: 0.03, cup: 'none', eyes: t < 2.6 ? 'dot' : (t < 4.2 ? 'wide' : 'tired'), mouth: t < 2.6 ? 'wobble' : 'o', open: 0.8, legL: moving ? wk.legL : [3, 0], legR: moving ? wk.legR : [-3, 0], armR: [50, 60], armL: [-8, -8], shiver: t < 2.6 ? 1 : 0.2, sweat: 1, look: [0.9, 0.2] });
  groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: 'normal', mouth: t < 2.6 ? 'flat' : 'smile', look: [0.9, 0.2], legL: moving ? solWalkP(T, 6, 22).legL : [3, 0], legR: moving ? solWalkP(T, 6, 22).legR : [-3, 0], armL: [-8, -8], armR: t > 4.2 ? [100, 100] : [8, 8] });
  camEnd(); drawSnow(T, { b: 0.12 }); vignette();
  pin('큰 발자국', '곰이 지나갔어요', 360, 1080, 380, 1476, T, 21.0, 22.7, '#E4F0FF');
  pin('배설물', '아직 신선해요', 600, 1030, 630, 1440, T, 22.5, 24.0, '#E8F7D8');
  pin('발톱 자국', '벽을 긁었어요', 700, 800, 540, 1210, T, 23.8, 25.0, '#FFF1B8');
});

// ── E (25–35): 도해 ──
defScene('E', 25, 35, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.15)); dayStage(T, 300, 0.1); camEnd(); dim(0.4, '10,14,30');
  const pk = eoBack(seg(t, 0.1, 0.5)); panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    if (t < 2.95) { // ① 흔적 3종
      const a1 = eoBack(seg(t, 0.2, 0.6)), a2 = eoBack(seg(t, 0.8, 1.2)), a3 = eoBack(seg(t, 1.4, 1.8));
      ctx.save(); ctx.translate(230, 1090); ctx.scale(a1 * 1.0, a1 * 1.0); bearPaw(0, 0, 1.0); ctx.restore(); txt('발자국', 230, 1210, 46, '#2E5AAC', { sw: 10, sc: a1 });
      ctx.save(); ctx.translate(540, 1090); ctx.scale(a2 * 1.4, a2 * 1.4); drawPoop(0, 0, 1.0); ctx.restore(); txt('배설물', 540, 1210, 46, '#2E5AAC', { sw: 10, sc: a2 });
      ctx.save(); ctx.translate(850, 1050); ctx.scale(a3 * 1.2, a3 * 1.2); drawClaw(0, 0, 1.0, 0.2); ctx.restore(); txt('발톱 자국', 850, 1210, 46, '#2E5AAC', { sw: 10, sc: a3 });
      txt('흔적부터 살피기', 540, 820, 54, '#2E8B4A', { sw: 11, sc: eoBack(seg(t, 1.8, 2.3)) });
    }
    if (t >= 2.9 && t < 6.05) { // ② 소리
      const u = t - 2.9, k = eoBack(seg(u, 0.1, 0.6));
      ctx.save(); ctx.translate(700, 1130); ctx.scale(k, k); ctx.beginPath(); ctx.moveTo(-90, 120); ctx.bezierCurveTo(-92, -40, -40, -110, 0, -110); ctx.bezierCurveTo(40, -110, 92, -40, 90, 120); ctx.closePath(); fs('#2A2433', 8); ctx.restore();
      for (let i = 0; i < 4; i++) { const w = eoBack(seg(u, 0.6 + i * 0.25, 1.0 + i * 0.25)); if (w <= 0) continue; ctx.beginPath(); ctx.arc(700, 1130, 150 + i * 60, Math.PI - 0.7, Math.PI + 0.7); ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.strokeStyle = `rgba(46,90,172,${w * (1 - i * 0.2)})`; ctx.stroke(); }
      tumbler9(300, 1130, 1.8 * k, -0.3); txt('멀리서 소리!', 400, 1290, 48, '#2E5AAC', { sw: 10, sc: k });
      txt('들어가지 않아요', 640, 800, 52, '#D83B2B', { sw: 11, sc: eoBack(seg(u, 1.8, 2.3)) });
    }
    if (t >= 6.0) { // ③ 천천히 뒤로
      const u = t - 6.0;
      for (let i = 0; i < 3; i++) { const a = eoBack(seg(u, 0.2 + i * 0.35, 0.6 + i * 0.35)); if (a <= 0) continue; ctx.save(); ctx.translate(790 - i * 170, 1090 + (i % 2 ? 36 : 0)); ctx.rotate(-1.57); ctx.scale(a * 1.3, a * 1.3); stepPrint(0, 0, 1.0); ctx.restore(); }
      ctx.save(); ctx.strokeStyle = '#2E8B4A'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(820, 1230); ctx.lineTo(280, 1230); ctx.moveTo(340, 1190); ctx.lineTo(280, 1230); ctx.lineTo(340, 1270); ctx.stroke(); ctx.restore();
      txt('조용히, 천천히', 540, 1330, 54, '#2E5AAC', { sw: 11, sc: eoBack(seg(u, 1.0, 1.5)) });
      const rk = eoBack(seg(u, 1.8, 2.3)); ctx.save(); ctx.translate(790, 880); ctx.scale(rk, rk); ell(0, 0, 50, 50); fs('#EA4A3D', 6); txt('✕', 0, 4, 52, '#fff', { stroke: null }); ctx.restore(); txt('뛰기', 790, 960, 38, '#D83B2B', { sw: 8, sc: rk });
    }
    ctx.restore();
  }
  stepTracker(T, t, ['① 흔적 살피기', '② 소리로 확인', '③ 조용히 물러나기'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 멀리서 텀블러 던지기 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2 + (t > 1.9 && t < 2.2 ? 1.0 : 0) + (t > 4.7 ? 0.6 : 0))); dayStage(T, 300, 0.1);
  caveScene(T, { glow: 0.3 });
  const eyes = eio(seg(t, 4.5, 5.0)) * (t < 6.6 ? 1 : 0.5);
  glowEyes(CX, 1180, eyes, T);
  rings(CX - 40, 1250, T, 37.3, 3);
  const back = eio(seg(t, 5.2, 6.8)), hx = lerp(270, 190, back), sx = lerp(130, 60, back), throwP = seg(t, 1.4, 2.0), moving = t > 5.2 && t < 6.8;
  const wk = solWalkP(T, 6, 20);
  groundShadow(hx, 1444, 120, 0.3);
  const aR = t < 1.4 ? [50, 60] : [lerp(-60, 130, eo3(throwP)), lerp(-100, 110, eo3(throwP))];
  hh(hx, 1440 - (moving ? wk.bob * 0.4 : 0), 1.1, { t: T, wind: 0.05, snow: 0.03, cup: 'none', eyes: t < 4.5 ? 'determined' : 'wide', mouth: t < 4.5 ? 'smirk' : 'o', open: 0.8, armR: t > 5.2 ? [100, 120] : aR, armL: t > 5.2 ? [-100, -120] : [-8, -8], legL: moving ? wk.legL : [3, 0], legR: moving ? wk.legR : [-3, 0], sweat: t > 4.5 ? 1 : 0, look: [0.9, 0.0], shiver: t > 4.7 ? 0.6 : 0 });
  if (t < 1.8 && t > 0.1) { const hp = haruHand(hx, 1440, 1.1, aR, 1); tumbler9(hp[0] + 6, hp[1] - 22, 0.7, 0.4); }
  groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 4.6 ? 'wide' : 'normal', mouth: t > 4.6 ? 'o' : 'flat', look: [0.9, 0.2], legL: moving ? solWalkP(T, 6, 22).legL : [3, 0], legR: moving ? solWalkP(T, 6, 22).legR : [-3, 0], armL: [-8, -8], armR: t > 5.2 ? [100, 110] : [8, 8] });
  // 던진 텀블러 포물선
  if (t >= 1.8 && t < 2.3) { const u = (t - 1.8) / 0.5, hp = haruHand(270, 1440, 1.1, [130, 110], 1); const x = lerp(hp[0], CX - 40, u), y = lerp(hp[1], 1290, u) - 260 * Math.sin(Math.PI * u); tumbler9(x, y, 0.8, u * 14); }
  if (t >= 2.25 && t < 2.5) { ctx.save(); ctx.globalAlpha = 1 - (t - 2.25) / 0.25; ctx.fillStyle = '#FFE35C'; for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; ell(CX - 40 + Math.cos(a) * 50 * (t - 2.2) * 8, 1290 + Math.sin(a) * 50 * (t - 2.2) * 8, 8, 8); ctx.fill(); } ctx.restore(); }
  camEnd(); drawSnow(T, { b: 0.12 }); vignette();
  if (t > 4.6 && t < 6.0) exclaim(hx, 790, T, 39.6, 40.7, 1.0, '!!');
});

// ── G (42–50.5): 다른 동굴 / 포근 / 텀블러 생각 ──
defScene('G', 42, 50.5, (T, t) => {
  caveStage(T, { fire: [540, 1330, 1], seed: 12 });
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.15));
  ctx.save(); ctx.translate(540, 1330); ctx.scale(1.25, 1.25); ctx.translate(-540, -1440); camp5(T, 1.3, 540); ctx.restore();
  groundShadow(250, 1444, 120, 0.3);
  hh(250, 1440, 1.1, { t: T, wind: 0, snow: 0, cup: 'none', vest: 1, eyes: t < 3.0 ? 'normal' : (t < 6.2 ? 'happy' : 'tired'), mouth: t < 3.0 ? 'flat' : (t < 6.2 ? 'smile' : 'frown'), open: 0.7, armR: t < 2.0 ? [10, 20] : [60, 110], armL: [-8, -8], look: t < 2.6 ? [0.2, -0.5] : [0.8, 0.3], antWave: 0.4, antDroop: t > 6.2 ? 0.8 : 0 });
  groundShadow(830, 1448, 105, 0.28);
  sol(830, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 3.0 ? 'happy' : 'normal', mouth: t > 3.0 ? 'smile' : 'flat', look: [-0.8, 0.2], armL: [-8, -8], armR: [8, 8] });
  camEnd(); vignette();
  timeCard('다른 동굴에서…', T, 42.1, 43.7, 700);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,150,60,${0.1 * seg(t, 1, 3)})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  if (t > 6.2) { ctx.save(); ctx.translate(560, 840); const bk = eoBack(seg(t, 6.2, 6.8)); ctx.scale(bk, bk); bubble(0, 0, 230, 180, [-120, 150], T, 1); tumbler9(0, -10, 1.3, 0.2); ctx.restore(); }
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); camp5(T, 1.3);
  dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 멀리서 곰이 텀블러로 꿀꺽 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.1);
  const salute = t > 0.4 && t < 2.0, see = t > 2.7, bk = eoBack(seg(t, 2.3, 2.8));
  if (bk > 0) { groundShadow(690, 1052, 90, 0.25 * bk); ctx.save(); ctx.translate(690, 1050); ctx.scale(bk, bk); drawBear(0, 0, 0.42, { breath: Math.sin(T * 3) }); tumbler9(16, -108, 0.72, -0.6 - 0.1 * Math.sin(T * 6)); ctx.restore(); }
  groundShadow(360, 1444, 120, 0.3);
  hh(360, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', vest: 1, eyes: see ? 'wide' : 'determined', mouth: see ? 'o' : 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, eio(seg(t, 0.4, 0.9))), lerp(20, 165, eio(seg(t, 0.4, 0.9)))] : [10, 20], armL: [-8, -8], look: see ? [0.9, -0.3] : [0.5, 0.2], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.8 : 0 });
  groundShadow(980, 1448, 100, 0.28);
  sol(980, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: see ? 'closed' : 'smug', mouth: see ? 'o' : 'smile', look: [-0.7, 0.2], armL: [-8, -8], armR: see ? [-170, -170] : [8, 8], tilt: see ? 8 * Math.sin((t - 2.7) * 3) : 0 });
  camEnd(); drawSnow(T, { b: 0.1 }); vignette();
  if (see) exclaim(360, 800, T, 58.3, 59.3, 1.0, '!!');
  drawNext(t, 3.0);
});
