#!/usr/bin/env python3
"""Replay file-modifying tool calls from recovered transcript turns, in turn order.
usage: replay.py [--dry] turns...   (turn numbers)"""
import re, sys, os, subprocess, glob, html, json
sys.path.insert(0,'/home/claude/rec')
from parse import load, ops
TURNS='/home/claude/rec/turns'
LOG='/home/claude/rec/replay.log'
SKIP_PAT = re.compile(r'(\bsleep\s+\d|nohup|pipeline\.sh|chain_next|render_ep\.py\s+\d|voice_ep\.py|score_gen\.py|score_\d+\.py|mux\.sh|\bgit\s|curl\s|\bffmpeg\b.*\.mp4|run_chain|reroll|\bpkill\b|multishot\.py|brand_render|snap\.py\s|python3 -I src/(shot|render|multishot)|src/render\.py|tts\.sh|voice\.py|var\d?\.py|/mnt/user-data)', re.S)
def is_writer(cmd):
    return bool(re.search(r"(cat\s*>>?\s*\S+|<<\s*['\"]?\w+|sed\s+-i|\bcp\s|\bmv\s|tee\s|mkdir|\bln\s|chmod|python3?\s+-c|node\s+-e|open\([^)]*['\"]w)", cmd))
HEAVY = re.compile(r"(python3?\s+(-I\s+)?(src/)?(shot|multishot|render|render_ep|audio|sheet|snap|brand_render|reroll\w*|voice\w*|score_\w+|var\d?|gen_\w+)\.py|\btime\s|ffmpeg|ffprobe|nohup|\bsleep\b|voice_ep|score_gen|mux\.sh|pipeline|chain_next|\bgit\b|curl|tts\.sh|pkill|\bpython3?\s+\S*(multishot|snap|render)\S*\.py)")
def strip_line(line):
    parts=re.split(r"(&&|;)", line)
    out=[]
    for p in parts:
        if p in ('&&',';'): out.append(p)
        elif HEAVY.search(p) and not re.search(r"<<", p): out.append(':')
        else: out.append(p)
    return ''.join(out)
def strip_heavy(cmd):
    lines=cmd.split('\n'); out=[]; delim=None
    for ln in lines:
        if delim is not None:
            out.append(ln)
            if ln.strip()==delim: delim=None
            continue
        m=re.search(r"<<-?\s*['\"]?([A-Za-z0-9_]+)['\"]?", ln)
        out.append(ln if m else strip_line(ln))
        if m: delim=m.group(1)
    return '\n'.join(out)
def run_bash(cmd, dry, tag):
    cmd=strip_heavy(cmd)
    if not is_writer(cmd): return 'skip-read'
    if dry: return 'would-run'
    r=subprocess.run(['bash','-c',cmd],capture_output=True,text=True,timeout=300)
    return 'rc=%d %s'%(r.returncode,(r.stderr.strip()[-200:] if r.returncode else ''))
def apply(turn, dry=False):
    p=f'{TURNS}/t{turn}.txt'
    if not os.path.exists(p): print('MISSING turn',turn); return
    t=load(p)
    n=0
    for name,params,pos in ops(t):
        if name=='Write':
            fp=params.get('file_path'); c=params.get('content','')
            if fp and fp.startswith('/home/claude'):
                if not dry:
                    os.makedirs(os.path.dirname(fp),exist_ok=True); open(fp,'w',encoding='utf-8').write(c)
                res='write %d'%len(c)
                print(f't{turn} WRITE {fp} {len(c)}')
        elif name=='Edit':
            fp=params.get('file_path'); o=params.get('old_string',''); nw=params.get('new_string',''); ra=params.get('replace_all','false')=='true'
            if fp and fp.startswith('/home/claude'):
                try:
                    s=open(fp,encoding='utf-8').read()
                    if o not in s: print(f't{turn} EDIT FAIL(no match) {fp}'); continue
                    if not ra and s.count(o)>1: print(f't{turn} EDIT FAIL(multi) {fp}'); continue
                    if not dry: open(fp,'w',encoding='utf-8').write(s.replace(o,nw) if ra else s.replace(o,nw,1))
                    print(f't{turn} EDIT ok {fp}')
                except FileNotFoundError: print(f't{turn} EDIT FAIL(nofile) {fp}')
        elif name=='Bash':
            cmd=params.get('command','')
            if '/home/claude' not in cmd and 'cd ' not in cmd: continue
            res=run_bash(cmd,dry,turn)
            if res.startswith('rc=') or res=='would-run':
                print(f't{turn} BASH {res} :: {cmd[:90]!r}')
if __name__=='__main__':
    args=sys.argv[1:]; dry='--dry' in args; args=[a for a in args if a!='--dry']
    for a in args: apply(int(a),dry)
