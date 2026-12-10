'use strict';
// ───────── 기본 상수 / 유틸 ─────────
const W = 1080, H = 1920;
const cv = document.getElementById('c');
let ctx = cv.getContext('2d');
const TAU = Math.PI * 2, D2R = Math.PI / 180;
const OL = '#2B2118';
const FONT = '"Noto Sans CJK KR","Noto Sans CJK JP",sans-serif';

function rng(seed) {
  return function () {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const sm = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const eo3 = t => 1 - Math.pow(1 - clamp(t), 3);
const ei3 = t => Math.pow(clamp(t), 3);
const eio = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const eoBack = t => { t = clamp(t); const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
const eoElastic = t => { t = clamp(t); if (t === 0 || t === 1) return t; return Math.pow(2, -10 * t) * Math.sin((t * 10 - 0.75) * (TAU / 3)) + 1; };
const mod = (v, m) => ((v % m) + m) % m;
// 구간 [a,b]에서 0→1
const seg = (t, a, b) => clamp((t - a) / (b - a));

const _hc = {};
function hex(c) { if (_hc[c]) return _hc[c]; const n = parseInt(c.slice(1), 16); return _hc[c] = [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function mixc(a, b, t) { const A = hex(a), B = hex(b); return `rgb(${A[0] + (B[0] - A[0]) * t | 0},${A[1] + (B[1] - A[1]) * t | 0},${A[2] + (B[2] - A[2]) * t | 0})`; }
function rgba(c, a) { const A = hex(c); return `rgba(${A[0]},${A[1]},${A[2]},${a})`; }

// 부드러운 1D 값 노이즈
const _nz = (() => { const r = rng(7), a = []; for (let i = 0; i < 512; i++) a.push(r()); return a; })();
function noise1(x) {
  const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f);
  return lerp(_nz[mod(i, 512)], _nz[mod(i + 1, 512)], u);
}
// 키프레임 보간
function kf(t, k, ez) {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i][0]) {
      const a = k[i - 1], b = k[i]; let u = (t - a[0]) / (b[0] - a[0]);
      u = ez ? ez(u) : u * u * (3 - 2 * u);
      return a[1] + (b[1] - a[1]) * u;
    }
  }
  return k[k.length - 1][1];
}

// ───────── 그리기 도우미 ─────────
function ell(x, y, rx, ry, rot = 0) { ctx.beginPath(); ctx.ellipse(x, y, Math.max(0.01, rx), Math.max(0.01, ry), rot, 0, TAU); }
function rrect(x, y, w, h, r) {
  r = Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2);
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r); ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h); ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r); ctx.lineTo(x, y + r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.closePath();
}
function fs(fill, lw = 6, stroke = OL) {
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (lw) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.lineJoin = 'round'; ctx.stroke(); }
}
// 둥근 관절의 사슬(윤곽선 → 채움)
function chain(pts, ws, fill, ow = 6, outline = OL) {
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (let pass = ow ? 0 : 1; pass < 2; pass++) {
    for (let i = 0; i < pts.length - 1; i++) {
      ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[i + 1][0], pts[i + 1][1]);
      ctx.lineWidth = ws[i] + (pass === 0 ? ow * 2 : 0); ctx.strokeStyle = pass === 0 ? outline : fill; ctx.stroke();
    }
  }
}
// 곡선 위에 반지름이 변하는 원을 늘어놓아 만든 테이퍼 튜브
function tube(pts, r0, r1, fill, ow = 6, outline = OL, rings = null) {
  const n = pts.length;
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < n; i++) {
      const r = lerp(r0, r1, i / (n - 1)) + (pass === 0 ? ow : 0);
      ell(pts[i][0], pts[i][1], r, r);
      ctx.fillStyle = pass === 0 ? outline : fill; ctx.fill();
    }
  }
  if (rings) {
    ctx.strokeStyle = rings; ctx.lineWidth = 4; ctx.lineCap = 'round';
    for (let i = 2; i < n - 1; i += 2) {
      const a = pts[i - 1], b = pts[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1;
      const nx = -dy / L, ny = dx / L, r = lerp(r0, r1, i / (n - 1)) * 0.8;
      ctx.beginPath(); ctx.moveTo(pts[i][0] - nx * r, pts[i][1] - ny * r);
      ctx.quadraticCurveTo(pts[i][0] + dx / L * 6, pts[i][1] + dy / L * 6, pts[i][0] + nx * r, pts[i][1] + ny * r); ctx.stroke();
    }
  }
}
function bez(p0, p1, p2, p3, n) {
  const o = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1), u = 1 - t;
    o.push([u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
            u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]]);
  }
  return o;
}

// 글자 (외곽선 포함)
function txt(s, x, y, size, fill, o = {}) {
  const { stroke = OL, sw = size * 0.2, weight = 900, align = 'center', base = 'middle', rot = 0, sc = 1, alpha = 1, shadow = 0 } = o;
  ctx.save(); ctx.globalAlpha *= alpha; ctx.translate(x, y); ctx.rotate(rot); ctx.scale(sc, sc);
  ctx.font = `${weight} ${size}px ${FONT}`; ctx.textAlign = align; ctx.textBaseline = base; ctx.lineJoin = 'round'; ctx.miterLimit = 2;
  if (shadow) { ctx.fillStyle = 'rgba(0,0,0,.28)'; ctx.fillText(s, 0, shadow); }
  if (stroke && sw) { ctx.lineWidth = sw; ctx.strokeStyle = stroke; ctx.strokeText(s, 0, 0); }
  ctx.fillStyle = fill; ctx.fillText(s, 0, 0);
  ctx.restore();
}
// [[강조]] 표기를 지원하는 한 줄 자막
function rich(s, x, y, size, base, hi, o = {}) {
  const parts = []; const re = /\[\[(.+?)\]\]/g; let last = 0, m;
  while ((m = re.exec(s))) { if (m.index > last) parts.push([s.slice(last, m.index), 0]); parts.push([m[1], 1]); last = re.lastIndex; }
  if (last < s.length) parts.push([s.slice(last), 0]);
  const weight = o.weight || 900;
  ctx.save(); ctx.font = `${weight} ${size}px ${FONT}`;
  const ws = parts.map(p => ctx.measureText(p[0]).width); const tot = ws.reduce((a, b) => a + b, 0);
  ctx.restore();
  let cx = x - tot / 2;
  parts.forEach((p, i) => { txt(p[0], cx, y, size, p[1] ? hi : base, Object.assign({}, o, { align: 'left' })); cx += ws[i]; });
}

function withCtx(g, fn) { const old = ctx; ctx = g; try { fn(); } finally { ctx = old; } }
function mkCanvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }

// ───────── 전역 바람/눈보라 곡선 ─────────
const BLIZ = [[0, .85], [3, .9], [9, .85], [15, .6], [22, .6], [28, .8], [31.5, .75], [34.5, .12], [40, .06], [60, .05]];
const WIND = [[0, 1.0], [3, 1.2], [9, 1.0], [15, 1.1], [22, 1.1], [28, 1.2], [32, 1.0], [35, .25], [45, .15], [60, .12]];
const blizz = T => kf(T, BLIZ);
const windStr = T => kf(T, WIND);
// 바람이 만든 누적 이동량(입자 흐름)
const _wi = (() => { const a = [0]; for (let i = 1; i <= 6100; i++) a.push(a[i - 1] + (180 + 420 * windStr(i / 100)) / 100); return a; })();
function windX(T) { const f = clamp(T, 0, 60) * 100, i = Math.floor(f), u = f - i; return lerp(_wi[i], _wi[Math.min(6100, i + 1)], u); }
const dusk = T => kf(T, [[0, 0], [38, 0], [52, 1], [60, 1]]);
