import asyncio, sys, base64, os, subprocess, time
from playwright.async_api import async_playwright
FPS = 30
N = sys.argv[1]
OUT = f'/home/claude/eps/out/ep{N}/scenes'
os.makedirs(OUT, exist_ok=True)

async def open_page(p):
    b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True,
                                args=['--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--allow-file-access-from-files'])
    pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
    errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    pg.on('console', lambda m: errs.append('LOG ' + m.text) if m.type == 'error' else None)
    await pg.goto(f'file:///home/claude/eps/src/ep{N}.html')
    await pg.wait_for_function("window.READY===true", timeout=60000)
    await pg.evaluate("document.fonts.ready")
    return b, pg, errs

async def worker(names, wid):
    async with async_playwright() as p:
        b, pg, errs = await open_page(p)
        sc = await pg.evaluate("SCENES.map(s=>[s.id,s.t0,s.t1])")
        for name, t0, t1 in sc:
            if name not in names: continue
            final = f'{OUT}/{name}.mp4'
            if os.path.exists(final): print(wid, name, 'skip', flush=True); continue
            tmp = f'{OUT}/{name}.tmp.mp4'
            ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', str(FPS), '-movflags', '+faststart', tmp], stdin=subprocess.PIPE)
            n0, n1 = int(round(t0 * FPS)), int(round(t1 * FPS)); ts = time.time()
            for f in range(n0, n1):
                d = await pg.evaluate(f"(()=>{{render({f / FPS});return document.getElementById('c').toDataURL('image/jpeg',0.92)}})()")
                ff.stdin.write(base64.b64decode(d.split(',')[1]))
            ff.stdin.close(); rc = ff.wait()
            if rc == 0: os.rename(tmp, final); print(wid, name, 'done %.1fs' % (time.time() - ts), flush=True)
            else: print(wid, name, 'FFMPEG FAIL', rc, flush=True)
        for e in errs[:6]: print(wid, 'ERR', e, flush=True)
        await b.close()

async def main():
    if len(sys.argv) > 2:  # worker mode
        await worker(sys.argv[2].split(','), sys.argv[3]); return
    async with async_playwright() as p:
        b, pg, errs = await open_page(p)
        sc = await pg.evaluate("SCENES.map(s=>[s.id,s.t0,s.t1])")
        for e in errs[:6]: print('ERR', e)
        await b.close()
    # 길이 균형 분배
    loads = [0, 0]; groups = [[], []]
    for name, t0, t1 in sorted(sc, key=lambda s: -(s[2] - s[1])):
        i = 0 if loads[0] <= loads[1] else 1; groups[i].append(name); loads[i] += t1 - t0
    procs = [subprocess.Popen([sys.executable, __file__, N, ','.join(g), f'w{i}']) for i, g in enumerate(groups)]
    for pr in procs: pr.wait()
    # 이어붙이기
    lst = f'{OUT}/list.txt'
    with open(lst, 'w') as f:
        for name, t0, t1 in sc: f.write(f"file '{OUT}/{name}.mp4'\n")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', f'/home/claude/eps/out/ep{N}/video_only.mp4'], check=True)
    print('concat done')
asyncio.run(main())
