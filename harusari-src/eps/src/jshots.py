import asyncio,sys,base64,time
from playwright.async_api import async_playwright
kinds=sys.argv[1].split(','); T=float(sys.argv[2]) if len(sys.argv)>2 else 3.0
extra=sys.argv[3] if len(sys.argv)>3 else '{}'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--font-render-hinting=none','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        msgs=[]
        pg.on('console',lambda m:msgs.append(m.text)); pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
        await pg.goto('file:///home/claude/eps/src/jtest.html')
        await pg.wait_for_function("window.READY===true",timeout=60000)
        await pg.evaluate("document.fonts.ready")
        for k in kinds:
            t0=time.time()
            d=await pg.evaluate(f"(()=>{{shot('{k}',{T},{extra});return document.getElementById('c').toDataURL('image/jpeg',0.9)}})()")
            open(f'/home/claude/eps/frames/j_{k}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
            print(k,'%.2fs'%(time.time()-t0))
        for m in msgs[:15]: print(m)
        await b.close()
asyncio.run(main())
