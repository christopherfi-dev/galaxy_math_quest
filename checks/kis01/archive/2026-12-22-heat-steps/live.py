"""Check the deployed bytes, then use a new Chromium context with no account."""
import hashlib, subprocess, sys, time
from pathlib import Path
from playwright.sync_api import sync_playwright

here=Path(__file__).resolve().parent
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/?v='+sys.argv[1]
wanted=(here/'KIS-Cadet.html').read_bytes()
for _ in range(35):
    html=subprocess.check_output(['curl','-fsSL','--retry','2',url])
    if html==wanted:break
    time.sleep(10)
else:raise AssertionError('Deployment still pending')
print('MATCH',url,len(html),hashlib.sha256(html).hexdigest())
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium')
    p=browser.new_page(viewport={'width':390,'height':625},has_touch=True,is_mobile=True,reduced_motion="reduce")
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    page=p.goto(url,timeout=90000)
    assert page.ok and p.evaluate("Array.from(document.scripts).some(s=>s.textContent.includes('Can the pipes handle the heat'))")
    for name in ('Cadet 1','Skip','Later'):
        p.get_by_role('button',name=name,exact=True).tap()
        p.wait_for_timeout(380)
    for key in ['dock_mess','mess_survey','starmap']:
        point=p.evaluate("""key=>{
          const b=document.querySelector('.rm-stage').getBoundingClientRect();
          const [x,y,u,v]=rehearsal.world.here(key).box;
          return [b.left+b.width*(x+u)/4000,b.top+b.height*(y+v)/2250]
        }""",key)
        p.touchscreen.tap(*point)
        for _ in range(220):
            p.wait_for_timeout(100)
            if p.evaluate("!rehearsal.engine.busy&&!rehearsal.engine.walking"):break
        else:raise AssertionError(key)
        p.wait_for_timeout(450)
        assert not errors,errors
    assert '40 heat points' in p.locator('#cardtext').inner_text()
    for label in ['Talk to Pip','It might get too hot.','The big blue ones?','I’ll watch the gauge.']:
        p.get_by_role('button',name=label,exact=True).tap()
        p.wait_for_timeout(280)
    assert 'You watch the gauge' in p.locator('#cardtext').inner_text()
    p.get_by_role("button",name="Open Star Map",exact=True).tap()
    p.locator(".starPilot").wait_for()
    p.get_by_role("button",name="Help",exact=True).tap()
    p.wait_for_timeout(400)
    assert p.evaluate("""()=>{
        const d=document.getElementById('closeLook');
        return d.scrollHeight<=d.clientHeight+1 && d.scrollWidth<=d.clientWidth+1;
    }""")
    for key in ['digit1','digit5','fly','replay']:
        p.locator(f'[data-flight="{key}"]').tap()
    assert p.locator('.heatBand b').inner_text()=='5'
    p.screenshot(path=here/'live-first.jpg',quality=92)
    p.get_by_role("button",name="Next star",exact=True).tap()
    assert p.locator('.heatBand b').inner_text()=='15'
    p.screenshot(path=here/'live-second.jpg',quality=92)
    p.get_by_role("button",name="Done",exact=True).tap()
    assert p.get_by_role("button",name="Next flight",exact=True).is_visible()
    print('PASS Heat steps, 5 to 15 and back to the landing with reduced motion')
    assert not errors,errors
    print('PASS Arrival Dock to Dining Hall to Survey, Pip, Star Map and Help on 390 × 625')
    browser.close()
