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
                 'link':(390,614),'home':(390,660),'sight':(1024,768),'small':(390,660),'upright':(768,1024),'talk':(390,660),'cells':(768,1024),'returning':(1024,768),'paths':(1024,768),'old':(390,660),'case':(1024,768),'travel':(768,1024),'fittings':(1024,768),'resume':(390,660),'zoom':(393,694),'shield':(1024,768),'bagfit':(900,720)}[mode]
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
    ctx=browser.new_context(viewport={'width':width,'height':height},has_touch=True,is_mobile=True,offline=not local)
    p=ctx.new_page()
    if not local:ctx.route('**/*',lambda r:r.fulfill(path=html,content_type='text/html') if r.request.url==url else r.abort())
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(24000)
    e=p.evaluate
    delay=p.wait_for_timeout
    def save(name):
        p.screenshot(path=here/"polish"/f'{mode}-{name}.jpg',quality=88)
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
        if mode=='old':
            assert local
            p.goto('http://127.0.0.1:4188/v5.html',timeout=120000)
            delay(1150)
            check('S.tally.layout===5')
            tap('cap')
            choose('Take')
            read()
            before=e('[rehearsal.story.pipNumber,S.secrets]')
            # Walk right against the old wall where boots could overlap a box.
            e('rehearsal.engine.walkTo(740,452,()=>save())')
            wait()
            print('Before',e('[S.tally.x,S.tally.y]'))
            save('behind')
            p.goto(url,timeout=120000)
            delay(1300)
            check('S.tally.layout===6 && S.tally.y>535 && rehearsal.story.taken.cap')
            assert before==e('[rehearsal.story.pipNumber,S.secrets]')
            save('clear')
            reload()
            print('PASS old save on new floor')
            sys.exit(0)
        if mode=='resume':
            assert local
            p.goto('http://127.0.0.1:4188/before.html',timeout=120000)
            delay(1200)
            check('S.tally.layout===4')
            tap('dock_tunnel')
            choose('Push')
            choose('Leave')
            tap('cap')
            choose('Take')
            read()
            tap('calib')
            choose('Leave')
            before=e('[S.tally.x,S.tally.y,rehearsal.story.pipNumber,S.secrets]')
            print('Original guest',before[:2])
            p.goto(url,timeout=120000)
            delay(1300)
            check('S.tally.layout===6 && rehearsal.story.moved && rehearsal.story.taken.cap')
            assert before[2:]==e('[rehearsal.story.pipNumber,S.secrets]')
            check('rehearsal.story.pocket.includes("cap") && S.tally.x<1050')
            save('restored')
            tap('dock_tunnel')
            choose('Leave')
            reload()
            print('PASS old pushed crate, Bag, finds, passcode and feet migrated')
            sys.exit(0)
        p.goto(url,timeout=120000)
        delay(950)
        check("S.tally.room==='ks_dock' && rehearsal.story.room==='dock' && !S.cards.length")
        check("KEY.includes('kis-fg-01-')&&!!localStorage['kis-fg-story-01']")
        check("!rehearsal.world.deck().some(c=>/tunnel|store/.test(c.id))")
        check("!hereWords().some(x=>/sample|tunnel|steps|spare tubes/i.test(x[0]))")
        save('arrival')
        def menu():
            choices('Push','Open','Take','Leave')
        def crew():
            read()
            pos=e("""()=>{const el=rehearsal.engine.roomEls[S.tally.room].querySelector('.mate img'),b=el.getBoundingClientRect();
               return [b.x+b.width/2,b.y+b.height*.53]}""")
            p.touchscreen.tap(*pos)
            wait()
            print(line())
        if mode in ('talk','returning'):
            if mode=='returning':
                for phase in ('new','again','reopened'):
                    if phase=='reopened':
                        p.close()
                        p=ctx.new_page()
                        p.on('pageerror',lambda err:errors.append(str(err)))
                        e=p.evaluate
                        delay=p.wait_for_timeout
                        p.goto(url,timeout=120000)
                        delay(1300)
                    for target in ('jo','supply_d','cap'):
                        tap(target)
                        stats=e("""()=>[READ.wait,document.querySelector('#cardok').disabled,
                         document.querySelector('#roomReading [data-tb]').disabled,
                         document.querySelector('#cardrow').dataset.wait]""")
                        print(phase,target,stats,line())
                        assert line()
                        if phase=='new':
                            assert stats[0]=={'jo':3500,'supply_d':1300,'cap':2900}[target],stats
                        else:
                            assert stats[1:]==[False,False,''],stats
                        choose('Leave')
                print('PASS original timer durations. Disabled state recorded after the approach.')
            if mode=='talk':
                tap('jo')
                choose('Other questions')
                choose('How can I fly my ship?')
                choose('What about my shield?')
                print(line())
                assert 'Firefly' in line() and 'Ask Jo' not in line()
                save('jo')
                choose('Leave')
                tap('cap')
                choose('Take')
                read()
                bag('cap')
                crew()
                assert 'woolly hat' in line()
                save('sam')
                read()
                check('rehearsal.story.pocket.includes("cap") && document.querySelector("#aim").hidden')
                crew()
                assert 'flying' in line()
                choose('Leave')
                exits('shield')
                save('bay')
                crew()
                choose('Can I help?')
                print(line())
                assert 'Which crew' in line()
                save('help')
                choose('The mechanic')
                print(line())
                save('mechanic')
                read()
                crew()
                choose('Can I help?')
                choose('The little ship')
                print(line())
                save('rocks')
                read()
        if mode in ('sight','upright','small'):
            tap('locker')
            choose('Look closer')
            delay(450)
            assert 'Pip' in line()
            save('pip')
            choices('Look closer','Enter passcode','Knock','Push','Leave')
            check("""document.querySelector('.padDetail')&&document.querySelector('#cardtext').scrollHeight<=document.querySelector('#cardtext').clientHeight+1""")
            choose('Leave')
            tap('dock_tunnel')
            choose('Push')
            delay(1200)
            save('hole')
            check("""document.querySelector('[data-prop=steps]').getBoundingClientRect().bottom <
                document.querySelector('#cardbox').getBoundingClientRect().top""")
            choose('Leave')
            exits('shield')
            save('room')
            tap('button')
            assert 'green button' in line(),line()
            save('button')
            choose('Leave')
            tap('poster')
            choose('Look behind')
            save('paper')
            choose('Press')
            read()
            save('light')
            tap('battle')
            save('field')
            choose('Leave')
            exits('dock')
            tap('dock_tunnel')
            save('lit')
            choose('Go down')
            wait()
            check("rehearsal.story.room==='tunnel'")
            print('PASS sight lines, locker, stairs, switch and rock screen')
        if mode=='paths':
            for moved in (False,True):
                check("""(()=>{
                    const engine=rehearsal.engine,room=engine.ROOMS.ks_dock;
                    for(let x=460;x<824;x+=4)for(let y=450;y<530;y+=4)
                      if(engine.walkable(room,x,y))return false;
                    for(let x=rehearsal.story.moved?202:342;x<900;x+=4)for(let y=820;y<997;y+=4)
                      if(engine.walkable(room,x,y))return false;
                    return true;
                })()""")
                print('Both footprints kept clear, moved',moved)
                if not moved:
                    tap('supply_a')
                    save('back')
                    choose('Leave')
                    tap('supply_g')
                    save('front')
                    choose('Leave')
                    tap('dock_tunnel')
                    choose('Push')
                    choose('Leave')
                    reload()
            exits('shield')
            choose('Zoom +')
            delay(700)
            for key in ('battle','grid','poster'):
                # Pan with the avatar, then inspect from the ordinary walk-up point.
                e("act("+repr('look at '+e("rehearsal.world.here('"+key+"').name"))+")")
                wait()
                print(key,line())
                assert line()
                save(key)
                choose('Leave')
            print('PASS approaches')
        if mode in ('home','case','travel'):
            def closeup():
                p.locator('dialog[open] [role=img]').wait_for(state='visible',timeout=4000)
                check("""[...document.querySelectorAll('dialog[open] button:not([hidden]),dialog[open] [role=img]')].filter(b=>b.offsetWidth).every(b=>{
                    const r=b.getBoundingClientRect();return r.top>=0 && r.bottom<=innerHeight && r.left>=0 && r.right<=innerWidth})""")
            if mode!='case':
                tap('earth')
                print(line())
                assert 'Earth' in line()
                choose('Look closer')
                closeup()
                save('earth')
                choose('Leave')
                tap('cap')
                print(line())
                assert 'woolly hat' in line()
                check('document.querySelector(".pocketPicture").naturalWidth>0')
                save('hat')
                choose('Take')
                read()
                check('rehearsal.story.pocket.includes("cap")')
                exits('mess')
                tap('spoon')
                assert 'spoon' in line()
                choose('Leave')
                exits('dock')
            exits('shield')
            save('bay')
            tap('button')
            print(line())
            assert 'green button' in line()
            check('document.querySelector(".pocketPicture").naturalWidth>0')
            save('button')
            choose('Take')
            read()
            check('rehearsal.story.pocket.includes("button")')
            for key in ('grate','well'):
                tap(key)
                closeup()
                save(key)
                check('document.querySelector("dialog[open] [data-bars]")!==null')
                choose('Look closer')
                closeup()
                save(key+'-detail')
                choose('Leave')
            tap('poster')
            print(line())
            choose('Look behind')
            choose('Press')
            read()
            check("rehearsal.story.light")
            save('switch')
            reload()
            tap('display_shield')
            save('exhibit')
            assert p.get_by_role('button',name='Back to bay',exact=True).is_visible()
            print('PASS illustrations, fitting, switch and names')
        if mode=='fittings':
            for command,phrase in [('look behind lower left crate','cheek'),('look behind first floor crate','cheek'),('look under upper right crate','underneath'),('look under third floor crate','knees')]:
                e('act('+repr(command)+')')
                wait()
                assert phrase in line(),line()
                menu()
                print(command,line())
                choose('Leave')
            check('!rehearsal.story.moved && !S.kisSample')
        if mode=='cells':
            exits('shield')
            tap('battle')
            choose('Try it')
            delay(700)
            save('before')
            def keys():
                return [p.get_by_role('button',name=k,exact=True).bounding_box()['y'] for k in ('1','Charge')]
            start=keys()
            choose('1')
            choose('Charge')
            delay(900)
            save('retry')
            print('Key and Charge Y coordinates',start,keys())
            assert keys()==start
        if mode=='shield':
            tap('jo')
            choose('How can I help?')
            p.set_viewport_size(dict(width=768,height=1024))
            delay(800)
            save('rotate')
            choose('Help the Firefly')
            assert 'beside me' in line(),line()
            choose('Got it')
            p.set_viewport_size(dict(width=390,height=660))
            delay(900)
            tap('rescue_monitor')
            choose('Repair shield')
            delay(600)
            check("getComputedStyle(document.getElementById('side')).visibility==='hidden'")
            def levels():
                return list(map(int,p.locator('.sr-level').all_text_contents()))
            def point(n):
                b=p.locator('.sr-level').nth(n).bounding_box()
                return [round(b['x']+b['width']/2),round(b['y']+b['height']/2)]
            def hit(n):
                p.touchscreen.tap(*point(n))
                delay(270)
            a=levels()
            print('First deal',a)
            hit(a.index(min(a)))
            delay(350)
            check('document.querySelector(".sr").dataset.step==="balance"')
            a=levels()
            donor=a.index(max(a))
            receive=a.index(min(a))
            save('choose')
            xy=point(receive)
            hit(donor)
            save('selected')
            print('Target centre before and after selecting',xy,point(receive))
            assert abs(xy[1]-point(receive)[1])<=1
            hit(receive)
            save('transfer')
            assert levels()[donor]==a[donor]-1 and levels()[receive]==a[receive]+1
            choose('Back to dock')
            read()
            tap('rescue_monitor')
            choose('Continue repair')
            assert levels()[donor]==a[donor]-1 and levels()[receive]==a[receive]+1
            print('PASS rotation, stable transfer and resume')
        if mode=='bagfit':
            tap('wing')
            choose('Open')
            choose('Take the wrench')
            read()
            tap('cap')
            choose('Take')
            read()
            p.tap('#packBtn')
            p.tap('[data-inv="kis:wrench"]')
            for w,h in [(900,720),(390,660)]:
                p.set_viewport_size(dict(width=w,height=h))
                delay(600)
                save(str(w))
                check('''document.querySelectorAll('.invn').length>=2 &&
                     [...document.querySelectorAll('.invn')].every(el=>el.scrollWidth<=el.clientWidth+1)''')
            print('PASS item titles inside Bag tiles')
        if mode=='fittings':
            # Knock, try a wrong number then unlock the actual saved locker.
            tap('locker')
            choose('Knock')
            choose('Enter passcode')
            number=e('rehearsal.story.pipNumber')
            def press(k):
                p.locator('#moonView').get_by_role('button',name=k,exact=True).tap()
                delay(140)
            for digit in number:press(str((int(digit)+1)%10))
            press('Unlock')
            check('!rehearsal.story.open')
            delay(450)
            for digit in number:press(digit)
            press('Unlock')
            delay(670)
            choices('Take both','Take Pip’s key card','Take magnet','Leave')
            save('shelf')
            choose('Take both')
            read()
            check('["magnet","pippass"].every(k=>rehearsal.story.pocket.includes(k))')
            tap('calib')
            choose('Look under the wing')
            assert 'My Ship' not in line(),line()
            choose('Open the small door')
            assert 'My Ship' not in line(),line()
            save('underwing')
            choose('Take the wrench')
            read()
            check("rehearsal.story.taken.wrench")
            reload()
            exits('nav','dock','mess','dock','shield','dock')
            check("rehearsal.story.open && rehearsal.story.taken.wrench")
            save('return')
            print('PASS locker, hatch and all three doorways, both directions')
        if mode in ('zoom','link'):
            choose('Zoom +')
            delay(800)
            save('closer')
            tap('locker')
            save('locker')
            choose('Leave')
            tap('dock_tunnel')
            menu()
            choose('Push')
            delay(1100)
            save('discovery')
            check('rehearsal.story.moved')
            assert 'secret staircase!' in line(),line()
            check('''document.querySelector('[data-prop="steps"]').getBoundingClientRect().bottom <
                     document.querySelector('#cardbox').getBoundingClientRect().top''')
            choices('Go down','Leave')
            choose('Leave')
            print('PASS zoom, locker and staircase')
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
            assert 'secret staircase!' in line()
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
        if mode=='phone':
            tap('supply_b')
            menu()
            check("document.getElementById('card').getBoundingClientRect().bottom>=innerHeight-1")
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
