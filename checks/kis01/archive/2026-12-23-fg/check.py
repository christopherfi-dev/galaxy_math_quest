"""Offline touch and save checks of the exact exported single-file guest."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
import subprocess
import sys
import os

here = Path(__file__).resolve().parent
html = here/'Station.html'
mode = sys.argv[1]
width, height = {'landscape':(1024,768),'portrait':(768,1024),'phone':(390,614),
                 'link':(390,614)}[mode]
rev = sys.argv[2] if len(sys.argv)>2 else ''
if rev:
    path = 'docs/kis-dev/fg/index.html'
    assert subprocess.check_output(['git','show',rev+':'+path], cwd=here)==html.read_bytes()
    assert subprocess.check_output(['git','diff','--name-only',rev+'^',rev],cwd=here,text=True).strip()==path
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/fg/?v='+(rev[:8] or 'local')
local=os.getenv('FG_LOCAL')=='1'
if local:
    assert not rev
    url='http://127.0.0.1:4188/kis-dev/fg/'
print('Chromium',width,height,mode,url)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,offline=not local)
    if not local:p.route('**/*',lambda r:r.fulfill(path=html,content_type='text/html') if r.request.url==url else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(14000)
    e=p.evaluate
    delay=p.wait_for_timeout
    def save(name):
        p.screenshot(path=here/f'{mode}-{name}.jpg',quality=88)
    def check(condition):
        assert not errors,errors
        assert e(condition),condition
    def read():
        for _ in range(4):
            if not e('READ.open'):return
            p.locator('#cardok').tap()
            delay(330)
    def wait():
        delay(320)
        for _ in range(200):
            if e('!rehearsal.engine.walking && !rehearsal.engine.busy'):break
            delay(90)
        else:raise TimeoutError('Unable to finish walk')
        delay(250)
    def tap(name):
        read()
        print('Touch',name)
        pt=e("""key=>{
          const [x,y,u,v]=rehearsal.world.here(key).box;
          const b=document.querySelector('.rm-stage').getBoundingClientRect();
          return [b.left+(x+u)*b.width/4000, b.top+(y+v)*b.height/2250]
        }""",name)
        p.touchscreen.tap(*pt)
        wait()
    def choose(label):
        print('Choose',label)
        p.get_by_role('button',name=label,exact=True).tap()
        delay(300)
    def choices(*words):
        buttons=p.locator('#roomReading [data-tb]:visible')
        assert buttons.all_text_contents()==list(words),buttons.all_text_contents()
        check("""[...document.querySelectorAll('#roomReading [data-tb]')].every(b=>{
          const r=b.getBoundingClientRect();return r.height>=44 && r.width>=44 && r.y>=0 && r.bottom<=innerHeight && r.x>=0 && r.right<=innerWidth})""")
    def line():
        return ' '.join(p.locator('#cardtext').inner_text().split())
    def check_reminder():
        assert line() == ('Hi Pip! Forgotten the code again? Look at the photo of the first ship I fixed. '
                          'From Pip! P.S. We need to stop forgetting things.'), line()
        lines=p.locator('#cardtext').inner_text().strip().splitlines()
        assert lines[0]=='Hi Pip!' and lines[-2:]==['From Pip!', 'P.S. We need to stop forgetting things.'],lines
        choices('Turn over', 'Leave')
        check("""['cardtext','cardbox'].every(id=>{
          const el=document.getElementById(id), r=el.getBoundingClientRect();
          return r.top>=0 && r.bottom<=innerHeight && el.scrollHeight<=el.clientHeight+1 &&
            el.scrollWidth<=el.clientWidth+1
        })""")
        save('note')
        print('PASS full reminder, both controls visible, no digits or destination')
    def reload():
        before=e('[rehearsal.story.room,rehearsal.story.pipNumber,rehearsal.story.pocket, S.secrets]')
        p.reload(timeout=120000)
        delay(950)
        assert not errors,errors
        assert e('[rehearsal.story.room,rehearsal.story.pipNumber,rehearsal.story.pocket, S.secrets]')==before
        print('PASS room, number, bag and finds retained')
    def pip():
        read()
        point=e("""()=>{
            const r=rehearsal.engine.roomEls.ks_engine.querySelector('.mate img').getBoundingClientRect();
            return [r.x+r.width/2,r.y+r.height*.55]
        }""")
        print('Tap Pip')
        p.touchscreen.tap(*point)
        wait()
    def exits(*rooms):
        for dest in rooms:
            tap(e('rehearsal.story.room')+'_'+dest)
            assert e('rehearsal.story.room')==dest,(dest,e('rehearsal.story.room'))
            check("S.tally.room==='ks_'+rehearsal.story.room")
            check("document.getElementById('place').textContent===TNAME[S.tally.room]")
    def bag(name):
        read()
        print('Use',name)
        p.tap('#packBtn')
        p.tap('[data-inv="kis:'+name+'"]')
        p.tap('[data-iv=use]')
    def prize(why):
        p.locator('#gmqc-add').wait_for(state='visible',timeout=30000)
        delay(1800)
        assert why in e('S.cards.at(-1).why')
        check('!!S.cards.at(-1).unseen')
        print('Card', e('S.cards.at(-1).n'),why)
        return e('S.cards.at(-1).id')
    def finish_card():
        p.locator('#gmqc-add').tap(timeout=30000)
        for _ in range(100):
            if e('!GMQCards.isOpen()'):return
            delay(115)
        raise AssertionError('Reveal did not close')
    try:
        p.goto(url,timeout=120000)
        delay(950)
        check("S.tally.room==='ks_dock' && rehearsal.story.room==='dock' && !S.cards.length")
        check("KEY.includes('kis-fg-01-')&&!!localStorage['kis-fg-story-01']")
        check("!rehearsal.world.deck().some(c=>/tunnel|store/.test(c.id))")
        check("!hereWords().some(x=>/sample|tunnel|steps|spare tubes/i.test(x[0]))")
        save('arrival')
        def menu():
            choices('Push','Open','Take','Leave')
        if mode=='landscape':
            labels=set()
            for key in ['supply_e','supply_a','supply_c','supply_d','supply_f','dock_tunnel','supply_g','supply_b']:
                tap(key)
                menu()
                labels.add(line())
                if key=='supply_e':
                    save('ordinary')
                    for verb in ['Push','Take','Open']:
                        choose(verb)
                        print(line())
                        menu()
                if key=='supply_b':
                    assert 'FREE SAMPLES' in line()
                    save('sample')
                    choose('Open')
                    choices('Take one','Leave')
                    save('opened')
                choose('Leave')
            assert len(labels)==8,labels
            print('PASS eight labels with the same four commands')
            reload()
            check("!S.cards.length && S.kisSample==='open'")
            tap('supply_b')
            choose('Take one')
            prize('Arrival Dock')
            save('reward')
            finish_card()
            reload()
            tap('supply_b')
            choices('Leave')
            choose('Leave')
            check("S.cards.length===1 && S.kisSample==='taken'")
            tap('cap')
            choose('Take')
            read()
            reload()
            check("rehearsal.story.taken.cap && rehearsal.story.pocket.includes('cap')")
            p.tap('#packBtn')
            p.tap('[data-inv="kis:cap"]')
            save('bag')
            print('PASS one card, leave and return, ordinary collectible in Bag')
        if mode=='portrait':
            tap('dock_tunnel')
            menu()
            choose('Push')
            delay(650)
            save('pushed')
            choose('Go down')
            wait()
            check("rehearsal.story.room==='dock' && rehearsal.story.moved")
            read()
            reload()
            tap('pushed')
            menu()
            choose('Leave')
            exits('shield')
            save('shield')
            for key in ['grate','well']:
                tap(key)
                save(key)
                choose('Leave')
            tap('poster')
            choose('Look behind')
            choose('Press')
            read()
            check("rehearsal.story.light")
            exits('dock')
            tap('dock_tunnel')
            choose('Go down')
            wait()
            check("rehearsal.story.room==='tunnel' && !rehearsal.world.deck().some(c=>c.id==='ks_store')")
            save('tunnel')
            tap('tunnel_store')
            choose('Follow the tracks')
            wait()
            check("rehearsal.story.room==='store'")
            save('store')
            tap('store_grille')
            choose('Lift the yellow handle')
            save('ladder')
            choose('Climb up')
            wait()
            check("rehearsal.story.room==='survey'")
            tap('survey_grille')
            choose('Climb down')
            wait()
            exits('tunnel','dock')
            reload()
            check("rehearsal.story.passage && rehearsal.story.light && rehearsal.story.moved")
            print('PASS hidden rooms, switch, both ladder directions and return')
        if mode in ['phone','link']:
            tap('supply_b')
            menu()
            save('menu')
            choose('Leave')
            exits('mess')
            check("!rehearsal.world.here('samples')")
            save('dining')
            tap('note')
            choose('Read')
            check_reminder()
            choose('Leave')
            reload()
            exits('engine')
            pip()
            assert 'Hey, you found my note!' in line(),line()
            print('PASS Pip recognises earlier find')
        check("!Object.values(S.done).some(Boolean)")
        print('PASS',mode)
    except Exception:
        print(errors, ' '.join(p.locator('body').inner_text().split())[-470:])
        save('failure')
        raise
    finally:
        browser.close()
