import asyncio, sys
from playwright.async_api import async_playwright
N=sys.argv[1]; T=float(sys.argv[2])
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(executable_path='/usr/bin/google-chrome', headless=True, args=['--no-sandbox','--disable-gpu','--allow-file-access-from-files'])
        pg = await b.new_page(viewport={'width':1080,'height':1920})
        pg.on('pageerror', lambda e: print('PAGEERR', e))
        await pg.goto(f'file:///home/claude/eps/src/ep{N}.html')
        await pg.wait_for_function("window.READY===true", timeout=60000)
        r = await pg.evaluate(f"(()=>{{try{{render({T});return 'ok'}}catch(e){{return e.stack}}}})()")
        print(r)
        await b.close()
asyncio.run(main())
