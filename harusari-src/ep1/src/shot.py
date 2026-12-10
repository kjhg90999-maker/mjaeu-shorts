import asyncio,sys,base64,json
from playwright.async_api import async_playwright
page=sys.argv[1]; arg=sys.argv[2]; out=sys.argv[3]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--font-render-hinting=none','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        msgs=[]
        pg.on('console',lambda m:msgs.append(m.text)); pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
        await pg.goto('file:///home/claude/ep1/src/'+page)
        await pg.evaluate("document.fonts.ready")
        d=await pg.evaluate(f"(()=>{{testFrame({arg});return document.getElementById('c').toDataURL('image/jpeg',0.92)}})()")
        open(out,'wb').write(base64.b64decode(d.split(',')[1]))
        for m in msgs[:10]: print(m)
        await b.close()
asyncio.run(main())
