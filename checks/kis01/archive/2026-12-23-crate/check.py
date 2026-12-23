"""Touch tests against the exported guest using a fresh offline Chromium profile."""
from pathlib import Path
import argparse
import re
import shutil
from playwright.sync_api import sync_playwright

here = Path(__file__).resolve().parent
doc = here / 'Objects.html'

def run(b, width, height, mode, mobile, version):
    errs=[]
    p=b.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=mobile,offline=True)
    p.on('pageerror',lambda err: errs.append(str(err)))
    p.set_default_timeout(12000)
    url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/objects/?v='+version
    p.route('**/*',lambda r:r.fulfill(path=doc, content_type='text/html') if r.request.resource_type=='document' else r.abort())
    e=p.evaluate
    delay=p.wait_for_timeout
    def photo(key):
        p.screenshot(path=here/f'{width}-{key}.jpg',quality=87)
    def check(condition):
        assert e(condition), condition
        assert not errs, errs
    def wait():
        delay(300)
        for _ in range(215):
            if e("!rehearsal.engine.walking && !rehearsal.engine.busy"):break
            delay(90)
        else:raise TimeoutError("Walk stalled")
        delay(380)
    def read():
        for _ in range(6):
            if not e('READ.open'):return
            p.locator('#cardok').tap()
            delay(280)
    def touch(key):
        read()
        x,y=e("""key=>{
          const [x,y,u,v]=rehearsal.world.here(key).box,b=document.querySelector('.rm-stage').getBoundingClientRect();
          return [Math.round(b.left+(x+u)/4000*b.width),Math.round(b.top+(y+v)/2250*b.height)];
        }""",key)
        assert 0<x<width and 0<y<height,(x,y)
        print('tap',key)
        p.touchscreen.tap(x,y)
        wait()
    def go(to):
        touch(e('rehearsal.story.room')+'_'+to)
        assert e('[rehearsal.story.room,TS().room]')==[to,'ks_'+to]
    def btn(label):
        print('choose',label)
        p.get_by_role('button',name=label,exact=True).tap()
        delay(350)
    def text():
        return ' '.join(p.locator('#cardtext').inner_text().split())
    def choices(*labels):
        loc=p.locator('#roomReading [data-tb]:visible')
        assert loc.all_text_contents()==list(labels), (loc.all_text_contents(),text())
        check("""[...document.querySelectorAll('#roomReading [data-tb]')].every(b=>{
            const r=b.getBoundingClientRect();return r.width>=44&&r.height>=44&&r.top>=0&&r.left>=0&&r.right<=innerWidth&&r.bottom<=innerHeight})""")
    def reload():
        p.reload(timeout=100000)
        delay(980)
        check("!document.getElementById('kisPaused') && S.kisOpening==='done'")
    def names():
        return e('hereWords().map(w=>w[0])')
    def poster(use_words):
        go('shield')
        assert 'poster' not in names()
        touch('poster')
        choices('Look closer','Look behind','Take','Push','Leave')
        if use_words:
            btn('Leave')
            p.locator('#acts').tap()
            p.locator('[data-v="look behind"]:visible').first.tap()
            p.locator('[data-w="poster"]:visible').first.tap()
            wait()
        else:btn('Look behind')
        assert 'switch' in text() and 'Dock' not in text(), text()
        photo('switch')
        btn('Leave')
        touch('poster')
        btn('Press')
        assert 'hum' in text() and 'Dock' not in text()
        check('rehearsal.story.light && S.secrets.includes("poster")')
        go('dock')
    def crate():
        touch('dock_tunnel')
        labels=('Look closer','Open','Take','Push','Leave')
        choices(*labels)
        photo('choices')
        assert 'draft' in text() and 'steps' not in text(), text()
        btn('Open')
        choices(*labels)
        assert 'shut' in text()
        btn('Take')
        choices(*labels)
        assert 'too heavy' in text()
        btn('Leave')
        check('!rehearsal.story.moved && !S.secrets.includes("gap")')
        assert 'crate on the floor' in names() and 'steps' not in names()
        touch('stack')
        choices(*labels)
        btn('Push')
        check('!rehearsal.story.moved')
        btn('Leave')
        if mode=='journey':
            go('mess')
            go('dock')
        if mode=='switch':
            p.locator('#acts').tap()
            p.locator('[data-v="push"]:visible').first.tap()
            p.locator('[data-w="crate on the floor"]:visible').first.tap()
            wait()
        else:
            touch('dock_tunnel')
            btn('Push')
        delay(750)
        check('rehearsal.story.moved && S.secrets.filter(x=>x==="gap").length===1')
        choices('Go down','Leave')
        photo('moved')
        if mode=='switch':
            btn('Go down')
            wait()
            check('rehearsal.story.room==="tunnel"')
            return
        btn('Go down')
        wait()
        assert 'too dark' in text()
        read()
        touch('pushed')
        btn('Push')
        assert 'farther' in text()
        btn('Leave')
        check('S.secrets.filter(x=>x==="gap").length===1')
    try:
        print('Chromium',width,height,mode,'mobile',mobile)
        p.goto(url,timeout=120000)
        delay(1000)
        check("S.kisOpening==='done' && !rehearsal.story.moved && !rehearsal.story.light")
        assert not names() and 'south' not in e('dirWords()'), (names(),e('dirWords()'))
        assert 'Ask Jo' in p.locator('body').inner_text()
        photo('dock')
        if mode=='tools':
            def use(tool, target):
                read()
                p.tap('#packBtn')
                p.tap('[data-inv="kis:'+tool+'"]')
                p.tap('[data-iv=use]')
                delay(420)
                touch(target)
            p.tap('#acts')
            assert p.locator('#nouns [data-w]:visible').count()==0
            photo('unseen')
            p.tap('#acts')
            touch('note')
            btn('Read')
            btn('Back to the room')
            touch('locker')
            btn('Open')
            p.locator('.moon-code').fill('0')
            btn('Open')
            btn('Try again')
            p.locator('.moon-code').fill(str(e('rehearsal.story.stackRows*rehearsal.story.stackAcross')))
            btn('Open')
            btn('Take')
            use('magnet','dockvent')
            assert 'magnet sticks to the bars' in text()
            check('rehearsal.story.taken.magnet && !rehearsal.story.ventOpen && S.secrets.includes("locker")')
            photo('magnet')
            touch('wing')
            btn('Open')
            btn('Take the wrench')
            use('wrench','dock_tunnel')
            check('rehearsal.story.taken.wrench && !rehearsal.story.moved && S.cards.length===0')
            assert 'smooth clips' in text()
            touch('dockvent')
            btn('Open')
            btn('Leave')
            use('wrench','dockvent')
            btn('Leave it here')
            read()
            p.locator('#gmqc-add').tap(timeout=25000)
            delay(1300)
            check('rehearsal.story.ventOpen && S.cards.length===1 && !rehearsal.story.taken.ventchip')
            touch('dockvent')
            btn('Take the dock star chip')
            read()
            earned=e('S.cards')
            e('act("open crate")')
            wait()
            assert 'shut' in text(),text()
            btn('Leave')
            e('act("push crate")')
            wait()
            check('rehearsal.story.moved')
            btn('Leave')
            go('shield')
            e('act("look behind the poster")')
            wait()
            assert 'switch' in text()
            btn('Leave')
            reload()
            check('rehearsal.story.turned && !rehearsal.story.light')
            e('act("press switch")')
            wait()
            check('rehearsal.story.light && rehearsal.story.moved && rehearsal.story.taken.ventchip')
            assert e('S.cards')==earned
            read()
            go('dock')
            check('rehearsal.story.taken.wrench && rehearsal.story.taken.ventchip')
            assert 'steps' not in names()
            touch('dock_tunnel')
            btn('Leave')
            assert 'steps' in names()
            check('["locker","vent","wrench","gap","poster"].every(id=>S.secrets.includes(id)) && S.secrets.length===5')
            print('PASS prior award, typed commands, switch left unpressed at reload, unseen objects hidden, wrong tool safe')
            return
        if mode=='switch':
            poster(True)
            check('!document.querySelector("[data-prop=steps]")')
            photo('still-hidden')
        crate()
        if mode=='journey':
            go('mess')
            go('survey')
            touch('survey_grille')
            choices('Look closer','Listen','Lift','Push','Leave')
            assert 'floor' in text() and 'ladder' not in text()
            check('!document.querySelector("#tallyview .fixture[data-prop=grille] .draft") || !rehearsal.engine.roomEls.ks_survey.querySelector(".draft")')
            photo('grille')
            btn('Lift')
            assert 'handle' not in text()
            btn('Leave')
            go('mess')
            go('dock')
            poster(False)
            reload()
            check('rehearsal.story.moved && rehearsal.story.light')
            touch('dock_tunnel')
            btn('Go down')
            wait()
            check('rehearsal.story.room==="tunnel"')
            touch('tunnel_store')
            btn('Follow the tracks')
            wait()
            check('rehearsal.story.room==="store" && S.secrets.includes("store")')
            touch('chest')
            btn('Open')
            btn('Leave')
            check('S.secrets.length===4 && !rehearsal.story.taken.badge && S.cards.length===1')
            p.locator('#gmqc-add').wait_for(state='visible',timeout=25000)
            photo('award')
            p.locator('#gmqc-add').tap(timeout=25000)
            delay(1200)
            touch('chest')
            btn('Take')
            read()
            touch('store_grille')
            btn('Lift the yellow handle')
            btn('Climb up')
            wait()
            check('rehearsal.story.room==="survey"')
            earned=e('S.cards')
            reload()
            touch('survey_grille')
            btn('Climb down')
            wait()
            touch('chest')
            assert 'dust' in text()
            check('rehearsal.story.passage && rehearsal.story.taken.badge && S.secrets.length===4')
            assert e('S.cards')==earned and len(earned)==1 and not earned[0].get('unseen')
            print('PASS chest award, badge independent, both ladder directions, reload')
        elif mode=='basic':
            reload()
            check('rehearsal.story.moved && S.secrets.includes("gap")')
        check("Object.keys(localStorage).some(k=>k.startsWith('gmq-rehearsal-kis-objects-01-')) && !!localStorage['kis-objects-story-01']")
        check("!Object.keys(localStorage).some(k=>k.includes('kis-cadet-')||k.includes('kis-tess-'))")
        print('PASS',mode,width,height,e('S.secrets'))
    except Exception:
        print('errors',errs)
        print('body',' '.join(p.locator('body').inner_text().split())[-620:])
        photo('failure')
        raise
    finally:
        p.close()

if __name__=='__main__':
    args=argparse.ArgumentParser()
    args.add_argument('width',type=int)
    args.add_argument('height',type=int)
    args.add_argument('mode',choices=['basic','switch','journey','tools'])
    args.add_argument('--desktop',action='store_true')
    args.add_argument('--version',default='trial')
    a=args.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        run(b,a.width,a.height,a.mode,not a.desktop,a.version)
        b.close()
