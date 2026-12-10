s=open('ui.js',encoding='utf-8').read()
def rep(a,b,cnt=1):
    global s
    assert a in s, a[:70]
    s=s.replace(a,b,cnt)
# 체온
i=s.index('const bodyTemp'); j=s.index('\n',i); s=s[:i]+"const bodyTemp = T => kf(T, EP.temp);"+s[j:]
# 배지
rep("  if (T < 2.55) return;","  const B0 = EP.badgeT; if (T < B0) return;")
rep("  if (T < 3.55) {\n    const u = T - 2.55;","  if (T < B0 + 1.0) {\n    const u = T - B0;")
rep("txt('DAY 1', 135, 52, 66,","txt('DAY ' + EP.n, 135, 52, 66,")
rep("  if (T > 3.3) {\n    const k = eoBack(seg(T, 3.3, 3.6));","  if (T > B0 + 0.75) {\n    const k = eoBack(seg(T, B0 + 0.75, B0 + 1.05));")
rep("txt('빙하기', 95, 52, 40,","txt(EP.era, 95, 52, 40,")
# 환경 칩
rep("  if (T < 3.4) return;\n  const k = eoBack(seg(T, 3.4, 3.7)) * a;","  const E0 = EP.badgeT + 0.85; if (T < E0) return;\n  const k = eoBack(seg(T, E0, E0 + 0.3)) * a;")
rep("snowflake(-228, 50, 20, '#3B82C4', 5);\n  txt('-25°C', -118, 52, 52, '#1D4F86', { stroke: null });",
    "if (EP.env.sun) { ctx.save(); ctx.translate(-228, 50); ctx.strokeStyle = '#E8912B'; ctx.lineWidth = 5; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.beginPath(); ctx.moveTo(16, 0); ctx.lineTo(26, 0); ctx.stroke(); } ell(0, 0, 11, 11); fs('#FFD23F', 4.5, '#E8912B'); ctx.restore(); } else snowflake(-228, 50, 20, '#3B82C4', 5);\n  txt(EP.env.text, -118, 52, 52, '#1D4F86', { stroke: null });")
# 게이지
rep("const show = seg(T, 9.0, 9.5) * (1 - seg(T, 50.4, 50.6)) * a;","const show = seg(T, EP.gaugeT0, EP.gaugeT0 + 0.5) * (1 - seg(T, EP.hudEnd + 0.1, EP.hudEnd + 0.3)) * a;")
rep("const f = clamp((v - 33) / 4); ctx.save(); rrect(bx, by, bw, bh, 15); ctx.clip();","const f = clamp((v - 33) / 4); ctx.save(); rrect(bx, by, bw, bh, 15); ctx.clip();")
# 소지품
rep("const show = seg(T, 3.7, 3.9) * (1 - seg(T, 50.4, 50.6)) * a;","const show = seg(T, EP.itemsT0, EP.itemsT0 + 0.2) * (1 - seg(T, EP.hudEnd + 0.1, EP.hudEnd + 0.3)) * a;")
i=s.index("  const used = T > 46.5;"); j=s.index("  ctx.restore();\n}\n\n// ── 정보 칩")
s=s[:i]+"""  for (let i = 0; i < 7; i++) {
    const pop = eoBack(seg(T, EP.itemsT0 + i * 0.09, EP.itemsT0 + i * 0.09 + 0.3));
    let sc = pop;
    const U = (EP.use || []).find(u => u.i === i), on = U && T > U.t0, chk = U && U.chk != null && T > U.chk;
    let pulse = 0; if (on && !chk) { pulse = 0.5 + 0.5 * Math.sin(T * 7); sc *= 1 + 0.08 * pulse; }
    ctx.save(); ctx.translate(x0 + i * gap, y); ctx.scale(sc, sc);
    ell(0, 0, 54, 54); fs(on ? (U.fail && chk ? '#FFE0DC' : '#FFF1B8') : '#FFFFFF', 6);
    if (on && !chk) { ell(0, 0, 62 + pulse * 6, 62 + pulse * 6); ctx.strokeStyle = HC.orange; ctx.lineWidth = 5; ctx.stroke(); }
    drawItemIcon(i, T);
    if (chk) { ell(34, 36, 20, 20); fs(U.fail ? '#EA4A3D' : '#3DCB74', 5); ctx.strokeStyle = '#fff'; ctx.lineWidth = 6; ctx.beginPath(); if (U.fail) { ctx.moveTo(26, 28); ctx.lineTo(42, 44); ctx.moveTo(42, 28); ctx.lineTo(26, 44); } else { ctx.moveTo(25, 36); ctx.lineTo(32, 43); ctx.lineTo(44, 28); } ctx.stroke(); }
    ctx.restore();
  }
"""+s[j:]
rep("txt('소지품 7', 540, 366, 30, '#fff', { sw: 9 });","txt('소지품 7', 540, 366, 30, '#fff', { sw: 9 });")
open('ui.js','w',encoding='utf-8').write(s)
print('ui ok')
