"""On the live page: open fresh, check the build, look at the rooms and walk Dock to Navigation and back."""
import sys,hashlib; from playwright.sync_api import sync_playwright
url,dev,out=sys.argv[1:4]; SIZES=dict(land=(1180,745),port=(820,1180),phone=(390,760)); w,h=SIZES[dev]
import re,importlib.util
src=open('@REPO@/checks/kis01/revision/door-tests/walk.py').read(); WATCH=re.search(r'WATCH = r"""(.*?)"""',src,re.S).group(1)
def shut(p):
    for _ in range(12):
        if p.evaluate("READ.open"): p.locator("#cardrow button, #cardok").locator("visible=true").last.tap()
        elif p.evaluate("!!document.querySelector('dialog[open]')"): p.keyboard.press("Escape")
        else: return
        p.wait_for_timeout(350)
def quiet(p):
    for _ in range(160):
        if p.evaluate("()=>!rehearsal.engine.walking&&!rehearsal.engine.busy"): return
        p.wait_for_timeout(50)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='@CHROME@'); p=b.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,service_workers='block')
    errors=[]; p.on('pageerror',lambda e:errors.append(str(e))); r=p.goto(url,timeout=50000); print(dev,r.status); p.wait_for_timeout(1500); shut(p); quiet(p)
    p.screenshot(path=f'{out}/live-{dev}-dock.png')
    for d,to in (('dock_nav','ks_nav'),('nav_dock','ks_dock'),('dock_shield','ks_shield'),('shield_weapons','ks_weapons'),('weapons_shield','ks_shield'),('shield_engine','ks_engine')):
        p.evaluate(WATCH); p.evaluate("id=>rehearsal.engine.tapSpot(id)",d)
        for _ in range(180):
            if p.evaluate("rehearsal.engine.state.room")==to: break
            p.wait_for_timeout(50)
        quiet(p); p.wait_for_timeout(150); p.evaluate("()=>{watching=false}"); F=p.evaluate("frames_")
        print(dev,d,p.evaluate("rehearsal.engine.state.room"),'seen while sliding:',any(f['moving'] and f['seen']>.02 for f in F),'faded:',any(f['seen']<1 for f in F),'black:',any(f['black'] for f in F))
        shut(p); quiet(p); p.screenshot(path=f'{out}/live-{dev}-{to[3:]}.png')
    print(dev,'errors',errors)
