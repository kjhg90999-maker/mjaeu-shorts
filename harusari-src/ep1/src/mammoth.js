'use strict';
// ───────── 털매머드 (측면) ─────────
const MFUR = (() => { // 몸통 털결 (고정 시드)
  const r = rng(11), a = [];
  for (let i = 0; i < 170; i++) a.push({ x: -250 + r() * 500, y: -300 + r() * 215, l: 18 + r() * 34, a: 1.9 + r() * 0.9, c: r() });
  return a;
})();
const MHAIR = (() => { const r = rng(21), a = []; for (let i = 0; i < 16; i++) a.push({ x: 90 + i * 11 + r() * 8, r: r() }); return a; })();

function drawMammoth(M) {
  const m = Object.assign({ x: 0, y: 0, s: 1, flip: 1, t: 0, walk: 0, wind: 0.5, trunkUp: 0, fog: 0, tusk: 1, calf: false, blink: 0, look: 0, headDown: 0, snow: 1, shadow: true }, M);
  const fog = m.fog, t = m.t, FOG = '#D5DEE8';
  const fc = c => fog > 0 ? mixc(c, FOG, fog) : c;
  const OLc = fog > 0 ? mixc(OL, '#8794A6', fog * 0.8) : OL;
  const C = { main: fc(m.calf ? '#7C4F36' : '#6B4330'), dark: fc('#46291D'), light: fc('#94653F'), leg: fc('#573722'), ivory: fc('#F4EAD2'), ivSh: fc('#D6C7A4'), trunk: fc('#775644'), ear: fc('#5A3828'), snow: fc('#F3F7FB') };
  const ph = m.walk * TAU;
  const bob = -20 - Math.abs(Math.sin(ph)) * 5;
  ctx.save(); ctx.translate(m.x, m.y); ctx.scale(m.s * m.flip, m.s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  if (m.shadow) { ell(-10, 4, 300, 22); ctx.fillStyle = `rgba(90,110,140,${0.26 * (1 - fog * 0.5)})`; ctx.fill(); }

  const leg = (x, lp, dark) => {
    const a = Math.sin(ph + lp) * 9 * D2R, lift = Math.max(0, Math.cos(ph + lp)) * 18;
    ctx.save(); ctx.translate(x, -120 + bob); ctx.rotate(a);
    const L = 120 - bob - lift;
    ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(34, 0); ctx.lineTo(33, L - 24); ctx.lineTo(40, L - 8); ctx.lineTo(36, L + 4); ctx.lineTo(-36, L + 4); ctx.lineTo(-40, L - 8); ctx.lineTo(-33, L - 24); ctx.closePath();
    fs(dark ? fc('#4A2E1E') : C.leg, 6, OLc);
    // 털 컬러(발목)
    ctx.beginPath(); ctx.moveTo(-40, L - 30); for (let i = 0; i <= 6; i++) ctx.lineTo(-40 + i * 13.3, L - 30 + (i % 2 ? 0 : 14) + Math.sin(t * 2 + i + x) * 2 * m.wind); ctx.lineTo(40, L + 4); ctx.lineTo(-40, L + 4); ctx.closePath(); ctx.fillStyle = dark ? fc('#3A2316') : C.dark; ctx.fill();
    ctx.restore();
  };
  // 먼 쪽 다리
  leg(-118, Math.PI, true); leg(108, 0, true);

  // 먼 쪽 상아
  const tuskPts = (k) => bez([240, -185], [305, -125], [384, -118], [388, -205 - 10 * k], 30).map((p, i, A) => [240 + (p[0] - 240) * m.tusk, -185 + (p[1] + 185) * m.tusk]);
  tube(tuskPts(0), 14 * (m.calf ? 0.8 : 1), 4, C.ivSh, 5, OLc);

  // 몸통
  const body = () => {
    ctx.beginPath(); ctx.moveTo(-256, -92 + bob);
    ctx.bezierCurveTo(-292, -150 + bob, -286, -240 + bob, -216, -272 + bob);
    ctx.bezierCurveTo(-150, -298 + bob, -80, -290 + bob, -20, -302 + bob);
    ctx.bezierCurveTo(40, -334 + bob, 120, -362 + bob, 192, -340 + bob);
    ctx.bezierCurveTo(248, -322 + bob, 282, -268 + bob, 270, -204 + bob);
    ctx.lineTo(244, -150 + bob); ctx.bezierCurveTo(205, -104 + bob, 150, -92 + bob, 100, -90 + bob); ctx.closePath();
  };
  body(); fs(C.main, 7, OLc);
  ctx.save(); body(); ctx.clip();
  // 음영 그라데이션
  const bg = ctx.createLinearGradient(0, -350, 0, -80); bg.addColorStop(0, 'rgba(255,220,170,.22)'); bg.addColorStop(.55, 'rgba(0,0,0,0)'); bg.addColorStop(1, 'rgba(20,8,0,.34)');
  ctx.fillStyle = bg; ctx.fillRect(-300, -380, 620, 320);
  // 털결
  ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  for (const f of MFUR) {
    const sway = Math.sin(t * 2.4 + f.x * 0.02) * 3 * (0.3 + m.wind);
    ctx.strokeStyle = f.c < .5 ? C.dark : C.light; ctx.globalAlpha = 0.55;
    const x = f.x, y = f.y + bob;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(f.a) * f.l * .5 + sway, y + Math.sin(f.a) * f.l * .6, x + Math.cos(f.a) * f.l * .6 + sway * 1.6, y + Math.sin(f.a) * f.l); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // 등 위 눈
  if (m.snow > 0) {
    ctx.strokeStyle = C.snow; ctx.lineWidth = 46 * m.snow; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    ctx.beginPath(); ctx.moveTo(-286, -170 + bob);
    ctx.bezierCurveTo(-292, -240 + bob, -270, -272 + bob, -216, -286 + bob);
    ctx.bezierCurveTo(-150, -312 + bob, -80, -304 + bob, -20, -318 + bob);
    ctx.bezierCurveTo(40, -350 + bob, 120, -378 + bob, 150, -372 + bob); ctx.stroke();
  }
  ctx.restore();
  body(); fs(null, 7, OLc);

  // 가까운 쪽 다리
  leg(-168, 0, false); leg(150, Math.PI, false);

  // 배 털(술)
  {
    const n = 38, x0 = -262, x1 = 246, step = (x1 - x0) / n;
    ctx.beginPath(); ctx.moveTo(x0, -120 + bob);
    for (let i = 0; i < n; i++) {
      const xi = x0 + i * step, L = 34 + 30 * noise1(i * 0.7 + 3) + 8 * Math.sin(i * 1.7);
      const dx = Math.sin(t * 2.2 + i * 0.8) * 5 * (0.4 + m.wind) + m.wind * 5;
      ctx.lineTo(xi + step * 0.5 + dx, -96 + bob + L * (i < 3 ? 0.5 : 1) * (i > n - 4 ? 0.7 : 1));
      ctx.lineTo(xi + step, -104 + bob);
    }
    ctx.lineTo(x1, -140 + bob); ctx.closePath(); fs(C.dark, 6.5, OLc);
    // 털 하이라이트
    ctx.strokeStyle = C.main; ctx.lineWidth = 4; ctx.globalAlpha = .6;
    for (let i = 1; i < n; i += 2) { const xi = x0 + i * step; ctx.beginPath(); ctx.moveTo(xi + 4, -108 + bob); ctx.lineTo(xi + 8 + m.wind * 4, -70 + bob + 14 * noise1(i)); ctx.stroke(); }
    ctx.globalAlpha = 1;
  }

  // 꼬리
  ctx.beginPath(); ctx.moveTo(-270, -196 + bob); ctx.quadraticCurveTo(-296 - m.wind * 6, -150 + bob, -290 - Math.sin(t * 3) * 6, -108 + bob); ctx.lineWidth = 9; ctx.strokeStyle = C.dark; ctx.stroke();
  ell(-290 - Math.sin(t * 3) * 6, -100 + bob, 14, 22); fs(C.dark, 5, OLc);

  // 귀
  ctx.save(); ctx.translate(176, -252 + bob); ctx.rotate(-0.25 + Math.sin(t * 2.2) * 0.07);
  ctx.beginPath(); ctx.moveTo(-14, -26); ctx.quadraticCurveTo(26, -34, 34, 4); ctx.quadraticCurveTo(26, 40, -10, 36); ctx.quadraticCurveTo(-26, 4, -14, -26); fs(C.ear, 5.5, OLc);
  ctx.restore();

  // 코(트렁크)
  {
    const up = m.trunkUp, sw = Math.sin(t * 1.7);
    const R = [258, -196 + bob + m.headDown * 20];
    const p1 = [lerp(296, 312, up), lerp(-158, -228, up)], p2 = [lerp(304 + sw * 8, 362, up), lerp(-92, -268, up)];
    const p3 = [lerp(284 + sw * 16, 384, up), lerp(-24 + bob, -346, up)];
    const pts = bez(R, p1, p2, p3, 30);
    tube(pts, 37, 17, C.trunk, 6.5, OLc, fc('#4F362A'));
    // 콧구멍
    const e = pts[pts.length - 1]; ell(e[0] + 2, e[1] + 2, 8, 6); ctx.fillStyle = '#2B1A12'; ctx.fill();
  }
  // 가까운 상아
  tube(tuskPts(1), 17 * (m.calf ? 0.8 : 1), 4.5, C.ivory, 5.5, OLc);
  if (m.tusk > 0.5) { const q = tuskPts(1); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(q[1][0] + 2, q[1][1] - 6); ctx.lineTo(q[5][0] - 4, q[5][1] - 8); ctx.stroke(); }

  // 이마 털 (머리 윗부분 술)
  ctx.save(); ctx.lineCap = 'round';
  for (const h of MHAIR) {
    const x = h.x, y = -345 + bob + (x - 190) * (x > 190 ? 0.45 : 0.1) + 8; const w = m.wind;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 8 + w * 10, y - 18 - h.r * 14, x + 22 + w * 26 + Math.sin(t * 3 + x) * 5, y - 10 - h.r * 8);
    ctx.lineWidth = 9; ctx.strokeStyle = OLc; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = h.r > .5 ? C.dark : C.main; ctx.stroke();
  }
  ctx.restore();
  // 눈
  const ex = 222 + m.look * 3, ey = -262 + bob + m.headDown * 12;
  if (m.blink < 0.5) { ell(ex, ey, 8, 10); ctx.fillStyle = '#1E120B'; ctx.fill(); ell(ex - 2.5, ey - 3.5, 3, 3.5); ctx.fillStyle = '#fff'; ctx.fill(); }
  else { ctx.beginPath(); ctx.moveTo(ex - 9, ey); ctx.lineTo(ex + 9, ey); ctx.lineWidth = 5; ctx.strokeStyle = '#1E120B'; ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(ex - 14, ey - 15); ctx.quadraticCurveTo(ex, ey - 24, ex + 16, ey - 12); ctx.lineWidth = 7; ctx.strokeStyle = C.dark; ctx.stroke();
  ctx.restore();
}

// ───────── 털매머드 (정면 얼굴 클로즈업) ─────────
// o.sniff:0..1 (트렁크가 앞으로 킁킁), o.sneeze:0..1(재채기 진행: 0.0-0.45 들이마심, 0.45~ 발사), o.lid, o.look
function drawMammothFront(o) {
  const m = Object.assign({ x: 540, y: 900, s: 1, t: 0, wind: .4, sniffX: 0, sniffY: 0, trunkCurl: 0, puff: 0, lid: 0, look: [0, 0], earFlap: 0, blast: 0, fog: 0, shadow: false }, o);
  const t = m.t, fog = m.fog, FOG = '#D5DEE8';
  const fc = c => fog > 0 ? mixc(c, FOG, fog) : c;
  const OLc = fog > 0 ? mixc(OL, '#8794A6', fog * 0.8) : OL;
  const C = { main: fc('#6B4330'), dark: fc('#46291D'), light: fc('#94653F'), ivory: fc('#F4EAD2'), ivSh: fc('#D6C7A4'), trunk: fc('#7A5846'), ear: fc('#5A3828'), snow: fc('#F3F7FB'), skin: fc('#9A6A55') };
  ctx.save(); ctx.translate(m.x, m.y); ctx.scale(m.s, m.s); ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const pf = 1 + m.puff * 0.07;
  // 몸(어깨 털)
  ctx.beginPath(); ctx.moveTo(-430, 500); ctx.bezierCurveTo(-470, 200, -380, 40, -250, -20); ctx.lineTo(250, -20); ctx.bezierCurveTo(380, 40, 470, 200, 430, 500); ctx.closePath(); fs(C.dark, 8, OLc);
  // 어깨 털 술
  ctx.strokeStyle = C.main; ctx.lineWidth = 8;
  for (let i = 0; i < 26; i++) { const x = -380 + i * 30, y = 120 + (i % 3) * 30 + Math.sin(i) * 10; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 6 + Math.sin(t * 2 + i) * 6, y + 70, x + Math.sin(t * 2 + i) * 6, y + 150 + (i % 2) * 40); ctx.stroke(); }
  // 귀
  for (const sd of [-1, 1]) {
    ctx.save(); ctx.translate(sd * 250, -10); ctx.rotate(sd * (0.18 + Math.sin(t * 2.4) * 0.05 + m.earFlap * 0.25));
    ctx.beginPath(); ctx.moveTo(sd * -10, -110); ctx.bezierCurveTo(sd * 120, -140, sd * 190, -30, sd * 170, 100); ctx.bezierCurveTo(sd * 130, 190, sd * 40, 150, sd * -10, 110); ctx.closePath(); fs(C.ear, 8, OLc);
    ctx.beginPath(); ctx.moveTo(sd * 20, -70); ctx.bezierCurveTo(sd * 100, -80, sd * 140, -10, sd * 126, 70); ctx.bezierCurveTo(sd * 100, 120, sd * 50, 100, sd * 20, 70); ctx.closePath(); ctx.fillStyle = C.skin; ctx.fill();
    ctx.restore();
  }
  // 머리 (돔)
  ctx.save(); ctx.scale(pf, pf);
  ctx.beginPath(); ctx.moveTo(-250, 230);
  ctx.bezierCurveTo(-310, 60, -260, -260, -90, -330); ctx.bezierCurveTo(-30, -360, 30, -360, 90, -330);
  ctx.bezierCurveTo(260, -260, 310, 60, 250, 230); ctx.bezierCurveTo(200, 330, 100, 380, 0, 380); ctx.bezierCurveTo(-100, 380, -200, 330, -250, 230); ctx.closePath(); fs(C.main, 8, OLc);
  ctx.save(); ctx.clip();
  const hg = ctx.createLinearGradient(0, -340, 0, 380); hg.addColorStop(0, 'rgba(255,220,170,.25)'); hg.addColorStop(.6, 'rgba(0,0,0,0)'); hg.addColorStop(1, 'rgba(20,8,0,.3)');
  ctx.fillStyle = hg; ctx.fillRect(-330, -380, 660, 780);
  // 털결
  const rr = rng(5); ctx.lineWidth = 6;
  for (let i = 0; i < 90; i++) {
    const x = -280 + rr() * 560, y = -330 + rr() * 560, l = 26 + rr() * 40, ang = Math.atan2(y + 60, x * 0.6) ;
    ctx.strokeStyle = rr() < .5 ? C.dark : C.light; ctx.globalAlpha = .5;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.cos(ang) * l * 0.5, y + l * .5, x + Math.cos(ang) * l * 0.4, y + l); ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // 머리 위 눈 쌓임
  ctx.strokeStyle = C.snow; ctx.lineWidth = 60; ctx.beginPath(); ctx.moveTo(-290, -110); ctx.bezierCurveTo(-290, -270, -180, -340, 0, -350); ctx.bezierCurveTo(180, -340, 290, -270, 290, -110); ctx.stroke();
  ctx.restore();
  ctx.beginPath(); ctx.moveTo(-250, 230); ctx.bezierCurveTo(-310, 60, -260, -260, -90, -330); ctx.bezierCurveTo(-30, -360, 30, -360, 90, -330); ctx.bezierCurveTo(260, -260, 310, 60, 250, 230); ctx.bezierCurveTo(200, 330, 100, 380, 0, 380); ctx.bezierCurveTo(-100, 380, -200, 330, -250, 230); ctx.closePath(); fs(null, 8, OLc);
  // 정수리 털뭉치
  ctx.lineWidth = 10;
  for (let i = -5; i <= 5; i++) {
    const x = i * 22, y = -352 + Math.abs(i) * 6; const sw = Math.sin(t * 3 + i) * 6 + m.wind * 14;
    ctx.beginPath(); ctx.moveTo(x, y + 10); ctx.quadraticCurveTo(x + i * 3 + sw, y - 40, x + i * 6 + sw * 1.4, y - 70 + Math.abs(i) * 6); ctx.strokeStyle = OLc; ctx.lineWidth = 15; ctx.stroke(); ctx.strokeStyle = (i % 2) ? C.dark : C.main; ctx.lineWidth = 9; ctx.stroke();
  }
  // 눈
  for (const sd of [-1, 1]) {
    const ex = sd * 118 + m.look[0] * 4, ey = 30 + m.look[1] * 3;
    ctx.beginPath(); ctx.moveTo(sd * 70, -40); ctx.quadraticCurveTo(sd * 120, -80, sd * 170, -30); ctx.lineWidth = 16; ctx.strokeStyle = C.dark; ctx.stroke();
    ell(ex, ey, 24, 26); fs('#EAD9BF', 5, OLc);
    ell(ex + m.look[0] * 6, ey + m.look[1] * 5, 13, 14); ctx.fillStyle = '#1B100A'; ctx.fill();
    ell(ex + m.look[0] * 6 - 4, ey + m.look[1] * 5 - 5, 4.5, 4.5); ctx.fillStyle = '#fff'; ctx.fill();
    if (m.lid > 0) { ctx.save(); ell(ex, ey, 24, 26); ctx.clip(); ctx.fillStyle = C.main; ctx.fillRect(ex - 30, ey - 30, 60, 8 + m.lid * 52); ctx.restore(); ctx.beginPath(); ctx.moveTo(ex - 24, ey - 26 + m.lid * 52); ctx.lineTo(ex + 24, ey - 26 + m.lid * 52); ctx.lineWidth = 6; ctx.strokeStyle = OLc; ctx.stroke(); }
    ell(ex, ey, 24, 26); fs(null, 5, OLc);
  }
  // 턱 주변 술
  for (let i = -9; i <= 9; i++) {
    const x = i * 26, y = 300 - Math.abs(i) * 10 + 30 - (i % 2) * 12; const sw = Math.sin(t * 2.6 + i) * 5;
    ctx.beginPath(); ctx.moveTo(x - 16, y - 26); ctx.quadraticCurveTo(x + sw, y + 46, x + 18, y - 24); ctx.closePath(); fs(C.dark, 5.5, OLc);
  }
  ctx.restore(); // head scale

  // 상아 (양쪽)
  for (const sd of [-1, 1]) {
    const pts = bez([sd * 66, 190], [sd * 230, 330], [sd * 420, 280], [sd * 380, 40], 34);
    tube(pts, 30, 6, C.ivory, 7.5, OLc);
    ctx.strokeStyle = 'rgba(255,255,255,.7)'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(pts[4][0], pts[4][1] - 16); ctx.lineTo(pts[15][0], pts[15][1] - 18); ctx.stroke();
  }
  // 트렁크
  {
    const sx = m.sniffX, sy = m.sniffY, cu = m.trunkCurl, sw = Math.sin(t * 1.9) * 10;
    const R = [0, 70];
    const p1 = [sx * 0.3 + sw * 0.4, 190 + sy * 0.3], p2 = [sx * 0.8 + sw, 330 + sy * 0.7 - cu * 90], p3 = [sx + sw * 1.2, 470 + sy - cu * 230];
    const pts = bez(R, p1, p2, p3, 32);
    tube(pts, 62, 30, C.trunk, 8, OLc, fc('#4F362A'));
    const e = pts[pts.length - 1];
    ell(e[0] - 12, e[1] + 2, 9, 7); ctx.fillStyle = '#2B1A12'; ctx.fill(); ell(e[0] + 12, e[1] + 2, 9, 7); ctx.fill();
  }
  ctx.restore();
}
