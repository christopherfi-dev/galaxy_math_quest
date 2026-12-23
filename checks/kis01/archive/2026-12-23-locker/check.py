"""Offline touch and save checks of the exact exported single-file guest."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
import subprocess
import sys

here = Path(__file__).resolve().parent
html = here/'Locker.html'
mode = sys.argv[1]
width, height = {'landscape':(1024,768),'portrait':(768,1024),'phone':(390,614),
                 'reminder':(1024,768),'link':(390,614),'photo':(1024,768),'shelf':(768,1024),'early':(1024,768)}[mode]
rev = sys.argv[2] if len(sys.argv)>2 else ''
if rev:
    path = 'docs/kis-dev/locker/index.html'
    assert subprocess.check_output(['git','show',rev+':'+path], cwd=here)==html.read_bytes()
    assert subprocess.check_output(['git','diff','--name-only',rev+'^',rev],cwd=here,text=True).strip()==path
url='https://christopherfi-dev.github.io/galaxy_math_quest/kis-dev/locker/?v='+(rev[:8] or 'local')
print('Chromium offline',width,height,mode,url)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(path=html,content_type='text/html') if r.request.url==url else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(9000)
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
    def command(text):
        print('Command',text)
        e('text=>act(text)',text)
        wait()
    def check_view():
        check("""(()=>{
          const d=document.querySelector('#moonView');
          return d.open&&d.scrollHeight<=d.clientHeight+1&&d.scrollWidth<=d.clientWidth+1&&[...d.querySelectorAll('button')].every(b=>{
            const r=b.getBoundingClientRect();return r.height>=44&&r.width>=44&&r.top>=0&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth
          })
        })()""")
    def key(label):
        p.locator('#moonView').get_by_role('button',name=label,exact=True).tap()
        delay(85)
    try:
        p.goto(url,timeout=120000)
        delay(950)
        check("S.tally.room==='ks_engine' && rehearsal.story.room==='engine' && !S.cards.length")
        check("KEY.includes('kis-locker-01-')&&!!localStorage['kis-locker-story-01']")
        check("!hereWords().some(x=>/locker|note|key card/.test(x[0]))")
        if mode=='reminder':
            exits('mess')
            tap('note')
            choose('Read')
            for w,h in [(1024,768),(768,1024),(390,614),(375,667)]:
                p.set_viewport_size(dict(width=w,height=h))
                delay(400)
                check_reminder()
                save(str(w))
            choose('Turn over')
            assert 'Launch Bay' in line()
            choose('Read the front')
            check_reminder()
            choose('Leave')
            reload()
            exits('engine')
            pip()
            assert 'Hey, you found my note!' in line()
            print('PASS both sides, rereading, reload and Pip recognition')
            sys.exit(0)
        if mode=='link':
            assert rev
            pip()
            choices('What’s the code?','Engine training','Leave')
            save('request')
            choose('What’s the code?')
            assert 'Dining Hall' in line()
            choose('Leave')
            exits('mess')
            tap('note')
            choose('Read')
            check_reminder()
            choose('Leave')
            print('PASS versioned phone path with the checked Pages file')
            sys.exit(0)
        if mode=='photo':
            exits('mess','survey','launch')
            tap('pipphoto')
            choose('Look closer')
            key('Leave')
            exits('survey','mess','engine')
            check('!rehearsal.story.pipAsked')
            pip()
            assert 'You found my old photo!' in line() and 'note' not in line(),line()
            save('first')
            choose('What’s the code?')
            assert 'Dining Hall' in line()
            choose('Engine training')
            assert 'engine' in line().lower()
            check('!rehearsal.story.pipHelping && !S.cards.length')
            choose('Leave')
            print('PASS photo before note, switch back to training')
            sys.exit(0)
        if mode in ('shelf','early'):
            exits('shield','dock')
            check('!rehearsal.story.pipAsked && !rehearsal.story.examined?.mess && !rehearsal.story.examined?.launch')
            tap('locker')
            choose('Enter passcode')
            # Deliberately test a lucky guess without seeing either clue.
            for digit in e('rehearsal.story.pipNumber'):key(digit)
            key('Unlock')
            choose('Take magnet' if mode=='shelf' else 'Take Pip’s key card')
            read()
            check('rehearsal.story.open && !S.cards.length')
            reload()
            exits('shield','engine')
            pip()
            save('recognition')
            if mode=='shelf':
                assert 'already opened' in line() and 'still on the shelf' in line(),line()
                choices('Why do you need it?','Engine training','Leave')
                choose('Leave')
                check('!S.cards.length && rehearsal.story.pocket.includes("magnet")')
                print('PASS open locker remembered, key card still on shelf, no premature reward')
            else:
                assert 'before I even asked' in line(),line()
                choose('Leave')
                check('!S.cards.length && rehearsal.story.pocket.includes("pippass")')
                pip()
                choose('Give Pip the key card')
                assert 'keep the magnet in my locker' in line(),line()
                read()
                prize('Pip')
                finish_card()
                exits('shield','dock')
                tap('locker')
                choices('Take magnet','Leave')
                choose('Take magnet')
                read()
                check('S.cards.length===1 && rehearsal.story.pocket.includes("magnet")')
                print('PASS key card found first, postponed return, magnet still recoverable')
            sys.exit(0)
        save('start')
        if mode=='landscape':
            pip()
            choices('What’s the code?','Engine training','Leave')
            save('request')
            choose('What’s the code?')
            choices('Which locker?','Engine training','Leave')
            assert 'Dining Hall' in line()
            choose('Leave')
        exits('mess')
        if mode=='landscape':
            check("document.getElementById('mission').textContent.includes('Pip needs his key card')")
            check("caseLead().includes('Pip needs his key card')")
        save('hall')
        if mode=='landscape':
            tap('breakfast')
            choose('Look under the table')
            assert 'boot print' in line()
            tap('samples')
            choose('Open')
            choose('Take one')
            first=prize('Dining Hall')
            finish_card()
            check('S.kisSample==="taken" && S.cards[0].r==="rare"')
        if mode!='portrait':
            tap('note')
            choices('Read','Turn over','Take','Leave')
            choose('Read')
            check_reminder()
            choose('Turn over')
            assert 'Launch Bay' in line()
            choose('Read the front')
            check_reminder()
            choose('Leave')
        if mode=='phone':
            reload()
            exits('engine')
            pip()
            assert 'Hey, you found my note!' in line() and 'moon locker' in line(),line()
            choices('Why do you need it?','Engine training','Leave')
            save('found-note')
            choose('Why do you need it?')
            assert 'tool cupboard' in line()
            choose('Leave')
            print('PASS note before Pip, no passcode or locker in the reminder')
            exits('mess')
        exits('survey','launch')
        if mode!='portrait':
            check("document.getElementById('mission').textContent.includes('Pip needs his key card')")
        save('launch')
        tap('pipphoto')
        choose('Look closer')
        check_view()
        save('photo')
        number=p.locator('#moonView svg text').text_content()
        assert len(number)==3 and number.isdecimal() and number[0]!='0'
        assert number==e('rehearsal.story.pipNumber')
        key('Leave')
        exits('survey','mess')
        if mode=='portrait':
            command('read note')
            check_reminder()
            choose('Leave')
        if mode=='phone':
            exits('engine')
            pip()
            assert 'my note and the photo' in line(),line()
            save('found-both')
            choose('Leave')
            exits('mess')
        exits('dock')
        check("!rehearsal.world.here('note') && !rehearsal.story.open")
        save('dock')
        if mode=='portrait':
            command('open locker')
        else:
            tap('locker')
            choices('Look closer','Enter passcode','Knock','Push','Leave')
            choose('Enter passcode')
        check_view()
        save('keypad')
        key('3')
        key('Unlock')
        assert 'all three' in p.locator('#moonView p').inner_text()
        key('Clear')
        for i in '000':key(i)
        key('Unlock')
        check('!rehearsal.story.open&&!S.secrets.includes("locker")')
        save('retry')
        if mode=='landscape':
            key('Leave')
            reload()
            tap('locker')
            choose('Enter passcode')
        if mode=='portrait':
            p.keyboard.press('Escape')
            delay(270)
            command('enter passcode')
            p.keyboard.type('8')
            p.keyboard.press('Backspace')
            p.keyboard.type(number)
            p.keyboard.press('Enter')
        else:
            for digit in number:key(digit)
            key('Unlock')
        delay(670)
        choices('Take both','Take Pip’s key card','Take magnet','Leave')
        save('open')
        check('rehearsal.story.open && S.secrets.filter(x=>x==="locker").length===1')
        if mode=='landscape':
            choose('Take magnet')
            read()
            check('!rehearsal.story.taken.pippass && rehearsal.story.taken.magnet')
            reload()
            tap('locker')
            choices('Take Pip’s key card','Leave')
            choose('Take Pip’s key card')
        else:choose('Take both')
        read()
        check('["magnet","pippass"].every(k=>rehearsal.story.pocket.includes(k))')
        check("document.getElementById('mission').textContent.includes('You have Pip')")
        tap('locker')
        choices('Leave')
        assert 'empty' in line()
        choose('Leave')
        if mode=='portrait':
            exits('nav')
            bag('pippass')
            tap('drawer')
            check('!rehearsal.story.drawer && rehearsal.story.pocket.includes("pippass")')
            exits('dock')
        exits('shield')
        if mode=='portrait':
            bag('magnet')
            tap('grate')
            choose('Take')
            read()
            check('rehearsal.story.pocket.includes("card")')
        exits('engine')
        if mode=='portrait':
            reload()
            check('!rehearsal.story.pipAsked')
            bag('card')
            pip()
            check('rehearsal.story.pocket.includes("pippass") && !S.cards.length')
            bag('pippass')
            pip()
            assert 'before I even asked' in line(),line()
            save('early-return')
            # The direct handover has a longer thank-you. Read both pages
            # and make sure the card waits for the child to finish reading.
            check('READ.open && READ.q.length===2 && !GMQCards.isOpen()')
            p.locator('#cardok').tap()
            delay(360)
            check('READ.open && !GMQCards.isOpen()')
            print('PASS early Bag handover acknowledged before the reward')
        else:
            pip()
            choose('Give Pip the key card')
        assert 'keep the magnet' in line(),line()
        check("!rehearsal.story.pipHelping")
        save('thanks')
        check('rehearsal.story.handed.filter(p=>p.thing==="pippass"&&p.at==="pip").length===1')
        read()
        awarded=prize('Pip')
        save('card')
        if mode=='landscape':
            reload()
            assert prize('Pip')==awarded
            print('PASS interrupted reveal resumed')
        finish_card()
        cards=e('S.cards')
        if mode=='landscape':
            assert cards[0]['id']==first and len(cards)==2
        elif mode=='portrait':
            check('rehearsal.story.pocket.includes("card")')
        else:assert len(cards)==1
        check('rehearsal.story.pocket.includes("magnet") && !rehearsal.story.pocket.includes("pippass")')
        check("!document.getElementById('mission').textContent.includes('Pip needs')")
        save('returned')
        reload()
        pip()
        assert 'engine' in line().lower(),line()
        choose('Leave')
        check('!GMQCards.isOpen() && !S.cards.some(c=>c.unseen)')
        check('!Object.values(S.done).some(Boolean)')
        check("!Object.keys(localStorage).some(k=>/kis-(objects|samples|tess|cadet)-/.test(k))")
        assert e('S.cards')==cards
        print('PASS one gift, magnet retained, engine talk and own save, no training credit')
    except Exception:
        print(errors, ' '.join(p.locator('body').inner_text().split())[-470:])
        save('failure')
        raise
    finally:
        browser.close()
