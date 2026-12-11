'use strict';
// ───────── 사막 DAY 6 (통산 45일째) · 먼지구름의 정체 ─────────
const CARDV = ['하나, 먼지구름은 먼저 멀리서 살펴요', '둘, 야생 동물과는 거리를 둬요', '셋, 무리가 오면 옆으로 비켜서요'];
SUBS = [
  { t0: 0.45, t1: 2.3, txt: '[[먼지구름]]!', size: 92, v: 'HS' }, { t0: 2.6, t1: 5.2, txt: '[[폭풍]]인가…?!', size: 90, v: 'HS' },
  { t0: 5.9, t1: 7.9, txt: '[[도망]]가야 하나?!', size: 78, v: 'HS' }, { t0: 8.3, t1: 10.6, txt: '먼지구름은 먼저\n[[멀리서]] 살펴요', size: 54, v: 'N' },
  { t0: 11.0, t1: 12.9, txt: '일단 [[선크림]]부터…', size: 66, v: 'HC' },
  { t0: 13.4, t1: 15.2, txt: '[[벽]]이 아닌데?', size: 78, v: 'H' }, { t0: 15.6, t1: 17.4, txt: '뭔가 [[달려와]]!', size: 82, v: 'HS' },
  { t0: 17.8, t1: 19.6, txt: '[[낙타]]다!', size: 104, v: 'HS' }, { t0: 20.0, t1: 22.3, txt: '야생 동물과는\n[[거리]]를 둬요', size: 56, v: 'N' },
  { t0: 22.8, t1: 24.6, txt: '이쪽으로 [[온다]]!', size: 80, v: 'HS' }, { t0: 25.0, t1: 27.0, txt: '[[달리지]] 말고…', size: 80, v: 'H' },
  { t0: 27.4, t1: 29.4, txt: '[[살금살금]]…', size: 90, v: 'HC' }, { t0: 29.6, t1: 31.0, txt: '[[휴]], 다행이다!', size: 70, v: 'HS' },
  { t0: 31.4, t1: 33.4, txt: '다 [[지나간다]]…', size: 76, v: 'H' }, { t0: 33.8, t1: 36.2, txt: '무리가 오면\n[[옆으로]] 비켜서요', size: 54, v: 'N' },
  { t0: 36.6, t1: 39.0, txt: '[[발자국]] 따라가 볼까?', size: 66, v: 'H' },
  { t0: 40.4, t1: 42.4, txt: '[[어디]]로 가는 걸까?', size: 70, v: 'H' }, { t0: 42.8, t1: 44.4, txt: '[[그늘]]이면 좋겠다…', size: 68, v: 'HC' },
  { t0: 44.8, t1: 47.0, txt: '동물이 다니는 길은\n[[물]]로 이어지기도 해요', size: 50, v: 'N' }, { t0: 47.4, t1: 50.3, txt: '…[[어]]? [[바위 그늘]]!', size: 70, v: 'HS' },
  { t0: 55.75, t1: 58.1, txt: '금일 생존 보고 완료.\n퇴근은… [[내일.]]', size: 80 },
];
SFX = [
  { t0: 0.8, t1: 2.2, txt: '우우웅', x: 760, y: 700, size: 88, fill: '#DDEBFF', rot: -0.05 },
  { t0: 6.0, t1: 7.4, txt: '헉', x: 640, y: 780, size: 100, fill: '#FFFFFF', rot: 0.05, shake: 6 },
  { t0: 11.3, t1: 12.6, txt: '쭈욱', x: 700, y: 1060, size: 84, fill: '#FFF08A', rot: -0.05, shake: 4 },
  { t0: 17.9, t1: 19.3, txt: '쿵쿵쿵', x: 740, y: 1060, size: 92, fill: '#FFE3A0', rot: -0.05, shake: 8 },
  { t0: 22.9, t1: 24.4, txt: '다다다', x: 640, y: 1160, size: 86, fill: '#FFE3A0', rot: 0.05, shake: 7 },
  { t0: 27.5, t1: 28.9, txt: '살금', x: 420, y: 1300, size: 84, fill: '#FFFFFF', rot: -0.05 },
  { t0: 31.6, t1: 32.8, txt: '휙', x: 560, y: 1000, size: 100, fill: '#FFFFFF', rot: 0.05, shake: 5 },
  { t0: 47.6, t1: 48.8, txt: '반짝', x: 800, y: 900, size: 96, fill: '#FFF08A', rot: 0.05, shake: 5 },
];
const HX = 420, GY = 1400, CAM0 = 520;
function stg(T, o = {}, cx = CAM0) { stageD('day', T, cx, Object.assign({ sunX: 300, sunY: 560, sunR: 1.1, dusk: 0, heat: 0.9 }, o)); }
const HNd = (T, x, f, o, s = 1.1) => HD(T, x, f, o, s);
function kfi(K, T) { if (T <= K[0][0]) return K[0][1]; for (let i = 0; i < K.length - 1; i++) if (T <= K[i + 1][0]) return lerp(K[i][1], K[i + 1][1], (T - K[i][0]) / (K[i + 1][0] - K[i][0])); return K[K.length - 1][1]; }
const KX = [[17.0, 800], [22.4, 700], [26.0, 640], [29.6, 480], [31.6, 40], [34.2, -560]];
const KS = [[17.0, 0.40], [22.4, 0.55], [26.0, 0.72], [29.6, 0.92], [34.2, 1.0]];
function herd(T) {
  if (T < 17.0 || T > 35) return; const s = kfi(KS, T), xl = kfi(KX, T), base = lerp(1190, 1345, clamp((s - 0.4) / 0.55));
  dDustCloud(xl + 800 * s, base + 6, 1.1 * s + 0.35, T, clamp((T - 17) / 1.2) * (1 - seg(T, 33, 35)));
  for (const i of [2, 0, 3, 1]) dCamel(xl + i * 310 * s, base + (i % 2) * 20 * s, s * (1 - 0.02 * i), T, { flip: -1, walk: true, spd: 9, ph: i * 1.3, head: 0.62 });
}
const scroll = T => 120 * clamp(T - 40, 0, 7);
function prints(T) { if (T < 33.5) return; const a = clamp((T - 33.5) / 1.2), sc = scroll(T); for (let i = 0; i < 14; i++) dPawPrints([[300 + i * 230 - sc, 1330 + (i % 2) * 18]], T, a); }
const cloudK = T => 1 - seg(T, 17.4, 20.0);
function cloud(T) { if (T > 20.2) return; dDustCloud(lerp(900, 760, seg(T, 0, 17)), DHZ + 4, lerp(1.45, 2.5, seg(T, 0, 17)), T, cloudK(T)); }
// ── A (0–5.4): 지평선의 먼지구름 ──
defScene('A', 0, 5.4, (T, t) => {
  stg(T); cloud(T);
  HNd(T, HX, GY, { eyes: T < 1.0 ? 'tired' : 'wide', mouth: T < 1.0 ? 'flat' : 'o', open: 0.8, antStiff: 1, look: [1, -0.2], tilt: -3, armL: [-8, -8], armR: [8, 8] });
  camEnd(); vignette(0.45); exclaim(HX, 740, T, 0.9, 2.3, 0.9, '!'); exclaim(HX, 740, T, 3.0, 4.6, 0.9, '?');
});
// ── B (5.4–13.0): 도망? · 멀리서 살펴요 · 선크림 ──
defScene('B', 5.4, 13.0, (T, t) => {
  stg(T); cloud(T); const jump = T >= 5.9 && T < 7.9 ? Math.abs(Math.sin((T - 5.9) * 7)) * 22 : 0, use = T >= 11.0;
  let o = { eyes: 'wide', mouth: 'big', open: 0.8, antStiff: 1, look: [1, -0.2], armL: [-120, 40], armR: [120, 40] };
  if (T >= 8.3) Object.assign(o, { eyes: 'normal', mouth: 'flat', armL: [-8, -8], armR: [8, 8], look: [1, -0.1] });
  if (use) Object.assign(o, { eyes: 'tired', mouth: 'flat', armR: [100, 100], holdR: sunscreenHold, look: [0.5, 0] });
  HNd(T, HX, GY - jump, o); camEnd(); vignette(0.45);
  inset(790, 640, 420, 330, T, 8.3, 10.6, (w2, h2) => cloudDia(w2, h2, T, seg(T, 8.4, 10.3)), '#FFF4DC');
  exclaim(HX, 740, T, 5.9, 7.2, 1.0, '!!'); if (use && T < 12.9) sparkleBurst(HX + 170, 990, T, 11.2, 6);
});
// ── C (13.0–22.4): 벽이 아니다 · 낙타 등장 · 거리 ──
defScene('C', 13.0, 22.4, (T, t) => {
  stg(T); cloud(T); herd(T); const spot = T >= 17.8;
  let o = { eyes: 'squint', mouth: 'flat', open: 0.8, antStiff: 1, look: [1, -0.2], armL: [-8, -8], armR: [-8, -150], tilt: -2 };
  if (T >= 15.6) Object.assign(o, { eyes: 'wide', mouth: 'o' });
  if (spot) Object.assign(o, { eyes: 'sparkle', mouth: 'big', armR: [8, 8], look: [1, 0], tilt: 0 });
  if (T >= 20.0) Object.assign(o, { eyes: 'normal', mouth: 'smile', armR: [8, 8] });
  HNd(T, HX, GY, o); camEnd(); vignette(0.45);
  inset(790, 700, 420, 260, T, 20.0, 22.3, (w2, h2) => farDia(w2, h2, T, seg(T, 20.1, 22.0)), '#FFF4DC');
  exclaim(HX, 740, T, 13.5, 14.8, 0.9, '?'); exclaim(HX, 740, T, 17.9, 19.2, 1.0, '!');
});
// ── D (22.4–31.0): 무리가 다가온다 · 옆으로 비켜서기 ──
function stepAside(T) { return eio(seg(T, 25.4, 28.4)) * (1 - eio(seg(T, 36.0, 38.4))); }
defScene('D', 22.4, 31.0, (T, t) => {
  stg(T); herd(T); const u = stepAside(T), moving = T >= 25.4 && T < 28.6;
  let o = { eyes: 'wide', mouth: 'o', open: 0.8, antStiff: 1, look: [1, 0], armL: [-120, 40], armR: [120, 40] };
  if (T >= 25.0) Object.assign(o, { eyes: 'determined', mouth: 'flat', armL: [-8, -8], armR: [8, 8], look: [1, 0.1] });
  if (T >= 27.4) Object.assign(o, { eyes: 'closed', mouth: 'wobble', tilt: -3 });
  if (moving) Object.assign(o, walkP(T, 3.6, 14, 10));
  if (T >= 29.6) Object.assign(o, { eyes: 'happy', mouth: 'smile', tilt: 0, armL: [-8, -8], armR: [8, 8] });
  HNd(T, lerp(HX, 330, u), lerp(GY, 1600, u), o, lerp(1.1, 1.25, u)); camEnd(); vignette(0.45);
  exclaim(HX, 740, T, 22.9, 24.3, 1.0, '!!'); if (T >= 29.7 && T < 30.9) exclaim(330, 880, T, 29.7, 30.9, 0.9, '…');
});
// ── E (31.0–40.0): 지나간 무리 · 비켜서기 · 발자국 ──
defScene('E', 31.0, 40.0, (T, t) => {
  stg(T); herd(T); prints(T); const u = stepAside(T), moving = T >= 36.0 && T < 38.6;
  let o = { eyes: T < 33.8 ? 'sparkle' : 'normal', mouth: T < 33.8 ? 'smile' : 'smile', open: 0.8, antStiff: 1, look: [-1, -0.1], armL: [-8, -8], armR: [8, 8] };
  if (T >= 36.2) Object.assign(o, { eyes: 'happy', look: [0.2, 0.5], tilt: 3 });
  if (moving) Object.assign(o, walkP(T, 3.6, 14, 10), { look: [1, 0.2] });
  HNd(T, lerp(HX, 330, u), lerp(GY, 1600, u), o, lerp(1.1, 1.25, u)); camEnd(); vignette(0.4);
  inset(800, 700, 420, 300, T, 33.8, 36.3, (w2, h2) => sideDia(w2, h2, T, seg(T, 33.9, 36.1)), '#FFF4DC');
});
// ── F (40.0–50.5): 발자국을 따라 · 바위 그늘 ──
defScene('F', 40.0, 50.5, (T, t) => {
  const cx = CAM0 + scroll(T); stg(T, {}, cx); prints(T); const walking = T < 47.0, sc = scroll(T);
  dOverhang(1820 - sc, 1340, 1.0, {});
  let o = { eyes: T >= 47.4 ? 'sparkle' : (T >= 42.8 ? 'tired' : 'normal'), mouth: T >= 47.4 ? 'big' : (T >= 42.8 ? 'wobble' : 'smile'), open: 0.8, antStiff: T >= 42.8 && T < 47.4 ? 0.3 : 1, look: [1, 0.2], armL: [-8, -8], armR: [8, 8], sweat: T >= 42.8 && T < 47.4 ? 1 : 0 };
  if (walking) Object.assign(o, walkP(T, 3.8, 14, 10)); if (T >= 47.4) Object.assign(o, { look: [1, -0.1] });
  HNd(T, HX, GY - (walking ? walkP(T, 3.8, 14, 10).bob * 0.4 : 0), o); camEnd(); vignette(0.45); exclaim(HX, 740, T, 47.5, 48.9, 1.0, '!');
});
defScene('J', 50.5, 55.5, (T, t) => {
  stg(T); dOverhang(980, 1340, 1.0, {}); HNd(T, HX, GY, { eyes: 'normal', mouth: 'smile', open: 0.8, antStiff: 1, look: [1, 0], armL: [-8, -8], armR: [8, 8] });
  camEnd(); dim(0.4, '10,12,40'); drawSkillCard(t);
}, true);
defScene('K', 55.5, 60, (T, t) => {
  stageD('day', T, 740, { sunX: 300, sunY: 500, sunR: 1.1, heat: 0.8 }); dOverhang(1030, 1330, 0.9, {});
  const salute = T > 55.85 && T < 57.6, sA = eio(seg(T, 55.85, 56.35)) * (1 - eio(seg(T, 57.3, 57.7)));
  HD(T, 540, GY, { eyes: 'determined', mouth: 'smirk', open: 0.8, armR: salute ? [lerp(10, 120, sA), lerp(20, 165, sA)] : [10, 20], armL: [-8, -8], look: [0.9, 0.1], antStiff: 1 }, 1.1);
  camEnd(); vignette(0.85); drawNext(t, 3.3);
});
