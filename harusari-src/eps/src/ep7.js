'use strict';
// ───────── DAY 7 · 토끼 덫과 신입 ─────────
function drumstick(x, y, s, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(10, 10); ctx.lineTo(64, 56); ctx.lineWidth = 14; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = '#F4ECD8'; ctx.stroke();
  ell(76, 64, 12, 12); fs('#F4ECD8', 5); ell(64, 78, 10, 10); fs('#F4ECD8', 5); ell(-8, -6, 46, 36, 0.7); fs('#C8742E', 6);
  ctx.fillStyle = 'rgba(255,255,255,.4)'; ell(-20, -16, 14, 8, 0.7); ctx.fill(); ctx.restore();
}
function drawSock(x, y, s, ang = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-18, -64); ctx.lineTo(18, -64); ctx.lineTo(18, 6); ctx.quadraticCurveTo(46, 12, 52, 34); ctx.quadraticCurveTo(52, 52, 30, 50); ctx.lineTo(-18, 50); ctx.quadraticCurveTo(-24, 20, -18, -64); ctx.closePath(); fs('#C9CDD6', 6);
  ctx.fillStyle = '#E8912B'; ctx.fillRect(-18, -64, 36, 12); ctx.fillStyle = 'rgba(255,255,255,.4)'; ell(-6, -10, 5, 24); ctx.fill(); ctx.restore();
}
function strip(x, y, len, ang, col = '#F2F4F8') { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rrect(-len / 2, -6, len, 12, 6); fs(col, 4); ctx.restore(); }
function sapL(bx, by, h, bend, T) { ctx.save(); ctx.translate(bx, 0); ctx.scale(-1, 1); ctx.translate(-bx, 0); const tp = drawSapling(bx, by, h, bend, T); ctx.restore(); return [2 * bx - tp[0], tp[1]]; }
function hangHaru(fx, fy, rotDeg, s, o) {
  const th = rotDeg * D2R, ox = 30 * s, oy = 166 * s, c = Math.cos(th), sn = Math.sin(th), wx = ox * c - oy * sn, wy = ox * sn + oy * c;
  drawHaru(Object.assign({ x: fx - wx, y: fy - wy, s, rot: rotDeg }, HF, o));
}
function rope(x0, y0, x1, y1, sag = 0) { ctx.save(); ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo((x0 + x1) / 2, (y0 + y1) / 2 + sag, x1, y1); ctx.lineWidth = 10; ctx.strokeStyle = OL; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#F2F4F8'; ctx.stroke(); ctx.restore(); }
function bushL(x, y, w, h, seed) { drawLeafPile(x, y, w, h, seed, 1); }
const SAPX = 800, SAPH = 660, ROPE = 160, TIP0 = [SAPX - 0.949 * SAPH, 1452 - 0.258 * SAPH];
const SAP2 = 950, BUSHL = 600, BUSHR = 960, GAPX = 780;
function hopAnim(T) { return Math.abs(Math.sin(T * 5.5)); }

// ── A (0–4): 고기 생각 → 토끼 등장 ──
defScene('A', 0, 4, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.25)); dayStage(T, 300, 0.06);
  const rx = lerp(1300, 780, eio(seg(t, 0.4, 2.6))), moving = t > 0.4 && t < 2.6, spot = t >= 2.3;
  groundShadow(360, 1444, 120, 0.3);
  hh(360, 1440, 1.1, { t: T, wind: 0.04, snow: 0.03, cup: 'none', eyes: spot ? 'sparkle' : 'tired', mouth: spot ? 'big' : 'wobble', open: 0.8,
    armR: spot ? [100, 100] : [10, -80], armL: spot ? [20, 130] : [-10, 80], antDroop: spot ? 0 : 0.8, antWave: 0.5, look: [0.8, 0.2], lean: spot ? 0 : 5 });
  drawRabbit(rx, 1446, 0.95, { dir: -1, hop: moving ? hopAnim(T) : 0, ear: Math.sin(T * 3) * 0.4 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  if (t < 2.3) { const k = eoBack(seg(t, 0.3, 0.7)) * (1 - seg(t, 2.1, 2.3)); bubble(560, 760, 250, 190, [-120, 150], T, k); ctx.save(); ctx.translate(560, 760); ctx.scale(k, k); drumstick(-10, -26, 1.05, -0.3); ctx.restore(); }
  exclaim(360, 800, T, 2.3, 3.3, 0.9);
});
SUBS = [
  { t0: 0.5, t1: 2.2, txt: '[[고기]]가 먹고 싶다…', size: 86 }, { t0: 2.45, t1: 3.95, txt: '어! [[토끼]]다!', size: 100 },
  { t0: 4.15, t1: 6.0, txt: '영상에서 봤어. [[올가미]]!', size: 80 }, { t0: 6.2, t1: 8.2, txt: '비닐 끈으로 [[쓱쓱]]…', size: 84 }, { t0: 8.4, t1: 9.9, txt: '완성! 이제 [[설치]]!', size: 86 }, { t0: 10.0, t1: 10.95, txt: '어… [[어라]]?', size: 96 },
  { t0: 11.15, t1: 12.45, txt: '으아아[[악]]!', size: 110 }, { t0: 12.7, t1: 14.5, txt: '왜 [[내 발]]이 걸려…', size: 84 }, { t0: 14.8, t1: 16.9, txt: '토끼가… [[나]]를 봐…', size: 84 },
  { t0: 18.0, t1: 19.3, txt: '(솔) [[가만]]있어요!', size: 84, fill: '#FFE7B0', hi: '#FF9A3D' }, { t0: 20.4, t1: 22.0, txt: '고마워요, [[솔]]…', size: 86 }, { t0: 22.4, t1: 24.9, txt: '(솔) 토끼 [[길]] 봐요!', size: 84, fill: '#FFE7B0', hi: '#FF9A3D' },
  { t0: 25.25, t1: 27.9, txt: '동물은 [[다니는 길]]이 있어요', size: 76 }, { t0: 28.0, t1: 30.9, txt: '그 [[길목]]에 덫을 놓고', size: 84 }, { t0: 31.0, t1: 34.9, txt: '덫은 [[자주]] 확인해요', size: 86 },
  { t0: 35.25, t1: 37.4, txt: '이번엔 [[길목]]에 놓자!', size: 84 }, { t0: 37.6, t1: 39.6, txt: '미끼는… [[내 양말]]!', size: 86 }, { t0: 39.8, t1: 41.95, txt: '냄새라면 [[자신]] 있어…', size: 84 },
  { t0: 44.3, t1: 45.9, txt: '토끼 [[잡혔나]]?!', size: 92 }, { t0: 46.1, t1: 47.5, txt: '…[[양말]]이네…', size: 96 }, { t0: 47.8, t1: 49.3, txt: '내 [[양말]]이 잡혔다…', size: 86 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.3, t1: 1.3, txt: '꼬르륵~', x: 640, y: 1130, size: 90, fill: '#fff', rot: -0.05 },
  { t0: 1.0, t1: 1.9, txt: '폴짝', x: 900, y: 1150, size: 76, fill: '#E8F4FF', rot: 0.05 },
  { t0: 6.4, t1: 7.7, txt: '쭉~ 쭉~', x: 520, y: 1210, size: 76, fill: '#E8F4FF', rot: -0.04 },
  { t0: 9.0, t1: 9.8, txt: '끼익', x: 470, y: 1150, size: 78, fill: '#E7ECF5', rot: -0.05 },
  { t0: 10.5, t1: 11.7, txt: '휘익!!', x: 620, y: 1000, size: 140, fill: '#FFD23F', rot: -0.07, shake: 9 },
  { t0: 11.9, t1: 12.9, txt: '대롱대롱', x: 300, y: 1040, size: 70, fill: '#fff', rot: -0.05 },
  { t0: 17.9, t1: 19.1, txt: '어질어질', x: 520, y: 980, size: 80, fill: '#E8E8F5', rot: -0.05 },
  { t0: 20.5, t1: 21.5, txt: '끄덕끄덕', x: 520, y: 980, size: 70, fill: '#fff', rot: 0.05 },
  { t0: 38.2, t1: 39.2, txt: '킁킁', x: 640, y: 1010, size: 80, fill: '#fff', rot: 0.04 },
  { t0: 40.3, t1: 41.3, txt: '하아…', x: 1000, y: 940, size: 80, fill: '#CFE0FF', rot: 0.04 },
  { t0: 47.0, t1: 48.0, txt: '대롱…', x: 780, y: 1020, size: 80, fill: '#fff', rot: -0.05 },
  { t0: 49.4, t1: 50.4, txt: '하아…', x: 900, y: 880, size: 100, fill: '#CFE0FF', rot: 0.04 },
  { t0: 58.1, t1: 58.9, txt: '쓱…', x: 760, y: 1110, size: 100, fill: '#fff', rot: 0.05 },
];

// ── B (4–11): 올가미 만들기 → 설치 → 앗 ──
defScene('B', 4, 11, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.25 + (t > 6.3 && t < 7 ? 1.2 : 0))); dayStage(T, 300, 0.06);
  const NX = 400, NY = 1432, rel = seg(t, 6.3, 7.0), relE = eio(rel);
  const pullS = seg(t, 3.4, 4.4), bendv = rel > 0 ? Math.max(0, 1 - eo3(rel)) : eio(pullS);
  // 새플링
  const tip = sapL(SAPX, 1452, SAPH, bendv, T);
  // 발 위치 / 하루 위치
  const walk = seg(t, 4.9, 5.8), hx0 = lerp(250, 367, eio(walk));
  if (t < 4.6) { // 만드는 중
    const crouch = t >= 1.6;
    groundShadow(250, 1444, 120, 0.3);
    if (t < 1.6) {
      hh(250, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: 'sparkle', mouth: 'smile', open: 0.7, armR: [10, 10], armL: [-8, -8], look: [0.2, -0.6] });
    } else {
      const mk = Math.sin(T * 9);
      chh(250, 1440, 1.1, 0.8, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: 'determined', mouth: t < 4.0 ? 'chatter' : 'smirk', open: 0.6, armR: [lerp(40, 60, 0.5 + 0.5 * mk), 110], armL: [-30 - 6 * mk, 90], look: [0.8, 0.8], sweat: t > 3.0 ? 1 : 0 });
    }
    // 비닐 → 끈 → 올가미
    if (t >= 1.6) {
      if (t < 2.5) { ctx.save(); ctx.translate(430, 1405); ctx.scale(1.8, 1.8); drawItemIcon(5, T); ctx.restore(); }
      else { strip(470, 1450, 110, -0.1); strip(500, 1432, 90, 0.2); }
      const nk = eoBack(seg(t, 2.7, 3.6)); if (nk > 0) { drawNoose(NX, NY, 56 * nk, T); rope(NX + 56 * nk, NY, 460, 1452, 8); }
    }
  }
  if (t >= 4.6) { // 설치 후 걷다 걸림
    const foot = t < 6.3 ? [NX, NY] : [tip[0] + lerp(NX - TIP0[0], 0, relE), tip[1] + lerp(NY - TIP0[1], ROPE, relE)];
    const noF = t < 6.3 ? [NX, NY] : foot;
    if (t < 6.3) drawNoose(NX, NY, 56, T);
    if (t < 6.3) rope(NX + 56, NY, tip[0], tip[1], 30); else rope(tip[0], tip[1], foot[0], foot[1], (1 - relE) * 30);
    const rotD = 180 * relE, wk = solWalkP(T, 6, 20);
    if (t < 6.3) { groundShadow(hx0, 1444, 120, 0.3); const stand = walk < 1; hh(hx0, 1440 - (stand && walk > 0 ? wk.bob * 0.6 : 0), 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: t < 5.8 ? 'happy' : 'wide', mouth: t < 5.8 ? 'smile' : 'o', open: 0.7, legL: walk > 0 && walk < 1 ? wk.legL : [3, 0], legR: walk > 0 && walk < 1 ? wk.legR : [-3, 0], armR: [10, 20], armL: [-8, -8], look: [0.2, 0.9] }); }
    else hangHaru(foot[0], foot[1], rotD, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: 'wide', mouth: 'o', open: 0.9, armL: [-165, -170], armR: [165, 170], sweat: 1 });
  }
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  drawTV(540, 740, 0.85, eoBack(seg(t, 0.05, 0.45)) * (1 - seg(t, 1.3, 1.6)), '생존 영상 #318', '"올가미 3분 컷" · 쉬움');
  exclaim(367, 800, T, 5.9, 6.4, 0.9, '?');
});

// ── C (11–17): 거꾸로 대롱대롱 ──
defScene('C', 11, 17, (T, t) => {
  camBegin(0.95, 620, 1130, 540, 1130, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.06);
  const bend = 0.09 * Math.sin(t * 10) * Math.exp(-t * 0.9), tip = sapL(SAPX, 1452, SAPH, bend, T);
  const psi = 0.24 * Math.sin(t * 3.2) * Math.exp(-t * 0.28);
  const fx = tip[0] + ROPE * Math.sin(psi), fy = tip[1] + ROPE * Math.cos(psi);
  rope(tip[0], tip[1], fx, fy, 0);
  hangHaru(fx, fy, 180 - psi * 57, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: t < 1.4 ? 'spiral' : (t < 3.7 ? 'dot' : 'squint'), mouth: t < 1.4 ? 'o' : (t < 3.7 ? 'wobble' : 'flat'), open: 0.9,
    armL: [-165 - 8 * Math.sin(T * 3), -170], armR: [165 + 8 * Math.sin(T * 3 + 1), 170], sweat: 1, shiver: t < 1.4 ? 0.8 : 0, blush: 0.8 });
  const rx = lerp(120, 560, eio(seg(t, 1.6, 3.8))), moving = t > 1.6 && t < 3.8;
  drawRabbit(rx, 1446, 0.95, { dir: 1, hop: moving ? hopAnim(T) : 0, nib: t > 3.8 ? Math.sin(T * 14) : 0, ear: Math.sin(T * 3) * 0.3 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  if (t < 1.4) exclaim(640, 700, T, 11.0, 12.3, 1.0, '!!');
  if (t > 3.8) exclaim(620, 1230, T, 14.9, 15.8, 0.8, '?');
});

// ── D (17–25): 잠시 후 → 솔의 길 읽기 ──
defScene('D', 17, 25, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.06);
  const dizzy = t < 3.0, stand = eio(seg(t, 3.0, 3.8)), crouch = t > 3.0;
  drawFootprints(1020, 1452, 1.0, 'rabbit', 10, 70, -1);
  drawLeafPile(620, 1452, 120, 70, 5, 0.9);
  // 털 / 눌린 풀
  for (const [fx, fy] of [[520, 1436], [570, 1442]]) { ell(fx, fy, 18, 12); fs('#fff', 4, '#9DB4D2'); }
  ctx.save(); ctx.strokeStyle = '#7F8C5A'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(700 + i * 12, 1448); ctx.quadraticCurveTo(720 + i * 12, 1436, 744 + i * 12, 1448); ctx.stroke(); } ctx.restore();
  groundShadow(300, 1444, 120, 0.3);
  chh(300, 1440, 1.1, dizzy ? 0.7 : 1 - 0.15 * (1 - stand) - (crouch ? 0.15 : 0), { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: dizzy ? 'spiral' : 'sparkle', mouth: dizzy ? 'wobble' : 'o', open: 0.6, armR: [8, 8], armL: [-8, -8], look: [0.8, 0.6], sweat: dizzy ? 1 : 0 });
  if (dizzy) dizzyStars(300, 1060, 80, 20, T, 4, 20);
  groundShadow(920, 1448, 105, 0.28);
  const sc = t > 3.0;
  crouchS(920, 1444, 1.12, sc ? 0.82 : 1, { t: T, blush: 0.5, bunWave: 0.4, eyes: 'smug', mouth: t < 3.0 ? 'flat' : 'smile', look: [-0.7, 0.6], armL: [-8, -8], armR: sc ? [-40, -70] : [30, 90] });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  timeCard('잠시 후…', T, 17.1, 18.5, 700);
  pin('발자국', '같은 길로 다녀요', 800, 900, 780, 1446, T, 20.6, 22.2, '#E4F0FF');
  pin('털', '지나간 흔적', 590, 980, 545, 1432, T, 22.0, 23.6, '#FFF1B8');
  pin('눌린 풀', '길이 보여요', 760, 1160, 740, 1444, T, 23.1, 24.9, '#E8F7D8');
});

// ── E (25–35): 도해 ──
function pawIcon(x, y, s) { drawFootprints(x - 40 * s, y, s, 'rabbit', 2, 70, 1); }
defScene('E', 25, 35, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.15)); dayStage(T, 300, 0.06); camEnd(); dim(0.4, '10,14,30');
  const pk = eoBack(seg(t, 0.1, 0.5)); panel5(540, 1060, 940, 690, pk);
  if (pk > 0.2) {
    ctx.save(); rrect(70, 715, 940, 690, 40); ctx.clip();
    if (t < 2.95) { // ① 흔적
      const a1 = eoBack(seg(t, 0.2, 0.6)), a2 = eoBack(seg(t, 0.8, 1.2)), a3 = eoBack(seg(t, 1.4, 1.8));
      ctx.save(); ctx.translate(250, 1060); ctx.scale(a1, a1); drawFootprints(-60, 0, 2.2, 'rabbit', 2, 70, 1); txt('발자국', 0, 150, 48, '#2E5AAC', { sw: 10 }); ctx.restore();
      ctx.save(); ctx.translate(540, 1060); ctx.scale(a2, a2); for (const [fx, fy, r] of [[-30, 0, 46], [26, -14, 40], [40, 22, 36]]) { ell(fx, fy, r, r * 0.7); fs('#fff', 6, '#9DB4D2'); } txt('털', 0, 150, 48, '#2E5AAC', { sw: 10 }); ctx.restore();
      ctx.save(); ctx.translate(830, 1060); ctx.scale(a3, a3); ctx.strokeStyle = '#7F8C5A'; ctx.lineWidth = 10; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-70 + i * 26, 30); ctx.quadraticCurveTo(-50 + i * 26, -50, 20 + i * 26 - 30, 30); ctx.stroke(); } txt('눌린 풀', 0, 150, 48, '#2E5AAC', { sw: 10 }); ctx.restore();
      txt('동물이 다니는 길의 흔적', 540, 800, 52, '#2E8B4A', { sw: 11, sc: eoBack(seg(t, 1.8, 2.3)) });
    }
    if (t >= 2.9 && t < 6.05) { // ② 길목
      const u = t - 2.9;
      const drawBushTop = (x, y) => { const cs = [[-46, 40, 78], [0, -34, 88], [52, 44, 72], [-6, 62, 70]]; ctx.save(); ctx.translate(x, y); ctx.lineJoin = 'round'; ctx.fillStyle = OL; ctx.strokeStyle = OL; ctx.lineWidth = 16;
    for (const [cx, cy, r] of cs) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.stroke(); }
    ctx.fillStyle = '#6FA84B'; for (const [cx, cy, r] of cs) { ctx.beginPath(); ctx.arc(cx, cy, r, 0, TAU); ctx.fill(); }
    ctx.fillStyle = 'rgba(255,255,255,.2)'; ctx.beginPath(); ctx.arc(-14, -50, 40, 0, TAU); ctx.fill();
    ctx.strokeStyle = '#4C8A33'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (const [a, b, c, d] of [[-60, 20, -30, 0], [30, 10, 60, -10], [-10, 70, 20, 50], [10, -30, 40, -50]]) { ctx.beginPath(); ctx.moveTo(a, b); ctx.quadraticCurveTo((a + c) / 2, b - 16, c, d); ctx.stroke(); } ctx.restore(); };
      // 왼쪽: 아무 데나 (X)
      ctx.save(); ctx.translate(270, 1100); ctx.scale(eoBack(seg(u, 0.1, 0.5)), eoBack(seg(u, 0.1, 0.5))); drawNoose(0, 0, 60, T); txt('✕ 아무 데나', 0, 140, 46, '#D83B2B', { sw: 10 }); ctx.restore();
      // 오른쪽: 길목 (O)
      ctx.save(); ctx.translate(670, 1090); const k2 = eoBack(seg(u, 0.7, 1.2)); ctx.scale(k2 * 0.85, k2 * 0.85);
      drawBushTop(-170, 20); drawBushTop(170, 20);
      ctx.setLineDash([16, 12]); ctx.strokeStyle = '#E4572E'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 180); ctx.lineTo(0, -180); ctx.stroke(); ctx.setLineDash([]);
      ctx.beginPath(); ctx.moveTo(-24, -150); ctx.lineTo(0, -184); ctx.lineTo(24, -150); ctx.lineWidth = 8; ctx.strokeStyle = '#E4572E'; ctx.stroke();
      drawNoose(0, 10, 56, T); txt('○ 길목', 0, 250, 48, '#2E8B4A', { sw: 10 }); ctx.restore();
    }
    if (t >= 6.0) { // ③ 확인
      const u = t - 6.0, k = eoBack(seg(u, 0.1, 0.6));
      ctx.save(); ctx.translate(300, 1060); ctx.scale(k * 2.3, k * 2.3); ell(0, 0, 60, 60); fs('#fff', 6); ctx.strokeStyle = OL; ctx.lineWidth = 5; ctx.lineCap = 'round';
      for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; ctx.beginPath(); ctx.moveTo(Math.sin(a) * 50, -Math.cos(a) * 50); ctx.lineTo(Math.sin(a) * 56, -Math.cos(a) * 56); ctx.stroke(); }
      ctx.lineWidth = 6; const ha = u * 2.4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ha * 0.1) * 28, -Math.cos(ha * 0.1) * 28); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(ha) * 42, -Math.cos(ha) * 42); ctx.stroke(); ctx.restore();
      txt('자주', 300, 1250, 56, '#2E5AAC', { sw: 11, sc: k });
      const rk = eoBack(seg(u, 0.8, 1.3)); ctx.save(); ctx.translate(700, 1180); ctx.scale(rk * 1.9, rk * 1.9); drawRabbit(0, 0, 1, {}); ctx.restore();
      if (u > 1.8) { ctx.save(); ctx.translate(840, 930); const ck = eoBack(seg(u, 1.8, 2.2)); ctx.scale(ck, ck); ell(0, 0, 44, 44); fs('#3DCB74', 6); txt('✓', 0, 3, 58, '#fff', { stroke: null }); ctx.restore(); txt('걸린 동물을 오래 두지 않아요', 540, 820, 46, '#2E5AAC', { sw: 10, sc: eoBack(seg(u, 1.4, 1.9)) }); }
    }
    ctx.restore();
  }
  stepTracker(T, t, ['① 다니는 길', '② 길목', '③ 자주 확인'], [0.2, 2.9, 6.0], 650);
});

// ── F (35–42): 길목에 설치 + 양말 미끼 ──
defScene('F', 35, 42, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.06);
  const bl = eio(seg(t, 0.2, 1.6));
  bushL(BUSHL, 1452, 240, 180, 3); bushL(BUSHR, 1452, 240, 180, 6);
  drawFootprints(1090, 1474, 0.9, 'rabbit', 13, 62, -1);
  const tip = sapL(SAP2, 1452, 560, 0.5 * bl, T);
  if (t > 1.0) { drawNoose(GAPX, 1444, 56 * eoBack(seg(t, 1.0, 1.6)), T); rope(GAPX + 56, 1444, tip[0], tip[1], 20); }
  const sockUp = seg(t, 2.0, 2.9), placed = t >= 3.2, sockHold = t >= 2.0 && !placed;
  if (placed) drawSock(GAPX, 1420, 0.8, 1.4);
  groundShadow(370, 1444, 120, 0.3);
  chh(370, 1440, 1.1, 0.85, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: t < 2.0 ? 'determined' : (t < 4.0 ? 'smug' : 'sparkle'), mouth: t < 2.0 ? 'smirk' : (t < 4.0 ? 'smile' : 'big'), open: 0.7,
    armR: sockHold ? [lerp(40, 110, sockUp), lerp(50, 150, sockUp)] : (placed && t < 4.2 ? [60, 110] : [40, 60]), armL: [-30, 80], holdR: sockHold ? (a => { ctx.save(); drawSock(0, -34, 0.5, -0.5); ctx.restore(); }) : null, look: [0.8, 0.7], sweat: 0 });
  groundShadow(120, 1448, 100, 0.28);
  sol(120, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 3.4 ? 'closed' : 'normal', mouth: t > 3.4 ? 'flat' : 'smile', look: [0.7, 0.3], armL: [-8, -8], armR: t > 3.4 ? [-170, -170] : [8, 8], tilt: t > 3.4 ? 5 * Math.sin((t - 3.4) * 3) : 0 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  pin('길목', '덤불 사이 좁은 곳', 770, 1010, GAPX, 1390, T, 35.4, 37.2, '#E8F7D8');
  if (t > 4.2) bigNum('👍', 370, 780, T, 39.3, 40.9);
});

// ── G (42–50.5): 이튿날 새벽 → 양말이 잡혔다 ──
defScene('G', 42, 50.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.2)); dayStage(T, 300, 0.06);
  bushL(BUSHL, 1452, 240, 180, 3); bushL(BUSHR, 1452, 240, 180, 6);
  const tip = sapL(SAP2, 1452, 560, 0.0, T);
  const sw = Math.sin(T * 2.2) * 0.07, RL = 230, fx = tip[0] + RL * Math.sin(sw), fy = tip[1] + RL * Math.cos(sw);
  rope(tip[0], tip[1], fx, fy, 0); drawNoose(fx, fy, 30, T); drawSock(fx, fy + 52, 1.15, sw + Math.PI);
  drawRabbit(760, 1446, 0.95, { dir: 1, nib: Math.sin(T * 10) * (t > 3 ? 1 : 0), ear: Math.sin(T * 3) * 0.3 });
  const walk = seg(t, 1.4, 3.3), hx = lerp(150, 440, eio(walk)), wk = solWalkP(T, 6, 20), walking = walk > 0 && walk < 1;
  groundShadow(hx, 1444, 120, 0.3);
  hh(hx, 1440 - (walking ? wk.bob * 0.6 : 0), 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: t < 3.4 ? 'sparkle' : (t < 4.1 ? 'wide' : (t < 7.4 ? 'dot' : 'tired')), mouth: t < 3.4 ? 'big' : (t < 4.1 ? 'o' : 'flat'), open: 0.8,
    legL: walking ? wk.legL : [3, 0], legR: walking ? wk.legR : [-3, 0], armR: t < 3.4 ? [10, 20] : [100, 100], armL: [-8, -8], look: [0.8, -0.2], antWave: t < 3.4 ? 0.7 : 0.2, antDroop: t > 4.1 ? 0.8 : 0 });
  const sx = lerp(-100, 210, eio(seg(t, 0.8, 2.8)));
  groundShadow(sx, 1448, 105, 0.28);
  sol(sx, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: t > 5.3 ? 'closed' : 'normal', mouth: t > 5.3 ? 'o' : 'flat', look: [0.7, 0.2], legL: seg(t, 0.8, 2.8) < 1 ? solWalkP(T, 6, 22).legL : [3, 0], legR: seg(t, 0.8, 2.8) < 1 ? solWalkP(T, 6, 22).legR : [-3, 0], armL: [-8, -8], armR: t > 5.3 ? [-170, -170] : [8, 8], tilt: t > 5.3 ? 6 * Math.sin((t - 5.3) * 3) : 0 });
  camEnd(); drawSnow(T, { b: 0.05 }); vignette();
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = `rgba(255,170,110,${0.2 * (1 - seg(t, 3, 5))})`; ctx.fillRect(0, 0, W, H); ctx.restore();
  timeCard('이튿날 새벽', T, 42.1, 43.6, 700);
  pin('내 양말', '토끼 대신 걸렸어요', 690, 960, fx, fy + 70, T, 47.7, 49.6, '#FFF1B8');
  exclaim(440, 790, T, 44.4, 45.4, 1.0, '!!'); if (t > 4.1 && t < 5.3) exclaim(440, 790, T, 46.1, 47.0, 0.9, '…');
});

// ── H (50.5–55.5): 스킬 카드 ──
defScene('H', 50.5, 55.5, (T, t) => {
  dayStage(T, 300, 0.1); camp5(T, 1.3); drawFootprints(640, 1470, 1.0, 'rabbit', 4, 70, 1); drawNoose(860, 1440, 56, T); drawSock(960, 1420, 0.8, 1.4);
  dim(0.38, '10,12,30'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 → 양말 한숨 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1050, 540, 1050, 0, shakeXY(T, 0.2 + (t > 2.6 && t < 2.9 ? 0.7 : 0))); dayStage(T, 300, 0.05);
  const sigh = t > 2.7, salute = t > 0.4 && t < 2.0;
  groundShadow(380, 1444, 120, 0.3);
  hh(380, 1440, 1.1, { t: T, wind: 0.03, snow: 0.02, cup: 'none', eyes: sigh ? 'closed' : 'determined', mouth: sigh ? 'o' : 'smirk', open: 0.7,
    armR: salute ? [lerp(10, 120, eio(seg(t, 0.4, 0.9))), lerp(20, 165, eio(seg(t, 0.4, 0.9)))] : [10, 20], armL: [-8, -8], holdL: a => { ctx.save(); ctx.translate(-2, 26); drawSock(0, 6, 0.8, Math.PI + 0.1); ctx.restore(); }, look: [0.5, 0.2], antDroop: sigh ? 0.8 : 0, sweat: sigh ? 1 : 0 });
  drawRabbit(760, 1446, 0.95, { dir: -1, hop: sigh && t < 3.6 ? hopAnim(T) * 0.6 : 0, nib: sigh ? Math.sin(T * 12) : 0, ear: Math.sin(T * 3) * 0.3 });
  groundShadow(980, 1448, 100, 0.28);
  sol(980, 1444, 1.08, { t: T, blush: 0.5, bunWave: 0.4, eyes: sigh ? 'closed' : 'smug', mouth: sigh ? 'o' : 'smile', look: [-0.7, 0.2], armL: [-8, -8], armR: sigh ? [-170, -170] : [8, 8], tilt: sigh ? 8 * Math.sin((t - 2.7) * 3) : 0 });
  if (sigh) breath(900, 1090, T, 1.6, 1.0, -1, 1);
  camEnd(); drawSnow(T, { b: 0.04 }); vignette();
  drawNext(t, 3.0);
});
