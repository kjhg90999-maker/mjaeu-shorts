'use strict';
// ───────── 윤하루 캐릭터 (정면 컷아웃 리그) ─────────
const HC = {
  skin: '#F2C9A5', skinSh: '#E2AE87', hair: '#2A2523', hairHi: '#4B423E',
  shirt: '#FBFAF6', shirtSh: '#D5DCE8', tie: '#24305E', tieHi: '#3C4C8C',
  slacks: '#6C7280', slacksSh: '#545A68', shoe: '#7B4A2B', shoeHi: '#A8704A',
  bag: '#23262D', bagHi: '#3B404B', cup: '#F6C945', cupSh: '#D9A52B', orange: '#F26B21',
};
const FEET_Y = 178; // 힙(엉덩이) 기준 발바닥까지 거리(리그 단위)

function drawShoe(x, y, side, ang) {
  ctx.save(); ctx.translate(x + side * 8, y + 14); ctx.rotate(ang);
  ell(0, 2, 40, 20); fs(HC.shoe, 6);
  // 앞코 하이라이트 + 밑창
  ctx.beginPath(); ctx.ellipse(side * 12, -3, 20, 9, 0, 0, TAU); ctx.fillStyle = HC.shoeHi; ctx.fill();
  ctx.beginPath(); ctx.moveTo(-34, 14); ctx.quadraticCurveTo(0, 26, 34, 14); ctx.lineWidth = 6; ctx.strokeStyle = '#2B2118'; ctx.stroke();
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

function drawHaru(P) {
  const p = Object.assign({
    x: 540, y: 1000, s: 1, flip: 1, rot: 0, sx: 1, sy: 1, lean: 0, tilt: 0, nod: 0,
    armL: [-7, -7], armR: [7, 7], legL: [3, 0], legR: [-3, 0], shoes: true,
    eyes: 'normal', look: [0, 0], lid: 0, browL: [0, 0], browR: [0, 0], blink: true,
    mouth: 'flat', open: 0.6, blush: 0, sweat: 0,
    antAng: 0, antDroop: 0, antWave: 0.25, antStiff: 0,
    t: 0, wind: 0, cup: 'hand', cupAng: 0, steam: 0, snow: 0, shiver: 0, fog: 0, bag: true, bulge: 0,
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
    if (p.shoes) drawShoe(x2, y2, side, (L[1]) * D2R * 0.45);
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
    if (side === -1) { // 왼쪽 소매 걷음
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
  if (p.cup === 'hand') {
    const [hx, hy, ang] = handPos[1];
    drawTumbler(hx + 4, hy - 4, p.cupAng * D2R, 1.0, p.steam, t);
  }
  for (const side of [-1, 1]) {
    const [hx, hy] = handPos[side];
    ell(hx, hy, 19, 19); fs(HC.skin, 6);
    ell(hx + side * 13, hy - 6, 8, 8); fs(HC.skin, 5);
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
  ctx.beginPath(); ctx.moveTo(-10, 6); ctx.quadraticCurveTo(0, 0, 10, 6); ctx.lineWidth = 6; ctx.strokeStyle = '#16100C'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-71, 6); ctx.lineTo(-86, 2); ctx.moveTo(71, 6); ctx.lineTo(86, 2); ctx.lineWidth = 5; ctx.stroke();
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
