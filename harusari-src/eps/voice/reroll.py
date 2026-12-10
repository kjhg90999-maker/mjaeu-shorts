import os, sys, json
os.environ.setdefault('EPN','11')
import voice_ep as v
def trial(lid, rd, sty, spd, steps, ref=None, tempo=1.0):
    d = v.make(lid, rd, sty, spd, steps, tempo); t = v.asr(lid); sc = v.score(t, ref or rd)
    print(f'{lid} [{rd}] {sty} spd={spd} st={steps} dur={d:.2f} asr="{t}" sc={sc:.2f}', flush=True)
    return d, t, sc
if __name__ == '__main__':
    spec = json.loads(sys.argv[1])
    for lid, rd, sty, spd, steps in spec:
        trial(lid, rd, sty, spd, steps)
