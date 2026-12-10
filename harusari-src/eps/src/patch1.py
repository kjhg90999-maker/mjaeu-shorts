s=open('haru.js',encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert a in s, a[:60]
    s=s.replace(a,b,cnt)
rep("""    if (p.shoes) drawShoe(x2, y2, side, (L[1]) * D2R * 0.45);""",
"""    const hasShoe = p.shoes && (side < 0 ? p.shoeL !== false : p.shoeR !== false);
    if (hasShoe) drawShoe(x2, y2, side, (L[1]) * D2R * 0.45);
    else if (p.shoes) drawSockFoot(x2, y2, side, (L[1]) * D2R * 0.45, side > 0 && p.wrapR);""")
rep("""function drawTumbler(""","""function drawSockFoot(x, y, side, ang, wrap) {
  ctx.save(); ctx.translate(x + side * 8, y + 14); ctx.rotate(ang);
  ell(0, 2, 38, 18); fs('#C9CDD6', 6);
  ctx.beginPath(); ctx.ellipse(side * 10, -3, 18, 8, 0, 0, TAU); ctx.fillStyle = '#E4E7EE'; ctx.fill();
  if (wrap) {
    for (let i = 0; i < 4; i++) { ctx.save(); ctx.translate(-22 + i * 15, 0); ctx.rotate(-0.5 + i * 0.3); ell(0, 0, 17, 9); fs(i % 2 ? '#6E9A4B' : '#86AF5C', 4.5); ctx.restore(); }
    ctx.beginPath(); ctx.moveTo(-30, -6); ctx.lineTo(30, 4); ctx.moveTo(-28, 6); ctx.lineTo(28, -6); ctx.lineWidth = 5; ctx.strokeStyle = '#8A5A33'; ctx.stroke();
  }
  ctx.restore();
}

function drawTumbler(""")
rep("""    ctx.save();
    ell(cx, cy, 31, 31); ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.fill();
    ctx.save(); ell(cx, cy, 31, 31); ctx.clip();
    drawEye(p, cx, cy, sd, blinkV);
    ctx.restore();""","""    ctx.save();
    if (p.noGlasses) {
      ctx.save(); ell(cx, cy, 26, 26); ctx.clip(); ctx.fillStyle = HC.skin; ctx.fillRect(cx - 30, cy - 30, 60, 60); drawEye(Object.assign({}, p, { eyes: (p.eyes === 'normal' || p.eyes === 'wide') ? 'squint' : p.eyes }), cx, cy, sd, blinkV); ctx.restore();
      ctx.restore(); continue;
    }
    ell(cx, cy, 31, 31); ctx.fillStyle = 'rgba(255,255,255,.96)'; ctx.fill();
    ctx.save(); ell(cx, cy, 31, 31); ctx.clip();
    drawEye(p, cx, cy, sd, blinkV);
    ctx.restore();""")
rep("""  ctx.beginPath(); ctx.moveTo(-10, 6); ctx.quadraticCurveTo(0, 0, 10, 6); ctx.lineWidth = 6; ctx.strokeStyle = '#16100C'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-71, 6); ctx.lineTo(-86, 2); ctx.moveTo(71, 6); ctx.lineTo(86, 2); ctx.lineWidth = 5; ctx.stroke();""",
"""  if (!p.noGlasses) {
    ctx.beginPath(); ctx.moveTo(-10, 6); ctx.quadraticCurveTo(0, 0, 10, 6); ctx.lineWidth = 6; ctx.strokeStyle = '#16100C'; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-71, 6); ctx.lineTo(-86, 2); ctx.moveTo(71, 6); ctx.lineTo(86, 2); ctx.lineWidth = 5; ctx.stroke();
  }""")
rep("""  for (const side of [-1, 1]) {
    const [hx, hy] = handPos[side];
    ell(hx, hy, 19, 19); fs(HC.skin, 6);""","""  if (p.holdR) { const [hx, hy, ang] = handPos[1]; ctx.save(); ctx.translate(hx, hy); p.holdR(ang); ctx.restore(); }
  if (p.holdL) { const [hx, hy, ang] = handPos[-1]; ctx.save(); ctx.translate(hx, hy); p.holdL(ang); ctx.restore(); }
  for (const side of [-1, 1]) {
    const [hx, hy] = handPos[side];
    ell(hx, hy, 19, 19); fs(HC.skin, 6);""")
rep("""  if (p.cup === 'hand') {
    const [hx, hy, ang] = handPos[1];""","""  if (p.cup === 'hand' && !p.holdR) {
    const [hx, hy, ang] = handPos[1];""")
open('haru.js','w',encoding='utf-8').write(s)

l=open('lib.js',encoding='utf-8').read()
a=l.index('const BLIZ =')
l=l[:a]+"""const BLIZ = EP.bliz, WIND = EP.wind;
const blizz = T => kf(T, BLIZ);
const windStr = T => kf(T, WIND);
const _wi = (() => { const a = [0]; for (let i = 1; i <= 6100; i++) a.push(a[i - 1] + (180 + 420 * windStr(i / 100)) / 100); return a; })();
function windX(T) { const f = clamp(T, 0, 60) * 100, i = Math.floor(f), u = f - i; return lerp(_wi[i], _wi[Math.min(6100, i + 1)], u); }
const dusk = T => kf(T, EP.dusk);
const night = T => kf(T, EP.night || [[0, 0], [60, 0]]);
"""
open('lib.js','w',encoding='utf-8').write(l)
print('patched')
