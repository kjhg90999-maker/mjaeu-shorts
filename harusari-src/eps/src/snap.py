import asyncio, sys, base64
from playwright.async_api import async_playwright
N = sys.argv[1]; TS = [float(x) for x in sys.argv[2].split(',')]
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--no-sandbox','--disable-gpu','--font-render-hinting=none','--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width':1080,'height':1920})
        errs=[]
        pg.on('pageerror', lambda e: errs.append(str(e)))
        pg.on('console', lambda m: errs.append('LOG '+m.text) if m.type=='error' else None)
        await pg.goto(f'file:///home/claude/eps/src/ep{N}.html')
        await pg.wait_for_function("window.READY===true", timeout=60000)
        await pg.evaluate("document.fonts.ready")
        for t in TS:
            d = await pg.evaluate(f"(()=>{{render({t});return document.getElementById('c').toDataURL('image/jpeg',0.85)}})()")
            open(f'/home/claude/eps/snap/ep{N}_{t:05.1f}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        for e in errs[:8]: print('ERR', e)
        await b.close()
asyncio.run(main())
