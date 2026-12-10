'use strict';
// ───────── 북극 DAY 5 (통산 29일째) · 눈은 물이 아니다 ─────────
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[목말라]]… 물이 없네!', size: 68 }, { t0: 2.6, t1: 5.2, txt: '눈이 천지니까\n[[먹으면]] 되겠다!', size: 64 },
  { t0: 5.9, t1: 7.9, txt: '눈을 한 입 [[덥석]]!', size: 72 }, { t0: 8.3, t1: 10.6, txt: '눈을 그냥 먹으면\n[[체온]]을 빼앗겨요', size: 64 },
  { t0: 11.0, t1: 12.9, txt: '으으, 더 [[추워졌어]]!', size: 74 },
  { t0: 13.4, t1: 15.2, txt: '텀블러에 눈을\n[[넣어볼까]]?', size: 66 }, { t0: 15.6, t1: 17.4, txt: '[[한꺼번에]] 가득 넣자!', size: 68 },
  { t0: 17.8, t1: 19.6, txt: '어? 물이 [[식었어]]!', size: 74 }, { t0: 20.0, t1: 22.3, txt: '눈을 녹이려면\n[[열]]이 필요해요', size: 66 },
  { t0: 22.8, t1: 24.6, txt: '그럼 [[조금씩]] 녹이자!', size: 68 }, { t0: 25.0, t1: 27.0, txt: '[[핫팩]]으로 텀블러를 감싸고!', size: 56 },
  { t0: 27.4, t1: 29.4, txt: '눈을 [[한 줌씩]] 넣고…', size: 68 }, { t0: 29.6, t1: 31.0, txt: '[[녹았다]]!', size: 92 },
  { t0: 31.4, t1: 33.4, txt: '[[따뜻한 물]]이 나왔어!', size: 66 }, { t0: 33.8, t1: 36.2, txt: '눈은 [[조금씩]]\n녹여야 해요', size: 68 },
  { t0: 36.6, t1: 39.0, txt: '냄비엔 [[물]]을 먼저 깔아요', size: 60 },
  { t0: 40.4, t1: 42.4, txt: '아, 이제 [[살겠다]]!', size: 74 }, { t0: 42.8, t1: 44.4, txt: '어? 내 [[텀블러]]!', size: 84 },
  { t0: 44.8, t1: 47.0, txt: '거기 서, [[여우]]야!', size: 70 }, { t0: 47.4, t1: 50.3, txt: '[[텀블러]] 돌려줘~!', size: 78 },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.8, txt: '달그락', x: 160, y: 1130, size: 76, fill: '#FFD08A', rot: -0.05, shake: 4 },
  { t0: 6.4, t1: 7.5, txt: '덥석!', x: 650, y: 1120, size: 92, fill: '#FFFFFF', rot: 0.05, shake: 5 },
  { t0: 11.1, t1: 12.5, txt: '덜덜덜…', x: 160, y: 1000, size: 90, fill: '#BFE3FF', rot: -0.05, shake: 9 },
  { t0: 16.0, t1: 17.1, txt: '꾹꾹!', x: 640, y: 1120, size: 86, fill: '#FFFFFF', rot: 0.05, shake: 5 },
  { t0: 18.0, t1: 19.2, txt: '차갑…', x: 700, y: 1000, size: 82, fill: '#BFE3FF', rot: -0.05, shake: 4 },
  { t0: 26.0, t1: 27.0, txt: '꼬옥', x: 650, y: 1090, size: 80, fill: '#FFB07A', rot: 0.05 },
  { t0: 28.2, t1: 29.3, txt: '톡', x: 680, y: 1040, size: 82, fill: '#FFFFFF', rot: -0.05, shake: 3 },
  { t0: 29.7, t1: 30.9, txt: '쪼르륵', x: 660, y: 1110, size: 80, fill: '#9BD4FF', rot: 0.05 },
  { t0: 41.0, t1: 42.0, txt: '꿀꺽~', x: 600, y: 1090, size: 78, fill: '#FFD08A', rot: -0.05 },
  { t0: 43.0, t1: 44.2, txt: '휙!', x: 700, y: 1130, size: 108, fill: '#FF9A8A', rot: 0.06, shake: 10 },
  { t0: 45.0, t1: 46.2, txt: '다다다!', x: 420, y: 1300, size: 84, fill: '#FFFFFF', rot: -0.05, shake: 6 },
];
const HX = 330, GY = 1380, IX = 880;
function igBG() { xMound(IX, GY - 12, 520, 270, { door: 1, glow: 1, vent: 1 }); }
function tumbleSnow(T, amt = 0, steam = 0, hot = false, ang = -0.1) { // 눈이 담긴 텀블러
  return a => { ctx.save(); ctx.translate(0, -8); drawTumbler(0, 0, ang, 1.0, steam, T);
    if (amt > 0) { ctx.save(); ctx.rotate(ang); for (const [dx, dy, r] of [[-16, -52, 26], [16, -56, 30], [0, -72, 28], [-6, -90, 22]]) { ell(dx, dy - amt * 10, r * (0.35 + 0.65 * amt), r * (0.3 + 0.55 * amt)); fs('#FFFFFF', 5, '#9DB4D2'); } ctx.restore(); }
    if (hot) { ctx.save(); ctx.rotate(ang); ctx.translate(-26, -30); ctx.rotate(0.1); ctx.scale(1.05, 1.05); drawItemIconA(1, T); ctx.restore(); }
    ctx.restore(); };
}
function snowHand(a) { ctx.save(); ctx.translate(0, -26); ell(0, 0, 26, 22); fs('#FFFFFF', 5, '#9DB4D2'); ell(-16, 8, 14, 12); fs('#FFFFFF', 4, '#9DB4D2'); ctx.restore(); }
function coldDia(w, h, T, k) { // 눈 → 열을 빼앗음
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  rrect(w * 0.3, h * 0.28, w * 0.4, h * 0.5, 22); fs('#FFE3C8', 7);
  ctx.save(); rrect(w * 0.3, h * 0.28, w * 0.4, h * 0.5, 22); ctx.clip(); ctx.fillStyle = `rgba(${lerp(255, 150, k)},${lerp(130, 200, k)},${lerp(60, 245, k)},.55)`; ctx.fillRect(w * 0.3, h * 0.4, w * 0.4, h * 0.4); ctx.restore(); rrect(w * 0.3, h * 0.28, w * 0.4, h * 0.5, 22); fs(null, 7);
  for (const [dx, dy, r] of [[-30, -4, 36], [26, -12, 42], [0, -34, 34]]) { ell(w / 2 + dx, h * 0.28 + dy, r, r * 0.8); fs('#FFFFFF', 6, '#9DB4D2'); }
  ctx.save(); ctx.globalAlpha = clamp(k * 3); ctx.strokeStyle = '#E8423B'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (const dx of [-60, 0, 60]) { ctx.beginPath(); ctx.moveTo(w / 2 + dx, h * 0.62 - ((T * 60) % 40)); ctx.lineTo(w / 2 + dx, h * 0.42 - ((T * 60) % 40)); ctx.moveTo(w / 2 + dx - 12, h * 0.48 - ((T * 60) % 40)); ctx.lineTo(w / 2 + dx, h * 0.4 - ((T * 60) % 40)); ctx.lineTo(w / 2 + dx + 12, h * 0.48 - ((T * 60) % 40)); ctx.stroke(); } ctx.restore();
  txt('눈이 물의 열을 빼앗아요', w / 2, h - 44, 34, '#2F7FC0', { stroke: null });
  txt('70°', w * 0.14, h * 0.4, 46, '#E8423B', { stroke: null }); txt('→', w * 0.14, h * 0.5, 40, '#2F7FC0', { stroke: null }); txt(Math.round(lerp(70, 18, k)) + '°', w * 0.14, h * 0.62, 46, k > 0.5 ? '#2B8FD8' : '#E8423B', { stroke: null });
}
function sipDia(w, h, T, k) { // 조금씩 vs 한꺼번에
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const cup = (cx, sn) => { rrect(cx - 54, h * 0.34, 108, h * 0.4, 18); fs('#FFE3C8', 7); ctx.save(); rrect(cx - 54, h * 0.34, 108, h * 0.4, 18); ctx.clip(); ctx.fillStyle = 'rgba(255,140,70,.55)'; ctx.fillRect(cx - 54, h * 0.46, 108, h * 0.3); ctx.restore(); rrect(cx - 54, h * 0.34, 108, h * 0.4, 18); fs(null, 7);
    for (let i = 0; i < sn; i++) { ell(cx - 30 + i * 30, h * 0.3 - (sn > 2 ? (i % 2) * 22 : 0), sn > 2 ? 28 : 14, sn > 2 ? 24 : 12); fs('#FFFFFF', 5, '#9DB4D2'); } };
  cup(w * 0.27, 1); cup(w * 0.73, 4);
  ctx.save(); ctx.globalAlpha = clamp(k * 2); checkMark(w * 0.27, h * 0.16, 0.9); ctx.globalAlpha = clamp(k * 2 - 0.6); crossMark(w * 0.73, h * 0.16, 0.9); ctx.restore();
  txt('조금씩', w * 0.27, h * 0.86, 40, '#2E8A58', { stroke: null }); txt('한꺼번에', w * 0.73, h * 0.86, 40, '#C03A2E', { stroke: null });
}
function potDia(w, h, T, k) { // 물 먼저, 눈은 그 위에
  ctx.fillStyle = '#EAF5FD'; ctx.fillRect(0, 0, w, h);
  const cx = w / 2, by = h * 0.74;
  ctx.fillStyle = '#6A6F7A'; ctx.beginPath(); ctx.moveTo(cx - 130, by - 150); ctx.lineTo(cx + 130, by - 150); ctx.lineTo(cx + 112, by); ctx.lineTo(cx - 112, by); ctx.closePath(); fs('#8B919C', 8);
  ctx.save(); ctx.beginPath(); ctx.moveTo(cx - 126, by - 148); ctx.lineTo(cx + 126, by - 148); ctx.lineTo(cx + 110, by - 2); ctx.lineTo(cx - 110, by - 2); ctx.closePath(); ctx.clip();
  const wk = eio(clamp(k * 2.2)); ctx.fillStyle = '#7FC4EE'; ctx.fillRect(cx - 130, by - 40 * wk, 260, 40 * wk);
  const sk = eio(clamp(k * 2.2 - 1.0)); for (const [dx, dy] of [[-60, 0], [0, -10], [60, 0], [-30, -48], [30, -50]]) { ctx.globalAlpha = sk; ell(cx + dx, by - 40 - 26 + dy - (1 - sk) * 80, 38, 30); fs('#FFFFFF', 5, '#9DB4D2'); } ctx.restore();
  rrect(cx - 168, by - 150, 40, 18, 8); fs('#6A6F7A', 6); rrect(cx + 128, by - 150, 40, 18, 8); fs('#6A6F7A', 6);
  txt('물 먼저!', cx, 56, 44, '#2F7FC0', { stroke: null }); txt('바닥이 눌어붙지 않아요', cx, h - 40, 32, '#2F7FC0', { stroke: null });
}
// ── A (0–5.4): 빈 텀블러 ──
defScene('A', 0, 5.4, (T, t) => {
  stageA('plain', T, 400 + 20 * t, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  igBG();
  const idea = T >= 2.6, shk = Math.sin(T * 14) * (T < 2.4 ? 1 : 0);
  HA(T, HX, GY, { eyes: idea ? 'happy' : 'tired', mouth: idea ? 'big' : 'frown', open: 0.8, look: [0.4, 0.5], antStiff: 1, cheeks: idea ? 0.4 : 0, holdR: idea ? undefined : xTumblerHold(T, 0, -2.5 + shk * 0.12), armR: idea ? [lerp(40, 80, eio(seg(T, 2.7, 3.3))), lerp(40, 70, eio(seg(T, 2.7, 3.3)))] : [90, 130], armL: [-8, -8] });
  exclaim(HX, 740, T, 2.65, 3.8, 0.9, '!');
  aFore(T, 400); camEnd(); vignette();
});
// ── B (5.4–13.0): 눈을 먹다 · 더 추워짐 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  igBG();
  const eat = T >= 6.2 && T < 8.3, cold = T >= 11.0, sh = T >= 8.3 ? 1 : 0;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, look: [0.9, 0.2], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  if (T < 6.2) Object.assign(o, { holdR: snowHand, armR: [lerp(8, 70, eio(seg(T, 5.6, 6.2))), lerp(8, 90, eio(seg(T, 5.6, 6.2)))], eyes: 'happy' });
  else if (eat) { const u = eio(seg(T, 6.2, 6.9)); Object.assign(o, { holdR: snowHand, armR: [lerp(70, 150, u), lerp(90, 160, u)], eyes: 'closed', mouth: u > 0.8 ? 'big' : 'o' }); }
  else if (T < 11.0) Object.assign(o, { eyes: 'wide', mouth: 'chatter', shiver: 0.7, armL: [-30, 60], armR: [30, 60] });
  else Object.assign(o, { eyes: 'closed', mouth: 'chatter', shiver: 1, armL: [-40, 70], armR: [40, 70], fog: 0.15 });
  HA(T, HX, GY, o);
  if (T >= 8.3) { for (let i = 0; i < 5; i++) { const ph = (T * 1.3 + i * 0.2) % 1; ctx.save(); ctx.globalAlpha = (1 - ph) * 0.9; snowflake(HX - 90 + i * 45, 1100 - ph * 140, 15, '#BFE3FF'); ctx.restore(); } }
  if (cold) frostMarks(HX, GY, 1.1, eoBack(seg(T, 11.2, 12.4)));
  aFore(T, 400); camEnd(); vignette();
  exclaim(HX, 740, T, 11.0, 12.2, 0.9, '!!');
});
// ── C (13.0–22.4): 텀블러에 눈 가득 → 식음 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  igBG();
  const fill = eio(seg(T, 15.6, 17.0)), warm = T < 17.8;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, look: [0.5, 0.6], antStiff: 1, armL: [-8, -8] };
  Object.assign(o, { holdR: tumbleSnow(T, fill, warm && T > 13.5 ? 0.9 : 0), armR: [60, 90] });
  if (T < 15.6) Object.assign(o, { eyes: 'happy', mouth: 'smile' });
  else if (T < 17.8) Object.assign(o, { eyes: 'determined', mouth: 'smirk' });
  else if (T < 20.0) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-50, 50], tilt: -4, shiver: 0.3 });
  else Object.assign(o, { eyes: 'normal', mouth: 'flat' });
  HA(T, HX, GY, o);
  if (T >= 13.4 && T < 15.4) steamPuffs(HX + 150, GY - 230, T, 4, 140, 36, 0.7, 6);
  if (T >= 15.9 && T < 17.0) sparkleBurst(HX + 140, GY - 250, T, 16.0, 6);
  if (T >= 17.8 && T < 20.0) breath(HX + 140, GY - 230, T, 0.5);
  aFore(T, 400); camEnd(); vignette();
  exclaim(HX, 740, T, 17.8, 19.0, 0.9, '!!');
  inset(800, 740, 440, 420, T, 20.0, 22.3, (w2, h2) => coldDia(w2, h2, T, seg(T, 20.2, 22.0)), '#EAF5FD');
});
// ── D (22.4–31.0): 핫팩 + 조금씩 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  igBG();
  const hot = T >= 26.0, done = T >= 29.6;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, look: [0.5, 0.6], antStiff: 1, armL: [-8, -8], armR: [60, 90] };
  const pinch = T >= 27.6 && T < 29.4, pp = (T - 27.6) % 0.9;
  o.holdR = tumbleSnow(T, 0, done ? 0.9 : 0.2, hot);
  if (T < 25.0) Object.assign(o, { eyes: 'determined', mouth: 'smile' });
  else if (T < 26.0) Object.assign(o, { holdR: xHotHold, armR: [lerp(40, 70, eio(seg(T, 25.2, 25.9))), 90] });
  else if (T < 27.4) Object.assign(o, { eyes: 'happy', mouth: 'smile' });
  else if (pinch) Object.assign(o, { eyes: 'determined', armL: [lerp(10, 80, Math.sin(pp / 0.9 * Math.PI)), 80], holdL: snowHand });
  else Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4 });
  HA(T, HX, GY, o);
  if (pinch) { const ph = (T - 27.6) % 0.9 / 0.9; ctx.save(); ctx.globalAlpha = 1 - 0.7 * ph; xSnowBall(HX + 140, GY - 340 + ph * 90, 10); ctx.restore(); }
  if (T >= 25.2 && T < 26.2) sparkleBurst(HX + 130, GY - 250, T, 25.25, 6);
  if (done && T < 31.0) { steamPuffs(HX + 150, GY - 230, T, 5, 160, 40, 0.8, 6); if (T < 30.6) sparkleBurst(HX + 140, GY - 260, T, 29.65, 8); }
  aFore(T, 400); camEnd(); vignette();
});
// ── E (31.0–40.0): 따뜻한 물 · 요령 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  igBG();
  const sip = Math.abs(Math.sin((T - 31.0) * 1.1)), k = T < 33.6 ? eio(seg(T, 31.4, 32.0)) : 0.5;
  HA(T, HX, GY, { eyes: 'closed', mouth: 'sip', open: 0.8, look: [0.5, 0.5], antStiff: 1, cheeks: 0.4, holdR: xTumblerHold(T, 0.9, -0.1 - 0.7 * sip), armR: [lerp(40, 110, sip), lerp(70, 140, sip)], armL: [-8, -8] });
  if (T < 36.6) steamPuffs(HX + 150, GY - 220, T, 4, 140, 36, 0.6, 6);
  aFore(T, 400); camEnd(); vignette();
  inset(800, 730, 460, 420, T, 33.8, 36.3, (w2, h2) => sipDia(w2, h2, T, seg(T, 34.0, 35.4)), '#EAF5FD');
  inset(800, 730, 460, 420, T, 36.6, 39.2, (w2, h2) => potDia(w2, h2, T, seg(T, 36.8, 38.6)), '#EAF5FD');
});
// ── F (40.0–50.5): 여우가 텀블러를 물고 도망 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  igBG();
  const TXP = 620, grab = T >= 43.1;
  // 바닥 텀블러
  if (!grab) { ctx.save(); drawTumbler(TXP, GY - 22, 0.25, 1.0, 0.5, T); ctx.restore(); if (T < 43.0) steamPuffs(TXP, GY - 100, T, 3, 100, 30, 0.6, 6); }
  // 여우
  let fx = null, fl = -1, run = 1, carry;
  if (T >= 42.4 && T < 43.1) fx = lerp(1260, TXP + 90, eio(seg(T, 42.4, 43.1)));
  else if (T >= 43.1 && T < 43.4) { fx = TXP + 90; fl = -1; run = 0; }
  else if (T >= 43.4) { fl = 1; fx = lerp(TXP + 90, 1400, eio(seg(T, 43.4, 45.4))); carry = () => { ctx.save(); ctx.rotate(0.6); drawTumbler(0, 0, 0, 0.7, 0, T); ctx.restore(); }; }
  if (fx != null && fx < 1300) xFox(fx, GY + 6, 0.9, T, { flip: fl, run, carry, spd: 16 });
  // 하루
  const chase = T >= 44.8 && T < 47.0, hxx = T < 44.8 ? HX : lerp(HX, 640, eio(seg(T, 44.8, 47.0)));
  const wk = walkP(T, 8, 28, 20);
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, look: [0.9, 0], antStiff: 1, armL: [-8, -8], armR: [8, 8] };
  if (T < 40.8) Object.assign(o, { holdR: xTumblerHold(T, 0.8), armR: [60, 90] });
  else if (T < 42.4) Object.assign(o, { eyes: 'closed', mouth: 'smile', cheeks: 0.4, armL: [-120, 120], armR: [120, 120], tilt: Math.sin(T * 3) * 3 });
  else if (T < 44.8) Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-70, 70], armR: [70, 70], tilt: -5 });
  else if (chase) Object.assign(o, wk, { eyes: 'determined', mouth: 'o', look: [0.9, 0], lean: 10 });
  else Object.assign(o, { eyes: 'wide', mouth: 'o', armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 4 });
  HA(T, hxx, chase ? GY - wk.bob * 0.4 : GY, o);
  if (T >= 47.0) { const R2 = (T - 47.0); xFox(lerp(1000, 1130, clamp(R2 / 3)), 1010, 0.26, T, { run: 1, spd: 18, carry: () => { ctx.save(); ctx.rotate(0.6); drawTumbler(0, 0, 0, 0.7, 0, T); ctx.restore(); } }); }
  if (T >= 43.1 && T < 44.0) sparkleBurst(TXP, GY - 100, T, 43.15, 8);
  aFore(T, 400); camEnd(); vignette();
  exclaim(HX, 740, T, 42.6, 43.8, 1.0, '!!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  stageA('plain', T, 400, { sunX: 760, sunY: 480, sunR: 1.2, wind: 0.05 });
  igBG();
  HA(T, 560, GY, { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 · 멀리 텀블러를 문 여우 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 400, { sunX: 300, sunY: 760, sunR: 1.2, wind: 0.05 });
  igBG();
  xFox(1010, 1010, 0.28, T, { flip: -1, run: 0, carry: () => { ctx.save(); ctx.rotate(0.6); drawTumbler(0, 0, 0, 0.7, 0, T); ctx.restore(); } });
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 520, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  aFore(T, 400); camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
