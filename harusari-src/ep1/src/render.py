import asyncio, sys, base64, os, subprocess, time
from playwright.async_api import async_playwright

FPS = 30
SC = [('A', 0, 4), ('B1', 4, 6.5), ('B2', 6.5, 9), ('C', 9, 15), ('D', 15, 19.5), ('E', 19.5, 22.5),
      ('F', 22.5, 28), ('G', 28, 32.5), ('H', 32.5, 44.5), ('I', 44.5, 50.5), ('J', 50.5, 55.5), ('K', 55.5, 60)]
OUT = '/home/claude/ep1/out/scenes'
os.makedirs(OUT, exist_ok=True)

async def render_scenes(names, worker):
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True,
                                    args=['--no-sandbox', '--disable-gpu', '--font-render-hinting=none', '--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width': 1080, 'height': 1920})
        errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto('file:///home/claude/ep1/src/anim.html')
        await pg.wait_for_function("window.READY===true", timeout=60000)
        await pg.evaluate("document.fonts.ready")
        for name, t0, t1 in SC:
            if name not in names: continue
            final = f'{OUT}/{name}.mp4'
            if os.path.exists(final):
                print(worker, name, 'exists, skip', flush=True); continue
            tmp = f'{OUT}/{name}.tmp.mp4'
            ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-framerate', str(FPS), '-c:v', 'mjpeg', '-i', '-',
                                   '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '19', '-pix_fmt', 'yuv420p', '-r', str(FPS),
                                   '-movflags', '+faststart', tmp], stdin=subprocess.PIPE)
            n0, n1 = int(round(t0 * FPS)), int(round(t1 * FPS))
            ts = time.time()
            for f in range(n0, n1):
                d = await pg.evaluate(f"(()=>{{render({f / FPS});return document.getElementById('c').toDataURL('image/jpeg',0.92)}})()")
                ff.stdin.write(base64.b64decode(d.split(',')[1]))
            ff.stdin.close(); rc = ff.wait()
            if rc == 0:
                os.rename(tmp, final)
                print(worker, name, 'done', n1 - n0, 'frames %.1fs' % (time.time() - ts), flush=True)
            else:
                print(worker, name, 'FFMPEG FAIL', rc, flush=True)
        for e in errs[:5]: print(worker, 'ERR', e, flush=True)
        await b.close()

async def main():
    names = sys.argv[1].split(',')
    await render_scenes(names, sys.argv[2] if len(sys.argv) > 2 else 'w')
asyncio.run(main())
