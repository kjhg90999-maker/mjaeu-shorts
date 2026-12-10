import asyncio,time,base64,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--font-render-hinting=none'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto('file:///home/claude/ep1/src/t.html')
        await pg.evaluate("document.fonts.ready")
        t0=time.time()
        for i in range(20):
            d=await pg.evaluate(f"(()=>{{render({i/30});return document.getElementById('c').toDataURL('image/jpeg',0.92)}})()")
            if i==0: open('/home/claude/ep1/frames/t0.jpg','wb').write(base64.b64decode(d.split(',')[1]))
        print('toDataURL per frame',(time.time()-t0)/20)
        t0=time.time()
        for i in range(20):
            await pg.evaluate(f"render({i/30})")
            await pg.screenshot(type='jpeg',quality=92,path='/home/claude/ep1/frames/t1.jpg')
        print('screenshot per frame',(time.time()-t0)/20)
        await b.close()
asyncio.run(main())
