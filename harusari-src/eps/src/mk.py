import sys
n=sys.argv[1]
files=[f'cfg{n}.js','lib.js','haru.js','mammoth.js','bg.js','props.js','props2.js','props3.js','sol.js','ui.js','common.js','helpers.js','shared6.js']
if int(n)>=13: files+=['jura.js','jdino.js','jcommon.js']
if int(n)>=18: files+=['jcommon2.js']
if int(n)>=23: files+=['jcommon3.js']
if int(n)>=25: files+=['jarctic.js']
if int(n)>=28: files+=['jarctic2.js']
if int(n)>=33: files+=['jant3.js']
if int(n)>=40: files+=['jdesert.js']
if int(n)>=45: files+=['jdesert2.js']
if int(n)>=52: files+=['jgojo.js','jgojo2.js']
if int(n)>=57: files+=['jgojo3.js']
files+=[f'ep{n}.js']
h='<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0;background:#000"><canvas id="c" width="1080" height="1920"></canvas>\n'+''.join(f'<script src="{f}"></script>\n' for f in files)+'</body></html>'
open(f'ep{n}.html','w',encoding='utf-8').write(h)
