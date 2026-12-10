import re,html,sys,glob,json
def load(f):
    t=open(f,encoding='utf-8').read()
    if t.lstrip().startswith('['):
        try:
            d=json.load(open(f)); t=''.join(x.get('text','') for x in d)
        except Exception: pass
    return html.unescape(t)
def turn_no(t):
    m=re.search(r'<turn n="(\d+)">',t); return int(m.group(1)) if m else None
def ops(t):
    """return ordered list of (kind, dict) tool calls"""
    out=[]
    for m in re.finditer(r'<tool name="([^"]+)">(.*?)</tool>',t,flags=re.S):
        name,body=m.group(1),m.group(2)
        params={k:v for k,v in re.findall(r'<parameter name="([^"]+)">(.*?)</parameter>',body,flags=re.S)}
        out.append((name,params,m.start()))
    return out
if __name__=='__main__':
    f=sys.argv[1]; t=load(f); print(turn_no(t),len(t))
    from collections import Counter
    o=ops(t); print(Counter(n for n,_,_ in o))
    for n,p,_ in o:
        if n=='Write': print('WRITE',p.get('file_path'),len(p.get('content','')))
        elif n=='Edit': print('EDIT',p.get('file_path'),len(p.get('old_string','')),len(p.get('new_string','')))
        elif n=='Bash':
            c=p.get('command','');print('BASH',len(c),repr(c[:110]))
