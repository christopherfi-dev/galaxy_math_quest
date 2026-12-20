from playwright.sync_api import sync_playwright
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from threading import Thread
import shutil
with ThreadingHTTPServer(('127.0.0.1',0),SimpleHTTPRequestHandler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--disable-gpu'])
    p=browser.new_page(viewport=dict(width=1024,height=768),has_touch=True)
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(60000)
    import sys,hashlib
    guest=Path(sys.argv[1]).read_bytes()
    print(hashlib.sha256(guest).hexdigest())
    p.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html; charset=utf-8') if r.request.resource_type=='document' else r.abort())
    p.goto('http://127.0.0.1:%d/game.html'%server.server_port,timeout=180000)
    e=p.evaluate
    def btn(name):
        p.get_by_role('button',name=name,exact=True).tap()
    def screenshot(name):
        p.screenshot(path=name+'.jpg',quality=90)
    def select(k,aim=True):
        p.tap('#packBtn')
        p.tap('[data-inv="kis:'+k+'"]')
        p.tap('[data-iv=use]')
        if aim:
            text=p.locator('#aim').inner_text()
            print('Use ->',text)
            assert 'Cancel' in text and p.locator('#aim').is_visible() and not e("READ.open")
    def touch(k):
        coords=e("""k=>{const [l,t,r,b]=rehearsal.world.here(k).box,stage=document.querySelector('.rm-stage').getBoundingClientRect();
          return [stage.left+(l+r)*stage.width/4000,stage.top+(t+b)*stage.height/2250]}""",k)
        p.touchscreen.tap(*coords)
        for _ in range(150):
            if e("READ.open || document.querySelector('#closeLook').open"): return
            p.wait_for_timeout(150)
        raise AssertionError('walk did not open interaction')
    try:
        for b in ('Cadet 1','Skip','Later'):
            btn(b)
        p.wait_for_timeout(350)
        assert e("READ.on && rehearsal.story.room==='dock'")
        print('Seed held tools')
        e("""()=>{const s=rehearsal.story;Object.assign(s.taken,{wrench:true,magnet:true,keepsake:true});
        s.pocket.push('wrench','magnet','keepsake');s.wingOpen=true;}""")
        select('wrench')
        touch('dockvent')
        screenshot('4-open')
        assert e('rehearsal.story.ventOpen && rehearsal.story.pocket.includes("wrench")')
        btn('Leave it here')
        assert e('!rehearsal.story.taken.ventchip && S.cards.length===1')
        print('PASS vent opened, wrench retained, chip left, one card')
        # Finish the queued vent reward before injecting a new position.
        if e('READ.open'):
            print('Close remaining text',e("document.getElementById('cardtext').innerText"))
            p.tap('#cardok')
        p.locator('#gmqc-add').tap()
        p.wait_for_timeout(750)
        print('PASS collected vent reward before visiting Bea')
        # Walk through the actual door. Only possession and photo memory are seeded.
        def walk(spot):
            coords=e("""k=>{const [l,t,r,b]=rehearsal.world.here(k).box,stage=document.querySelector('.rm-stage').getBoundingClientRect();
              return [stage.left+(l+r)*stage.width/4000,stage.top+(t+b)*stage.height/2250]}""",spot)
            p.touchscreen.tap(*coords)
        walk('dock_mess')
        for i in range(240):
            if e("rehearsal.story.room==='mess'"): break
            p.wait_for_timeout(100)
        p.wait_for_timeout(800)
        assert e("rehearsal.story.room==='mess' && !GMQCards.isOpen()")
        screenshot('4-dining')
        e("rehearsal.story.seenPhoto=true")
        print("PASS used dock door after collecting reward")
        def visit():
            touch('bea')
            btn('The old photo')
            btn('Can I take your picture?')
            p.get_by_role('button',name='Set the timer',exact=True).wait_for()
            p.wait_for_timeout(1400)
            assert not p.get_by_role('button',name='Leave it here',exact=True).count()
        visit()
        screenshot('5-timer')
        btn('Maybe later')
        visit()
        btn('Set the timer')
        p.wait_for_timeout(1200)
        screenshot('6-photo')
        assert e('!!rehearsal.story.newPhoto')
        print("PASS no Leave it here, deferred, came back and set the timer")
        assert not errors,errors
    except Exception:
        print('errors',errors,e("document.body.innerText.slice(-500)"))
        screenshot('failed')
        raise
    finally:
        browser.close()
        server.shutdown()
