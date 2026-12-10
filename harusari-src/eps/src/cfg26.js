const EP = {
  n: 2, tot: 26, season: 3, era: '북극', env: { text: '-20°C', sun: true }, badgeT: 0.35, gaugeT0: 4.6, itemsT0: 4.9, hudEnd: 50.3,
  accent: '#2B8FD8', accentSub: '#DDF1FF', chipBg: '#E4F3FF',
  bliz: [[0, 0], [60, 0]], wind: [[0, .1], [60, .1]],
  dusk: [[0, 0], [60, 0]], night: [[0, 0], [60, 0]],
  temp: [[0, 36.5], [60, 36.4]],
  use: [{ i: 2, t0: 15.0, chk: 24.0, fail: true }, { i: 6, t0: 25.4, chk: 30.4 }],
  card: { sub: 'DAY 2 · 눈이 눈을 멀게 한다', items: [
    ['1', '눈과 얼음은 빛을 [[반사해요]]', '흐린 날에도 자외선이 눈을 다치게 해요'],
    ['2', '[[선글라스]]로 빛을 줄여요', '없으면 가는 틈을 낸 가리개를 써요'],
    ['3', '[[눈이 아프면]] 바로 가려요', '참고 걷다 보면 설맹이 올 수 있어요']] },
  next: { label: 'NEXT · 북극 DAY 3', title: '얼음 위를 걷는 법?', size: 56, sub: '구독하고 내일의 생존 보고 받기', y: 1640 },
};
