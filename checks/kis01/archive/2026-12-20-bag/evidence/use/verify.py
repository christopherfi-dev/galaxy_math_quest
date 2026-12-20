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
    p.set_default_timeout(25000)
    p.goto('http://127.0.0.1:%d/game.html'%server.server_port,timeout=120000)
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
        before=e('[rehearsal.story.pocket,S.cards,S.parts]')
        select('wrench')
        screenshot('1-wrench')
        assert not e('!!rehearsal.story.ventOpen')
        p.tap('#aim')
        assert not p.locator('#aim').is_visible()
        touch('dockvent')
        btn('Leave')
        assert not e('!!rehearsal.story.ventOpen')
        print('PASS cancel then inspect vent does not use wrench')
        select('magnet')
        touch('dockvent')
        screenshot('2-wrong-tool')
        p.tap('#cardok')
        assert not e('!!rehearsal.story.ventOpen')
        print('PASS wrong tool kept')
        select('keepsake')
        touch('jo')
        btn('Not now')
        assert before==e('[rehearsal.story.pocket,S.cards,S.parts]')
        print('PASS no transfer when declined')
        e("""()=>{const s=rehearsal.story;s.taken.string=true;s.pocket.push('string')}""")
        select('magnet',False)
        btn('Join with…')
        btn('String')
        btn('Use')
        assert p.locator('#aim').is_visible() and e('rehearsal.story.tied')
        p.tap('#aim')
        select('magnet',False)
        screenshot('3-untie')
        btn('Untie')
        assert not e('rehearsal.story.tied')
        btn('Close')
        print('PASS join, cancel, untie')
        select('wrench')
        touch('dockvent')
        screenshot('4-open')
        assert e('rehearsal.story.ventOpen && rehearsal.story.pocket.includes("wrench")')
        btn('Leave it here')
        assert e('!rehearsal.story.taken.ventchip && S.cards.length===1')
        print('PASS vent opened, wrench retained, chip left, one card')
        assert not errors,errors
    except Exception:
        print('errors',errors,e("document.body.innerText.slice(-500)"))
        screenshot('failed')
        raise
    finally:
        browser.close()
        server.shutdown()
