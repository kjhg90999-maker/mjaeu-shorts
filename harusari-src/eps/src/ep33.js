'use strict';
// ───────── 남극 DAY 3 (통산 33일째) · 눈 속의 크레바스 ─────────
const CARDV = ['하나, 속은 비어 있어요', '둘, 막대로 찔러 가요', '셋, 로프로 서로 연결'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '오늘은 [[날씨]]가 좋네!', size: 70, v: 'H' }, { t0: 2.6, t1: 5.2, txt: '눈이 [[평평해서]]\n걷기 편하다!', size: 64, v: 'H' },
  { t0: 5.9, t1: 7.9, txt: '[[성큼성큼]] 가자!', size: 76, v: 'H' }, { t0: 8.3, t1: 10.6, txt: '평평해 보여도\n[[속은 비었을]] 수 있어요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '에이, [[설마]]!', size: 78, v: 'H' },
  { t0: 13.4, t1: 15.2, txt: '어? 발밑이\n[[푹]]…', size: 80, v: 'HS' }, { t0: 15.6, t1: 17.4, txt: '으아악! [[꺼진다]]!', size: 74, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[틈]]이었어!', size: 84, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '[[막대]]로 앞을 찔러\n확인하며 가요', size: 56, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '어제 [[막대]]를 챙겼지!', size: 64, v: 'H' }, { t0: 25.0, t1: 27.0, txt: '[[푹]]! 여긴 비었어!', size: 70, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[쇼핑백]]으로 표시!', size: 68, v: 'H' }, { t0: 29.6, t1: 31.0, txt: '이제 [[멀리]] 돌아가자!', size: 62, v: 'H' },
  { t0: 31.4, t1: 33.4, txt: '한 걸음씩 [[찔러]] 가자!', size: 62, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '로프가 없으면\n[[위험 구간]]은 피해요', size: 56, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[좁은 곳]]에서 건너자!', size: 62, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '휴, [[건넜다]]!', size: 82, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[한숨]] 돌리자!', size: 74, v: 'H' },
  { t0: 44.8, t1: 47.0, txt: '어? 근데\n[[발밑]]이…', size: 72, v: 'HS' }, { t0: 47.4, t1: 50.3, txt: '[[또]] 푹 꺼졌어?!', size: 76, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 1.8, txt: '뚜벅뚜벅', x: 760, y: 1170, size: 70, fill: '#9CC4E4', rot: 0.04 },
  { t0: 6.1, t1: 7.2, txt: '성큼', x: 760, y: 1160, size: 78, fill: '#FFFFFF', rot: 0.05, shake: 4 },
  { t0: 14.4, t1: 15.5, txt: '푹!', x: 650, y: 1060, size: 120, fill: '#FF9A8A', rot: 0.06, shake: 10 },
  { t0: 15.7, t1: 16.9, txt: '와르르', x: 690, y: 1000, size: 92, fill: '#DDEBF7', rot: -0.05, shake: 8 },
  { t0: 25.3, t1: 26.5, txt: '푹!', x: 760, y: 1070, size: 100, fill: '#FFD08A', rot: -0.05, shake: 6 },
  { t0: 27.7, t1: 28.8, txt: '꾹!', x: 600, y: 1090, size: 92, fill: '#FFD08A', rot: 0.05, shake: 6 },
  { t0: 31.8, t1: 32.8, txt: '탁', x: 640, y: 1100, size: 72, fill: '#FFD08A', rot: -0.04 },
  { t0: 34.4, t1: 35.4, txt: '탁', x: 700, y: 1050, size: 72, fill: '#FFD08A', rot: 0.04 },
  { t0: 40.6, t1: 41.6, txt: '폴짝', x: 830, y: 1040, size: 84, fill: '#FFFFFF', rot: -0.05, shake: 4 },
  { t0: 43.0, t1: 44.2, txt: '꿀꺽', x: 860, y: 1010, size: 76, fill: '#FFD08A', rot: -0.05 },
  { t0: 47.6, t1: 48.8, txt: '푹!', x: 880, y: 1010, size: 118, fill: '#FF9A8A', rot: 0.05, shake: 10 },
];
const HX = 330, GY = 1380, CXW = 2500, CXS = 430;
const cam = T => camWalk(T, [[0.6, 14.4]]);
const crevO = T => ({ reveal: eio(seg(T, 14.5, 16.2)), hole: eio(seg(T, 14.4, 15.3)), hx: -42 });
const depthS = y => Math.max(0.3, 1.1 * (y - 880) / 500);
function stg(T, cw, wind = 0.1) { stageA('plain', T, 300 + cw * 0.5, { sunX: 760, sunY: 500, sunR: 1.2, wind }); }
function walkOpts(T, base, from = 0.6) { const wk = walkP(T, 3.8, 18, 14); return T >= from ? Object.assign({}, base, wk) : Object.assign({}, base); }
function holeAt(x, y, k, a = 1) { if (k <= 0.01) return; ctx.save(); ctx.globalAlpha = a; ell(x, y + 6, 74 * k + 8, 40 * k + 6); fs('#07264A', 7, '#B9D0E6'); ell(x, y + 16, 52 * k, 24 * k); ctx.fillStyle = '#031630'; ctx.fill(); ctx.restore(); }
const BASE = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.9, 0] };
// ── A (0–5.4): 평평한 눈밭을 걷는다 ──
defScene('A', 0, 5.4, (T, t) => {
  const cw = cam(T); stg(T, cw, 0.08); trailW(T, cw, HX);
  const o = walkOpts(T, BASE);
  HA(T, HX, GY - (T >= 0.6 ? o.bob * 0.4 : 0), o);
  camEnd(); vignette(0.6);
});
// ── B (5.4–13.0): 성큼성큼 · 숨은 틈 ──
defScene('B', 5.4, 13.0, (T, t) => {
  const cw = cam(T); stg(T, cw, 0.08); trailW(T, cw, HX);
  xCrev(CXW - cw, crevO(T));
  let b = Object.assign({}, BASE); if (T >= 5.9) Object.assign(b, { eyes: 'determined', mouth: 'big' }); if (T >= 11.0) Object.assign(b, { eyes: 'happy', mouth: 'smirk' });
  const o = walkOpts(T, b);
  HA(T, HX, GY - o.bob * 0.4, o);
  camEnd(); vignette(0.6);
  inset(790, 700, 470, 420, T, 8.3, 10.6, (w2, h2) => bridgeDia(w2, h2, T, seg(T, 8.4, 10.2), 'hidden'), '#EAF5FD');
});
// ── C (13.0–22.4): 푹 꺼진다! ──
defScene('C', 13.0, 22.4, (T, t) => {
  const cw = cam(T); stg(T, cw, 0.08);
  const hk = eio(seg(T, 14.4, 15.3)), settle = 1;
  trailW(T, cw, HX);
  xCrev(CXW - cw, crevO(T));
  xCrumble(CXS - 42, GY + 4, T, 14.4, 16, 5, 170);
  const jmp = seg(T, 15.6, 16.5), hop = eio(jmp), x = lerp(HX, 170, hop), up = -Math.sin(jmp * Math.PI) * 120;
  let o = Object.assign({}, BASE);
  const walking = T < 14.4;
  if (walking) Object.assign(o, walkP(T, 3.8, 18, 14));
  else if (T < 15.6) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.9, 0.7], armL: [-60 + Math.sin(T * 25) * 20, 120], armR: [60 - Math.sin(T * 25) * 20, 120], lean: -6, tilt: Math.sin(T * 22) * 4, legR: [30, 40] });
  else if (T < 17.8) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.9, 0.4], armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 3, shiver: 0.3 });
  else if (T < 20.0) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, 0.5], armL: [-8, -8], armR: [95, 60], tilt: -3 });
  else Object.assign(o, { eyes: 'determined', mouth: 'flat', look: [0.9, 0.4], armL: [-8, -8], armR: [8, 8], sweat: 1 });
  HA(T, x, GY + up - (walking ? o.bob * 0.4 : 0), o);
  camEnd(); vignette(0.6);
  exclaim(HX, 740, T, 14.5, 15.5, 1.0, '!'); exclaim(170, 740, T, 17.8, 19.2, 1.0, '!!');
  inset(790, 700, 470, 420, T, 20.0, 22.3, (w2, h2) => bridgeDia(w2, h2, T, seg(T, 20.1, 22.0), 'probe'), '#EAF5FD');
});
// ── D (22.4–31.0): 막대로 찔러 확인 · 쇼핑백 표식 ──
defScene('D', 22.4, 31.0, (T, t) => {
  const cw = cam(T); stg(T, cw, 0.08); trailW(T, cw, HX);
  xCrev(CXW - cw, crevO(T));
  const pk = eoBack(seg(T, 27.5, 27.9));
  xFlagPole(325, GY + 2, T, 0.95 * pk, 1, 'bag');
  // 막대로 찌름 (25.0 푹)
  const prb = T >= 24.6 && T < 29.4 ? 0.5 * Math.sin(clamp((T - 24.8) / 2.0) * Math.PI * 3) : 0;
  const hasPole = T >= 23.0;
  const ang = Math.PI * 0.72 + (T >= 24.6 && T < 27.2 ? 0.0 : 0) + prb * 0.18;
  let o = { eyes: 'normal', mouth: 'flat', open: 0.8, antStiff: 1, look: [0.9, 0.3], armL: [-8, -8], armR: [8, 8] };
  if (T >= 22.8 && T < 24.6) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [lerp(10, 90, eio(seg(T, 23.0, 23.5))), 100] });
  if (T >= 24.6 && T < 27.4) Object.assign(o, { eyes: 'determined', mouth: 'smirk', look: [0.9, 0.6], armR: [70, 90] });
  if (T >= 27.4 && T < 29.6) Object.assign(o, { eyes: 'determined', mouth: 'smirk', look: [0.9, 0.2], armR: [70 + prb * 10, 90] });
  if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.4, armR: [100, 60], look: [1, -0.1] });
  if (hasPole) o.holdR = holdPole(300, T < 29.6 ? ang : Math.PI * 0.2, 80);
  if (T >= 25.0 && T < 26.2) { const k = seg(T, 25.0, 26.2); ctx.save(); ctx.globalAlpha = 1 - k; ell(500, GY + 18, 34 + k * 40, 12 + k * 10); ctx.fillStyle = '#031630'; ctx.fill(); ctx.restore(); }
  HA(T, 170, GY, o);
  camEnd(); vignette(0.6);
  exclaim(170, 740, T, 22.8, 23.8, 0.9, '!'); exclaim(170, 740, T, 25.0, 25.9, 0.9, '!');
  if (T >= 27.5 && T < 28.3) sparkleBurst(325, GY - 200, T, 27.5, 6); if (T >= 29.65 && T < 30.8) sparkleBurst(170, GY - 330, T, 29.65, 10);
});
// ── E (31.0–40.0): 멀리 돌아가서 좁은 곳으로 ──
defScene('E', 31.0, 40.0, (T, t) => {
  const cw = cam(T); stg(T, cw, 0.08); trailW(T, cw, HX);
  xCrev(CXW - cw, crevO(T));
  xFlagPole(325, GY + 2, T, 0.95, 1, 'bag');
  const u = eio(seg(T, 31.4, 38.4)), x = lerp(170, 410, u), y = lerp(GY, 1190, u), s = depthS(y);
  const wk = T >= 31.4 && T < 38.6 ? walkP(T, 3.2, 14, 12) : {};
  const tap = Math.sin(T * 5.2) * 0.12;
  let o = Object.assign({ eyes: 'determined', mouth: 'smirk', open: 0.8, antStiff: 1, look: [0.9, 0.5], armR: [70, 90], holdR: holdPole(290, Math.PI * 0.72 + tap, 80) }, wk);
  if (T >= 38.6) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, 0.3] });
  HA(T, x, y - (wk.bob || 0) * 0.3 * s, o, s);
  camEnd(); vignette(0.6);
  inset(790, 740, 470, 420, T, 33.8, 36.3, (w2, h2) => ropeDia(w2, h2, T, seg(T, 34.0, 36.0)), '#EAF5FD');
});
// ── F (40.0–50.5): 건넌다 → 한숨 → 또 푹! ──
defScene('F', 40.0, 50.5, (T, t) => {
  const cw = cam(T); stg(T, cw, 0.08);
  xCrev(CXW - cw, crevO(T));
  // 두 번째 구멍 (발밑)
  const hk2 = eio(seg(T, 47.3, 48.2));
  const jmp = seg(T, 40.2, 41.6), x0 = 410, x1 = 640;
  const x = T < 40.2 ? x0 : (T < 41.6 ? lerp(x0, x1, eio(jmp)) : x1 + (T > 43 ? 0 : 0));
  const up = T >= 40.2 && T < 41.6 ? -Math.sin(jmp * Math.PI) * 70 : 0;
  const y = 1190 + 55 * eio(seg(T, 41.8, 43.0)), s = depthS(y);
  holeAt(x1 + 24, y + 4, hk2);
  xCrumble(x1 + 24, y, T, 47.3, 16, 7, 150);
  // 펭귄 구경
  const pa = eio(seg(T, 44.0, 44.8)); if (pa > 0) { pengWatch(890, 1215, 0.5 * pa, T, { flip: -1 }); pengWatch(990, 1260, 0.42 * pa, T, { flip: -1 }); }
  let o = { eyes: 'happy', mouth: 'smile', open: 0.8, antStiff: 1, look: [0.9, 0] };
  const sip = T >= 42.9 && T < 44.7;
  if (T < 40.2) Object.assign(o, { eyes: 'wide', mouth: 'o', look: [1, 0.3], armR: [70, 90], holdR: holdPole(290, Math.PI * 0.72, 80) });
  else if (T < 41.6) Object.assign(o, { eyes: 'determined', mouth: 'big', armL: [-110, 100], armR: [110, 100] });
  else if (T < 42.8) Object.assign(o, { eyes: 'happy', mouth: 'big', cheeks: 0.3, armL: [-60, 90], armR: [60, 90] });
  else if (sip) Object.assign(o, { eyes: 'closed', mouth: 'sip', cheeks: 0.3, steam: 1, cup: 'hand', cupAng: -10, armR: [lerp(10, 120, eio(seg(T, 42.9, 43.4))), 150] });
  else if (T < 47.4) Object.assign(o, { eyes: 'normal', mouth: 'flat', look: [0.6, 0.8], tilt: -3 });
  else Object.assign(o, { eyes: 'wide', mouth: 'o', look: [0.4, 0.8], armL: [-100, 100], armR: [100, 100], tilt: Math.sin(T * 12) * 4, shiver: 0.4, lean: -8 });
  const sink = eio(seg(T, 47.5, 48.1)) * 70;
  ctx.save(); if (T >= 47.4) { ctx.beginPath(); ctx.rect(-W, -H, 3 * W, H + y + 18); ctx.clip(); }
  HA(T, x, y + up + sink, o, s);
  ctx.restore();
  camEnd(); vignette(0.6);
  exclaim(x, 700, T, 44.8, 46.2, 0.9, '?'); exclaim(x, 700, T, 47.5, 48.9, 1.0, '!!');
});
// ── J (50.5–55.5): 스킬 카드 ──
defScene('J', 50.5, 55.5, (T, t) => {
  const cw = cam(14.4); stg(T, cw, 0.08);
  xCrev(CXW - cw, crevO(T)); xFlagPole(325, GY + 2, T, 0.95, 1, 'bag');
  HA(T, 170, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1 });
  camEnd(); dim(0.4, '10,20,40'); drawSkillCard(t);
}, true);
// ── K (55.5–60): 보고 ──
defScene('K', 55.5, 60, (T, t) => {
  stageA('plain', T, 740, { sunX: 260, sunY: 760, sunR: 1.2, wind: 0.1 });
  xFlagPole(820, GY - 6, T, 1, 1, 'bag');
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HA(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.3], antStiff: 1 });
  camEnd(); vignette(0.85);
  drawNext(t, 3.3);
});
