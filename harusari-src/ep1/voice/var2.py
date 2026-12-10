import sys
sys.argv=['x','__none__']
import voice as v
def t(lid, sty, rd, ref, spds=(0.95,), steps=(16,)):
    for sp in spds:
        for st in steps:
            d=v.make(lid+'_v', rd, sty, sp, st); a=v.asr(lid+'_v'); sc=v.score(a,ref)
            print(f'{lid} "{rd}" spd={sp} steps={st} dur={d:.2f} asr="{a}" score={sc:.2f}', flush=True)
t('l05','H','이론은, 만렙!','이론은만렙')
t('l05','H','이론은 만렙입니다!','이론은만렙입니다')
t('l05','H','이론은 완전 만렙!','이론은완전만렙')
t('l08','HS','빙판이다아아아!','빙판이다아아아',(0.7,0.6,0.5))
t('l08','HS','빙파니다 아아아아!','빙판이다아아아',(0.7,))
