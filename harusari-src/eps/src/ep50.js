'use strict';
// ───────── 사막 DAY 11 (통산 50일째) · 구조 신호 SOS ─────────
const CARDV = ['하나, 넓은 곳에 큰 글자로 써요', '둘, 색이 다른 돌을 써요', '셋, 밤에는 불빛으로 알려요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[아무도]] 안 보이네…', size: 76, v: 'HC' }, { t0: 2.6, t1: 5.2, txt: '[[여기 있다고]] 알려야 해!', size: 62, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[돌]]을 모아볼까?', size: 80, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '넓은 곳에 큰 글자로\n[[SOS]]를 써요', size: 54, v: 'N', rd: '넓은 곳에 큰 글자로 구조 신호를 써요' },
  { t0: 11.0, t1: 12.9, txt: '[[어디]]에 쓸까…', size: 80, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '이 돌로 해볼까?', size: 74, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '[[안 보이잖아]]!', size: 84, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[어두운 돌]]로 바꾸자!', size: 64, v: 'H' }, { t0: 20.0, t1: 22.3, txt: '색이 다른 돌을\n[[써요]]', size: 56, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '[[하나]], 둘, 셋…', size: 80, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[거의]] 다 됐다!', size: 80, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[완성]]이다!', size: 100, v: 'HS' }, { t0: 29.6, t1: 31.0, txt: '[[보이겠지]]?', size: 90, v: 'HC' },
  { t0: 31.4, t1: 33.4, txt: '[[해]]가 졌네…', size: 90, v: 'HC' }, { t0: 33.8, t1: 36.2, txt: '밤에는 [[불빛]]으로\n신호를 보내요', size: 52, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[보조배터리]]로 충전!', size: 68, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[짧게]] 세 번…', size: 90, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[길게]] 세 번…', size: 90, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '짧게 셋, 길게 셋, 짧게 셋\n[[반복]]해요', size: 46, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…어? [[멀리서]] 불빛이?', size: 66, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.6, t1: 2.2, txt: '휘이잉', x: 760, y: 900, size: 76, fill: '#FFE3A0', rot: 0.05 },
  { t0: 6.2, t1: 7.4, txt: '달그락', x: 700, y: 1020, size: 84, fill: '#FFE3A0', rot: -0.05, shake: 5 },
  { t0: 15.8, t1: 17.0, txt: '갸웃', x: 700, y: 900, size: 84, fill: '#FFFFFF', rot: 0.05 },
  { t0: 22.9, t1: 24.4, txt: '톡톡톡', x: 800, y: 1290, size: 84, fill: '#FFE3A0', rot: -0.04, shake: 4 },
  { t0: 27.6, t1: 28.8, txt: '반짝', x: 280, y: 960, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 36.8, t1: 38.0, txt: '띵!', x: 760, y: 980, size: 100, fill: '#BFFFC8', rot: -0.05, shake: 5 },
  { t0: 40.5, t1: 41.6, txt: '딱!', x: 840, y: 900, size: 100, fill: '#FFF08A', rot: 0.05, shake: 5 },
  { t0: 47.6, t1: 48.8, txt: '반짝', x: 830, y: 1000, size: 96, fill: '#FFF08A', rot: -0.05, shake: 5 },
];
const HX = 400, GY = 1400, SX = 540, SY = 1900, SS = 1.2;
const nOf = T => night(T);
function stg(T, o = {}) { stageD('day', T, 300, Object.assign({ night: nOf(T), dusk: kf(T, EP.dusk), sunX: 300, sunY: lerp(640, 1130, eio(seg(T, 0, 36))), sunR: 1.1, heat: lerp(0.3, 0, seg(T, 0, 30)), wind: 0.15 }, o)); }
const HN = (T, x, f, o, s = 1.1) => nc(T, () => HD(T, x, f, o, s));
const HNc = (T, x, f, sy, o) => nc(T, () => HDc(T, x, f, sy, o));
const LIGHT = ['#EBD0A0', '#E4C08A', '#E9CB93'];
function sosK(T) { return eio(seg(T, 22.8, 28.2)); }
function sosAll(T) {
  if (T < 22.8) { if (T >= 13.6) { const k = 0.2 * eio(seg(T, 13.6, 15.2)), a = 1 - seg(T, 17.8, 18.8); if (a > 0.01) { ctx.save(); ctx.globalAlpha = a; dSOS(SX, SY, SS, k, T, LIGHT); ctx.restore(); } } return; }
  dSOS(SX, SY, SS, sosK(T), T);
}
function phoneHold(on, charge) { return a => { ctx.save(); ctx.translate(6, -38); ctx.rotate(-0.28); rrect(-24, -44, 48, 84, 9); fs('#2B2F3A', 5); rrect(-19, -37, 38, 64, 5); ctx.fillStyle = on ? '#FFF9D0' : '#16202E'; ctx.fill(); if (!on && charge != null) { rrect(-12, -20, 24, 40, 3); ctx.fillStyle = '#25364A'; ctx.fill(); rrect(-12, 20 - 40 * clamp(charge), 24, 40 * clamp(charge), 3); ctx.fillStyle = '#4CD27A'; ctx.fill(); } if (on) { ell(0, -48, 14, 10); ctx.fillStyle = '#FFFFFF'; ctx.fill(); } ctx.restore(); }; }
const SIG = (() => { const a = []; let t = 40.6; [[0.28, 3], [0.75, 3], [0.28, 3]].forEach(([len, n]) => { for (let i = 0; i < n; i++) { a.push([t, t + len]); t += len + 0.22; } t += 0.1; }); return a; })();
const lightOn = T => SIG.some(([a, b]) => T >= a && T < b);
function beam(px, py, T) { if (!lightOn(T)) return; ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(px, py, 10, px, py, 700); g.addColorStop(0, 'rgba(255,248,190,.85)'); g.addColorStop(1, 'rgba(255,248,190,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 760, py - 330); ctx.lineTo(px + 760, py - 90); ctx.closePath(); ctx.fill(); ell(px, py, 46, 46); ctx.fillStyle = 'rgba(255,250,210,.9)'; ctx.fill(); ctx.restore(); }
function farLight(T) { if (T < 47.9) return; const on = (Math.floor((T - 47.9) * 4) % 2) === 0 || T > 49.6; ctx.save(); ctx.globalCompositeOperation = 'lighter'; const a = eio(seg(T, 47.9, 48.3)) * (on ? 1 : 0.15); const x = 930, y = 1075; const g = ctx.createRadialGradient(x, y, 2, x, y, 80); g.addColorStop(0, `rgba(255,240,150,${a})`); g.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 80, 0, TAU); ctx.fill(); ell(x, y, 9, 9); ctx.fillStyle = `rgba(255,255,230,${a})`; ctx.fill(); ctx.restore(); }
function stonesNear(T, a = 1) { ctx.save(); ctx.globalAlpha = a; for (const [x, y, r, c] of [[560, 1490, 26, '#4D3C30'], [630, 1520, 20, '#5A4638'], [500, 1540, 22, '#6B5546'], [700, 1480, 18, '#4D3C30']]) { ell(x, y + 6, r * 1.1, r * 0.55); ctx.fillStyle = 'rgba(60,40,25,.25)'; ctx.fill(); ell(x, y, r, r * 0.72); fs(c, 5); } ctx.restore(); }
// ── A (0–5.4): 아무도 없다 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); sosAll(T); dPlane(lerp(1250, -200, seg(T, 1.2, 5.4)), 520, 0.2, -1, 0, T);
  const o = { eyes: T < 2.6 ? 'normal' : 'determined', mouth: T < 2.6 ? 'wobble' : 'big', open: 0.8, antStiff: 1, look: [T < 1.6 ? 1 : (T < 2.4 ? -1 : 0.2), -0.3], armL: [-8, -8], armR: T >= 3.0 ? [140 + Math.sin(T * 9) * 10, 30] : [8, 8] };
  HN(T, HX, GY, o); camEnd(); vignette(0.35); exclaim(HX, 740, T, 3.0, 4.6, 0.9, '!');
});
// ── B (5.4–13.0): 돌 모으기 · SOS 설명 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); sosAll(T); stonesNear(T, 1 - seg(T, 6.0, 7.0)); const crouch = T >= 5.9 && T < 8.3;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.2, 0.7], armL: [-8, -8], armR: [8, 8] };
  if (T >= 6.0) Object.assign(o, { holdR: bagHoldD(1), armR: [100, 100] });
  if (T >= 8.3) Object.assign(o, { look: [1, -0.2], eyes: 'normal' });
  if (T >= 11.0) Object.assign(o, { look: [0.6, 0.5], mouth: 'flat' });
  crouch ? HNc(T, HX, 1426, 0.84, o) : HN(T, HX, GY, o); camEnd(); vignette(0.35);
  inset(770, 700, 420, 360, T, 8.3, 10.6, (w2, h2) => sosDia(w2, h2, T, seg(T, 8.4, 10.4)), '#FFF4DC');
});
// ── C (13.0–22.4): 비슷한 색 → 안 보인다 → 어두운 돌 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); sosAll(T); const hx = HX;
  let o = { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.4, 0.6], holdR: bagHoldD(1), armR: [100, 100], armL: [-8, -8] };
  if (T >= 15.6) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.3, 0.8], tilt: 4 });
  if (T >= 17.8) Object.assign(o, { eyes: 'sparkle', mouth: 'big', tilt: 0, look: [0.5, 0.5] });
  if (T >= 20.0) Object.assign(o, { eyes: 'happy', mouth: 'smile' });
  HN(T, hx, GY, o); camEnd(); vignette(0.35);
  if (T >= 15.6 && T < 17.7) { const a = eio(seg(T, 15.6, 16.0)) * (1 - seg(T, 17.3, 17.7)); ctx.save(); ctx.globalAlpha = a; txt('?', 640, 1620, 140, '#7A4DD8'); txt('?', 420, 1700, 100, '#7A4DD8'); ctx.restore(); }
  inset(770, 700, 420, 300, T, 20.0, 22.3, (w2, h2) => contrastDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
});
// ── D (22.4–31.0): 돌을 늘어놓는다 → 완성 ──
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); sosAll(T); const k = sosK(T), working = T >= 22.8 && T < 28.2, hx = working ? lerp(250, 840, k) : (T < 22.8 ? 250 : 840);
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.2, 0.8], holdR: bagHoldD(1), armR: [100, 100], armL: [-8, -8] };
  if (working) Object.assign(o, walkP(T, 6, 18, 14), { lean: 10, holdR: bagHoldD(1), armR: [100, 100 + Math.sin(T * 10) * 20] });
  if (T >= 28.2) Object.assign(o, { eyes: 'sparkle', mouth: 'big', holdR: undefined, armL: [-130, 40], armR: [130, 40], look: [-0.2, 0.2] });
  if (T >= 29.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', armL: [-8, -8], armR: [8, 8], look: [0.5, -0.5] });
  const jump = T >= 28.2 && T < 29.2 ? Math.abs(Math.sin((T - 28.2) * 6)) * 26 : 0;
  HN(T, hx, GY - jump, o); camEnd(); vignette(0.35);
  if (T >= 28.2 && T < 29.6) sparkleBurst(540, 1740, T, 28.2, 12);
});
// ── E (31.0–40.0): 해가 졌다 · 불빛 · 충전 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); sosAll(T); const hx = 540, chg = eio(seg(T, 36.8, 39.2));
  let o = { eyes: 'tired', mouth: 'wobble', open: 0.8, antStiff: 0.4, look: [0.6, -0.3], armL: [-8, -8], armR: [8, 8], shiver: T >= 34 ? 0.5 : 0 };
  if (T >= 36.6) Object.assign(o, { eyes: 'normal', mouth: 'smile', antStiff: 1, holdR: phoneHold(false, chg), armR: [105, 110], holdL: a => { ctx.save(); ctx.translate(0, -30); ctx.scale(1.4, 1.4); drawItemIconA(5, 0); ctx.restore(); }, armL: [-105, 110], look: [0, 0.4] });
  HN(T, hx, GY, o); camEnd(); vignette(0.5);
  if (T >= 36.6) { ctx.save(); ctx.translate(hx, 760); ctx.globalAlpha = eio(seg(T, 36.8, 37.2)); rrect(-70, -26, 120, 52, 12); fs('#fff', 5); rrect(50, -10, 12, 20, 4); fs('#fff', 3); rrect(-62, -18, 104 * chg, 36, 8); ctx.fillStyle = chg > 0.5 ? '#4CD27A' : '#F2B33D'; ctx.fill(); ctx.restore(); }
  inset(770, 700, 420, 300, T, 33.8, 36.3, (w2, h2) => lightDia(w2, h2, T, seg(T, 33.9, 36.1)), '#10194A');
});
// ── F (40.0–50.5): SOS 신호 · 멀리서 불빛 ──
defScene('F', 40.0, 50.5, (T, t) => {
  stg(T); sosAll(T); const hx = 420, on = lightOn(T);
  let o = { eyes: 'determined', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, -0.4], holdR: phoneHold(on), armR: [140, 40], armL: [-8, -8], tilt: -2 };
  if (T >= 44.8) Object.assign(o, { eyes: 'normal' });
  if (T >= 47.4) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, -0.1] });
  HN(T, hx, GY, o); beam(hx + 166, 966, T); farLight(T); camEnd(); vignette(0.5);
  if (T >= 47.5 && T < 49.0) exclaim(hx, 740, T, 47.5, 48.9, 1.0, '!');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); sosAll(T); HN(T, 420, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, armL: [-8, -8], armR: [8, 8], look: [1, -0.1] }); farLight(T);
  camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { night: 0.85, dusk: 0.55, sunX: 300, sunY: 1130, sunR: 1.0, heat: 0 }); dSOS(SX, SY, SS, 1, T); farLight(T + 2);
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  nc(T, () => HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1));
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
