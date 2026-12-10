import os, sys, json, shutil
EPN = os.environ['EPN']
import voice_ep as v
# usage: pick.py lid "read text" STYLE spd steps "ref" maxdur tries [subtext]
lid, rd, sty, spd, steps, ref, maxdur, tries = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]), int(sys.argv[5]), sys.argv[6], float(sys.argv[7]), int(sys.argv[8])
best = None
for i in range(tries):
    d = v.make(lid, rd, sty, spd, steps); t = v.asr(lid); sc = v.score(t, ref)
    ok = d <= maxdur
    print(f'  try{i} dur={d:.2f} asr="{t}" sc={sc:.2f} {"OK" if ok else "long"}', flush=True)
    key = (ok, sc, -d)
    if best is None or key > best[0]:
        best = (key, d, t, sc); shutil.copy(f'{v.LINES}/{lid}.wav', f'{v.LINES}/{lid}.best.wav')
    if ok and sc >= 0.99: break
shutil.copy(f'{v.LINES}/{lid}.best.wav', f'{v.LINES}/{lid}.wav')
_, d, t, sc = best
# 캐시 갱신 (키는 lines_N.py 의 L 항목 기준)
for L_ in v.L:
    if L_[0] == lid:
        k = f'{lid}|{L_[5]}|{L_[3]}'
        c = v.cache.get(k, {})
        c.update(file=f'{lid}.wav', dur=d, asr=t, score=sc, sid_spd=f'{v.STY[sty]["sid"]}|{spd:.2f}', read=L_[5], sub=L_[4], t0=L_[1], win=L_[2] and (L_[2] - L_[1]))
        v.cache[k] = c; json.dump(v.cache, open(v.CACHE, 'w'), ensure_ascii=False, indent=1); print('saved', k, f'{d:.2f}s score {sc:.2f}')
