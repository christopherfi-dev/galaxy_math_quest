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
        # Finish the queued vent reward before injecting a new position.
        btn('Add to my cards')
        p.wait_for_timeout(750)
        print('PASS collected vent reward before visiting Bea')
        # Move directly to Bea with the old crew photograph seen.
        def visit():
            e("""()=>{const {story:s,engine:e,world:w}=rehearsal;let room='ks_mess';
              let m=w.rooms[room].spots.find(m=>m.id==='bea');s.room='mess';w.state.room=room;s.seenPhoto=true;
              e.place(room,...m.stand,m.face);e.tapSpot('bea')}""")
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
        assert e('rehearsal.story.newPhoto')
        print("PASS no Leave it here, deferred, came back and set the timer")
        assert not errors,errors
    except Exception:
        print('errors',errors,e("document.body.innerText.slice(-500)"))
        screenshot('failed')
        raise
    finally:
        browser.close()
        server.shutdown()
