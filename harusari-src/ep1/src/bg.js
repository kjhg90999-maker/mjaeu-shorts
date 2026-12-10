'use strict';
// ───────── 배경: 하늘 / 산 / 설원 / 눈보라 ─────────
const BGL = {};
function noiseP(x, P) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(_nz[mod(i, P)], _nz[mod(i + 1, P)], u); }
function ridgeFn(seed, base, amp, w) {
  const oct = [[420, 0.52, 1], [170, 0.30, 3], [62, 0.18, 7]].map(([l, k, o]) => { const P = Math.max(2, Math.round(w / l)); return { lam: w / P, P, k, off: Math.floor(seed * 10 * o) }; });
  return x => {
    let n = 0; for (const q of oct) { const v = noiseP(x / q.lam + q.off, q.P); n += q.k * (1 - Math.abs(2 * v - 1)); }
    return base - amp * Math.pow(n, 1.35);
  };
}
function drawMountains(w, h, o) {
  const f = ridgeFn(o.seed, o.base, o.amp, w), step = 6, pts = [];
  for (let x = 0; x <= w + step; x += step) pts.push([x, f(x)]);
  const sil = () => { ctx.beginPath(); ctx.moveTo(0, h); pts.forEach(p => ctx.lineTo(p[0], p[1])); ctx.lineTo(w, h); ctx.closePath(); };
  const g = ctx.createLinearGradient(0, o.base - o.amp, 0, h); g.addColorStop(0, o.c0); g.addColorStop(1, o.c1);
  sil(); ctx.fillStyle = g; ctx.fill();
  ctx.save(); sil(); ctx.clip();
  // 입체 음영 삼각형
  const r = rng(o.seed * 13 + 1);
  for (let i = 8; i < pts.length - 8; i++) {
    let isPeak = true; for (let k = -7; k <= 7; k++) if (pts[i + k][1] < pts[i][1] - 0.01) { isPeak = false; break; }
    if (!isPeak || pts[i][1] > o.base - o.amp * 0.28) continue;
    const px = pts[i][0], py = pts[i][1], dx = 80 + r() * 110, dy = dx * (1.5 + r() * 0.8);
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + dx, py + dy); ctx.lineTo(px - 10, py + dy); ctx.closePath(); ctx.fillStyle = o.shade; ctx.fill();
    // 눈 덮인 정상
    ctx.beginPath(); ctx.moveTo(px, py - 2);
    const th = 38 + r() * 46;
    for (let k = 1; k <= 9; k++) { const q = pts[Math.min(pts.length - 1, i + k * 3)]; ctx.lineTo(q[0], q[1] + (k % 2 ? th * .55 : th) * (1 - k / 11)); }
    for (let k = 9; k >= 1; k--) { const q = pts[Math.max(0, i - k * 3)]; ctx.lineTo(q[0], q[1] + (k % 2 ? th * .5 : th * .95) * (1 - k / 11)); }
    ctx.closePath(); ctx.fillStyle = o.snow; ctx.fill();
  }
  ctx.restore();
}
function buildBG() {
  BGL.far = mkCanvas(2800, 560); withCtx(BGL.far.getContext('2d'), () => drawMountains(2800, 560, { seed: 3.7, base: 500, amp: 330, c0: '#B9C9DC', c1: '#E5EDF5', shade: 'rgba(120,150,190,.20)', snow: 'rgba(250,252,255,.95)' }));
  BGL.mid = mkCanvas(2800, 420); withCtx(BGL.mid.getContext('2d'), () => drawMountains(2800, 420, { seed: 9.2, base: 390, amp: 210, c0: '#9DB1C9', c1: '#D4E0EC', shade: 'rgba(90,120,165,.22)', snow: 'rgba(246,250,255,.95)' }));
  // 설원 질감 (바람결 + 둔덕)
  const G = BGL.ground = mkCanvas(2800, 1100);
  withCtx(G.getContext('2d'), () => {
    const r = rng(44);
    for (let k = 0; k < 46; k++) {
      const u = k / 46, y = 1100 * Math.pow(u, 1.55) + 10; const amp = 4 + u * 26, len = 320 + u * 900;
      const n = Math.round(2800 / (len * 0.75));
      for (let j = 0; j < n; j++) {
        const x0 = r() * 2800, L = len * (0.5 + r()), yy = y + (r() - .5) * 30 * (0.3 + u), sh = r() < 0.45, dd = r();
        for (const dx of [0, -2800]) {
          const x = x0 + dx;
          ctx.beginPath(); ctx.moveTo(x, yy);
          ctx.bezierCurveTo(x + L * .3, yy - amp, x + L * .7, yy - amp * .4, x + L, yy + amp * .2);
          ctx.lineWidth = 2 + u * 7; ctx.strokeStyle = `rgba(150,175,205,${0.22 + u * 0.1})`; ctx.lineCap = 'round'; ctx.stroke();
          ctx.beginPath(); ctx.moveTo(x + 10, yy - 3 - u * 4); ctx.bezierCurveTo(x + L * .3, yy - amp - 3 - u * 4, x + L * .7, yy - amp * .4 - 3 - u * 4, x + L - 10, yy + amp * .2 - 3 - u * 4);
          ctx.lineWidth = 1.5 + u * 5; ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.stroke();
          if (sh) { ctx.beginPath(); ctx.moveTo(x, yy + 3); ctx.bezierCurveTo(x + L * .3, yy - amp + 3, x + L * .7, yy - amp * .4 + 3, x + L, yy + amp * .2 + 3); ctx.lineTo(x + L, yy + 16 + u * 60); ctx.lineTo(x + L * .1, yy + 16 + u * 60); ctx.closePath(); ctx.fillStyle = `rgba(160,185,215,${0.10 + u * 0.06})`; ctx.fill(); }
        }
      }
    }
  });
  // 구름
  const Cl = BGL.cloud = mkCanvas(2800, 500);
  withCtx(Cl.getContext('2d'), () => {
    const r = rng(77);
    for (let i = 0; i < 26; i++) {
      const x = r() * 2800, y = 60 + r() * 380, w = 260 + r() * 520, h = 22 + r() * 36;
      const g = ctx.createRadialGradient(x, y, 4, x, y, w / 2); g.addColorStop(0, 'rgba(255,255,255,.55)'); g.addColorStop(1, 'rgba(255,255,255,0)');
      for (const dx of [0, -2800]) { ctx.save(); ctx.translate(dx, 0); const g2 = ctx.createRadialGradient(x, y, 4, x, y, w / 2); g2.addColorStop(0, 'rgba(255,255,255,.55)'); g2.addColorStop(1, 'rgba(255,255,255,0)'); ctx.translate(x, y); ctx.scale(1, h / (w / 2)); ctx.translate(-x, -y); ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(x, y, w / 2, 0, TAU); ctx.fill(); ctx.restore(); }
    }
  });
  // 비네트
  const V = BGL.vig = mkCanvas(W, H);
  withCtx(V.getContext('2d'), () => { const g = ctx.createRadialGradient(W / 2, H / 2, 520, W / 2, H / 2, 1250); g.addColorStop(0, 'rgba(10,20,40,0)'); g.addColorStop(1, 'rgba(10,20,40,.38)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); });
  // 눈 입자
  const r = rng(99);
  BGL.flakes = [[], [], []];
  const cnt = [220, 130, 60];
  for (let L = 0; L < 3; L++) for (let i = 0; i < cnt[L]; i++) BGL.flakes[L].push({ x: r() * (W + 200), y: r() * (H + 200), s: [2.4, 4.2, 8][L] * (0.6 + r() * 0.8), ph: r() * TAU, f: 0.6 + r() * 1.4, a: 6 + r() * 26, v: [90, 150, 260][L] * (0.7 + r() * 0.6), k: r() });
  BGL.streaks = []; for (let i = 0; i < 46; i++) BGL.streaks.push({ x: r() * (W + 600), y: r() * H, l: 140 + r() * 380, w: 2 + r() * 5, v: 0.6 + r() * 1.2, a: 0.12 + r() * 0.2 });
}

// 하늘 : T는 전체 타임라인, sk는 하늘 보정(0=낮 / 1=석양)
function drawSky(T, horizon, camX = 0) {
  const d = dusk(T);
  const top = mixc('#8DAED0', '#394585', d), mid = mixc('#C6D8E8', '#D9849C', d), low = mixc('#F0F4F7', '#FFC892', d);
  const g = ctx.createLinearGradient(0, 0, 0, horizon + 40);
  g.addColorStop(0, top); g.addColorStop(.55, mid); g.addColorStop(1, low);
  ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, horizon + 60 + H);
  // 태양
  const sx = lerp(W * 0.72, W * 0.3, d) - camX * 0.02, sy = lerp(horizon - 330, horizon - 40, d);
  const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, lerp(260, 520, d)); sg.addColorStop(0, d > .3 ? 'rgba(255,230,170,.95)' : 'rgba(255,255,255,.8)'); sg.addColorStop(.25, d > .3 ? 'rgba(255,190,130,.55)' : 'rgba(255,255,255,.35)'); sg.addColorStop(1, 'rgba(255,200,150,0)');
  ctx.fillStyle = sg; ctx.fillRect(-W, -H, 3 * W, horizon + 60 + H);
  ell(sx, sy, lerp(34, 60, d), lerp(34, 60, d)); ctx.fillStyle = d > .3 ? '#FFF1C8' : '#FFFFFF'; ctx.fill();
  // 구름 띠
  ctx.save(); ctx.globalAlpha = lerp(0.6, 0.9, d);
  const cx = mod(-camX * 0.05, 2800); ctx.drawImage(BGL.cloud, cx - 2800, horizon - 560); ctx.drawImage(BGL.cloud, cx, horizon - 560); ctx.drawImage(BGL.cloud, cx + 2800, horizon - 560);
  if (d > 0.1) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = d * .55; ctx.fillStyle = '#F2A0A8'; ctx.fillRect(-W, horizon - 560, 3 * W, 500); }
  ctx.restore();
}
function drawMountainsAt(T, horizon, camX = 0) {
  const d = dusk(T);
  const draw = (img, par, yoff) => {
    const x = mod(-camX * par, 2800), y = horizon - img.height + yoff;
    ctx.drawImage(img, x - 2800, y); ctx.drawImage(img, x, y); ctx.drawImage(img, x + 2800, y);
  };
  draw(BGL.far, 0.08, 40); draw(BGL.mid, 0.2, 20);
  if (d > 0.01) { ctx.save(); ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = d * .6; const g = ctx.createLinearGradient(0, horizon - 500, 0, horizon + 20); g.addColorStop(0, '#8E78B8'); g.addColorStop(1, '#F6A67E'); ctx.fillStyle = g; ctx.fillRect(-W, horizon - 520, 3 * W, 560); ctx.restore(); }
}
function drawGround(T, horizon, camX = 0, camY = 0) {
  const d = dusk(T);
  const g = ctx.createLinearGradient(0, horizon, 0, H);
  g.addColorStop(0, mixc('#D4DFEB', '#E9B7B6', d)); g.addColorStop(.4, mixc('#E7EEF6', '#F1C8C0', d)); g.addColorStop(1, mixc('#F7FAFD', '#F6D6CC', d));
  ctx.fillStyle = g; ctx.fillRect(-W, horizon - 2, 3 * W, 2 * H);
  const x = mod(-camX * 1.0, 2800);
  ctx.save(); ctx.beginPath(); ctx.rect(-W, horizon, 3 * W, 2 * H); ctx.clip();
  ctx.drawImage(BGL.ground, x - 2800, horizon - 6); ctx.drawImage(BGL.ground, x, horizon - 6); ctx.drawImage(BGL.ground, x + 2800, horizon - 6);
  if (d > 0.02) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = d * .5; ctx.fillStyle = '#E8A0A8'; ctx.fillRect(-W, horizon, 3 * W, 2 * H); }
  ctx.restore();
  // 수평선 안개
  const hz = ctx.createLinearGradient(0, horizon - 60, 0, horizon + 70); const hc = mixc('#F0F4F7', '#FFC9A0', d);
  hz.addColorStop(0, 'rgba(240,244,247,0)'); hz.addColorStop(.5, hc.replace('rgb', 'rgba').replace(')', ',.75)')); hz.addColorStop(1, 'rgba(240,244,247,0)');
  ctx.fillStyle = hz; ctx.fillRect(-W, horizon - 60, 3 * W, 130);
}
// 바닥 그림자
function groundShadow(x, y, w, a = .28) {
  ell(x, y, w, w * 0.14); ctx.fillStyle = `rgba(70,95,135,${a})`; ctx.fill();
}

// 눈 입자 (T 기반이라 프레임 독립적)
function drawSnow(T, opts = {}) {
  const b = opts.b != null ? opts.b : blizz(T), lay = opts.layers || [0, 1, 2];
  const wx = windX(T) * (opts.speed || 1);
  ctx.save();
  for (const L of lay) {
    const arr = BGL.flakes[L], n = Math.floor(arr.length * (0.18 + 0.82 * b));
    for (let i = 0; i < n; i++) {
      const f = arr[i];
      const x = mod(f.x + wx * (0.5 + L * 0.5) * (0.8 + f.k * 0.4) + Math.sin(T * f.f + f.ph) * f.a, W + 200) - 100;
      const y = mod(f.y + T * f.v * 0.7 + Math.sin(T * 0.7 + f.ph) * 8, H + 200) - 100;
      ctx.globalAlpha = (L === 0 ? 0.55 : L === 1 ? 0.8 : 0.9);
      ctx.fillStyle = '#fff';
      ctx.beginPath(); ctx.arc(x, y, f.s, 0, TAU); ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  // 바람 줄기
  if (b > 0.25 && !opts.noStreak) {
    ctx.lineCap = 'round';
    const n = Math.floor(BGL.streaks.length * clamp((b - 0.2) / 0.8));
    for (let i = 0; i < n; i++) {
      const s = BGL.streaks[i];
      const x = mod(s.x + wx * 2.3 * s.v, W + 700) - 500, y = s.y + Math.sin(T * 0.9 + i) * 10;
      ctx.strokeStyle = `rgba(255,255,255,${s.a * b})`; ctx.lineWidth = s.w;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s.l, y + s.l * 0.04); ctx.stroke();
    }
  }
  ctx.restore();
}
function whiteout(b, o = {}) {
  if (b <= 0.01) return;
  const tint = o.tint || '#E9EEF3';
  const g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, rgba(tint, 0.55 * b)); g.addColorStop(.5, rgba(tint, 0.75 * b)); g.addColorStop(1, rgba(tint, 0.6 * b));
  ctx.fillStyle = g; ctx.fillRect(-W, -H, 3 * W, 3 * H);
}
function vignette(a = 1) { ctx.save(); ctx.globalAlpha = a; ctx.drawImage(BGL.vig, 0, 0); ctx.restore(); }

// 석양 색 보정(월드 전체)
function grade(T) {
  const d = dusk(T);
  if (d > 0.01) {
    ctx.save(); ctx.globalCompositeOperation = 'soft-light'; ctx.globalAlpha = d * 0.55;
    const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5B54A8'); g.addColorStop(.6, '#F0907A'); g.addColorStop(1, '#FFB070');
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore();
  }
}
// 카메라 흔들림
function shakeXY(T, amt) { return [(noise1(T * 23) - .5) * 2 * amt, (noise1(T * 29 + 40) - .5) * 2 * amt]; }
