'use strict';
// ───────── 쥬라기 DAY 1 (통산 13일째) · 쥬라기에 떨어진 날 ─────────
const BANK = 1330;
function HR(T, x, feet, o, s = 1.1) { groundShadow(x, feet + 6, 105 * s / 1.1, 0.28); jh(x, feet, s, Object.assign({ t: T }, o)); }
function rings(T, cx, cy, ts, maxR = 360, dur = 1.7) {
  ctx.save(); ctx.lineWidth = 6;
  for (const t0 of ts) { const u = (T - t0) / dur; if (u < 0 || u > 1) continue; const r = maxR * eo3(u); ctx.strokeStyle = `rgba(255,255,255,${0.85 * (1 - u)})`; ell(cx, cy, r, r * 0.2); ctx.stroke(); ctx.strokeStyle = `rgba(40,110,120,${0.4 * (1 - u)})`; ctx.lineWidth = 3; ell(cx, cy + 5, r * 0.96, r * 0.2); ctx.stroke(); ctx.lineWidth = 6; }
  ctx.restore();
}
// ── 엘리베이터 안 (시즌 1 끝 장면에서 이어짐) ──
function elevRoom(T, t) {
  const OX = 190, OY = 330, OW = 700, OH = 1010;
  const wg = ctx.createLinearGradient(0, 0, W, 0); wg.addColorStop(0, '#7D8795'); wg.addColorStop(0.5, '#B3BCC8'); wg.addColorStop(1, '#7D8795'); ctx.fillStyle = wg; ctx.fillRect(-W, -H, 3 * W, 3 * H);
  ctx.fillStyle = 'rgba(255,255,255,.18)'; for (const x of [90, 990]) ctx.fillRect(x - 6, -H, 12, 3 * H); ctx.fillStyle = 'rgba(40,50,70,.14)'; ctx.fillRect(-W, -H, W + 150, 3 * H); ctx.fillRect(930, -H, W, 3 * H);
  const lg = ctx.createRadialGradient(540, 40, 20, 540, 40, 620); lg.addColorStop(0, 'rgba(255,248,214,.75)'); lg.addColorStop(1, 'rgba(255,248,214,0)'); ctx.fillStyle = lg; ctx.fillRect(0, 0, W, 800);
  rrect(340, 150, 400, 96, 18); fs('#17151A', 7); ctx.save(); ctx.shadowColor = '#FF8A2B'; ctx.shadowBlur = 26; txt('쥬라기', 540, 200, 56, '#FF9A3D', { stroke: null }); ctx.shadowBlur = 0; ctx.restore();
  ctx.fillStyle = '#2A2830'; ctx.fillRect(OX, OY, OW, OH);
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip(); ctx.translate(540, 905); ctx.scale(0.74, 0.74); ctx.translate(-540, -860); jStage('fern', T, 300); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip(); ptero(lerp(860, 330, clamp(t / 3.2)), 560 + Math.sin(T * 2) * 14, 0.9, T); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.rect(OX, OY, OW, OH); ctx.clip();
  const pan = x0 => { rrect(x0, OY, OW / 2, OH, 0); const g = ctx.createLinearGradient(x0, 0, x0 + OW / 2, 0); g.addColorStop(0, '#CBD4DE'); g.addColorStop(0.5, '#E6EBF1'); g.addColorStop(1, '#BFC9D5'); fs(g, 7); };
  pan(OX - OW / 2); pan(OX + OW); ctx.restore();
  ctx.strokeStyle = '#2B2118'; ctx.lineWidth = 9; ctx.strokeRect(OX, OY, OW, OH);
  rrect(-10, 1010, 160, 20, 10); fs('#D5DAE2', 5); rrect(930, 1010, 160, 20, 10); fs('#D5DAE2', 5);
  const fg = ctx.createLinearGradient(0, 1340, 0, H); fg.addColorStop(0, '#9AA4B2'); fg.addColorStop(1, '#5B6371'); ctx.fillStyle = fg; ctx.fillRect(-W, 1340, 3 * W, H);
  ctx.fillStyle = 'rgba(255,255,255,.25)'; ctx.fillRect(-W, 1340, 3 * W, 10);
}

// ── A (0–3.6): 문이 열린 엘리베이터 → 쥬라기 ──
defScene('A', 0, 3.6, (T, t) => {
  const z = 1 + 2.4 * ei3(seg(t, 1.9, 3.35)), sh = shakeXY(T, 6 + 5 * Math.sin(T * 31));
  camBegin(z, 540, 835, 540, 835, 0, sh); elevRoom(T, t);
  const look = t > 0.9;
  HR(T, 540, 1370, { eyes: look ? 'wide' : 'tired', mouth: look ? 'o' : 'flat', open: 0.8, vest: 0, sweat: 1, antStiff: look ? 1 : 0, shiver: 0.7, look: [0, -0.2], armL: [-8, -8], armR: [8, 8] }, 1.2);
  camEnd();
  if (t > 3.0) { ctx.save(); ctx.globalAlpha = seg(t, 3.0, 3.58); jStage('fern', T, 300); jFore('fern', T, 300); ctx.restore(); }
  vignette(0.7);
  exclaim(540, 700, T, 1.0, 2.2, 1.0, '!?');
});
SUBS = [
  { t0: 0.45, t1: 2.2, txt: '이게 뭐야… [[쥬라기]]?!', size: 92 }, { t0: 2.35, t1: 3.55, txt: '[[공룡]]은… 없겠지?', size: 88 },
  { t0: 3.85, t1: 5.75, txt: '약 [[1억 5천만]] 년 전', size: 86 }, { t0: 5.95, t1: 8.45, txt: '소지품은 [[일곱]] 개, 일단 [[물]]부터!', size: 64 }, { t0: 8.65, t1: 10.85, txt: '어디서 [[물소리]]가 나는데?', size: 72 },
  { t0: 11.3, t1: 13.1, txt: '저쪽이다! [[물]]이다!', size: 88 }, { t0: 16.0, t1: 17.6, txt: '방금 [[땅]]이 울렸죠?', size: 80 }, { t0: 18.05, t1: 19.85, txt: '[[발자국]]이 나보다 커?!', size: 78 },
  { t0: 20.35, t1: 22.3, txt: '그래도 [[물]]은 마셔야지!', size: 78 }, { t0: 23.4, t1: 25.1, txt: '아, [[시원하다]]!', size: 96 }, { t0: 25.65, t1: 27.75, txt: '어? 물이 [[흔들려]]?!', size: 84 },
  { t0: 28.3, t1: 29.9, txt: '[[숨어]], 숨어!', size: 100 }, { t0: 30.4, t1: 32.9, txt: '일단 [[멀리서]] 지켜보자…', size: 74 }, { t0: 33.5, t1: 36.7, txt: '물가엔 [[모두가]] 몰려오니까…', size: 70 },
  { t0: 37.2, t1: 39.1, txt: '[[조용하다]]… 지금이다!', size: 80 }, { t0: 40.6, t1: 43.8, txt: '딱 [[필요한 만큼만]] 뜨고 빠지기!', size: 62 },
  { t0: 44.65, t1: 46.55, txt: '됐다! [[살았다]]!', size: 100 }, { t0: 47.2, t1: 50.15, txt: '목숨보다 [[비싼 물]]이네…', size: 72 },
  { t0: 55.75, t1: 58.0, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.3, t1: 1.3, txt: '쿵… 쿵…', x: 790, y: 700, size: 100, fill: '#FF9A8A', rot: 0.04, shake: 8 },
  { t0: 1.2, t1: 2.1, txt: '두둥!', x: 300, y: 560, size: 96, fill: '#FFD23F', rot: -0.06, shake: 5 },
  { t0: 8.9, t1: 10.4, txt: '졸졸…', x: 850, y: 790, size: 76, fill: '#BFEFFF', rot: 0.05 },
  { t0: 4.3, t1: 5.2, txt: '두리번', x: 300, y: 830, size: 66, fill: '#fff', rot: -0.05 },
  { t0: 15.55, t1: 16.5, txt: '쿵!', x: 820, y: 700, size: 150, fill: '#FF9A8A', rot: 0.05, shake: 10 },
  { t0: 17.95, t1: 18.9, txt: '쿵!!', x: 270, y: 760, size: 130, fill: '#FF9A8A', rot: -0.05, shake: 10 },
  { t0: 21.9, t1: 22.7, txt: '찰랑', x: 700, y: 1180, size: 72, fill: '#BFEFFF', rot: 0.05 },
  { t0: 23.5, t1: 24.5, txt: '꿀꺽꿀꺽', x: 760, y: 900, size: 70, fill: '#fff', rot: 0.04 },
  { t0: 25.7, t1: 26.6, txt: '쿵…', x: 830, y: 760, size: 120, fill: '#FF9A8A', rot: 0.04, shake: 8 },
  { t0: 26.65, t1: 27.6, txt: '쿵…!', x: 250, y: 800, size: 130, fill: '#FF9A8A', rot: -0.05, shake: 10 },
  { t0: 28.25, t1: 29.0, txt: '후다닥', x: 780, y: 1180, size: 74, fill: '#fff', rot: 0.05 },
  { t0: 34.2, t1: 35.2, txt: '푸드덕', x: 800, y: 740, size: 72, fill: '#fff', rot: -0.04 },
  { t0: 41.6, t1: 42.6, txt: '졸졸…', x: 760, y: 1250, size: 66, fill: '#BFEFFF', rot: 0.05 },
  { t0: 44.7, t1: 45.6, txt: '꿀꺽!', x: 790, y: 880, size: 100, fill: '#FFE08A', rot: 0.05, shake: 5 },
  { t0: 58.55, t1: 59.5, txt: '쿠우웅…', x: 790, y: 560, size: 110, fill: '#FF9A8A', rot: 0.04, shake: 8 },
];

// ── B (3.6–11): 고사리 숲에서 소지품 점검 · 물소리 ──
defScene('B', 3.6, 11, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('fern', T, 300);
  archaeo(lerp(1250, -250, seg(t, 1.2, 5.6)), 560 + Math.sin(T * 3) * 10, 0.7, T);
  const ear = T > 8.65, count = t > 2.3 && !ear;
  HR(T, 430, 1440, { eyes: t < 1.9 ? 'wide' : 'normal', mouth: t < 1.9 ? 'o' : (ear ? 'flat' : 'smile'), open: 0.6, cup: 'none', antWave: 0.3,
    armL: count ? [-30 + Math.sin(T * 6) * 8, -110] : [-8, -8], armR: ear ? [120, 168] : (count ? [30 - Math.sin(T * 6) * 8, 110] : [8, 8]), look: ear ? [0.9, -0.1] : [0, 0.2], tilt: ear ? 6 : 0 });
  jFore('fern', T, 300); camEnd(); vignette();
  timeCard('약 1억 5천만 년 전', T, 3.9, 6.0, 700);
  pin('물소리', '졸졸졸… 어디지?', 760, 610, 880, 800, T, 9.1, 10.95);
});

// ── C (11–19.9): 소철 숲을 달린다 → 쿵! → 거대한 발자국 ──
defScene('C', 11, 19.9, (T, t) => {
  const walk = T < 15.55, camX = 300 + Math.min(T - 11, 4.55) * 150, w = walkP(T, 7.5, 24, 18);
  const sh = T > 15.55 && T < 16.6 ? shakeXY(T, 14 * (1 - seg(T, 15.55, 16.6))) : shakeXY(T, T > 17.9 && T < 18.5 ? 10 * (1 - seg(T, 17.9, 18.5)) : 0.05);
  camBegin(1.0, 540, 1100, 540, 1100, 0, sh); jStage('cycad', T, camX);
  const pk = eoBack(seg(T, 17.9, 18.4));
  if (pk > 0) { print3(640, 1640, 3.1 * pk, 0, { sq: 0.62, water: seg(T, 18.5, 19.8) * 0.5 }); stompRings(640, 1640, T, 17.95, 3, 520); dustPuff(640, 1540, T, 17.95, 8, 5, 1.6); }
  const st = !walk, cr = T > 17.0;
  if (walk) HR(T, 400, 1400 - w.bob * 0.4, Object.assign({ eyes: 'normal', mouth: 'smile', antWave: 0.4, look: [0.9, 0] }, w, { cup: 'none' }));
  else jch(400, 1400, 1.1, cr ? 0.9 : 1, { t: T, eyes: 'wide', mouth: T > 17.9 ? 'o' : 'frown', open: 0.8, antStiff: 1, sweat: 1, shiver: 0.8, look: T > 17.9 ? [0, 0.8] : [0.8, -0.3], armL: [-20, -60], armR: [20, 60] });
  jFore('cycad', T, camX); camEnd(); vignette();
  leavesFall(T, 15.55, 17.6, 28, 6);
  exclaim(400, 760, T, 15.8, 17.0, 0.9, '!'); exclaim(400, 760, T, 18.1, 19.7, 1.0, '!?');
  pin('발자국', '내 키보다 큰 크기', 800, 1130, 700, 1480, T, 18.5, 19.85);
});

// ── D (19.9–28.2): 실패 — 연못으로 달려가 물을 마시다가 물이 흔들린다 ──
defScene('D', 19.9, 28.2, (T, t) => {
  const run = seg(T, 20.1, 21.7), x = lerp(-150, 380, eo3(run)), running = run > 0 && run < 1, w = walkP(T, 11, 30, 26);
  const scoop = T >= 21.9 && T < 23.3, drink = T >= 23.3 && T < 25.65, scared = T >= 25.65;
  const shk = scared ? 9 * (0.5 + 0.5 * Math.sin(T * 40)) * (T < 27.9 ? 1 : 0) : 0;
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, scared ? 3.5 + shk * 0.2 : 0.05)); jStage('pond', T, 300, { bankY: BANK });
  rings(T, 760, 1020, [25.7, 26.55, 27.4], 380, 1.6);
  if (scared) for (let i = 0; i < 3; i++) { const u = T - 25.7 - i * 0.12; if (u > 0 && u < 2.4) archaeo(900 - i * 40 + u * 120 * (i - 1), 990 - u * 500, 0.62, T); }
  splash(580, 1330, T, 22.0, 14, 6, 150);
  const sy = scoop ? 0.8 : 1;
  const o = { eyes: scared ? 'wide' : (drink ? 'closed' : 'sparkle'), mouth: scared ? 'o' : (drink ? 'gulp' : 'big'), open: 0.8, cup: 'hand', cupAng: drink ? 150 : 0, antWave: 0.5, sweat: scared ? 1 : 0, antStiff: scared ? 1 : 0, shiver: scared ? 0.9 : 0,
    armR: drink ? [150, 176] : (scoop ? [60, 20] : [10, 20]), armL: scoop ? [-30, -70] : [-8, -8], tilt: drink ? -10 : 0, look: scared ? [0.9, -0.3] : [0.6, 0.2] };
  if (running) HR(T, x, 1440 - w.bob * 0.5, Object.assign(o, w, { armR: [w.armR[0], w.armR[1]], armL: w.armL, cup: 'none' }));
  else { groundShadow(x, 1446, 105, 0.28); jch(x, 1440, 1.1, sy, Object.assign({ t: T }, o)); }
  jFore('pond', T, 300); camEnd(); vignette();
  if (scared) { exclaim(380, 760, T, 25.9, 27.6, 1.0, '!'); if (T > 25.65) { ctx.save(); ctx.globalAlpha = 0.5 * (0.5 + 0.5 * Math.sin(T * 13)); ctx.restore(); } }
});

// ── E (28.2–37.1): 호숫가 속새 덤불에 숨어 멀리서 관찰 ──
defScene('E', 28.2, 37.1, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('pond', T, 700, { bankY: BANK });
  for (const [k, ph, y] of [[0, 0, 1010], [1, 1.3, 1090], [2, 2.6, 1160]]) { const u = (T - 31 - k * 1.1) / 4.2; if (u > 0 && u < 1) { const px = lerp(-140, 1220, u); ptero(px, y + Math.sin(u * 9) * 8, 0.7 + k * 0.12, T, '#4A5A44'); ell(px, y + 38, 60, 8); ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.lineWidth = 4; ctx.stroke(); } }
  for (const [tm, fx] of [[32.6, 240], [35.0, 700]]) { const u = (T - tm) / 0.9; if (u > 0 && u < 1) { const px = fx + u * 160, py = 1020 - Math.sin(u * Math.PI) * 190; fish(px, py, 0.8, -0.5 + u * 1.2, T, {}); splash(fx, 1020, T, tm - 0.05, 8, 3, 100); } }
  const peek = Math.sin(T * 1.7) * 0.9;
  groundShadow(540, 1566, 100, 0.25);
  jch(540, 1560, 1.1, 0.7, { t: T, eyes: 'normal', mouth: T < 30.0 ? 'o' : 'flat', open: 0.5, cup: 'hand', cupAng: 20, look: [peek, -0.1], antWave: 0.2, armL: [-30, -60], armR: [30, 60], sweat: T < 30.4 ? 1 : 0 });
  jHorsetail(60, 1760, 560, 1.9, T, 1, { n: 3 }); jHorsetail(250, 1860, 520, 1.7, T, 2, { n: 3 }); jHorsetail(1040, 1780, 600, 1.9, T, 4, { n: 3 }); jHorsetail(850, 1880, 500, 1.6, T, 5, { n: 3 });
  camEnd(); vignette();
  stepTracker(T, t, ['① 멀리서 보기', '② 소리·흔적', '③ 짧게 뜨기'], [1.4, 99, 99], 650);
  exclaim(540, 880, T, 28.4, 29.5, 0.8, '!');
});

// ── F (37.1–44.5): 조용해진 뒤 필요한 만큼만 뜬다 ──
defScene('F', 37.1, 44.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('pond', T, 300, { bankY: BANK });
  const mv = seg(T, 37.5, 40.3), x = lerp(150, 470, eio(mv)), moving = mv > 0 && mv < 1, w = walkP(T, 6, 16, 14), fill = T >= 40.6 && T < 43.6;
  groundShadow(x, 1446, 105, 0.28);
  const sy = fill ? 0.7 : (moving ? 0.88 : 0.9);
  jch(x, 1440, 1.1, sy, Object.assign({ t: T, eyes: fill ? 'determined' : 'normal', mouth: fill ? 'flat' : 'smirk', cup: 'hand', cupAng: fill ? 80 : 20, antWave: 0.2, look: [0.8, 0.2], armL: [-30, -40], armR: fill ? [70, 10] : [10, 20], tilt: 4 }, moving ? { legL: w.legL, legR: w.legR } : {}));
  if (fill) { ctx.save(); ell(x + 140, 1346, 46, 12); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); rings(T, x + 140, 1346, [40.7, 41.4, 42.1, 42.8], 120, 0.9); for (let i = 0; i < 4; i++) { const u = mod(T * 1.4 + i * 0.27, 1); ell(x + 140 + Math.sin(i * 3) * 18, 1330 - u * 70, 7 - u * 3, 7 - u * 3); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 3; ctx.stroke(); } }
  jFore('pond', T, 300); camEnd(); vignette();
  stepTracker(T, t, ['① 멀리서 보기', '② 소리·흔적', '③ 짧게 뜨기'], [0.0, 0.2, 3.5], 650);
  pin('조용', '새도 동물도 떠났어요', 800, 1000, 700, 1180, T, 37.3, 39.0);
  pin('딱 한 컵', '오래 머물면 위험!', 800, 1020, x + 140, 1330, T, 41.0, 43.7);
});

// ── G (44.5–50.5): 높은 곳으로 물러나 한숨 ──
defScene('G', 44.5, 50.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, 0.05)); jStage('valley', T, 300);
  const dr = T >= 44.7 && T < 46.5;
  HR(T, 440, 1440, { eyes: dr ? 'closed' : (T < 47.2 ? 'sparkle' : 'happy'), mouth: dr ? 'gulp' : 'smile', open: 0.7, cup: 'hand', cupAng: dr ? 150 : 10, armR: dr ? [150, 176] : [10, 20], armL: [-8, -8], tilt: dr ? -10 : 0, antWave: 0.7, cheeks: dr ? 0 : 0.6, sparkle: T > 46.6 ? 1 : 0 });
  jFore('valley', T, 300); camEnd(); vignette();
});

// ── H (50.5–55.5): 오늘의 생존 스킬 ──
defScene('H', 50.5, 55.5, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, [0, 0]); jStage('pond', T, 300, { bankY: BANK }); HR(T, 440, 1440, { eyes: 'happy', mouth: 'smile', cup: 'hand' }); camEnd(); dim(0.42, '10,24,20'); drawSkillCard(t);
}, true);

// ── I (55.5–60): 보고 완료 → 연못에서 긴 목이 솟는다 ──
defScene('I', 55.5, 60, (T, t) => {
  camBegin(1.0, 540, 1100, 540, 1100, 0, shakeXY(T, T > 58.6 ? 2.2 : 0.05)); jStage('pond', T, 300, { bankY: BANK });
  const nk = 0.1 + 0.9 * eio(seg(T, 56.8, 59.9));
  rings(T, 700, 1095, [56.8, 57.9, 59.0], 150, 2.0);
  ctx.save(); ctx.beginPath(); ctx.rect(-W, -H, 3 * W, 1095 + H); ctx.clip(); sauro(850, 1445, 1.0, T, { neck: nk, flip: -1, headTilt: -0.1 }); ctx.restore();
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7))), see = T > 58.9;
  HR(T, 300, 1440, { eyes: see ? 'wide' : (salute ? 'determined' : 'happy'), mouth: see ? 'o' : (salute ? 'smirk' : 'smile'), open: 0.8, cup: 'hand', armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: see ? [0.9, -0.7] : [0, 0.1], sweat: see ? 1 : 0, antStiff: see ? 1 : 0, shiver: see ? 0.6 : 0, antWave: see ? 0 : 0.4 }, 1.2);
  camEnd(); vignette(0.8);
  if (see) exclaim(330, 680, T, 59.1, 60, 1.0, '!!');
  drawNext(t, 3.3);
});
