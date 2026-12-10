import sys, json
sys.argv=['x','__none__']
import voice as v
def t(lid, sty, rd, ref, spds=(0.95,0.85), steps=(16,24)):
    out=[]
    for sp in spds:
        for st in steps:
            d=v.make(lid+'_v', rd, sty, sp, st); a=v.asr(lid+'_v'); sc=v.score(a,ref)
            print(f'{lid} "{rd}" spd={sp} steps={st} dur={d:.2f} asr="{a}" score={sc:.2f}', flush=True)
for args in [
 ('l02','H','저건… 매머드?','저건매머드'),
 ('l02','H','저건 매머드잖아?','저건매머드잖아'),
 ('l05','H','이론은 만렙! 영상 삼백 편 정주행.','이론은만렙영상300편정주행'),
 ('l05','H','이론은 만렙이야! 영상 삼백 편 정주행.','이론은만렙이야영상300편정주행'),
 ('l10','HC','재채기였다.','재채기였다'),
 ('l10','HC','재채기, 였어.','재채기였어'),
 ('l24','HC','퇴근은… 내일.','퇴근은내일'),
]:
    t(*args)
