import asyncio,sys
from playwright.async_api import async_playwright
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto('file:///home/claude/eps/src/ep23.html'); await pg.wait_for_function("window.READY===true",timeout=60000)
        r=await pg.evaluate("(()=>{try{render(33.5);return 'ok'}catch(e){return e.stack}})()")
        print(r)
        for t in [33.0,34.0,36.5,38,40,42,44,45.9,46,46.1,47]:
            r=await pg.evaluate(f"(()=>{{try{{render({t});return 'ok'}}catch(e){{return 'ERR'}}}})()"); print(t,r)
        await b.close()
asyncio.run(main())
