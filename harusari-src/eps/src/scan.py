import asyncio,sys
from playwright.async_api import async_playwright
N=sys.argv[1]; t0=float(sys.argv[2]); t1=float(sys.argv[3]); step=float(sys.argv[4]) if len(sys.argv)>4 else 0.1
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        await pg.goto(f'file:///home/claude/eps/src/ep{N}.html'); await pg.wait_for_function("window.READY===true",timeout=60000)
        t=t0; bad=[]
        while t<t1:
            try: await pg.evaluate(f"render({t})")
            except Exception as e: bad.append((round(t,2),str(e)[:120]))
            t+=step
        print(bad[:10], len(bad)); await b.close()
asyncio.run(main())
