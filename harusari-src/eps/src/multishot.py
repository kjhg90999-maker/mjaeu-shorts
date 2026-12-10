import asyncio,sys,base64,time
from playwright.async_api import async_playwright
times=[float(x) for x in sys.argv[1].split(',')]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--font-render-hinting=none','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        msgs=[]
        pg.on('console',lambda m:msgs.append(m.text)); pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
        await pg.goto(f'file:///home/claude/eps/src/ep{sys.argv[2]}.html')
        await pg.wait_for_function("window.READY===true",timeout=60000)
        await pg.evaluate("document.fonts.ready")
        for T in times:
            t0=time.time()
            d=await pg.evaluate(f"(()=>{{render({T});return document.getElementById('c').toDataURL('image/jpeg',0.92)}})()")
            open(f'/home/claude/eps/frames/e{sys.argv[2]}_{T:05.2f}.jpg','wb').write(base64.b64decode(d.split(',')[1]))
            print(T,'%.2fs'%(time.time()-t0))
        for m in msgs[:15]: print(m)
        await b.close()
asyncio.run(main())
