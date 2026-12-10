import asyncio,sys,base64,io
from playwright.async_api import async_playwright
from PIL import Image
N=sys.argv[1]; ts=[float(x) for x in sys.argv[2].split(',')]; tag=sys.argv[3] if len(sys.argv)>3 else 'm'
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',headless=True,args=['--no-sandbox','--disable-gpu','--font-render-hinting=none','--allow-file-access-from-files'])
        pg=await b.new_page(viewport={'width':1080,'height':1920})
        msgs=[]
        pg.on('console',lambda m:msgs.append(m.text) if m.type=='error' else None); pg.on('pageerror',lambda e:msgs.append('ERR '+str(e)))
        await pg.goto(f'file:///home/claude/eps/src/ep{N}.html')
        await pg.wait_for_function("window.READY===true",timeout=60000)
        await pg.evaluate("document.fonts.ready")
        ims=[]
        for t in ts:
            d=await pg.evaluate(f"(()=>{{render({t});return document.getElementById('c').toDataURL('image/jpeg',0.88)}})()")
            ims.append(Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))))
        for m in msgs[:10]: print(m)
        await b.close()
    cols=3 if len(ims)>2 else len(ims); rows=(len(ims)+cols-1)//cols; w,h=420,747
    sheet=Image.new('RGB',(cols*w,rows*h),'black')
    for i,im in enumerate(ims): sheet.paste(im.resize((w,h)),((i%cols)*w,(i//cols)*h))
    out=f'/home/claude/eps/chk23/e{N}_{tag}.jpg'; sheet.save(out,quality=85); print(out)
    if len(ims)==1: ims[0].save(f'/home/claude/eps/chk23/e{N}_{tag}_full.jpg',quality=88)
asyncio.run(main())
