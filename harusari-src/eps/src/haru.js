'use strict';
// ───────── 윤하루 캐릭터 (정면 컷아웃 리그) ─────────
const HC = {
  skin: '#F2C9A5', skinSh: '#E2AE87', hair: '#2A2523', hairHi: '#4B423E',
  shirt: '#FBFAF6', shirtSh: '#D5DCE8', tie: '#24305E', tieHi: '#3C4C8C',
  slacks: '#6C7280', slacksSh: '#545A68', shoe: '#7B4A2B', shoeHi: '#A8704A',
  bag: '#23262D', bagHi: '#3B404B', cup: '#F6C945', cupSh: '#D9A52B', orange: '#F26B21',
};
const FEET_Y = 178; // 힙(엉덩이) 기준 발바닥까지 거리(리그 단위)

function drawShoe(x, y, side, ang, sole, t) {
  ctx.save(); ctx.translate(x + side * 8, y + 14); ctx.rotate(ang);
  if (sole > 0) { const fl = sole * (0.35 + 0.65 * Math.abs(Math.sin((t || 0) * 15))); ctx.save(); ctx.translate(34, 14); ctx.rotate(fl * 1.1); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-62, 0); ctx.lineTo(-62, 11); ctx.lineTo(2, 11); ctx.closePath(); fs('#2B2118', 4); ctx.restore(); }
  ell(0, 2, 40, 20); fs(HC.shoe, 6);
  // 앞코 하이라이트 + 밑창
  ctx.beginPath(); ctx.ellipse(side * 12, -3, 20, 9, 0, 0, TAU); ctx.fillStyle = HC.shoeHi; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-34, 14); ctx.quadraticCurveTo(0, 26, 34, 14); ctx.lineWidth = 6; ctx.strokeStyle = '#2B2118'; ctx.stroke();
  ctx.restore();
}

function drawSockFoot(x, y, side, ang, wrap) {
  ctx.save(); ctx.translate(x + side * 8, y + 14); ctx.rotate(ang);
  ell(0, 2, 38, 18); fs('#C9CDD6', 6);
  ctx.beginPath(); ctx.ellipse(side * 10, -3, 18, 8, 0, 0, TAU); ctx.fillStyle = '#E4E7EE'; ctx.fill();
  if (wrap) {
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-22 + i * 15, 0); ctx.rotate(-0.5 + i * 0.3); ell(0, 0, 17, 9); fs(i % 2 ? '#6E9A4B' : '#86AF5C', 4.5); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(30, 4); ctx.moveTo(-28, 6); ctx.lineTo(28, -6); ctx.lineWidth = 5; ctx.strokeStyle = '#8A5A33'; ctx.stroke();
  }
  ctx.restore();
}

function drawTumbler(x, y, ang, sc = 1, steam = 0, t = 0) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(sc, sc);
  // 증기
  if (steam > 0) {
    ctx.strokeStyle = `rgba(255,255,255,${0.7 * steam})`; ctx.lineWidth = 7; ctx.lineCap = 'round';
    for (let i = 0; i < 2; i++) {
      const ph = (t * 0.9 + i * 0.5) % 1;
      ctx.beginPath(); ctx.moveTo(-8 + i * 16, -52);
      ctx.bezierCurveTo(-18 + i * 16 + Math.sin(t * 3 + i) * 8, -70 - ph * 20, -2 + i * 16, -86 - ph * 20, -10 + i * 16 + Math.sin(t * 3 + i) * 10, -104 - ph * 24); ctx.stroke();
    }
  }
  // 몸통
  ctx.beginPath(); ctx.moveTo(-21, -36); ctx.lineTo(21, -36); ctx.lineTo(17, 38); ctx.quadraticCurveTo(0, 46, -17, 38); ctx.closePath(); fs(HC.cup, 6);
  ctx.save(); ctx.clip();
  ctx.fillStyle = HC.cupSh; ctx.fillRect(6, -40, 20, 90);
  ctx.fillStyle = 'rgba(255,255,255,.55)'; ctx.fillRect(-14, -34, 6, 66);
  ctx.fillStyle = HC.orange; ctx.fillRect(-24, -2, 48, 14);
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-21, -36); ctx.lineTo(21, -36); ctx.lineTo(17, 38); ctx.quadraticCurveTo(0, 46, -17, 38); ctx.closePath(); fs(null, 6);
  // 뚜껑
  rrect(-25, -52, 50, 18, 7); fs('#3A3F4A', 6);
  rrect(-12, -60, 26, 11, 5); fs('#2A2D35', 5);
  ctx.restore();
}

const COAT_C = '#34436A', COAT_H = '#4C5F8E', COAT_S = '#26314E', GLOVE_C = '#D9534F';
function drawHaru(P) {
  const p = Object.assign({
    x: 540, y: 1000, s: 1, flip: 1, rot: 0, sx: 1, sy: 1, lean: 0, tilt: 0, nod: 0,
    armL: [-7, -7], armR: [7, 7], legL: [3, 0], legR: [-3, 0], shoes: true,
    eyes: 'normal', look: [0, 0], lid: 0, browL: [0, 0], browR: [0, 0], blink: true,
    mouth: 'flat', open: 0.6, blush: 0, sweat: 0,
    antAng: 0, antDroop: 0, antWave: 0.25, antStiff: 0,
    t: 0, wind: 0, cup: 'hand', cupAng: 0, steam: 0, snow: 0, shiver: 0, fog: 0, bag: true, bulge: 0, vest: 0, hat: 0, cuff: 0,
    handsUpGrab: false, cheeks: 0, sparkle: 0,
  }, P);
  const t = p.t;
  ctx.save();
  const sh = p.shiver;
  ctx.translate(p.x + (sh ? Math.sin(t * 61) * sh * 3.2 : 0), p.y + (sh ? Math.cos(t * 53) * sh * 2.2 : 0));
  ctx.rotate(p.rot * D2R);
  ctx.scale(p.s * p.flip, p.s);
  ctx.scale(p.sx, p.sy);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  // ── 가방(뒤) ──
  if (p.bag) {
    ctx.save(); ctx.rotate(p.lean * 0.4 * D2R);
    rrect(-104, -156, 208, 196, 44); fs(HC.bag, 6);
    rrect(-72, -36, 144, 64, 22); fs(HC.bagHi, 5);
    ctx.beginPath(); ctx.moveTo(-96, -120); ctx.quadraticCurveTo(-98, -140, -80, -146); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.18)'; ctx.stroke();
    ctx.restore();
  }

  // ── 다리 ──
  const legs = [[-34, p.legL, -1], [34, p.legR, 1]];
  for (const [hx, L, side] of legs) {
    const x0 = hx, y0 = 10;
    const x1 = x0 + Math.sin(L[0] * D2R) * 72, y1 = y0 + Math.cos(L[0] * D2R) * 72;
    const x2 = x1 + Math.sin(L[1] * D2R) * 70, y2 = y1 + Math.cos(L[1] * D2R) * 70;
    chain([[x0, y0], [x1, y1], [x2, y2]], [56, 48], HC.slacks, 6);
    // 바지 주름
    ctx.strokeStyle = HC.slacksSh; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x0 + side * 8, y0 + 8); ctx.lineTo(x1 + side * 6, y1); ctx.stroke();
    if (p.cuff) { // 걷어올린 바지단
      const cx0 = x1 + (x2 - x1) * 0.66, cy0 = y1 + (y2 - y1) * 0.66, ca = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2;
      ctx.save(); ctx.translate(cx0, cy0); ctx.rotate(ca); rrect(-31, -9, 62, 18, 8); fs('#8C93A3', 5); ctx.beginPath(); ctx.moveTo(-24, 0); ctx.lineTo(24, 0); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.stroke(); ctx.restore();
    }
    const hasShoe = p.shoes && (side < 0 ? p.shoeL !== false : p.shoeR !== false);
    if (hasShoe) drawShoe(x2, y2, side, (L[1]) * D2R * 0.45, side < 0 ? (p.soleL || 0) : 0, t);
    else if (p.shoes) drawSockFoot(x2, y2, side, (L[1]) * D2R * 0.45, side > 0 && p.wrapR);
  }

  // ── 몸통 ──
  ctx.save();
  ctx.rotate(p.lean * D2R);
  // 목
  rrect(-21, -178, 42, 60, 12); fs(HC.skinSh, 5);
  const torso = () => {
    ctx.beginPath(); ctx.moveTo(-74, -118);
    ctx.bezierCurveTo(-74, -138, -52, -150, -28, -152); ctx.lineTo(28, -152);
    ctx.bezierCurveTo(52, -150, 74, -138, 74, -118);
    ctx.lineTo(80, -18); ctx.bezierCurveTo(82, 8, 86, 24, 90, 34);
    ctx.quadraticCurveTo(0, 54, -90, 34);
    ctx.bezierCurveTo(-86, 24, -82, 8, -80, -18); ctx.closePath();
  };
  torso(); fs(HC.shirt, 6);
  ctx.save(); torso(); ctx.clip();
  const g = ctx.createLinearGradient(-90, 0, 90, 0);
  g.addColorStop(0, 'rgba(120,140,175,.35)'); g.addColorStop(.25, 'rgba(120,140,175,0)'); g.addColorStop(.75, 'rgba(120,140,175,0)'); g.addColorStop(1, 'rgba(120,140,175,.4)');
  ctx.fillStyle = g; ctx.fillRect(-100, -160, 200, 220);
  // 주름
  ctx.strokeStyle = '#C3CBD9'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  [[-52, -70, -22, -56], [34, -92, 62, -78], [-60, -22, -26, -10], [40, -34, 70, -22], [-8, 12, 30, 22]].forEach(a => {
    ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + a[2]) / 2, (a[1] + a[3]) / 2 + 8, a[2], a[3]); ctx.stroke();
  });
  ctx.restore();
  torso(); fs(null, 6);
  // 셔츠 속 텀블러(불룩)
  if (p.bulge > 0) {
    ctx.save(); ctx.translate(30, -34); ctx.rotate(0.12); ctx.scale(p.bulge, p.bulge);
    rrect(-26, -52, 52, 104, 24); fs('rgba(251,250,246,.0)', 0);
    ctx.strokeStyle = '#B9C2D2'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-26, -20); ctx.quadraticCurveTo(-30, 18, -18, 46); ctx.moveTo(26, -40); ctx.quadraticCurveTo(34, 0, 22, 44); ctx.stroke();
    ctx.fillStyle = 'rgba(246,201,69,.28)'; rrect(-22, -46, 44, 94, 22); ctx.fill();
    ctx.restore();
  }
  // 가죽 조끼 (DAY 5)
  if (p.vest > 0) {
    ctx.save(); torso(); ctx.clip(); ctx.globalAlpha = Math.min(1, p.vest);
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * 96, -158); ctx.lineTo(sd * 24, -158); ctx.lineTo(sd * 10, -96); ctx.lineTo(sd * 12, 44); ctx.lineTo(sd * 100, 44); ctx.closePath();
      ctx.fillStyle = '#9A6A3A'; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = OL; ctx.lineJoin = 'round'; ctx.stroke();
      ctx.strokeStyle = 'rgba(70,40,20,.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round';
      [[48, -110], [66, -60], [40, -30], [70, 0], [34, 20]].forEach(([px, py]) => { ctx.beginPath(); ctx.moveTo(sd * px, py); ctx.lineTo(sd * px - sd * 12, py + 9); ctx.stroke(); });
      ctx.beginPath(); ctx.moveTo(sd * 24, -158); ctx.lineTo(sd * 10, -96); ctx.lineTo(sd * 12, 44); ctx.lineWidth = 12; ctx.strokeStyle = '#E9D2A8'; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(sd * 24, -158); ctx.lineTo(sd * 10, -96); ctx.lineTo(sd * 12, 44); ctx.lineWidth = 3; ctx.strokeStyle = OL; ctx.stroke();
    }
    ctx.restore(); torso(); fs(null, 6);
  }
  // 넥타이
  ctx.save(); ctx.translate(0, -124); ctx.rotate(Math.sin(t * 3.1) * 0.03 - p.wind * 0.55 + (p.tieRot || 0));
  const flut = Math.sin(t * 8) * 4 * (0.3 + p.wind);
  ctx.beginPath(); ctx.moveTo(-14, 6); ctx.lineTo(-20, 54 + flut * 0.2); ctx.lineTo(0 + flut, 100); ctx.lineTo(20 + flut * 0.4, 54); ctx.lineTo(14, 6); ctx.closePath(); fs(HC.tie, 6);
  ctx.strokeStyle = HC.tieHi; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-6, 30); ctx.lineTo(10, 18); ctx.moveTo(-8, 52); ctx.lineTo(14, 38); ctx.stroke();
  rrect(-17, -12, 34, 24, 8); fs(HC.tie, 6);
  ctx.restore();
  // 느슨한 칼라
  ctx.beginPath(); ctx.moveTo(-6, -138); ctx.lineTo(-42, -154); ctx.lineTo(-36, -112); ctx.closePath(); fs(HC.shirt, 6);
  ctx.beginPath(); ctx.moveTo(6, -138); ctx.lineTo(42, -154); ctx.lineTo(36, -112); ctx.closePath(); fs(HC.shirt, 6);
  // 코트 (시즌 3)
  if (p.coat) {
    ctx.save(); ctx.globalAlpha = Math.min(1, p.coat); ctx.lineJoin = 'round';
    for (const sd of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(sd * 100, -118); ctx.bezierCurveTo(sd * 98, -140, sd * 70, -154, sd * 34, -156); ctx.lineTo(sd * 34, -150); ctx.lineTo(sd * 3, -80); ctx.lineTo(sd * 3, 100);
      ctx.bezierCurveTo(sd * 50, 112, sd * 90, 108, sd * 118, 92); ctx.bezierCurveTo(sd * 100, 44, sd * 94, 0, sd * 100, -118); ctx.closePath(); fs(COAT_C, 6);
      ctx.save(); ctx.clip(); ctx.fillStyle = 'rgba(20,28,50,.25)'; ctx.fillRect(sd > 0 ? 64 : -130, -160, 70, 280); ctx.fillStyle = 'rgba(255,255,255,.07)'; ctx.fillRect(sd > 0 ? 10 : -50, -160, 40, 280); ctx.restore();
      rrect(sd * 62 - 26, 28, 52, 14, 6); fs(COAT_S, 4); // 주머니
    }
    for (const by of [-34, 20]) { ell(-12, by, 7.5, 7.5); fs('#1F2740', 4); ell(-12, by, 2.5, 2.5); ctx.fillStyle = '#7C8BB0'; ctx.fill(); }
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.moveTo(sd * 34, -158); ctx.lineTo(sd * 70, -150); ctx.lineTo(sd * 62, -112); ctx.lineTo(sd * 30, -96); ctx.lineTo(sd * 3, -80); ctx.lineTo(sd * 22, -122); ctx.closePath(); fs(COAT_H, 6); }
    ctx.restore();
  }
  // 랜야드 + 사원증
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 15; ctx.lineCap = 'butt';
  ctx.beginPath(); ctx.moveTo(-38, -146); ctx.lineTo(0, -66); ctx.lineTo(38, -146); ctx.stroke();
  ctx.strokeStyle = HC.orange; ctx.lineWidth = 9;
  ctx.beginPath(); ctx.moveTo(-38, -146); ctx.lineTo(0, -66); ctx.lineTo(38, -146); ctx.stroke();
  ctx.save(); ctx.translate(0, -66); ctx.rotate(-p.wind * 0.5 + Math.sin(t * 4 + 1) * 0.06 + (p.cardRot || 0));
  rrect(-23, -4, 46, 62, 7); fs('#FFFFFF', 5);
  ctx.fillStyle = HC.orange; ctx.fillRect(-20, -1, 40, 11);
  ell(0, 26, 9, 9); ctx.fillStyle = '#B7BDC9'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(0, 50, 14, 9, 0, Math.PI, 0); ctx.fillStyle = '#B7BDC9'; ctx.fill();
  ctx.restore();
  ctx.restore(); // torso rotate

  // ── 팔 ──
  const arms = [[-76, p.armL, -1], [76, p.armR, 1]];
  const handPos = {};
  for (const [sx0, A, side] of arms) {
    const sy0 = -112;
    const ex = sx0 + Math.sin(A[0] * D2R) * 62, ey = sy0 + Math.cos(A[0] * D2R) * 62;
    const hx = ex + Math.sin(A[1] * D2R) * 60, hy = ey + Math.cos(A[1] * D2R) * 60;
    handPos[side] = [hx, hy, A[1]];
    if (p.coat) {
      const SL = COAT_C, SLs = COAT_S;
      chain([[sx0, sy0], [ex, ey], [hx - Math.sin(A[1] * D2R) * 10, hy - Math.cos(A[1] * D2R) * 10]], [48, 42], SL, 6);
      const wx = ex + Math.sin(A[1] * D2R) * 46, wy = ey + Math.cos(A[1] * D2R) * 46, ux = Math.cos(A[1] * D2R), uy = -Math.sin(A[1] * D2R);
      chain([[wx - ux * 21, wy - uy * 21], [wx + ux * 21, wy + uy * 21]], [15], SLs, 5);
    } else if (side === -1) { // 왼쪽 소매 걷음
      chain([[sx0, sy0], [ex, ey]], [46], HC.shirt, 6);
      chain([[ex, ey], [hx, hy]], [32], HC.skin, 6);
      const ux = Math.cos(A[0] * D2R), uy = -Math.sin(A[0] * D2R);
      const bx = ex - Math.sin(A[0] * D2R) * 6, by = ey - Math.cos(A[0] * D2R) * 6;
      chain([[bx - ux * 24, by - uy * 24], [bx + ux * 24, by + uy * 24]], [19], HC.shirtSh, 5);
    } else {
      chain([[sx0, sy0], [ex, ey], [hx - Math.sin(A[1] * D2R) * 10, hy - Math.cos(A[1] * D2R) * 10]], [46, 40], HC.shirt, 6);
      const wx = ex + Math.sin(A[1] * D2R) * 46, wy = ey + Math.cos(A[1] * D2R) * 46;
      const ux = Math.cos(A[1] * D2R), uy = -Math.sin(A[1] * D2R);
      chain([[wx - ux * 19, wy - uy * 19], [wx + ux * 19, wy + uy * 19]], [14], HC.shirtSh, 5);
    }
  }
  // 텀블러(오른손)
  if (p.cup === 'hand' && !p.holdR) {
    const [hx, hy, ang] = handPos[1];
    drawTumbler(hx + 4, hy - 4, p.cupAng * D2R, 1.0, p.steam, t);
  }
  if (p.holdR) { const [hx, hy, ang] = handPos[1]; ctx.save(); ctx.translate(hx, hy); p.holdR(ang); ctx.restore(); }
  if (p.holdL) { const [hx, hy, ang] = handPos[-1]; ctx.save(); ctx.translate(hx, hy); p.holdL(ang); ctx.restore(); }
  for (const side of [-1, 1]) {
    const [hx, hy] = handPos[side];
    const gl = side === 1 ? p.gloveR : p.gloveL, hcol = gl ? GLOVE_C : HC.skin;
    ell(hx, hy, 19, 19); fs(hcol, 6);
    ell(hx + side * 13, hy - 6, 8, 8); fs(hcol, 5);
    if (gl) { ctx.save(); ctx.strokeStyle = '#8E2F2C'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (const k of [-8, 0, 8]) { ctx.beginPath(); ctx.moveTo(hx + k - 4, hy - 4); ctx.lineTo(hx + k + 2, hy + 8); ctx.stroke(); } ctx.restore(); }
  }

  // ── 머리 ──
  ctx.save(); ctx.translate(0, -152 + p.nod); ctx.rotate(p.tilt * D2R + p.lean * D2R * 0.5);
  ctx.translate(0, -88);
  // 귀
  for (const sd of [-1, 1]) { ell(sd * 86, 10, 17, 21); fs(HC.skin, 6); ell(sd * 86, 10, 7, 11); ctx.fillStyle = HC.skinSh; ctx.fill(); }
  // 얼굴
  ell(0, 0, 88, 82); fs(HC.skin, 6.5);
  ctx.save(); ell(0, 0, 88, 82); ctx.clip();
  const fg = ctx.createRadialGradient(-20, -20, 20, 0, 10, 100); fg.addColorStop(0, 'rgba(255,255,255,.18)'); fg.addColorStop(1, 'rgba(180,110,70,.22)');
  ctx.fillStyle = fg; ctx.fillRect(-100, -100, 200, 200);
  ctx.restore();
  ell(0, 0, 88, 82); fs(null, 6.5);
  // 볼
  const bl = Math.max(p.blush, p.cheeks);
  if (bl > 0) { for (const sd of [-1, 1]) { ell(sd * 58, 40, 20, 11); ctx.fillStyle = `rgba(240,120,100,${0.5 * bl})`; ctx.fill(); } }
  // 코
  ctx.beginPath(); ctx.moveTo(-5, 30); ctx.quadraticCurveTo(1, 38, 8, 31); ctx.lineWidth = 4; ctx.strokeStyle = '#B97C5A'; ctx.stroke();

  // 머리카락
  ctx.beginPath(); ctx.moveTo(-91, 0);
  ctx.bezierCurveTo(-100, -72, -60, -102, 0, -102);
  ctx.bezierCurveTo(60, -102, 100, -72, 91, 0);
  ctx.lineTo(82, -22); ctx.lineTo(72, -44); ctx.lineTo(52, -32); ctx.lineTo(36, -58); ctx.lineTo(14, -40);
  ctx.lineTo(-8, -62); ctx.lineTo(-28, -42); ctx.lineTo(-50, -60); ctx.lineTo(-70, -36); ctx.lineTo(-82, -28); ctx.closePath();
  fs(HC.hair, 6);
  ctx.beginPath(); ctx.moveTo(-60, -78); ctx.quadraticCurveTo(-30, -96, 10, -92); ctx.lineWidth = 6; ctx.strokeStyle = HC.hairHi; ctx.stroke();
  if (p.hat === 3) { // 사막: 손수건 머리 덮개
    ctx.save(); ctx.translate(0, -2);
    ctx.beginPath(); ctx.moveTo(-96, 44); ctx.bezierCurveTo(-112, -50, -70, -104, 0, -108); ctx.bezierCurveTo(70, -104, 112, -50, 96, 44);
    ctx.quadraticCurveTo(84, 58, 70, 40); ctx.bezierCurveTo(66, -2, 40, -30, 0, -32); ctx.bezierCurveTo(-40, -30, -66, -2, -70, 40); ctx.quadraticCurveTo(-84, 58, -96, 44); ctx.closePath(); fs('#FBF4E1', 7);
    ctx.save(); ctx.clip(); ctx.strokeStyle = '#D9534F'; ctx.lineWidth = 8; for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.moveTo(i * 24, -112); ctx.lineTo(i * 30, 60); ctx.stroke(); }
    ctx.fillStyle = 'rgba(120,90,40,.12)'; ctx.fillRect(-120, 10, 240, 60); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-96, 44); ctx.bezierCurveTo(-112, -50, -70, -104, 0, -108); ctx.bezierCurveTo(70, -104, 112, -50, 96, 44); ctx.quadraticCurveTo(84, 58, 70, 40); ctx.bezierCurveTo(66, -2, 40, -30, 0, -32); ctx.bezierCurveTo(-40, -30, -66, -2, -70, 40); ctx.quadraticCurveTo(-84, 58, -96, 44); ctx.closePath(); ctx.lineWidth = 7; ctx.strokeStyle = OL; ctx.stroke();
    ctx.restore();
  } else if (p.hat) { // 큰 잎사귀 모자
    ctx.save(); ctx.translate(0, -84); ctx.rotate(p.hat === 2 ? 0.1 : -0.06);
    ctx.beginPath(); ctx.moveTo(-132, 8); ctx.bezierCurveTo(-128, -52, -66, -100, 0, -104); ctx.bezierCurveTo(70, -100, 134, -50, 132, 8);
    ctx.bezierCurveTo(98, -6, 70, 10, 40, -2); ctx.bezierCurveTo(14, 12, -14, 12, -40, -2); ctx.bezierCurveTo(-70, 10, -98, -6, -132, 8); ctx.closePath(); fs('#58B35E', 7, '#1E5A30');
    ctx.save(); ctx.clip(); const hg = ctx.createLinearGradient(0, -104, 0, 10); hg.addColorStop(0, 'rgba(255,255,200,.35)'); hg.addColorStop(1, 'rgba(20,80,40,.28)'); ctx.fillStyle = hg; ctx.fillRect(-140, -110, 280, 130);
    ctx.strokeStyle = '#2F7F46'; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 6); ctx.lineTo(0, -98);
    for (let i = 0; i < 4; i++) { const yy = -8 - i * 22; ctx.moveTo(0, yy); ctx.lineTo(-92 + i * 14, yy - 30 + i * 4); ctx.moveTo(0, yy); ctx.lineTo(92 - i * 14, yy - 30 + i * 4); }
    ctx.stroke(); ctx.restore();
    ctx.beginPath(); ctx.moveTo(-132, 8); ctx.bezierCurveTo(-128, -52, -66, -100, 0, -104); ctx.bezierCurveTo(70, -100, 134, -50, 132, 8); ctx.lineWidth = 7; ctx.strokeStyle = '#1E5A30'; ctx.stroke();
    ctx.restore();
  }
  // 눈 위 앞머리 사이 처짐
  // 안테나(삐죽 머리카락)
  {
    let x = 6, y = -98, ang = p.antAng * D2R + p.wind * 0.9; const pts = [[x, y]];
    const wv = p.antWave * (1 - p.antStiff);
    for (let i = 1; i <= 7; i++) {
      ang += (p.antDroop * 0.3 + p.wind * 0.1 + 0.07) * (1 - p.antStiff * 0.8) + Math.sin(t * 5 + i * 0.7) * wv * 0.12;
      x += Math.sin(ang) * 11.5; y -= Math.cos(ang) * 11.5; pts.push([x, y]);
    }
    chain(pts, [15, 13.5, 12, 10.5, 9, 7, 5], HC.hair, 0);
    // 윤곽(진한 색 동일) 보강
    ctx.lineWidth = 2; ctx.strokeStyle = OL; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); pts.forEach(q => ctx.lineTo(q[0], q[1])); ctx.stroke();
  }
  // 눈썹
  for (const [sd, B] of [[-1, p.browL], [1, p.browR]]) {
    ctx.save(); ctx.translate(sd * 40, -36 - B[0]); ctx.rotate(sd * B[1] * D2R);
    ctx.beginPath(); ctx.moveTo(-19, 0); ctx.quadraticCurveTo(0, -5 - (B[2] || 0), 19, 0); ctx.lineWidth = 9; ctx.strokeStyle = HC.hair; ctx.lineCap = 'round'; ctx.stroke();
    ctx.restore();
  }
  // 안경 + 눈
  let blinkV = 0;
  if (p.blink) { const ph = (t * 0.33 + 0.17) % 1; blinkV = ph > 0.94 ? Math.sin((ph - 0.94) / 0.06 * Math.PI) : 0; }
  for (const sd of [-1, 1]) {
    const cx = sd * 41, cy = 10;
    ctx.save();
    if (p.noGlasses) {
      ctx.save(); ell(cx, cy, 26, 26); ctx.clip(); ctx.fillStyle = HC.skin; ctx.fillRect(cx - 30, cy - 30, 60, 60); drawEye(Object.assign({}, p, { eyes: (p.eyes === 'normal' || p.eyes === 'wide') ? 'squint' : p.eyes }), cx, cy, sd, blinkV); ctx.restore();
      ctx.restore(); continue;
    }
    ell(cx, cy, 31, 31); ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.fill();
    ctx.save(); ell(cx, cy, 31, 31); ctx.clip();
    drawEye(p, cx, cy, sd, blinkV);
    ctx.restore();
    if (p.fog > 0) { ell(cx, cy, 31, 31); ctx.fillStyle = `rgba(235,245,255,${0.9 * p.fog})`; ctx.fill(); }
    // 렌즈 반사
    ctx.beginPath(); ctx.moveTo(cx - 20, cy - 8); ctx.lineTo(cx - 8, cy - 22); ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.stroke();
    ell(cx, cy, 31, 31); fs(null, 8, '#16100C');
    ctx.restore();
  }
  if (!p.noGlasses) {
    ctx.beginPath(); ctx.moveTo(-10, 6); ctx.quadraticCurveTo(0, 0, 10, 6); ctx.lineWidth = 6; ctx.strokeStyle = '#16100C'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-71, 6); ctx.lineTo(-86, 2); ctx.moveTo(71, 6); ctx.lineTo(86, 2); ctx.lineWidth = 5; ctx.stroke();
  }
  if (p.shades) { // 선글라스 (안경 위에 겹쳐 씀)
    ctx.save(); ctx.globalAlpha = Math.min(1, p.shades);
    for (const sd of [-1, 1]) { const cx = sd * 41, cy = 10; ctx.beginPath(); ctx.ellipse(cx, cy + 3, 42, 34, 0, 0, TAU); fs('#1B2233', 7); ctx.beginPath(); ctx.moveTo(cx - 24, cy - 6); ctx.lineTo(cx - 10, cy - 20); ctx.lineWidth = 5; ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineCap = 'round'; ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(-10, 2); ctx.lineTo(10, 2); ctx.lineWidth = 8; ctx.strokeStyle = '#16100C'; ctx.stroke(); ctx.restore();
  }
  if (p.goggle) { // 종이 쇼핑백 눈가리개 (가는 틈)
    ctx.save(); rrect(-96, -14, 192, 48, 16); fs('#D8A66B', 7);
    ctx.fillStyle = 'rgba(120,80,40,.25)'; ctx.fillRect(-86, 18, 172, 10);
    for (const sd of [-1, 1]) { rrect(sd * 41 - 26, 6, 52, 8, 4); ctx.fillStyle = '#2A1B10'; ctx.fill(); }
    ctx.restore();
  }
  // 입
  drawMouth(p, 0, 58);
  // 땀
  if (p.sweat > 0) {
    for (let i = 0; i < 3; i++) {
      const ph = (t * 1.3 + i * 0.37) % 1; const sd = i % 2 ? 1 : -1;
      const dx = sd * (84 + (i === 2 ? 6 : 0)), dy = -52 + ph * 56 + i * 8;
      ctx.save(); ctx.globalAlpha = p.sweat * (1 - ph * 0.5); ctx.translate(dx, dy);
      ctx.beginPath(); ctx.moveTo(0, -14); ctx.quadraticCurveTo(12, 4, 0, 12); ctx.quadraticCurveTo(-12, 4, 0, -14); fs('#BFE6FF', 4);
      ctx.restore();
    }
  }
  // 머리 위 눈
  if (p.snow > 0) {
    ctx.fillStyle = '#F4F8FC'; ctx.strokeStyle = '#A9B9CE'; ctx.lineWidth = 3;
    const sn = p.snow;
    ctx.beginPath(); ctx.moveTo(-70, -66); ctx.bezierCurveTo(-60, -112 * sn - 0, -20, -118 * sn, 6, -108 * sn); ctx.bezierCurveTo(30, -122 * sn, 66, -104 * sn, 72, -62);
    ctx.bezierCurveTo(50, -80, 36, -70, 16, -84); ctx.bezierCurveTo(-4, -70, -30, -90, -48, -72); ctx.bezierCurveTo(-56, -68, -62, -62, -70, -66); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  ctx.restore(); // head

  // 어깨 위 눈
  if (p.snow > 0) {
    ctx.save(); ctx.rotate(p.lean * D2R);
    ctx.fillStyle = '#F4F8FC'; ctx.strokeStyle = '#A9B9CE'; ctx.lineWidth = 3;
    for (const sd of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sd * 64, -128, 26 * p.snow, 12 * p.snow, sd * 0.4, 0, TAU); ctx.fill(); ctx.stroke(); }
    ctx.restore();
  }
  ctx.restore();
}

function drawEye(p, cx, cy, sd, blinkV) {
  const E = p.eyes; const lx = p.look[0] * 8, ly = p.look[1] * 7;
  const lid = Math.max(p.lid, blinkV);
  ctx.save();
  if (E === 'normal' || E === 'tired' || E === 'squint' || E === 'wide' || E === 'dot' || E === 'determined') {
    let pr = 9.5; if (E === 'wide') pr = 6.5; if (E === 'dot') pr = 3.8;
    if (E === 'wide' || E === 'dot') { ell(cx, cy, 31, 31); ctx.fillStyle = '#fff'; ctx.fill(); }
    ell(cx + lx, cy + ly, pr, pr * 1.08); ctx.fillStyle = '#1A1411'; ctx.fill();
    if (E !== 'dot') { ell(cx + lx - 3, cy + ly - 3.5, 3, 3); ctx.fillStyle = '#fff'; ctx.fill(); }
    let lv = lid; if (E === 'tired') lv = Math.max(lv, 0.5); if (E === 'squint') lv = Math.max(lv, 0.42); if (E === 'determined') lv = Math.max(lv, 0.18);
    if (lv > 0) {
      const edge = cy - 32 + lv * 62;
      ctx.fillStyle = HC.skin; ctx.fillRect(cx - 34, cy - 36, 68, edge - (cy - 36));
      ctx.beginPath(); ctx.moveTo(cx - 32, edge); ctx.lineTo(cx + 32, edge); ctx.lineWidth = 4.5; ctx.strokeStyle = '#16100C'; ctx.stroke();
      if (E === 'squint') { const e2 = cy + 32 - 0.22 * 62; ctx.fillStyle = HC.skin; ctx.fillRect(cx - 34, e2, 68, 40); ctx.beginPath(); ctx.moveTo(cx - 32, e2); ctx.lineTo(cx + 32, e2); ctx.stroke(); }
    }
  } else if (E === 'happy') { // ^ ^
    ctx.beginPath(); ctx.moveTo(cx - 17, cy + 8); ctx.quadraticCurveTo(cx, cy - 16, cx + 17, cy + 8); ctx.lineWidth = 7; ctx.strokeStyle = '#16100C'; ctx.lineCap = 'round'; ctx.stroke();
  } else if (E === 'closed') { // 평온 ‿
    ctx.beginPath(); ctx.moveTo(cx - 17, cy - 2); ctx.quadraticCurveTo(cx, cy + 12, cx + 17, cy - 2); ctx.lineWidth = 6.5; ctx.strokeStyle = '#16100C'; ctx.lineCap = 'round'; ctx.stroke();
  } else if (E === 'spiral') {
    ctx.beginPath(); for (let a = 0; a < 15; a += 0.3) { const r = 1.2 * a; const x = cx + Math.cos(a + p.t * 8 * sd) * r, y = cy + Math.sin(a + p.t * 8 * sd) * r; a ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.lineWidth = 3.5; ctx.strokeStyle = '#16100C'; ctx.stroke();
  } else if (E === 'x') {
    ctx.beginPath(); ctx.moveTo(cx - 12, cy - 12); ctx.lineTo(cx + 12, cy + 12); ctx.moveTo(cx + 12, cy - 12); ctx.lineTo(cx - 12, cy + 12); ctx.lineWidth = 6; ctx.strokeStyle = '#16100C'; ctx.stroke();
  } else if (E === 'sparkle') {
    ell(cx, cy, 31, 31); ctx.fillStyle = '#fff'; ctx.fill();
    ell(cx + lx, cy + ly, 17, 17); ctx.fillStyle = '#1A1411'; ctx.fill();
    ell(cx + lx - 6, cy + ly - 7, 6, 6); ctx.fillStyle = '#fff'; ctx.fill(); ell(cx + lx + 6, cy + ly + 5, 3, 3); ctx.fill();
  }
  ctx.restore();
}

function drawMouth(p, x, y) {
  const m = p.mouth, o = p.open;
  ctx.save(); ctx.translate(x, y); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const dark = '#5B2A2A';
  if (m === 'flat') { ctx.beginPath(); ctx.moveTo(-13, 0); ctx.lineTo(13, 0); ctx.lineWidth = 5.5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'smirk') { ctx.beginPath(); ctx.moveTo(-14, 2); ctx.quadraticCurveTo(4, 8, 16, -4); ctx.lineWidth = 5.5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'smile') { ctx.beginPath(); ctx.moveTo(-20, -4); ctx.quadraticCurveTo(0, 18, 20, -4); ctx.lineWidth = 5.5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'frown') { ctx.beginPath(); ctx.moveTo(-17, 8); ctx.quadraticCurveTo(0, -8, 17, 8); ctx.lineWidth = 5.5; ctx.strokeStyle = '#3A2420'; ctx.stroke(); }
  else if (m === 'o') { ell(0, 6, 9 + o * 10, 10 + o * 15); fs(dark, 5.5, '#3A2420'); ell(0, 6 + o * 11, 6 + o * 6, 5 + o * 5); ctx.fillStyle = '#E8737A'; ctx.fill(); }
  else if (m === 'big' || m === 'cheer') {
    const h = 14 + o * 34;
    ctx.beginPath(); ctx.moveTo(-28, -6); ctx.quadraticCurveTo(0, -2, 28, -6); ctx.quadraticCurveTo(26, h + 4, 0, h + 8); ctx.quadraticCurveTo(-26, h + 4, -28, -6); ctx.closePath(); fs(dark, 5.5, '#3A2420');
    ctx.save(); ctx.clip();
    ctx.fillStyle = '#fff'; ctx.fillRect(-30, -8, 60, 12);
    ell(0, h + 10, 20, 16 + o * 2); ctx.fillStyle = '#E8737A'; ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.moveTo(-28, -6); ctx.quadraticCurveTo(0, -2, 28, -6); ctx.quadraticCurveTo(26, h + 4, 0, h + 8); ctx.quadraticCurveTo(-26, h + 4, -28, -6); ctx.closePath(); fs(null, 5.5, '#3A2420');
  } else if (m === 'chatter') {
    const jy = Math.sin(p.t * 70) * 3;
    rrect(-24, -8 + jy, 48, 20, 7); fs('#fff', 5.5, '#3A2420');
    ctx.beginPath(); ctx.moveTo(-12, -8 + jy); ctx.lineTo(-12, 12 + jy); ctx.moveTo(0, -8 + jy); ctx.lineTo(0, 12 + jy); ctx.moveTo(12, -8 + jy); ctx.lineTo(12, 12 + jy); ctx.lineWidth = 3.5; ctx.strokeStyle = '#3A2420'; ctx.stroke();
  } else if (m === 'wobble') {
    ctx.beginPath(); ctx.moveTo(-22, 2); for (let i = 1; i <= 6; i++) ctx.lineTo(-22 + i * 7.3, 2 + (i % 2 ? -7 : 5)); ctx.lineWidth = 5.5; ctx.strokeStyle = '#3A2420'; ctx.stroke();
  } else if (m === 'sip') {
    ell(0, 3, 12, 8); fs('#C86A5E', 5, '#3A2420');
  } else if (m === 'gulp') {
    ctx.beginPath(); ctx.moveTo(-16, 0); ctx.quadraticCurveTo(0, 12, 16, 0); ctx.lineWidth = 5.5; ctx.strokeStyle = '#3A2420'; ctx.stroke();
  }
  ctx.restore();
}
