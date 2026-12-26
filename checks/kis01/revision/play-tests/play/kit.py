"""Touch-driven player for the private KIS build. Taps screen positions only."""
import sys, time
from playwright.sync_api import sync_playwright
SIZES={'land':(1180,745),'port':(820,1180),'phone':(390,760)}
OUT=["Leave","Step back","Leave it there","Not now","Goodbye!","See you later!","Bye for now!","See you soon!"]
class Play:
    def __init__(s,pw,dev,out,port=3000,scale=1,page='Station.html'):
        w,h=SIZES[dev]; s.dev=dev; s.out=out; s.errors=[]
        s.b=pw.chromium.launch(executable_path='@CHROME@')
        s.p=s.b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,device_scale_factor=scale,service_workers='block')
        s.p.on('pageerror',lambda e:s.errors.append(str(e)))
        s.p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(f'http://127.0.0.1:{port}/') else r.abort())
        s.p.goto(f'http://127.0.0.1:{port}/{page}',timeout=90000); s.w(1200)
    def w(s,ms): s.p.wait_for_timeout(ms)
    def ev(s,*a): return s.p.evaluate(*a)
    def shot(s,n): s.p.screenshot(path=f'{s.out}/{s.dev}-{n}.jpg',quality=80,type='jpeg')
    def settle(s):
        for _ in range(120):
            if s.ev("!rehearsal.engine.walking && !rehearsal.engine.busy"): break
            s.w(100)
        s.w(350)
    def xy(s,x,y):
        return s.ev("""([x,y])=>{const r=document.querySelector('.rm-stage').getBoundingClientRect();
          return [r.x+r.width*x/2000,r.y+r.height*y/1125]}""",[x,y])
    def tapxy(s,x,y):
        a,b=s.xy(x,y); s.p.touchscreen.tap(a,b); s.w(400); s.settle()
    def spot(s,id):
        x,y,u,v=s.ev("id=>rehearsal.world.here(id).box",id); s.tapxy((x+u)/2,(y+v)/2)
    def text(s):
        return s.ev("READ.open?document.getElementById('cardtext').innerText.trim():''")
    def buttons(s):
        return s.ev("[...document.querySelectorAll('#cardrow button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim())")
    def room(s): return s.ev("rehearsal.world.state.room+' '+JSON.stringify(rehearsal.world.state.pos||rehearsal.engine.S||'')")
    def choose(s,name):
        if name=='Leave': name=next((b.strip() for b in reversed(s.p.locator('dialog[open] button:visible').all_text_contents()) if b.strip() in OUT),name)
        b=s.p.get_by_role('button',name=name,exact=True).first; b.tap(timeout=15000); s.w(450)
    def close(s):
        for _ in range(10):
            if s.ev('READ.open'):
                bs=s.buttons(); n=next((b for b in reversed(bs) if b in OUT),bs[-1] if bs else None)
                if not n: s.p.locator('#cardok').first.tap(timeout=8000); s.w(400)
                else: s.choose(n)
            elif s.ev("!!document.querySelector('dialog[open]')"):
                b=s.p.locator('dialog[open]').get_by_role('button',name=__import__('re').compile('^(Leave|Step back|Leave it there|Goodbye!|See you later!|Bye for now!|See you soon!)$'))
                if b.count(): b.first.tap()
                else: s.p.keyboard.press('Escape')
                s.w(400)
            else: return
    def pic(s):
        return s.ev("(d=>d?d.innerText.trim().replace(/\\s*\\n\\s*/g,' / '):'')(document.querySelector('dialog[open]'))")
