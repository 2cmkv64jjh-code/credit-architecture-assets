import sys,json,asyncio,subprocess,time,os
from playwright.async_api import async_playwright
# usage: render.py still id t[,t] | video id...
FPS=24
async def page(pw,html='page.html'):
    b=await pw.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
    p=await b.new_page(viewport={'width':1080,'height':1920});p.on('pageerror',lambda e:print('ERR',e));p.on('console',lambda m:print('LOG',m.text) if m.type=='error' else None)
    await p.goto('file://'+os.path.abspath(html));return b,p
async def main():
    async with async_playwright() as pw:
        if sys.argv[1]=='still':
            i=sys.argv[2];b,p=await page(pw,'texts.html' if i.startswith('text') else 'page.html');m=await p.evaluate('i=>boot(i)',i)
            for t in sys.argv[3].split(','):
                a=time.time();await p.evaluate('t=>seek(t)',float(t));await p.screenshot(path=f'out/{i}_{t}.jpg',type='jpeg',quality=85);print(i,t,round(time.time()-a,2),'T',m['T'])
            await b.close();return
        if sys.argv[1]=='av':
            os.makedirs('av',exist_ok=True);b,p=await page(pw);await p.evaluate('i=>boot(i)','avatars')
            for k,n in enumerate(await p.evaluate('names')):
                await p.evaluate('t=>seek(t)',k);await p.screenshot(path=f'av/{n}.png',omit_background=True,clip={'x':140,'y':500,'width':800,'height':900})
            await b.close();return
        for i in sys.argv[2:]:
            if os.path.exists(f'out/{i}.v.mp4'):continue
            b,p=await page(pw,'texts.html' if i.startswith('text') else 'page.html');m=await p.evaluate('i=>boot(i)',i);json.dump(m,open(f'out/{i}.json','w'))
            f=subprocess.Popen(['ffmpeg','-y','-v','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-c:v','libx264','-preset','veryfast','-crf','18','-pix_fmt','yuv420p',f'out/{i}.tmp.mp4'],stdin=subprocess.PIPE)
            a=time.time();n=round(m['T']*FPS)
            for k in range(n):
                await p.evaluate('t=>seek(t)',k/FPS);f.stdin.write(await p.screenshot(type='jpeg',quality=93))
            f.stdin.close();f.wait();os.rename(f'out/{i}.tmp.mp4',f'out/{i}.v.mp4');print(i,n,'frames',round(time.time()-a),'s',flush=True);await b.close()
asyncio.run(main())
