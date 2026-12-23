"""Offline touch and save checks of the exact exported single-file guest."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
import subprocess
import sys

here = Path(__file__).resolve().parent
html = here/'Samples.html'
mode = sys.argv[1]
width, height = {'interrupt':(1024,768),'walk':(768,1024),'phone':(390,614)}[mode]
rev = sys.argv[2] if len(sys.argv)>2 else ''
if rev:
    path = 'docs/kis-dev/samples/index.html'
    assert subprocess.check_output(['git','show',rev+':'+path], cwd=here)==html.read_bytes()
    assert subprocess.check_output(['git','diff','--name-only',rev+'^',rev],cwd=here,text=True).strip()==path
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/samples/?v='+(rev[:8] or 'local')
print('Chromium offline',width,height,mode,url)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(path=html,content_type='text/html') if r.request.url==url else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(18000)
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
    def reload():
        p.reload(timeout=120000)
        delay(1100)
        check("S.tally.room==='ks_mess' && rehearsal.story.room==='mess'")
    def prize():
        p.locator('#gmqc-add').wait_for(state='visible',timeout=30000)
        delay(1800)
        check('S.cards.length===1 && S.cards[0].r==="rare" && !!S.cards[0].unseen')
        assert 'Dining Hall' in e('S.cards[0].why')
        assert p.locator('.gmqc-ct:visible').first.inner_text().startswith('Cards found')
        print('Rare card',e('S.cards[0].n'))
        return e('S.cards[0].id')
    def finish_card():
        p.locator('#gmqc-add').tap(timeout=30000)
        for _ in range(100):
            if e('!GMQCards.isOpen()'):return
            delay(115)
        raise AssertionError('Reveal did not close')
    def in_hall():
        check("S.tally.room==='ks_mess' && rehearsal.story.room==='mess'")
    def exit_to(dest):
        tap(e('rehearsal.story.room')+'_'+dest)
        assert e('rehearsal.story.room')==dest
    try:
        p.goto(url,timeout=120000)
        delay(950)
        in_hall()
        check("!S.cards.length && !S.kisSample && !hereWords().some(x=>x[0]==='crate')")
        check("KEY.includes('kis-samples-01-') && !!localStorage['kis-samples-story-01']")
        save('start')
        if mode=='walk':
            tap('breakfast')
            choose('Look under the table')
            assert 'boot print' in line()
            exit_to('engine')
            exit_to('mess')
            tap('fridge')
            choose('Yes, take it')
            read()
            p.tap('#packBtn')
            p.tap('[data-inv="kis:mustard"]')
            p.tap('[data-iv=use]')
            tap('samples')
            assert 'your bag' in line()
            check('rehearsal.story.taken.mustard && !S.kisSample')
            print('PASS toast, Engine doorway, wrong tool, no loss')
        tap('samples')
        choices('Look closer','Open','Shake','Leave')
        assert 'FREE SAMPLES' in line() and 'One per cadet' in line()
        save('label')
        if mode=='interrupt':
            choose('Shake')
            assert 'rustles' in line()
            choose('Look closer')
            assert 'two tiny' in line()
            choose('Leave')
            check('!S.kisSample && !S.cards.length')
            tap('samples')
        if mode=='walk':
            choose('Leave')
            p.tap('#acts')
            p.locator('[data-v="open"]:visible').first.tap()
            p.locator('[data-w="crate"]:visible').first.tap()
            wait()
        else:choose('Open')
        delay(580)
        choices('Take one','Leave')
        check('S.kisSample==="open" && S.cards.length===0')
        save('inside')
        if mode!='phone':
            choose('Leave')
            if mode=='walk':
                exit_to('dock')
                tap('dock_tunnel')
                choices('Look closer','Open','Take','Push','Leave')
                choose('Open')
                assert 'shut' in line()
                choose('Leave')
                check('!rehearsal.story.moved')
                exit_to('mess')
            else:reload()
            tap('samples')
            choices('Take one','Leave')
            print('PASS open crate remembered before pickup')
        if mode=='walk':
            choose('Leave')
            e("act('take one')")
            wait()
        else:choose('Take one')
        card_id=prize()
        save('rare')
        if mode=='interrupt':
            reload()
            assert prize()==card_id
            print('PASS interrupted award returns same card')
        finish_card()
        check('!S.cards[0].unseen && S.kisSample==="taken"')
        cards=e('S.cards')
        reload()
        if mode=='walk':
            e("act('take one')")
            wait()
        else:tap('samples')
        assert 'already took' in line(),line()
        choices('Leave')
        save('return')
        choose('Leave')
        check('!GMQCards.isOpen() && S.cards.length===1 && !S.cards[0].unseen')
        check("!Object.keys(localStorage).some(k=>/kis-(objects|tess|cadet)-/.test(k))")
        check('!S.secrets.length && !Object.values(S.done).some(Boolean)')
        assert e('S.cards')==cards
        print('PASS one rare card retained, separate save, no training or find credit')
    except Exception:
        print(errors, ' '.join(p.locator('body').inner_text().split())[-450:])
        save('failure')
        raise
    finally:
        browser.close()
