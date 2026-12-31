"""Touch journeys through a self-contained, offline review build. No live accounts."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import argparse,re,shutil
from patrol_check import patrol,save_one

def play(p,opts):
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    def serve(route):
        if route.request.resource_type!='document':
            return route.abort()
        path=(opts.previous or opts.html).resolve()
        # These historical journeys exercise the original numbers.
        # The full qualify route uses the unmodified random deal.
        if opts.journey in ('waves','share'):
            html=path.read_text().replace('AsteroidField.draw()', 'AsteroidField.draw(()=>0)').replace('BackupGrid.draw()', 'BackupGrid.draw(()=>0)')
            return route.fulfill(body=html,content_type='text/html')
        route.fulfill(path=path)
    p.route('**/*',serve)
    # A slow archived-client tap may finish rendering just as the reading guard clears.
    p.set_default_timeout(60000 if opts.journey in ('air','alloc','circuit','engine','exhibits','qualify','shuttle','share','waves','cargo','photos','sandwich') else
                          20000 if opts.journey in ('alloc','air','day','cannons','fuel') else 7200)
    p.goto('http://localhost:8964/flight/',timeout=120000 if opts.journey in ('air','alloc','circuit','exhibits','day','cannons','qualify','shuttle','share','waves','cargo','photos','sandwich') else 45000)
    e=p.evaluate
    def photo(name):
        if opts.out:
            opts.out.mkdir(exist_ok=True,parents=True)
            p.screenshot(path=opts.out/(str(opts.width)+'-'+name+'.jpg'),quality=88)
    def check(expr):
        assert not errors,errors
        assert e(expr),(expr,e('[TS().room,TS().x,TS().y,READ.open,document.body.innerText.slice(-260)]'))
    def reset():
        p.wait_for_timeout(640)
        assert not errors,errors
        e('''()=>{
          if(!READ.on)throw Error("Expected the guest reading guard");
          window.badFeet=[];
          function test(){
            const a=rehearsal.engine,s=TS();
            if(!a.walkable(a.ROOMS[s.room],s.x,s.y)) badFeet.push([s.room,s.x,s.y]);
            requestAnimationFrame(test);
          }
          test();
        }''')
    def wait():
        p.wait_for_timeout(220)
        for _ in range(200):
            if e('!rehearsal.engine.busy&&!rehearsal.engine.walking'):break
            p.wait_for_timeout(70)
        else:raise AssertionError('walk stalled')
        p.wait_for_timeout(275)
        check('!badFeet.length')
    def btn(name):
        p.get_by_role('button',name=name,exact=True).tap()
        p.wait_for_timeout(350)
        assert not errors,errors
    def rescue():
        if opts.previous:
            edge(1388,880)
            btn('Look at the pad' if p.get_by_role('button',name='Look at the pad',exact=True).is_visible() else 'Help Shuttle 3')
            return
        if e("!S.done.calib && !rehearsal.story.joRescue && rehearsal.story.shuttleRepair.phase==='find'"):
            touch('jo')
            assert 'out in space' in p.locator('#cardtext').inner_text()
            btn('How can I help?')
            assert 'computer' in p.locator('#cardtext').inner_text()
            btn('Help the Firefly');btn('Got it')
            check('rehearsal.story.joRescue && !S.done.calib')
        touch('rescue_monitor')
        check('TS().x===1464 && TS().y===589')
    def crate(i):
        offset=e('rehearsal.story.cargoOffset||0')
        ids=[0,1,2,3,4,6,8,9,10]
        if i in ids:i=ids[(ids.index(i)-offset)%len(ids)]
        p.locator('#load button,.cl [data-crate]').nth(i).tap()
    def start_cargo():
        touch('cargo')
        if p.get_by_role('button',name='Load the lift',exact=True).is_visible():btn('Load the lift')
    def finish_cargo():
        check('rehearsal.story.loaded')
        if p.locator('.cl .sr-main').is_visible():btn('Collect my battle card');reward()
    def cargo_total(value):
        if p.locator('.cl').count():
            for digit in str(value):p.locator(f'.cl [data-unit="{digit}"]').tap()
        else:p.locator('#actions input').fill(str(value))
        btn('Weigh')
    def finish_text():
        if p.locator('#closeLook[open] .dock-paper').count():btn('Back to the room')
        for _ in range(5):
            if not e('READ.open'):return
            p.locator('#cardok').tap(timeout=12000)
            p.wait_for_timeout(310)
        check('!READ.open')
    def touch(key):
        finish_text()
        coords=e('''key=>{
          const s=rehearsal.world.here(key);
          if(!s)return null;
          const [x,y,u,v]=s.box,b=document.querySelector('.rm-stage').getBoundingClientRect();
          return [Math.round(b.left+(x+u)/4000*b.width),Math.round(b.top+(y+v)/2250*b.height)];
        }''',key)
        assert coords,(key,e('TS().room'))
        p.touchscreen.tap(*coords)
        wait()
        if key=='jo' and opts.journey!='shuttle' and opts.journey!='qualify' and p.get_by_role('button',name='Other questions',exact=True).is_visible():
            btn('Other questions')
    def point(x,y):
        return e('''([x,y])=>{
            const b=document.querySelector('.rm-stage').getBoundingClientRect();
            return [b.x+x*b.width/2000,b.y+y*b.height/1125].map(Math.round)
        }''',[x,y])
    def edge(x,y):
        finish_text()
        u,v=point(x,y)
        if not 5<u<opts.width-5:
            # Move the camera with an ordinary tap on clear floor.
            p.touchscreen.tap(72 if u<5 else opts.width-72,point(1000,555)[1])
            wait()
            u,v=point(x,y)
        assert 0<u<opts.width and 0<v<p.viewport_size["height"],(u,v,x,y)
        p.touchscreen.tap(u,v)
        wait()
    def room(name):
        check('TS().room==="ks_'+name+'"&&rehearsal.story.room==="'+name+'"')
        print('room',name)
        photo(name)
    def go(name):
        prev=e('rehearsal.story.room')
        touch(prev+'_'+name)
        room(name)
        check('!READ.open')
    def wedge(i):
        import math
        b=p.locator('.sr-dial').bounding_box()
        r=min(b['width']/420,b['height']/400)*132
        a=(i+.5)*math.tau/5
        p.touchscreen.tap(round(b['x']+b['width']/2+r*math.sin(a)),round(b['y']+b['height']/2-r*math.cos(a)))
    def units(panel,n):
        for d in str(n):p.locator(f'{panel} [data-unit="{d}"]').tap()
    def station(which,choice='Try it'):
        touch(which);btn(choice)
        check('document.getElementById("closeLook").open')
    def tapkey(label):
        p.locator('#shieldDesk').get_by_role('button',name=label,exact=True).tap()
    def digits(value):
        for digit in str(value):tapkey(digit)
    def aim(name):
        finish_text()
        p.tap('#packBtn')
        p.tap('[data-inv="kis:'+name+'"]')
        p.tap('[data-iv=use]')
        p.wait_for_timeout(420)
        if opts.prior:
            btn('Use')
        elif name in ('magnet','string') and e("['magnet','string'].every(k=>rehearsal.story.pocket.includes(k))"):
            alternative='Untie' if e('!!rehearsal.story.tied') else 'Join with…'
            assert p.get_by_role('button',name=alternative,exact=True).is_visible()
            btn('Use')
        else:
            check('!READ.open && document.getElementById("aim").innerText.includes("Cancel")')
        assert p.locator('#aim').is_visible()
    def use(name,spot):
        aim(name)
        if spot=='robot':edge(352,733)
        else:touch(spot)
    def reward():
        finish_text()
        p.locator('#gmqc-add').wait_for(state='visible',timeout=25000)
        photo('card-'+str(e('S.cards.length')))
        p.locator('#gmqc-add').tap(timeout=25000)
        for _ in range(100):
            if e('!GMQCards.isOpen() && !widget'):return
            p.wait_for_timeout(100)
        raise AssertionError('Card stayed open')
    def body():
        return e('''()=>{
            const b=rehearsal.engine.roomEls.ks_shield.querySelector('[data-art="robot"]').getBoundingClientRect()
            return [TS().rx,TS().ry,b.width,b.height,b.x,b.y].map(v=>+v.toFixed(2))
        }''')
    # Older, archived studies led straight to the dock. Use the actual
    # opening controls once on a new game. Reload must never need them again.
    if p.locator('#cadpick').is_visible():
        btn('Cadet 8' if opts.journey=='day' else 'Cadet 1')
        btn('Skip')
        if opts.journey in ('engine','day','qualify') or (opts.journey=='shuttle' and opts.width==390):p.locator('[data-ship]').first.tap()
        else:btn('Later')
    reset()
    finish_text()
    try:
        room('dock')
        check('rehearsal.world.deck().length===9')
        if opts.journey=='exhibits':
            # Use ordinary doors and touches. Never grant equipment or inject progress.
            def display(rid,system):
                assert e("TS().room")=='ks_'+rid
                state='JSON.stringify([S.parts,S.pv,S.kisDraws,S.cards,S.done,rehearsal.story])'
                before=e(state)
                touch('display_'+rid)
                case=p.locator('#exhibit[open]')
                case.wait_for(timeout=8000)
                rows=e('sys=>PVER[sys]',system)
                assert case.locator('[data-variant]').count()==len(rows)==4
                assert all(name in case.inner_text() for name,*_ in rows)
                check('!READ.open && !document.querySelector("#closeLook[open]")')
                photo(rid+'-wall')
                check('document.querySelector("#exhibit").scrollWidth<=document.querySelector("#exhibit").clientWidth+1')
                # Every picture must respond without leaving the wall.
                for i in (0,2,3,1):
                    item=case.locator(f'[data-variant="{i}"]')
                    item.tap()
                    p.wait_for_timeout(100)
                    assert case.is_visible() and item.get_attribute('aria-pressed')=='true'
                    assert case.locator('[data-variant][aria-pressed=true]').count()==1
                    name,hp,ap,_=rows[i]
                    assert name in item.inner_text()
                    assert f'{hp} HP' in item.inner_text() and f'{ap} AP' in item.inner_text()
                    assert 'Tap a picture' not in case.locator('.ex-read').inner_text()
                    if i==3:photo(rid+'-gold')
                last=case.locator('.ex-read').inner_text()
                case.locator('.ex-rule').tap()
                assert ('three Shield tasks' if rid=='shield' else 'three Engine tasks' if rid=='engine' else 'After three tasks') in case.locator('.ex-read').inner_text()
                if rid=='shield':photo('rule')
                btn('Back to comparison')
                assert case.locator('.ex-read').inner_text()==last
                if rid=='engine':
                    p.keyboard.press('Escape')
                else:
                    case.get_by_role('button',name='Back to bay',exact=True).tap()
                case.wait_for(state='hidden')
                p.wait_for_timeout(300)
                assert before==e(state),'A comparison changed progress or possessions'
                print('PASS',system,'walked, inspected 4, left, same saved decisions')
            go('shield')
            display('shield','Shield')
            go('engine')
            display('engine','Engine Core')
            go('shield');go('weapons')
            display('weapons','Weapons')
            go('shield');go('dock');go('nav')
            display('nav','Navigation')
            touch('nav_power')
            check('!rehearsal.story.loaded')
            start_cargo()
            for i in [0,1,2,4,5,7,9]:crate(i)
            cargo_total(30)
            finish_cargo()
            go('power')
            display('power','Power')
            go('nav');go('dock')
            print('PASS Cargo gate and return to dock')
        elif opts.journey=='cargo':
            def pick(*ids):
                for i in ids:crate(i)
            def total(n):
                cargo_total(n)
            if opts.prior:
                go('mess')
                if opts.out:
                    (opts.out/'dining-shell.svg').write_text(e("decodeURIComponent(window.stationRooms.mess.split(',')[1])"))
                go('survey');go('mess');go('engine');go('mess');go('dock')
                go('nav');touch('cargo');photo('empty')
                pick(5,7,0,2,3,6,9);total(27);photo('right')
                print('27 tons',e('document.querySelector("#msg").innerText'))
                total(30);photo('wrong')
                pick(2,1);photo('swap')
                assert p.locator('#actions input').input_value()=='30'
                btn('Weigh');check('!rehearsal.story.loaded');photo('29')
                pick(0,4);btn('Weigh');check('rehearsal.story.loaded')
                photo('sent')
                print('PASS reproduced reusing the same 30 across two exchanges')
            else:
                go('nav');touch('cargo')
                if not opts.previous:
                    btn('Why 30 tons?');photo('balance');btn('Leave')
                    person=e("rehearsal.engine.matesAt().find(m=>m.id==='worker')")
                    p.touchscreen.tap(*point(person['x'],person['y']-person['h']/2));wait()
                    btn('Cargo lift');btn('How much can it carry?');photo('ask-sal')
                    assert '30 tons' in p.locator('#cardtext').inner_text()
                    btn('Leave');start_cargo()
                earlier=e('[S.cadet,S.ship,S.cards,S.parts,S.launched,rehearsal.story.shieldPractice]')
                def snapshot(label):
                    check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                    check('Array.from(document.querySelectorAll(".cl button")).filter(b=>b.offsetWidth).every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)')
                    photo(label)
                pick(5,7,0,2,3,6,9)
                if opts.previous:
                    p.locator('#actions input').fill('27');photo('draft')
                    btn('Leave');opts.previous=None;p.reload(timeout=120000);reset();room('nav');touch('cargo')
                    assert p.locator('#cl-total').inner_text()=='27'
                    btn('Weigh')
                else:
                    total(30);snapshot('wrong');total(27)
                snapshot('right')
                assert 'Yes, 27 tons!' in p.locator('.sr-feedback').inner_text()
                pick(2,1);snapshot('change')
                assert p.locator('#cl-total').inner_text()=='?'
                btn('Weigh');check('!rehearsal.story.loaded')
                btn('Help');snapshot('help')
                p.locator('.cl [data-unit="2"]').tap()
                btn('Leave');go('dock');p.reload(timeout=120000);reset();go('nav');touch('cargo')
                snapshot('resume')
                assert p.locator('#cl-total').inner_text()=='2'
                assert '27 − 5 + 7' in p.locator('.cl-swap').inner_text()
                total(9);snapshot('second')
                assert 'Yes, 29 tons!' in p.locator('.sr-feedback').inner_text()
                pick(0,4);snapshot('ready')
                assert '29 − 3 + 4' in p.locator('.cl-swap').inner_text()
                total(30);check('rehearsal.story.loaded');photo('loaded')
                btn('Collect my battle card');reward();photo('return')
                check('S.cards.length===1&&S.done.cargo')
                assert earlier==e('[S.cadet,S.ship,S.cards.slice(0,-1),S.parts,S.launched,rehearsal.story.shieldPractice]')
                print('PASS measured load, changes, resume, two swaps and separate progress')
            go('power')
        elif opts.journey=='engine':
            order=['starmap','species','core'] if opts.standard else ['core','species','starmap']
            ship=e('S.ship')
            def pipes():
                touch('species');btn('Scan pipes')
                def hit(k):p.locator('.heatDesk [data-action="'+k+'"]').tap()
                def num(n):
                    for x in str(n):hit('digit'+x)
                counts=e('Array.from(document.querySelectorAll(".heatDesk .rail"),r=>r.querySelectorAll(".spot").length)')
                assert len(counts)==4 and min(counts)>0
                for i,n in enumerate(counts):hit('bar'+str(i*8+n-1))
                hit('check');high=counts.index(max(counts));hit('first'+str(high))
                other=e('rehearsal.story.heat.other')
                gap=counts[high]-counts[other]
                assert not e('!!S.done.species')
                num(gap);hit('send');photo('pipes')
                assert 'Optional test' in p.locator('.heatFoot').inner_text()
                check("getComputedStyle(document.querySelector('#closeLook .return')).backgroundColor==='rgb(255, 218, 123)'")
                check('S.done.species')
                original=e('S.log.at(-1)')
                hit('extra');hit('help');num(gap*2);hit('send')
                assert e('S.log.at(-1)')==original and not original['help'] and original['tries']==3
            def sockets():
                touch('core');btn('Look inside')
                desk=p.locator('#engineDesk')
                labels=desk.locator('.engineSocket').evaluate_all('xs=>xs.map(x=>x.ariaLabel)')
                counts=[sum(x.startswith(name) for x in labels) for name in ('Diamond','Circle','Triangle','Square')]
                assert min(counts)>0
                def plug(i,n):
                    desk.locator('.plugChoice').nth(i).tap()
                    desk.locator('.plugDigits').get_by_role('button',name=str(n),exact=True).tap()
                for i,n in enumerate(counts):plug(i,n if i>1 else counts[1-i])
                btn('Test plugs');check('!S.done.core')
                btn('Help');plug(0,counts[0]);plug(1,counts[1]);btn('Test plugs')
                check('S.done.core && S.log.at(-1).help && S.log.at(-1).misses===1')
                photo('sockets')
            def trip():
                touch('starmap');photo('trip-brief');btn('Try a flight')
                def hit(k):p.locator('.starPilot button:not(.laneHit)[data-flight="'+k+'"]').tap()
                def fly():
                    for v in str(sum(e('Array.from(document.querySelectorAll(".addend"),x=>Number(x.textContent))'))):
                        hit('digit'+v)
                    hit('fly')
                    p.locator('[data-flying]').wait_for(state='detached',timeout=18000)
                fly();hit('next');check('!S.done.starmap')
                hit('choose1' if opts.standard else 'choose0')
                fly();hit('next');check('!S.done.starmap')
                over=e('rehearsal.story.starTrip.maps[2].findIndex(a=>a.reduce((x,y)=>x+y)>40)')
                hit('choose'+str(over));fly()
                check('!S.done.starmap')
                hit('choose'+str(1-over));fly()
                assert 'of 3 tasks' in p.locator('.pilotTask').inner_text()
                photo('three-lights')
                check('S.done.starmap && !S.log.at(-1).help && S.log.at(-1).overLimitWithCorrectSum===1')
                before=e('S.log.at(-1)')
                hit('next');hit('help');fly()
                assert e('S.log.at(-1)')==before
            if opts.standard:go('mess');go('survey')
            else:go('shield');go('engine')
            for i,task in enumerate(order):
                if task=='starmap' and i:go('mess');go('survey')
                if task=='species' and opts.standard:go('mess');go('engine')
                {'core':sockets,'species':pipes,'starmap':trip}[task]()
                check('!GMQCards.isOpen()')
                btn('Back to the room')
                p.locator('#cardok:enabled').wait_for(timeout=10000)
                text=' '.join(p.locator('#cardtext p:not(#cardn)').all_inner_texts())
                print('Notice',text)
                assert f'{i+1} of 3' in text and 'Engine Core' in text
                if i==2:assert 'Pip' in text
                photo(f'job-{i+1}')
                assert e('S.cards.filter(c=>c.st).map(c=>c.task)')==order[:i+1]
                assert e('S.log.map(l=>l.task)')==order[:i+1]
                if i==0:
                    before=e('S.cards[0].id');p.reload(timeout=80000);reset()
                    assert before==e('S.cards[0].id')
                reward()
                if not opts.standard and i==1:
                    assert 'Star Map' in p.locator('#cardtext').inner_text()
                    btn('Where’s the Star Map?')
                    assert 'Dining Hall' in p.locator('#cardtext').inner_text()
                    btn('Leave')
            if not opts.standard:go('mess');go('engine')
            check("S.parts.includes('Engine Core') && !S.pv?.['Engine Core']")
            if opts.out:
                import json
                (opts.out/'completed.json').write_text(json.dumps(e('(({plugs,heat,starTrip})=>({plugs,heat,starTrip}))(rehearsal.story)'),indent=1)+'\n')
            def pip(action):
                if opts.standard:
                    p.tap('#acts');p.locator('#nouns [data-w="pip"]').wait_for(timeout=4000)
                    photo('actions')
                    p.tap('#nouns [data-w="pip"]')
                else:
                    person=e("rehearsal.engine.matesAt().find(m=>m.id==='worker')")
                    x,y=point(person['x'],person['y']-person['h']/2)
                    p.touchscreen.tap(x,y)
                wait();photo('pip');btn(action)
                p.locator('#coach[open]').wait_for(timeout=8000)
            pip('Choose my engine');photo('choices')
            assert not p.locator('[data-coach=challenge]').count()
            assert p.locator('#coach [data-token]').count()==10
            for j in range(4):p.locator(f'#coach [data-shield="{j}"]').tap()
            btn('Later');wait();check('!S.kisEngine.choice')
            pip('Choose my engine')
            btn('Take Standard' if opts.standard else 'Lucky Draw')
            if not opts.standard:photo('spin')
            p.locator('[data-coach=carry]').wait_for(timeout=13000)
            photo('reserved')
            choice=e('S.kisEngine.choice')
            check("!S.pv?.['Engine Core'] && !S.kisGoldLesson")
            p.reload(timeout=80000);reset();room('engine')
            assert choice==e('S.kisEngine.choice') and ship==e('S.ship')
            pip('See my engine')
            btn('Back to the bay');wait()
            go('shield');go('dock')
            edge(1388,880);check("!S.pv?.['Engine Core']")
            btn('Add Engine Core');p.wait_for_timeout(850);photo('installed')
            assert '1 of 5' in p.locator('#closeLook').inner_text()
            btn('Test my engine');p.wait_for_timeout(1080);photo('test')
            btn('Leave');wait()
            p.reload(timeout=80000);reset();room('dock');photo('dock-finished')
            assert choice['i']==e("S.pv['Engine Core'].i")
            check("S.pvN===1 && S.cards.length===3 && S.log.length===3 && !S.launched")
            assert p.locator('.mounted-core').count()>=1
            p.tap('#moreBtn');p.tap('#m_ship')
            p.locator('.kis-course').wait_for(timeout=8000)
            photo('menu')
            assert e("PVER['Engine Core'][S.pv['Engine Core'].i][0]") in p.locator('.kis-course').inner_text()
            print('PASS',order,choice,e('S.log'))
        elif opts.journey=='qualify':
            # One cadet, one continuous walk. Check the words on the actual
            # reading card after returning from each successful test.
            def observed_rewards():
                print('Observed',e('({jobIds:Object.keys(S.done||{}).filter(k=>S.done[k]),cards:S.cards.length,jobCards:S.cards.filter(c=>c.st).length,logEntries:S.log.length})'))
            observed_rewards()
            if not opts.prior:
                p.locator('#trailBtn').tap()
                check("MENU.open==='mission'")
                edge(1000,900)
                wait()
                check("!MENU.open && !document.body.dataset.tray")
                print('PASS Mission closed on room tap before training')
            jobs=['grid','calib','battle'] if opts.grid_first else ['calib','battle','grid']
            def progress(count):
                task=jobs[count-1]
                btn('Back to dock' if task=='calib' else 'Back to Shield Bay')
                check('!document.getElementById("closeLook").open')
                if opts.prior:
                    check('!READ.open')
                    return
                p.locator('#cardok:enabled').wait_for(state='visible',timeout=12000)
                check('READ.open')
                text=' '.join(p.locator('#cardtext p:not(#cardn)').all_inner_texts())
                photo(f'shield-{count}-of-3')
                assert 'shield' in text.lower() and f'{count} of 3' in text,text
                if count==3:assert 'Coach Rae' in text and 'Shield Bay' in text,text
                print('PASS',text)
                observed_rewards()
                assert e('S.log.map(l=>l.task)')==jobs[:count]
                assert e('S.cards.filter(c=>c.st).map(c=>c.task)')==jobs[:count]
                assert e('S.cards.at(-1).task')==task
                if task=='calib' and opts.leave_before_test:
                    before=e('S.cards.at(-1).id')
                    p.reload(timeout=120000);reset()
                    assert before==e('S.cards.at(-1).id')
                    print('PASS closed with first card unseen, returned to same award')
                reward()
                assert e('GMQCards.unseen(S.cards).length')==0
                print('PASS card accepted, saved evidence',e('S.log.at(-1)'))
                if task=='calib':
                    p.locator('#moreBtn').tap();p.locator('#m_cards').tap()
                    p.locator('#cardbook').tap()
                    p.locator(f'.gmqc-tile[data-o="{count-1}"]').first.tap()
                    p.get_by_text('How you got it',exact=True).wait_for()
                    assert 'For repairing the Firefly’s shield at the Arrival Dock.' in p.locator('body').inner_text()
                    photo('book')
                    p.locator('#gmqc-back').tap()
                    p.locator('#gmqc-close').tap()
                    print('PASS real card book explains the repair at Arrival Dock')

            check('!!S.ship')
            def grid_task():
                station('grid')
                gain=1+e('rehearsal.story.shieldPractice.grid.variant||0')
                units('.eg',12*gain);btn('Check total');btn('Enter a number')
                units('.eg',4*gain);btn('Check plan');btn(str(gain));btn('Start backup')
                check('rehearsal.story.shieldPractice.grid.job===0 && rehearsal.story.shieldPractice.grid.step===3')
                photo('first-backup');progress(jobs.index('grid')+1)
            if opts.grid_first:
                go('shield');grid_task();go('dock')
            rescue();btn('Repair shield')
            job=e('rehearsal.story.shuttleRepair')
            levels=job['levels']
            offset=levels.index(min(levels))-2
            missing=job.get('full',95)-sum(levels)
            for i in (2,0,2,3,2,3,2,0,2):wedge((i+offset)%5)
            if e("rehearsal.story.shuttleRepair.phase==='report'"):
                btn('Call the pilot');btn('Check power')
            units('.sr',missing);btn('Get energy');btn('Enter a number')
            units('.sr',missing//5);btn('Send energy')
            if opts.leave_before_test:
                check('rehearsal.story.shuttleRepair.phase==="fixed" && S.done.calib')
                photo('fixed-before-test');progress(jobs.index('calib')+1)
                p.reload(timeout=120000);reset()
                check('rehearsal.story.shuttleRepair.phase==="fixed" && S.done.calib && !READ.open')
                photo('fixed-reload')
                print('PASS repair credit persisted without tapping Test shield')
            else:
                btn('Test shield')
                p.locator('.sr[data-step=tested]').wait_for()
                check('rehearsal.story.shuttleRepair.phase==="tested"')
                photo('shuttle-tested');progress(jobs.index('calib')+1)
            go('shield');station('battle')
            for _ in range(3):
                digits(p.locator('.af-rock').count());tapkey('Charge');tapkey('Next wave')
            def dimensions(selector):
                return p.locator(selector).evaluate_all('els=>[new Set(els.map(el=>el.transform.baseVal.getItem(0).matrix.f)).size,els.length]')
            rows,n=dimensions('.af-rock')
            shield=e('rehearsal.story.shieldPractice.battle')
            for _ in range(shield['rows']-rows):tapkey('Decrease rows')
            for _ in range(n//rows-shield['width']):tapkey('Increase cells in each row')
            tapkey('Test shield')
            check('rehearsal.story.shieldPractice.battle.step===4')
            photo('four-waves');progress(jobs.index('battle')+1)
            if not opts.grid_first:grid_task()
            room('shield')
            print('PASS Firefly repair, four waves and first grid', 'without notices on prior guest' if opts.prior else 'with all three notices')
            if not opts.prior:
                def coach():
                    person=e("rehearsal.engine.matesAt().find(m=>m.id==='worker')")
                    x,y=point(person['x'],person['y']-person['h']/2)
                    p.touchscreen.tap(x,y);wait()
                    p.locator('#coach[open]').wait_for(timeout=8000)
                def hit(key,value):
                    p.locator(f'#coach [data-{key}="{value}"]').tap(timeout=6000)
                def act(value):hit('coach',value)
                check('S.parts.includes("Shield") && !S.pv?.Shield')
                coach();photo('meet-rae')
                assert p.locator('#coach [data-token="3"]').count()==2
                for i in range(4):hit('shield',i)
                check('!S.kisShield.choice')
                deck=e('JSON.stringify(S.cards)')
                if opts.standard:
                    # Leave the lesson untouched, reserve the guaranteed shield.
                    act('safe')
                    check('!S.kisGoldLesson')
                else:
                    act('challenge');photo('fraction')
                    hit('key',2);hit('key',1);hit('key',0);hit('action','check')
                    assert '20%' in p.locator('#coach').inner_text()
                    assert p.locator('#coach [data-token="gold"]').count()==2
                    photo('example')
                    hit('action','turn');p.wait_for_timeout(720);photo('percent')
                    assert p.locator('#coach [data-token="gold"]').count()==4
                    assert '20%' in p.locator('#coach .chance-equation').inner_text()
                    assert 'Before' in p.locator('#coach .chance-equation').inner_text()
                    hit('key',4);hit('key',0);hit('action','check')
                    assert '40%' in p.locator('#coach-bonus').inner_text()
                    assert p.locator('#coach [data-token="3"]').count()==4 and not p.locator('#coach [data-token="0"]').count()
                    photo('boost');act('draw')
                    p.locator('#coach .pvc').first.wait_for(timeout=6000)
                    p.wait_for_timeout(700);photo('orbit')
                    assert p.locator('#coach .pvc').count()==4
                p.locator('#coach [data-coach="carry"]').wait_for(timeout=12000)
                photo('reveal')
                choice=e('S.kisShield.choice')
                if opts.standard:
                    assert choice==dict(how='safe',i=1)
                    assert 'Standard Shield' in p.locator('#coach').inner_text()
                else:
                    assert choice['how']=='draw' and choice['i']>0
                check('!S.pv?.Shield')
                assert not p.locator('#coach [data-coach=later]').count()
                act('carry');wait()
                ship=e('S.ship')
                p.reload(timeout=120000);reset();room('shield')
                assert e('S.ship')==ship and e('S.kisShield.choice')==choice
                check('S.parts.includes("Shield") && !S.pv?.Shield')
                assert 'Arrival Dock' in p.locator('#mission').text_content()
                coach()
                p.locator('#coach [data-coach="carry"]').wait_for(timeout=12000)
                assert 'Arrival Dock' in p.locator('#coach').inner_text()
                assert e('S.kisShield.choice')==choice
                assert not p.locator('[data-coach=add]').count()
                photo('recovered')
                act('carry');wait()
                check('!S.pv?.Shield')
                go('dock')
                edge(1388,880)
                check('!S.pv?.Shield')
                assert e('S.kisShield.choice')==choice
                btn('Add to my ship')
                p.wait_for_timeout(1250)
                photo('installed')
                assert e('S.pv.Shield.i')==choice['i']
                assert '1 of 5' in p.locator('#closeLook').inner_text()
                btn('Test my shield');photo('bounce')
                btn('Leave');wait()
                check('S.pvN===1 && S.cards.length===3 && S.log.length===3')

                check('!!rehearsal.engine.roomEls.ks_dock.querySelector("[data-prop=shield-field]")')
                photo('protected-ship')
                p.reload(timeout=120000);reset();room('dock')
                assert e('S.pv.Shield.i')==choice['i'] and e('S.ship')==ship
                p.locator('#moreBtn').tap();p.locator('#m_ship').tap(timeout=8000)
                p.locator('.kis-course').wait_for(timeout=8000)
                assert '1 of 5' in p.locator('.kis-course').inner_text()
                assert e('PVER.Shield[S.pv.Shield.i][0]') in p.locator('.kis-course').inner_text()
                assert e('JSON.stringify(S.cards)')==deck
                check('batShip()===undefined')
                photo('my-ship')
                print('PASS full reload before and after installation and My ship')
                if opts.standard:
                    check('!S.kisGoldLesson && S.pv.Shield.how==="safe" && S.pv.Shield.i===1')
                    print('PASS Standard without lesson, Later, same result on return, installation, unchanged deck and dock shield')
                else:
                    print('PASS Rae, four previews, 2/10, 20%, 40%, saved draw on return, add, dock shield')
        elif opts.journey=='shuttle':
            def state():return e('rehearsal.story.shuttleRepair')
            def pad():rescue()
            def stage(step):
                assert state()['phase']==step,state()
                check('''(()=>{
                   const d=document.querySelector('#closeLook'),b=d.getBoundingClientRect();
                   return d.open && d.scrollHeight<=d.clientHeight+1 && d.scrollWidth<=d.clientWidth+1 &&
                     b.bottom<=innerHeight+1 && b.right<=innerWidth+1 &&
                     Array.from(d.querySelectorAll('.sr button')).filter(x=>x.offsetWidth)
                       .every(x=>x.offsetWidth>=44&&x.offsetHeight>=44)
                })()''')
                photo(step)
            def number(n):units('.sr',n)
            if opts.previous and not state():
                pad();btn('Try it');photo('old-mat');btn('Back to the room')
                before=e('rehearsal.story.shipMat')
                opts.previous=None
                p.reload(timeout=120000);reset()
                assert before==e('rehearsal.story.shipMat')
            before=e('[S.cadet,S.ship,S.parts,S.cards,S.launched,rehearsal.story.shieldPractice,rehearsal.story.shipMat]')
            if opts.width==390:assert before[1]
            if not opts.previous:
                touch('calib')
                assert 'This is your ship' in p.locator('#cardtext').inner_text()
                assert not p.get_by_role('button',name='Help the Firefly',exact=True).count()
                btn('Leave')
            pad();photo('call');btn('Repair shield');stage('find')
            levels=state()['levels']
            offset=levels.index(min(levels))-2
            average=sum(levels)//5
            full=state().get('full',95)//5
            share=full-average
            for i in (2,0,2,3):wedge((i+offset)%5)
            stage('balance')
            saved=state()
            assert [saved['levels'][(j+offset)%5]-average for j in range(5)]==[1,0,-3,2,0] and saved['from']==(3+offset)%5,saved
            btn('Back to dock');go('shield');go('dock')
            pad();btn('Continue repair')
            assert state()==saved
            for i in [2,3,2,0,2]:wedge((i+offset)%5)
            if state()['phase']=='report':
                stage('report')
                check('!S.done.calib && S.cards.length===0')
                btn('Call the pilot');stage('radio')
                check('!S.done.calib && S.cards.length===0')
                btn('Back to dock');pad();btn('Continue repair');stage('radio')
                btn('Check power')
                print('PASS pilot call survives exit without early credit')
            stage('order');number(share//2)
            if not opts.previous:
                p.reload(timeout=120000);reset();pad();btn('Continue repair')
                assert state()['digits']==str(share//2)
            number(share*5%10);btn('Get energy');stage('share')
            if opts.previous:
                number(1);photo('previous-entry');opts.previous=None
                p.reload(timeout=120000);reset();pad();btn('Continue repair')
                assert state()['method']=='number' and state()['digits']=='1'
                photo('kept-entry');number(9)
            else:
                btn('Enter a number');number(full)
            btn('Send energy');photo('full-or-extra')
            assert state()['reserve']==share*5 and f'{full} is full' in state()['notice']
            btn('Tap to share');wedge(2);wedge(3);wedge(2)
            saved=state()
            assert saved['groups']==[0,0,2,1,0] and saved['levels']==[average]*5
            photo('three');btn('Back to dock');pad();btn('Continue repair')
            assert saved==state()
            if opts.width==390:
                for i,n in enumerate([share,share,share-2,share-1,share]):
                    for _ in range(n):wedge(i)
                assert state()['groups']==[share]*5 and state()['reserve']==share*5
                photo('matched')
            else:
                btn('Enter a number');number(share);photo('number')
            btn('Send energy');stage('fixed')
            assert state()['levels']==[full]*5 and state()['reserve']==0
            print('PASS saved dots, one delivery via', 'tapping' if opts.width==390 else 'number')
            cards=e('S.cards.map(c=>c.id)')
            btn('Test shield')
            p.locator('.sr[data-step=tested]').wait_for()
            stage('tested')
            assert p.locator('.sr-pass').count()==5
            btn('Test again')
            assert p.locator('.sr-main').is_disabled()
            assert 'The Firefly is safe' not in p.locator('.sr').inner_text()
            btn('Back to dock');reward()
            assert e('S.cards.map(c=>c.id)')==cards
            print('PASS five sections, exit during replay, same award')
            check('S.cards.length===1&&S.cards[0].task==="calib"&&S.log.length===1')
            before[3]=e('S.cards')
            touch('jo');btn('How can I fly my ship?');btn('What about my shield?')
            assert 'Shield Bay' in p.locator('#msg').inner_text()
            photo('jo-reply');btn('Leave')
            p.reload(timeout=120000);reset();photo('green')
            check(r'document.querySelectorAll(".pad-light").length===0')
            pad();btn('Check shield');assert state()['phase']=='tested'
            btn('Back to dock')
            assert before==e('[S.cadet,S.ship,S.parts,S.cards,S.launched,rehearsal.story.shieldPractice,rehearsal.story.shipMat]')
            pad();btn('Practise sharing');btn('See a practice question')
            assert str(e('rehearsal.story.shipMat.total'))+' tokens' in p.locator('#msg').inner_text()
            print('PASS transfer, revisit, partial digits, reserve, test, Jo, separate mat and Shield Bay, cadet, ship, parts and cards')
        elif opts.journey=='cannons':
            def state():return e('rehearsal.story.cannon')
            def tile(i):p.locator('#numbers button').nth(i).tap()
            def action(label):
                p.locator('.kis-range').get_by_role('button',name=label,exact=True).tap()
                p.wait_for_timeout(230)
                assert not errors,errors
            def inspect(label):
                photo(label)
                check('document.querySelector("#closeLook").open')
                check('''(()=>{
                    const d=document.querySelector('#closeLook'),b=d.getBoundingClientRect();
                    return d.scrollHeight<=d.clientHeight+1 && d.scrollWidth<=d.clientWidth+1 &&
                      b.bottom<=innerHeight+1 && b.right<=innerWidth+1 &&
                      Array.from(d.querySelectorAll('.kis-range button,.patrol button')).filter(x=>x.offsetWidth)
                       .every(x=>x.offsetWidth>=44&&x.offsetHeight>=44)
                })()''')
            def stand():
                check('TS().room==="ks_launch" && !rehearsal.story.unlocked && !rehearsal.story.cannonTrial')
                check('S.cadet===1 && !S.launched && !S.parts.length')
                check('!!S.done.drones===!!rehearsal.story.cannon?.tested')
            go('nav');go('launch')
            if opts.previous:
                # Use a real pre-upgrade grid, then switch only the served HTML.
                touch('drones');tile(0);photo('previous');btn('Back to Launch Bay')
                old=state()
                assert old['lit']==[0]
                opts.previous=None
                p.reload(timeout=120000);reset()
                assert old==state()
                photo('upgraded')
            edge(1142,300);inspect('start')
            if p.locator('.patrol').count():
                patrol(p,photo,btn,touch,reset,stand,inspect,state,reward)
            else:
                if state()['lit']:tile(0)
                nums=state()['nums']
                odds=[i for i,n in enumerate(nums) if n%2]
                ev=next(i for i,n in enumerate(nums) if n%2==0)
                tile(ev);tile(odds[0]);action('Try the lock');inspect('wrong')
                assert '1 even number is on' in p.locator('.rangeNotice').inner_text()
                action('Help');inspect('help');action('Back to numbers')
                action('Back to Launch Bay');go('nav');go('launch')
                edge(1480,260);inspect('kept')
                assert state()['nums']==nums and state()['lit']==[ev,odds[0]]
                tile(ev)
                for i in odds[1:]:tile(i)
                action('Try the lock');inspect('unlock');stand()
                assert state()['open'] and not state().get('tested')
                assert p.locator('#numbers .sign').count()==12
                assert p.locator('#numbers [aria-pressed=true]').count()==16
                action('Back to Launch Bay');photo('ready')
                check('!document.querySelector("#closeLook").open')
                touch('launch_club');stand();photo('still-closed');finish_text()
                touch('drones');inspect('untested')
                assert state()['open'] and not state().get('tested')
                action('Test cannons');p.wait_for_timeout(850);inspect('stars')
                assert state()['tested']
                p.keyboard.press('Escape');p.wait_for_timeout(450);photo('done')
                check('!document.querySelector("#closeLook").open')
                p.reload(timeout=120000);reset();stand();photo('return')
                assert state()['tested'] and state()['nums']==nums
                check('rehearsal.engine.roomEls.ks_launch.querySelectorAll("[data-prop=drones] .rangeStar").length===2')
                touch('drones');action('Test again');action('Back to Launch Bay');stand()
            if opts.width==1024:
                go('survey');go('mess');go('engine');go('shield');go('weapons')
                person=e("rehearsal.engine.matesAt().find(m=>m.id==='worker')")
                x,y=point(person['x'],person['y']-person['h']/2)
                p.touchscreen.tap(x,y);wait();photo('nia')
                btn('What else needs testing?');photo('thanks')
                assert 'Two gold stars' in p.locator('#cardtext').inner_text()
        elif opts.journey=='day':
            # An assisted test route. No injected positions, answers based on the cargo list here.
            assert e('S.cadet===8 && TS().cadet===8')
            named=e("S.ship")
            assert named
            def identity():
                check('myCadet()===8 && TS().cadet===8 && !kisArrival.open')
                assert e('S.ship')==named
            touch('calib')
            assert named in p.locator('#cardtext').inner_text()
            photo('named');btn('Look under the wing');btn('Open the small door');btn('Leave it here')
            touch('dock_tunnel');btn('Push the crate');btn('Go down');wait();photo('dark')
            go('mess');touch('fridge');btn('Yes, take it')
            go('survey');touch('kit');btn('What’s for lunch?');btn('Leave')
            use('mustard','kit');btn('Share');btn('Take')
            check('rehearsal.story.shared && rehearsal.story.taken.string')
            go('launch');touch('drones')
            remembered=save_one(p)
            photo('partly-lit');btn('Back to Launch Bay')
            go('nav');touch('nav_power');photo('locked')
            start_cargo()
            for i in [0,1,2,4,5,7,9]:crate(i)
            cargo_total(29);photo('mistake')
            check('!rehearsal.story.loaded')
            cargo_total(30);photo('loaded')
            finish_cargo()
            go('power');identity()
            from time import monotonic
            started=monotonic()
            p.reload(timeout=120000)
            print('Power Bay reload seconds',round(monotonic()-started,2))
            reset();room('power');identity()
            go('nav');go('launch');touch('drones')
            check(f'rehearsal.story.cannon.lit[0]==={remembered}')
            photo('remembered');btn('Back to Launch Bay')
            go('survey');go('mess');go('engine');go('shield');go('weapons');go('shield')
            touch('poster');btn('Look behind it');btn('Press')
            go('dock');touch('dock_tunnel');btn('Go down');wait();room('tunnel')
            touch('tunnel_store');btn('Follow the tracks');wait();room('store')
            touch('store_grille');btn('Lift the yellow handle');btn('Climb up');wait();room('survey')
            check('rehearsal.story.passage && rehearsal.story.loaded && !rehearsal.story.unlocked')
            go('mess');go('dock');identity()
            touch('calib');btn('Look under the wing');photo('still-here');btn('Take the wrench')
            check('rehearsal.story.taken.wrench && rehearsal.story.taken.string')
            finish_text();photo('home')
        elif opts.journey=='repair':
            cards=e('S.cards.length')
            go('shield');photo('before')
            edge(352,733);photo('talk')
            btn('Look at the arm');btn('Leave')
            check('!rehearsal.story.armFixed && !TS().robotAwake')
            go('dock');touch('wing');photo('handle')
            btn('Open the small door');photo('find')
            btn('Leave it here');finish_text()
            p.reload(timeout=45000);reset()
            check('rehearsal.story.wingOpen && !rehearsal.story.taken.wrench')
            touch('calib');btn('Look under the wing');btn('Take the wrench')
            use('wrench','stack')
            check('rehearsal.story.taken.wrench && !rehearsal.story.ventOpen')
            go('shield');before=body();print('before',before)
            use('wrench','robot');p.wait_for_timeout(660)
            check('rehearsal.story.armFixed && TS().robotAwake')
            print('after',body());assert body()==before
            photo('fixed')
            await_count=e('S.cards.length');assert await_count==cards+1,await_count
            reward()
            p.tap('#acts');p.tap('#verbs [data-v=look]')
            edge(352,733);btn('Leave')
            use('wrench','robot');finish_text()
            assert e('S.cards.length')==cards+1
            go('dock');check('TS().robotRoom==="ks_dock"')
            touch('calib');btn('Leave')
            p.wait_for_timeout(650)
            check('TS().rx>500 && rehearsal.story.taken.wrench')
            check('rehearsal.engine.matesAt()[0].x > 1617')
            photo('follow')
            peer=e('rehearsal.engine.matesAt()[0]')
            edge(peer['x'],peer['y']-peer['h']/2);btn('Leave')
            touch('stack');photo('after-stack');btn('Leave')
            p.reload(timeout=45000);reset()
            check('TS().robotAwake && rehearsal.story.armFixed && rehearsal.story.taken.wrench')
            assert e('S.cards.length')==cards+1
        elif opts.journey in ('solo','pair'):
            pair=opts.journey=='pair'
            if pair:
                touch('wing');btn('Open the small door');btn('Take the wrench')
            touch('note');touch('locker')
            p.locator('#actions input').fill(e('String(rehearsal.story.stackRows*rehearsal.story.stackAcross)'))
            btn('Open');btn('Take')
            go('mess');go('survey');touch('parcel');btn('Ask about the knot');btn('Can I have the string?');btn('Take')
            go('mess');go('dock');go('shield')
            if pair:
                use('wrench','robot');reward()
                go('dock');go('shield')
            check('!!rehearsal.story.armFixed==='+str(pair).lower())
            check('TS().robotRoom==="ks_shield"')
            touch('grate');photo('clip')
            use('magnet','grate');btn('Leave')
            touch('grate');btn('Take');finish_text()
            use('magnet','well');photo('short');btn('Leave')
            check('!rehearsal.story.raised && rehearsal.story.taken.card')
            p.tap('#packBtn');p.tap('[data-inv="kis:magnet"]');p.tap('[data-iv=use]')
            p.wait_for_timeout(450);btn('Join with…');btn('String');btn('Use')
            touch('well');photo('reach');btn('Look at the key');btn('Take');finish_text()
            check('rehearsal.story.taken.key && rehearsal.story.taken.card && rehearsal.story.tied')
            photo('floor')
            for panel in ('battle','grid'):
                touch(panel);photo(panel)
                if opts.prior:
                    btn('Read the instructions');btn('Leave')
                else:
                    btn('Try it')
                    if panel=='battle':
                        p.locator('#shieldDesk .numberPad button').first.tap()
                        btn('Back to Shield Bay')
                    else:
                        p.locator('.eg [data-unit="1"]').tap()
                        btn('Back to Shield Bay')
            go('dock')
        elif opts.journey in ('waves','share'):
            cards=e('S.cards.length')
            go('shield')
            def readout(value):
                assert p.locator('#shieldAnswer').text_content()==value
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
            def feedback(text):
                assert text in p.locator('#shieldDesk .sr-feedback').inner_text()
            if opts.journey=='waves':
                def screen(stage,rocks,name):
                    check('document.querySelector("#shieldDesk").dataset.wave==="'+stage+'"')
                    check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                    assert p.locator('.af-rock').count()==rocks
                    if stage=='safe':
                        assert p.locator('.sr-work').inner_text().splitlines()==['6 × 5 = 30','3 × 10 = 30']
                        assert p.locator('.af-mini i').count()==60
                    check('Array.from(document.querySelectorAll("#shieldDesk button")).filter(b=>b.offsetWidth).every(b=>b.offsetWidth>=44&&b.offsetHeight>=44)')
                    photo(name)
                def other():
                    return e('[S.cadet,S.ship,S.parts,S.cards.filter(c=>c.task!=="battle"),S.launched,rehearsal.story.shieldPractice.grid,rehearsal.story.shuttleRepair]')
                before=other()
                station('battle')
                if opts.previous:
                    for n in [12,6,30]:
                        digits(n);tapkey('Charge')
                    digits(30);readout('30');photo('old-wave-four')
                    btn('Back to the room')
                    opts.previous=None
                    p.reload(timeout=120000);reset();room('shield')
                    station('battle','Keep practising')
                    feedback('earlier total was 30')
                    print('PASS earlier fourth total carried as a prediction only')
                else:
                    screen('count',12,'rocks')
                    p.keyboard.press('3');readout('3');p.keyboard.press('Enter');feedback('one row')
                    tapkey('Erase one digit');digits(7);tapkey('Charge');feedback('include every row')
                    digits(12);tapkey('Charge');screen('held',12,'first')
                    tapkey('Next wave');digits(6);tapkey('Help');screen('count',6,'help');readout('6')
                    btn('Back to Shield Bay');go('dock')
                    p.reload(timeout=120000);reset();go('shield')
                    station('battle','Keep practising');readout('6');tapkey('Charge')
                    tapkey('Next wave');screen('count',30,'six')
                    digits(30);tapkey('Charge');screen('held',30,'charged');tapkey('Next wave')
                screen('fit',30,'fourth')
                assert p.locator('.af-hit').count()==15
                p.keyboard.type('30');tapkey('Test shield');feedback('outside');screen('fit',30,'miss')
                tapkey('Help');screen('fit',30,'guide');tapkey('Help')
                for _ in range(3):tapkey('Decrease rows')
                tapkey('Increase cells in each row');screen('fit',30,'plan')
                btn('Back to Shield Bay');go('dock')
                p.reload(timeout=120000);reset();go('shield')
                station('battle','Keep practising');screen('fit',30,'resume')
                assert p.locator('.af-hit').count()==p.locator('.af-slot').count()==18
                for _ in range(4):tapkey('Increase cells in each row')
                screen('fit',30,'ready');tapkey('Test shield');screen('safe',30,'clear')
                check('rehearsal.story.shieldPractice.battle.step===4')
                btn('Back to Shield Bay');reward();station('battle','Look back');screen('safe',30,'review')
                assert other()==before
                print('PASS original quantities, same-total miss, changed plan, reload, history and unrelated saves')
            else:
                def saved():return e('rehearsal.story.shieldPractice.grid')
                def move(n):p.locator('.eg button.eg-row').nth(n).tap()
                def number(n):units('.eg',n)
                def backup(label):
                    check('''(()=>{
                      const d=document.querySelector('#closeLook'),b=d.getBoundingClientRect();
                      return d.open && d.scrollHeight<=d.clientHeight+1 && d.scrollWidth<=d.clientWidth+1 &&
                        b.bottom<=innerHeight+1 && b.right<=innerWidth+1 &&
                        [...d.querySelectorAll('.eg button')].filter(x=>x.offsetWidth)
                          .every(x=>x.offsetWidth>=44&&x.offsetHeight>=44)
                    })()''')
                    photo(label)
                earlier=e('[S.cadet,S.ship,S.parts,S.launched,rehearsal.story.shuttleRepair,rehearsal.story.shieldPractice.battle]')
                station('grid')
                # The earlier single-ship guest can already have a finished
                # test. Carry that result forward before asking for the next job.
                first_only=bool(opts.previous and p.locator('.eg').count())
                if opts.previous and not first_only:
                    digits(12);tapkey('Test')
                    for i in (0,2):p.locator('#shieldDesk button.bank').nth(i).tap()
                    digits(1);photo('previous');btn('Back to the room')
                    opts.previous=None
                else:
                    backup('total');number(3);btn('Check total')
                    assert 'one row' in saved()['notice']
                    number(12);btn('Check total');backup('choice');btn('Move cells')
                    move(0);move(0);move(1);btn('Check plan');backup('uneven')
                    assert 'Undo' in saved()['notice']
                    btn('Undo');btn('Undo');move(2);btn('Enter a number');number(1)
                    backup('draft');btn('Back to Shield Bay')
                go('dock');p.reload(timeout=120000);reset();go('shield')
                station('grid','Keep practising')
                assert saved()['moves']==[0,2] and saved()['digits']=='1',saved()
                if saved()['method']=='number':btn('Move cells')
                backup('resumed')
                assert p.locator('.eg-cell').count()==12 and p.locator('.eg-loose .eg-new').count()==1
                btn('Enter a number')
                assert p.locator('.eg output').inner_text()=='1'
                btn('Check plan');backup('one')
                assert 'extra cell' in saved()['notice']
                if opts.width==390:
                    btn('Move cells');move(1);backup('all-moved')
                else:
                    btn('Move cells');btn('Enter a number');number(4);backup('four-each')
                btn('Check plan');backup('dial')
                assert saved()['step']==2 and sorted(saved()['moves'])==[0,1,2]
                btn('4');btn('Start backup');backup('four')
                assert 'new total' in saved()['notice'] and saved()['step']==2
                btn('1');btn('Start backup');backup('balanced')
                assert saved()['step']==3 and p.locator('.eg-cell').count()==12
                btn('Back to Shield Bay');photo('result')
                if first_only:opts.previous=None
                else:reward()
                p.reload(timeout=120000);reset()
                if first_only:reward()
                station('grid','See my first plan')
                assert saved()['step']==3 and saved()['job']==0
                backup('old-success' if first_only else 'first-ship')
                if first_only:
                    btn('Back to Shield Bay');station('grid','Cargo ship practice')
                else:btn('Cargo ship practice')
                assert saved()['job']==1 and saved()['step']==0
                backup('cargo');number(12);btn('Check total')
                assert saved()['step']==0
                number(24);btn('Check total');backup('cargo-choice')
                btn('Move cells')
                for i in (0,2,1):move(i)
                btn('Enter a number');number(4);btn('Check plan')
                assert saved()['step']==1 and saved()['digits']=='4'
                btn('Back to Shield Bay');station('grid','Keep practising')
                assert saved()['moves']==[0,2,1] and saved()['digits']=='4'
                btn('Move cells');backup('cargo-resumed')
                if opts.width==390:
                    for i in (2,0,1):move(i)
                    backup('cargo-moved')
                else:
                    btn('Enter a number');number(8);backup('cargo-eight')
                btn('Check plan');backup('cargo-dial')
                assert saved()['step']==2 and p.locator('.eg-plan .eg-new').count()==0
                btn('1');btn('Start backup');assert saved()['step']==2
                btn('Help');backup('cargo-help')
                assert p.locator('.eg-plan .eg-new').count()==2
                btn('Back to grid');btn('2');btn('Start backup');backup('cargo-safe')
                assert saved()['step']==3 and p.locator('.eg-cell').count()==24
                btn('Back to Shield Bay');photo('cargo-result')
                p.reload(timeout=120000);reset();station('grid','Look back')
                assert saved()['step']==3 and saved()['job']==1
                assert p.locator('.eg-new').count()==6
                print('PASS first result, cargo plan, 24 cells, extra dial, help, reload')
                assert earlier==e('[S.cadet,S.ship,S.parts,S.launched,rehearsal.story.shuttleRepair,rehearsal.story.shieldPractice.battle]')
                print('PASS both drafts, shield test, return, other practices, identity and parts')
            btn('Back to Shield Bay')
            assert e('S.cards.length')==cards+1
            assert e('S.cards.at(-1).task')==('grid' if opts.journey=='share' else 'battle')
            check('S.log.length===1 && !S.cards.at(-1).unseen')
            check('!rehearsal.story.armFixed && !rehearsal.story.taken.wrench')
            go('dock')
        elif opts.journey=='vent':
            cards=e('S.cards.length')
            touch('dockvent');photo('vent');btn('Try to open it');btn('Leave')
            touch('calib');btn('Look under the wing');btn('Open the small door');btn('Take the wrench')
            aim('wrench');photo('tools')
            check('!rehearsal.story.ventOpen && S.cards.length==='+str(cards))
            p.tap('#aim')
            assert p.locator('#aim').is_hidden()
            touch('dockvent');btn('Leave')
            check('!rehearsal.story.ventOpen')
            use('wrench','dockvent');photo('shelf');btn('Leave it here');reward()
            check('rehearsal.story.ventOpen && !rehearsal.story.taken.ventchip')
            p.reload(timeout=45000);reset()
            touch('dockvent');btn('Take the dock star chip')
            use('wrench','dockvent');finish_text()
            check('rehearsal.story.taken.wrench && rehearsal.story.taken.ventchip')
            assert e('S.cards.length')==cards+1
            go('shield');use('ventchip','robot');finish_text()
            check('!rehearsal.story.armFixed && rehearsal.story.taken.ventchip')
            use('wrench','robot');reward()
            assert e('S.cards.length')==cards+2
            check('TS().robotAwake && rehearsal.story.taken.wrench')
        elif opts.journey in ('mat','deal'):
            import math
            cards=e('S.cards.length')
            def mat_open(choice):
                edge(1388,880)
                btn('Practise sharing');btn(choice)
                check('document.querySelector("#closeLook").open')
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
            def slice_tap(i):
                box=p.locator('.matRing').bounding_box()
                a=math.pi*(2*(i+.5)/5-.5)
                r=min(box['width'],box['height'])*.35
                p.touchscreen.tap(box['x']+box['width']/2+r*math.cos(a),box['y']+box['height']/2+r*math.sin(a))
                assert not errors,errors
            def key(name):
                p.locator('.matBoard').get_by_role('button',name=name,exact=True).tap()
                assert not errors,errors
            def snapshot(groups,digits,tool):
                state=e('rehearsal.story.shipMat')
                assert state['groups']==groups and state['digits']==digits and state['tool']==tool,state
                assert p.locator('#groupSize').text_content()==(digits or '–')
                assert p.locator('.matTools [aria-pressed=true]').text_content()==tool
                assert p.locator('.supply').text_content().startswith(str(state['total']-sum(groups))+' ')
                assert p.locator('.slice').evaluate_all('els=>els.map(x=>x.querySelectorAll("circle").length)')==groups
                print('restored',groups,repr(digits),tool)
            def feedback(fragment):
                assert fragment in p.locator('.matNote').text_content(),p.locator('.matNote').text_content()
            mat_open('Try it');photo('test')
            slice_tap(0);feedback('No dents')
            check('!rehearsal.story.shipMat.seen')
            slice_tap(3 if opts.journey=='mat' else 4);photo('weak')
            key('Practise on my ship');photo('empty')
            if opts.journey=='mat':
                key('4');key('Add 1');slice_tap(0)
                snapshot([1,0,0,0,0],'4','Add 1');photo('before')
                btn('Back to the room');mat_open('Keep practising')
                snapshot([1,0,0,0,0],'4','Add 1');photo('returned')
                p.reload(timeout=45000);reset();mat_open('Keep practising')
                snapshot([1,0,0,0,0],'4','Add 1');photo('reload')
                key('Help');key('Give one to each');photo('help');key('Give one to each')
                feedback('How many does each ship have?')
                key('Back to my shield');snapshot([1,0,0,0,0],'4','Add 1')
                key('Set group size')
                for i in range(5):slice_tap(i)
                key('Check');feedback('pile');photo('four')
                key('Clear');key('5');slice_tap(0);slice_tap(2)
                key('Take 1 back');photo('before-jo');btn('Back to the room')
                touch('jo');btn('How can I fly my ship?');btn('What about my shield?');btn('Leave')
                go('shield');go('dock');p.reload(timeout=45000);reset()
                mat_open('Keep practising');snapshot([5,4,5,4,4],'5','Take 1 back');photo('after-jo')
                key('Set group size')
                for i in (1,3,4):slice_tap(i)
                key('Check')
            else:
                key('5');key('Check');feedback('Tap a section')
                slice_tap(1);key('Start over');key('Keep my work')
                snapshot([0,5,0,0,0],'5','Set group size')
                key('Start over');key('Yes, start over')
                snapshot([0]*5,'','Set group size')
                key('Take 1 back');slice_tap(2);feedback('empty')
                key('2');key('5');key('Set group size');slice_tap(0);photo('crowded')
                slice_tap(1);feedback('too few')
                key('Start over');key('Yes, start over')
                key('Add 1')
                for j in range(25):slice_tap(0 if j==24 else j%5)
                slice_tap(4);feedback('empty')
                key('Check');feedback('more');photo('uneven')
                key('Take 1 back');slice_tap(0)
                assert p.locator('.supply').text_content()=='1 token left'
                key('Add 1');slice_tap(4)
                key('Check');feedback('Count one')
                key('4');key('Check');feedback('match');photo('rethink')
                snapshot([5]*5,'4','Add 1')
                p.keyboard.press('Escape');mat_open('Keep practising')
                snapshot([5]*5,'4','Add 1')
                p.keyboard.press('Backspace');p.keyboard.press('5');key('Check')
            check('rehearsal.story.shipMat.done')
            photo('balanced');btn('Back to the room')
            p.reload(timeout=45000);reset();photo('green')
            check(r'document.querySelectorAll(".pad-light").length===0')
            mat_open('Look back')
            check('document.querySelectorAll(".balanced .powerToken").length===25')
            btn('Back to the room')
            touch('wing');btn('Open the small door');btn('Leave it here')
            finish_text();assert e('S.cards.length')==cards
            check('!rehearsal.story.taken.wrench && !rehearsal.story.shieldPractice.grid.step')
        elif opts.journey=='cradle':
            photo('arrival')
            check('document.querySelectorAll(".pad-light").length===0')
            check('!rehearsal.engine.walkable(rehearsal.engine.ROOMS.ks_dock,1370,755)')
            check('!rehearsal.engine.walkable(rehearsal.engine.ROOMS.ks_dock,1260,495)')
            check('rehearsal.engine.walkable(rehearsal.engine.ROOMS.ks_dock,1370,589)')
            # Take the same walk from the wing and a lamp. No quiz on contact.
            edge(1180,785);photo('wing')
            check('TS().x===1040 && TS().y===819')
            btn('Leave')
            edge(1388,880)
            photo('pad')
            btn('Practise sharing');btn('See a practice question');photo('example')
            check('document.body.innerText.includes("25 tokens")')
            btn('Leave')
            peer=e("rehearsal.engine.matesAt().find(m=>m.id==='worker')")
            assert peer and peer['h']>0
            edge(peer['x'],peer['y']-peer['h']/2);photo('cadets')
            btn('Why do you feel like you’re flying?');finish_text()
            # Rightmost lip of the loose crate must still beat the nearby cadet.
            edge(750,768);btn('Leave')
            touch('jo');photo('pilot')
            btn('Leave')
            p.tap('.deck-zoom:not(#deckMap)');p.wait_for_timeout(600)
            check('document.querySelector(".deck-zoom:not(#deckMap)").ariaPressed==="true"')
            photo('zoom')
            edge(1248,389);photo('zoom-jo');btn('Leave')
            edge(1474,205);photo('zoom-note');finish_text()
            edge(1581,750);photo('zoom-nose')
            check('TS().x===1040 && TS().y===819')
            btn('Leave')
            edge(1760,468);room('nav')
            edge(250,453);room('dock')
        elif opts.journey=='oldfloor':
            # An older layout could save a pilot under the new landing gear.
            # Leave their clue, locker, and personal gesture intact.
            for layout,x,y,dest in [(2,1300,738,[1040,819]),(1,1254,515,[1108,535]),
                                    (2,996,700,[996,700])]:
                e('''([layout,x,y])=>{
                    const k="kis-connected-story-01", save=JSON.parse(localStorage.getItem(k));
                    Object.assign(save,{stackRows:3,stackAcross:4,open:true,knowsKnock:true});
                    localStorage.setItem(k,JSON.stringify(save));
                    Object.assign(TS(),{x,y,layout});window.save();
                }''',[layout,x,y])
                p.reload(timeout=45000);reset()
                check('TS().layout===(roomArt.sizes?4:3) && rehearsal.story.open && rehearsal.story.knowsKnock')
                check('rehearsal.story.stackAcross===4 && !rehearsal.story.taken.magnet')
                assert e('[TS().x,TS().y]')==dest,(x,y,dest,e('[TS().x,TS().y]'))
                print('restored',layout,x,y,dest)
        elif opts.journey=='arrays':
            # Synthetic saves, separate from the free walks. Count the actual
            # faces on the shelf and enter that number without reading a note.
            for rows in (2,3,4):
                for across in (3,4):
                    e('''([rows,across])=>{
                       const k="kis-connected-story-01", save=JSON.parse(localStorage.getItem(k));
                       Object.assign(save,{stackRows:rows,stackAcross:across,open:false});
                       localStorage.setItem(k,JSON.stringify(save));
                    }''',[rows,across])
                    p.reload(timeout=45000);reset()
                    faces=p.locator('[data-prop=stack] svg > g')
                    assert faces.count()==rows*across
                    positions=faces.evaluate_all('els=>els.map(g=>g.getBoundingClientRect().y)')
                    assert len(set(positions))==rows
                    touch('locker')
                    p.locator('#actions input').fill(str(faces.count()))
                    btn('Open');check('rehearsal.story.open');btn('Leave')
                    print('PASS',rows,'by',across)
            e('''()=>{
                const k="kis-connected-story-01", save=JSON.parse(localStorage.getItem(k));
                delete save.stackRows;delete save.stackAcross;
                save.moved=true;save.open=false;
                localStorage.setItem(k,JSON.stringify(save));
                Object.assign(TS(),{x:470,y:760,layout:1});
                window.save();
            }''')
            p.reload(timeout=45000);reset()
            check('rehearsal.story.stackRows===3 && rehearsal.story.stackAcross===3')
            check('TS().layout===(roomArt.sizes?4:3) && TS().x===470 && TS().y===617')
        elif opts.journey=='jo':
            touch('jo');photo('hello');btn('What was your first ship?');btn('Did it fly?')
            btn('Back');btn('Why two taps?');photo('knocks');btn('Leave')
            touch('calib');btn('Knock twice')
            check('rehearsal.story.knocked')
            go('mess');go('dock');p.reload(timeout=45000);reset()
            touch('jo');photo('return')
            check('document.body.innerText.includes("Come back safe, Cadet")')
            btn('Leave')
        elif opts.journey=='past':
            photo('start')
            for target in ['mess','shield','nav']:
                go(target);go('dock')
            check('!rehearsal.story.knowsKnock && !rehearsal.story.open')
            touch('calib');check('!document.body.innerText.includes("Knock twice")')
            btn('Leave');touch('jo');btn('How can I fly my ship?');btn('Leave')
            touch('dock_tunnel');btn('Push the crate');photo('push');btn('Leave')
            check('!rehearsal.engine.walkable(rehearsal.engine.ROOMS.ks_dock,470,765)')
            p.reload(timeout=45000);reset()
            check('rehearsal.story.moved && !rehearsal.story.light')
            touch('pushed')
            check('document.body.innerText.includes("beside the steps")')
            go('shield');go('dock')
            touch('dock_tunnel');btn('Go down');wait();room('dock')
        elif opts.journey=='boxes':
            photo('start')
            code=e('String(rehearsal.story.stackRows*rehearsal.story.stackAcross)')
            touch('locker');photo('code')
            check('!document.querySelector("#closeLook").innerText.includes("stack")')
            p.locator('#actions input').fill('5');btn('Open');btn('Leave')
            touch('note');photo('note');touch('stack');photo('count')
            btn('Describe the rows');btn('Leave')
            p.reload(timeout=45000);reset()
            check('rehearsal.story.stackRows*rehearsal.story.stackAcross==='+code)
            touch('locker');p.locator('#actions input').fill(code)
            p.locator('#actions input').press('Enter');btn('Leave')
            check('rehearsal.story.open&&!rehearsal.story.taken.magnet')
            go('nav');go('dock');touch('locker');btn('Take')
            check('rehearsal.story.taken.magnet');print('boxes',code)
        elif opts.journey=='signal':
            cards=e('S.cards.length')
            def state():return e('rehearsal.story.signalLog')
            def fits():
                check('document.querySelector("#closeLook").open')
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                check('document.querySelector("#closeLook").scrollWidth<=document.querySelector("#closeLook").clientWidth+1')
                assert p.locator('.signalDesk').count()==1
            def inspect(label):
                touch('hop');btn(label);fits()
            def hit(k):
                p.locator(f'.signalDesk [data-sig="{k}"]').tap()
                fits()
            def tap_point(x,y):
                p.locator(f'.signalDesk [data-point="{x},{y}"]').tap()
                fits()
            def again(label):
                saved=state();check('!badFeet.length')
                p.reload(timeout=45000);reset();room('nav')
                inspect(label)
                assert state()==saved
            def ask(label,words):
                touch('bea');btn('What about Scout?')
                # Tally embeds Back and Leave in the reading card for this conversation.
                p.get_by_role('button',name='Leave',exact=True).wait_for(timeout=15000)
                photo(label)
                assert words in p.locator('body').inner_text()
                btn('Leave')
            if opts.width==1024:
                go('mess');ask('before-bea','every month');go('dock')
            go('nav');photo('before')
            inspect('Look closer');photo('scout');hit('open');photo('first')
            route=state()
            for j,(x,y) in enumerate(route['signals']):
                if j==0:
                    hit('log');photo('log');hit('log')
                    tap_point(8,3);photo('miss')
                    assert state()['miss']==[8,3]
                    hit('undo');tap_point(x,0);photo('across')
                    if y==1:assert 'first dot' in p.locator('.sigTitle').inner_text()
                    tap_point(x,y+1);photo('high')
                    assert 'Find '+str(y)+' up' in p.locator('.sigTitle').inner_text()
                    assert 'bottom of the blue line' in p.locator('.sigTip').inner_text()
                    btn('Back to the room');go('dock');go('nav')
                    again('Keep tracing');photo('resume')
                    assert state()['across'] and state()['miss']==[x,y+1]
                    hit('undo');hit('help')
                elif j==1:
                    tap_point(x,0)
                tap_point(x,y)
                assert state()['stops'][-1]==[x,y]
                photo('found-'+str(j+1))
                if j+1<len(route['signals']):hit('next')
            photo('star')
            def unresolved():
                assert 'Scout is still missing' in p.locator('.signalDesk').inner_text()
                assert str(tuple(route['signals'][-1])) in p.locator('.sigResult').inner_text().replace('\xa0',' ')
                assert 'bring Scout home' in p.locator('.sigEnding').inner_text()
                assert 'Galaxy Patternox' in p.locator('.sigEnding').inner_text()
                assert p.locator('[data-sig=aim],[data-sig=window]').count()==0
                assert state()['story']=='missing' and 'pilot' not in state()
            unresolved()
            hit('log');photo('entries');hit('log')
            check('S.done.hop && !S.parts.includes("Navigation")')
            assert '1 of 3' in p.locator('.sigCredit').inner_text()
            btn('Collect my battle card');photo('sal');reward();photo('log-after')
            assert 'Where did Scout' not in p.locator('#log').inner_text()
            first=e('[S.cards,S.log,S.parts]')
            again('Look back');unresolved()
            assert not p.locator('[data-sig=collect]').count()
            assert first==e('[S.cards,S.log,S.parts]')
            assert 'You finished the map!' in p.locator('.sigTitle').inner_text()
            assert p.locator('.sigEnding img').is_visible()
            assert p.locator('[data-sig=brief],[data-sig=open],[data-sig=next]').count()==0
            btn('Back to the room');photo('after')
            assert route['signals']==state()['signals']
            check('!rehearsal.story.loaded && !rehearsal.story.scanned && !rehearsal.story.seenPhoto')
            assert cards+1==e('S.cards.length')
            assert e('S.log.some(l=>l.task==="hop"&&l.help&&l.misses===2)')
            print('Photos',len(route['signals']),'stops',state()['stops'],'Scout missing')
            go('dock');go('mess')
            ask('bea','keep listening for Scout')
        elif opts.journey=='fuel':
            cards=e('S.cards.length')
            go('nav');photo('gauge')
            def sal():
                person=e("rehearsal.engine.matesAt().find(m=>m.id==='worker')")
                x,y=point(person['x'],person['y']-person['h']/2)
                p.touchscreen.tap(x,y);wait()
            if opts.width==1024:
                sal();photo('sal')
                btn('Why test five routes?');photo('why');btn('Ask Sal again')
                btn('Where do I start?');photo('where');btn('Leave')
            def state():return e('rehearsal.story.fuelPlan')
            def fits():
                check('document.querySelector("#closeLook").open')
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                check('document.querySelector("#closeLook").scrollWidth<=document.querySelector("#closeLook").clientWidth+1')
                assert p.locator('.fuelDesk').count()==1
            def inspect(label):
                touch('fuel');btn(label);fits()
            def hit(k):
                p.locator(f'.fuelDesk [data-fuel="{k}"]').tap()
                fits()
            def yes():
                hit('decidetrue')
                p.locator('.fuelDesk output').wait_for()
                fits()
            def number(n):
                for v in str(n):hit('digit'+v)
                hit('check')
            def reload_plan(label):
                saved=state()
                check('!badFeet.length')
                p.reload(timeout=45000);reset();room('nav')
                inspect(label)
                assert state()==saved
            inspect('Test routes');photo('routes')
            rows=state()['routes']
            blocked=next(i for i,r in enumerate(rows) if sum(r['cost'][:2])>100)
            landings=[]
            for i in [blocked]+[j for j in range(5) if j!=blocked]:
                hit('route'+str(i))
                a,b,c=rows[i]['cost']
                if i==blocked:
                    hit('decidefalse');photo('retry')
                    assert state()['flights'][i]['stage']=='ask'
                yes()
                if i==blocked:
                    hit('digit2');hit('digit3');photo('draft')
                    btn('Back to the room');go('dock');go('nav')
                    reload_plan('Keep testing')
                    assert p.locator('.fuelDesk output').inner_text()=='23'
                    hit('check');hit('help');photo('resume')
                    hit('erase');hit('erase')
                number(100-a)
                at_pump=100-a-b
                if at_pump<0:
                    photo('too-far')
                    hit('decidefalse');number(-at_pump);photo('short')
                    assert state()['flights'][i]['leg']==1
                    hit('decidetrue')
                    assert state()['flights'][i]['stage']=='mark'
                    hit('decidefalse')
                else:
                    yes();number(at_pump)
                    assert 'Add the fuel' not in p.locator('.fuelBody').inner_text()
                    photo('pump');number(at_pump+rows[i]['add'])
                    remaining=at_pump+rows[i]['add']-c
                    if remaining<0:
                        hit('decidefalse');number(-remaining);hit('decidefalse')
                    else:
                        yes();number(remaining);photo('arrive')
                        assert 'run out' not in p.locator('.fuelBody').inner_text()
                        landings.append((remaining,i))
                        hit('decidetrue')
                assert state()['flights'][i]['stage']=='filed'
            assert len(landings)==2
            photo('compare')
            hit('route'+str(min(landings)[1]));photo('smaller')
            assert state()['winner'] is None
            hit('route'+str(max(landings)[1]));photo('done')
            assert state()['winner']==max(landings)[1]
            check('S.done.fuel && !S.parts.includes("Navigation") && !rehearsal.story.loaded')
            assert cards+1==e('S.cards.length')
            assert 'Navigation · 1 of 3' in p.locator('.fuelReward').inner_text()
            btn('Collect my battle card');photo('earned');reward()
            first=e('[S.cards,S.log,S.parts,rehearsal.story.fuelPlan]')
            reload_plan('Look back')
            assert not p.locator('.fuelClaim').count()
            btn('Back to the room');photo('gauge-full')
            if opts.width==1024:
                sal();photo('thanks');btn('Leave')
            inspect('Try a new map');hit('route0');yes();hit('digit2')
            btn('Back to the room');p.reload(timeout=90000);reset()
            inspect('Resume practice')
            assert p.locator('.fuelDesk output').inner_text()=='2'
            assert first==e('[S.cards,S.log,S.parts,rehearsal.story.fuelPlan]')
            btn('Back to the room')
            go('dock')
            p.tap('#moreBtn');p.tap('#m_ship')
            entry=p.locator('.kis-course')
            entry.wait_for(timeout=8000)
            assert 'Navigation · 1 of 3 tasks complete' in entry.inner_text()
            assert 'Sal saved the ' in entry.inner_text()
            assert e('[S.cards,S.log,S.parts,rehearsal.story.fuelPlan]')==first
            photo('my-ship')
        elif opts.journey in ('stars','stars-direct'):
            direct=opts.journey=='stars-direct'
            cards=e('S.cards.length')
            go('mess');go('survey');photo('room-before')
            def state():return e('rehearsal.story.starTrip')
            def fits():
                check('document.querySelector("#closeLook").open')
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                check('document.querySelector("#closeLook").scrollWidth<=document.querySelector("#closeLook").clientWidth+1')
                assert p.locator('.starPilot').count()==1
            def open_map(label='Keep flying'):
                touch('starmap');btn(label);fits()
            def hit(k):
                p.locator(f'.starPilot button:not(.laneHit)[data-flight="{k}"]').tap()
                fits()
            def put(n):
                for x in str(n):hit('digit'+x)
            def shown():
                return p.locator('.addend').evaluate_all("a=>a.map(x=>Number(x.textContent))")
            def fly():
                hit('fly')
                p.locator('[data-flying]').wait_for(state='detached',timeout=14000)
                fits()
            def back():btn('Back to the room')
            def same(label):
                before=state()
                p.reload(timeout=45000);reset();room('survey');open_map(label)
                assert before==state()
            open_map('Try a flight');photo('first')
            assert shown()==[5,10]
            if not direct:
                hit('guide');photo('guide');hit('guide')
                put(12);fly();photo('short')
                assert state()['tries'][-1]['result']=='short'
                hit('erase');hit('digit5')
                # A committed flight can be interrupted without a second attempt.
                hit('fly');back();open_map()
                assert len(state()['log'])==1 and len(state()['tries'])==2
                hit('replay');p.locator('[data-flying]').wait_for(state='detached')
            else:
                put(15);fly()
            hit('next');photo('fork')
            assert state()['choice'] is None
            if not direct:
                p.locator('.laneHit.low').tap()
                put(1);hit('choose0');put(2);photo('partial')
                before=state()
                back();go('mess');go('survey');open_map()
                assert state()==before
                same('Keep flying')
                photo('resume')
                assert state()['answers'][1]==['2','1']
                hit('choose1');hit('erase')
            else:hit('choose0')
            put(sum(shown()));fly();assert state()['phase']=='land'
            hit('next');photo('homeward')
            for path in [0,1]:
                hit('choose'+str(path))
                total=sum(shown())
                if total<=40:
                    ok=path
                elif not direct:
                    put(total);fly()
                    assert state()['tries'][-1]['result']=='over'
                    assert 'is right' in p.locator('.pilotInfo').inner_text()
                    photo('over')
            hit('choose'+str(ok));put(sum(shown()));photo('ready')
            fly();photo('land')
            assert len(state()['log'])==3 and state()['phase']=='land'
            back();photo('room-after');reward();open_map('See my landing')
            if not direct:
                hit('next');photo('log')
                total=sum(shown());put(total);fly();photo('full')
                assert state()['filled']
                same('See my flight log')
            else:
                assert len(state()['tries'])==3 and not state()['filled']
            print('Trip',state())
            assert e('S.cards.length')==cards+1
            back();go('mess');go('dock')
        elif opts.journey in ('heat','heat-direct'):
            direct=opts.journey=='heat-direct'
            cards=e('S.cards.length')
            go('shield');go('engine');photo('orange')
            def data():return e('rehearsal.story.heat')
            def fits():
                check('document.querySelector("#closeLook").open')
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                check('document.querySelector("#closeLook").scrollWidth<=document.querySelector("#closeLook").clientWidth+1')
                assert p.locator('.heatDesk').count()==1
            def desk(label='Keep scanning'):
                touch('species');btn(label);fits()
            def hit(k):
                p.locator(f'.heatDesk [data-action="{k}"]').tap()
                fits()
            def bar(i,n):hit('bar'+str(i*8+n-1))
            def number(n):
                for ch in str(n):hit('digit'+ch)
            def same():
                before=data()
                p.reload(timeout=45000);reset();room('engine')
                desk('Continue optional test' if before['stage']=='double' else 'Keep scanning')
                assert before==data()
            def back():btn('Back to the room')
            desk('Scan pipes');photo('scan')
            count=p.locator('.heatDesk .rail').evaluate_all("rows=>rows.map(r=>r.querySelectorAll('.spot').length)")
            assert len(set(count))==4 and all(2<=n<=8 for n in count)
            assert count==data()['spots']
            high=count.index(max(count))
            levels=p.locator('.heatDesk .level')
            assert levels.count()==32 and levels.first.bounding_box()['height']>=43
            if not direct:
                hit('check');assert not data()['tries']
                cell=levels.first
                cell.tap(position={'x':4,'y':5})
                assert data()['bars'][0]==8
                cell.tap()
                assert data()['bars'][0]==7
                same();photo('partial')
            for i in [2,3,0,1]:
                n=count[i]-(1 if not direct and i==0 else 0)
                if data()['bars'][i]!=n:bar(i,n)
            hit('check')
            if not direct:
                assert data()['stage']=='bars'
                photo('short');bar(0,count[0]);hit('check')
            assert data()['stage']=='first'
            photo('choose')
            if not direct:
                hit('pipe'+str((high+1)%4))
                assert data()['stage']=='first'
                photo('wrong-pipe')
            if direct:hit('first'+str(high))
            elif opts.width==1024:hit('pipe'+str(high))
            else:
                p.locator('.heatCol').nth(high).locator('.filled').first.tap()
                fits()
            assert data()['stage']=='gap'
            other=data()['other']
            gap=count[high]-count[other]
            assert gap>0
            if not direct:
                number(count[high]);photo('draft')
                before=data()
                back();go('mess');go('engine');desk()
                assert data()==before
                same()
                assert p.locator('.heatMeter output').inner_text()==str(count[high])
                photo('resume')
                hit('send');assert data()['stage']=='gap'
                hit('help');photo('guide')
                assert p.locator('.gapOutline').count()==1
                hit('erase')
            number(gap);hit('send')
            assert data()['stage']=='cool'
            assert p.locator('.heatDesk .flow').count()==4
            assert data()['tries'][-1]['helped']==(not direct)
            photo('cool')
            back();photo('cool-room');reward();check('S.done.species')
            desk('Look back')
            if not direct:
                hit('extra');photo('extra')
                number(gap);hit('send')
                assert data()['stage']=='double'
                hit('erase')
                same()
                number(gap*2);hit('send')
                assert data()['stage']=='tested' and not data()['tries'][-1]['helped']
                photo('tested')
            else:
                assert not data()['help'] and len(data()['tries'])==3
            before=data()
            back();go('shield');go('engine');desk('Look back')
            assert data()==before and e('S.cards.length')==cards+1
            print('Heat',data())
            back();go('shield');go('dock')
        elif opts.journey in ('plugs','plug-direct'):
            direct=opts.journey=='plug-direct'
            cards=e('S.cards.length')
            go('shield');go('engine');photo('before')
            desk=p.locator('#engineDesk')
            def fits():
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                check('document.querySelector("#closeLook").scrollWidth<=document.querySelector("#closeLook").clientWidth+1')
            def bench(label='Keep counting'):
                touch('core');btn(label);fits()
            def visible():
                return desk.evaluate('''el=>[
                  [...el.querySelectorAll('.engineSocket')].map(b=>[b.dataset.socket,b.ariaLabel,b.ariaPressed]),
                  [...el.querySelectorAll('.plugChoice')].map(b=>[b.ariaLabel,b.ariaPressed]),
                  el.querySelector('.engineLamp').innerText]''')
            def plug(i,n):
                desk.locator('.plugChoice').nth(i).tap()
                desk.locator('.plugDigits').get_by_role('button',name=str(n),exact=True).tap()
            def mark(i):
                desk.locator('.engineSocket').nth(i).tap()
            def state():
                return e('rehearsal.story.plugs')
            bench('Look inside');photo('open')
            first=visible();names=['Diamond','Circle','Triangle','Square']
            counts=[sum(label.startswith(name) for _,label,_ in first[0]) for name in names]
            assert len(set(counts))==4 and all(2<=n<=7 for n in counts),counts
            print('Counts from labelled sockets',counts)
            if not direct:
                mark(0);mark(1);mark(0)
                assert state()['marks']==[int(first[0][1][0])] and state()['order']==[None]*4
                plug(2,3);photo('draft')
                before=state();view=visible()
                btn('Back to the room');photo('standing')
                go('mess');go('engine');bench()
                assert state()==before and visible()==view
                p.keyboard.press('Escape');p.reload(timeout=45000);reset();room('engine')
                bench();photo('reload')
                assert state()==before and visible()==view
                print('After travel and reload',before['marks'],before['order'],before['active'])
                btn('Hide marks')
                assert state()['covered'] and all(x[2]=='false' for x in visible()[0])
                btn('Show marks');assert visible()==view
                btn('Test plugs')
                assert not state()['attempts']
                for i,n in enumerate(counts):plug(i,n+[-1,1,0,0][i])
                btn('Test plugs');photo('mixed');fits()
                saved=state();mixed=visible()
                assert not saved['lit'] and not saved['attempts'][0]['helped']
                assert [x[1] for x in mixed[0]].count('Diamond socket, empty')==1
                assert desk.locator('.extras svg').count()==1
                btn('Help');photo('help');fits()
                assert visible()==mixed
                btn('Back to the room');photo('partial-wall')
                bench();assert visible()==mixed
                plug(0,counts[0]);btn('Test plugs');photo('extra')
                assert state()['attempts'][1]['helped'] and not state()['lit']
                plug(1,counts[1])
            else:
                for i in [3,1,0,2]:plug(i,counts[i])
                assert not state()['marks'] and not state()['lit']
            btn('Test plugs');photo('fit');fits()
            assert state()['lit'] and all('plugged' in label for _,label,_ in visible()[0])
            assert desk.locator('.plugDigits').is_hidden()
            assert state()['attempts'][-1]['helped']!=direct
            print('Orders',state()['attempts'])
            btn('Back to the room');photo('on')
            reward();check('S.done.core')
            p.reload(timeout=45000);reset();room('engine');bench('Look back')
            assert state()['lit'] and visible()[2]=='Light on'
            btn('Back to the room')
            go('shield');go('dock')
            assert e('S.cards.length')==cards+1
        elif opts.journey in ('target','target-other','target-time'):
            cards=e('S.cards.length')
            go('shield');go('weapons');photo('bay')
            board=p.locator('#wallHost')
            def choose(name):
                board.locator('#'+name).tap()
                assert not errors,errors
            def shadow(name):
                return board.locator('#'+name).inner_text()
            def throw(n):
                board.get_by_role('button',name='Hit '+str(n),exact=True).tap()
            def digits():
                return sorted(int(t) for t in board.locator('.socket:enabled').all_text_contents())
            def draft():
                return e('rehearsal.story.targetRound')
            def fits():
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                check('document.querySelector("#closeLook").scrollWidth<=document.querySelector("#closeLook").clientWidth+1')
            def open_wall(action='See my round'):
                touch('target');btn(action);fits()
            def enter(n):
                board.locator('#answer').fill(str(n))
                board.locator('form button').tap()
            open_wall('Try it');photo('intro')
            if opts.journey=='target':
                choose('start');photo('quick');fits()
                board.get_by_text('No waits left',exact=True).wait_for(timeout=8500)
                photo('last')
                n=max(digits());throw(n)
                p.wait_for_timeout(1180);photo('part')
                btn('Back to the room');photo('shelf')
                first=draft()
                assert first['hits']==[n] and first['refreshes']==0 and 0<first['left']<5000,first
                go('shield');go('weapons')
                open_wall();assert not digits() and draft()==first
                photo('returned');p.keyboard.press('Escape')
                p.reload(timeout=45000);reset();room('weapons');open_wall()
                assert draft()==first and not digits()
                print('Held board during trip and reload',first['slots'],first['hits'],first['left'],first['refreshes'])
                choose('resume')
                assert digits()==sorted(k for k in first['slots'] if k)
                assert 0<draft()['left']<=first['left'] and draft()['refreshes']==0
                score=n
                while score<32:
                    choices=digits()
                    assert len(choices)==4
                    n=max([k for k in choices if 32<=k+score<=40 and (k+score)%2==0] or choices)
                    throw(n);score+=n
                choose('stop');photo('stopped')
                assert 32<=score<=40 and score%2==0
                enter(score-1);assert 'again' in shadow('feedback')
                enter(score);photo('share')
                board.locator('#answer').fill('1');btn('Back to the room')
                open_wall()
                assert board.locator('#answer').input_value()=='1'
                enter(score//2);photo('charged')
                assert e('rehearsal.story.cannonTrial')=={'power':score//2,'shown':False}
                print('Answers',draft()['attempts'])
                choose('finish');photo('ready')
                assert 'Target Practice' in p.locator('#cardtext').inner_text()
                reward();cards+=1
                touch('model');photo('choice')
                btn('Fire one');photo('one')
                touch('model');btn('Fire both');photo('both')
                finish_text()
                check('document.querySelector("#log").innerText.includes("straight")')
                open_wall();photo('after-model')
                assert 'straight' in shadow('why') and not board.locator('#finish').is_visible()
                btn('Back to the room')
                p.reload(timeout=45000);reset();room('weapons');open_wall()
                assert 'straight' in shadow('why') and not board.locator('#finish').is_visible()
                assert 'passed' in shadow('result') and draft()['phase']=='charged'
            elif opts.journey=='target-other':
                choose('slow');p.wait_for_timeout(6250)
                assert len(digits())==4 and shadow('clock')=='No timer'
                score=0
                while score<32:
                    choices=digits()
                    n=max([k for k in choices if 32<=k+score<=40 and (k+score)%2==0] or choices)
                    throw(n);score+=n
                choose('stop');enter(score);choose('reveal')
                assert e('rehearsal.story.cannonTrial.shown')
                assert e('S.log.find(l=>l.task==="target").help')
                cards+=1
                choose('again')
                board.locator('summary').tap();photo('ways');fits()
                choose('classic')
                for n in [9,8,7,8]:throw(n)
                assert draft()['hits']==[9,8,7,8]
                photo('nine');choose('stop');enter(32);enter(16);choose('again')
                board.locator('summary').tap();choose('bounce');throw(5)
                assert draft()['bounce'] and draft()['hits'][0] in [2,4,5,6,8]
                photo('bounce')
            else:
                choose('start')
                p.wait_for_timeout(6350)
                assert draft()['refreshes']==0
                throw(max(digits()));p.wait_for_timeout(6350)
                photo('timeout')
                assert draft()['reason']=='time' and len(draft()['hits'])==1
                assert not e('rehearsal.story.cannonTrial')
            assert e('S.cards.length')==cards
            btn('Back to the room')
            if opts.journey=='target-other':reward()
            go('shield');go('dock')
        elif opts.journey=='racks':
            cards=e('S.cards.length')
            go('shield');go('weapons');photo('start')
            def bench(action):
                touch('racks');btn(action)
                check('document.querySelector("#closeLook").open')
                fits()
            def fits():
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
                check('document.querySelector("#closeLook").scrollWidth<=document.querySelector("#closeLook").clientWidth+1')
            def snapshot():
                return p.locator('.supplyRack').evaluate_all('''els=>els.map(el=>[
                  el.querySelectorAll('svg g').length,el.ariaPressed,el.ariaLabel])''')
            def tap(i):
                p.locator('.supplyRack').nth(i).tap()
            bench('Try it');photo('open')
            def top_of_rack():
                return p.locator('.supplyRack').first.bounding_box()['y']
            y=top_of_rack()
            counts=[x[0] for x in snapshot()]
            assert counts==e('rehearsal.story.racks.counts')
            assert all(3<=x<=9 for x in counts)
            ev=next(i for i,n in enumerate(counts) if n%2==0)
            odds=[i for i,n in enumerate(counts) if n%2]
            tap(ev);tap(odds[0])
            first=snapshot()
            assert first[ev][0]==counts[ev]+1 and first[odds[0]][0]==counts[odds[0]]+1
            assert sum(x[1]=='true' for x in first)==2
            btn('Lock the racks');photo('miss')
            check('!rehearsal.story.racks.locked && !rehearsal.story.racks.attempts[0].helped')
            assert 'start a new row' in p.locator('.rackNote').inner_text()
            btn('Help');assert snapshot()==first
            photo('hint');fits()
            assert abs(top_of_rack()-y)<1
            btn('Back to the room');photo('shelf')
            def shelf():
                return p.locator('[data-prop="racks"]').inner_html()
            wall=shelf()
            go('shield');go('weapons')
            assert shelf()==wall
            bench('Keep practising');assert snapshot()==first
            photo('return');print('after travel',snapshot())
            p.keyboard.press('Escape')
            p.reload(timeout=45000);reset();room('weapons')
            assert shelf()==wall
            bench('Keep practising');assert snapshot()==first
            print('after reload',snapshot());photo('reload')
            tap(ev);photo('undo')
            assert snapshot()[ev][0]==counts[ev] and snapshot()[odds[0]]==first[odds[0]]
            btn('Lock the racks');check('!rehearsal.story.racks.locked')
            assert 'finish a pair' in p.locator('.rackNote').inner_text()
            for i in odds[1:]:tap(i)
            solved=snapshot();photo('ready')
            check('!rehearsal.story.racks.locked && rehearsal.story.racks.attempts.length===2')
            assert all(x[0]%2==0 for x in solved)
            btn('Lock the racks');photo('locked');fits()
            check('rehearsal.story.racks.locked && rehearsal.story.racks.attempts[2].helped')
            assert [x[0] for x in snapshot()]==[x[0] for x in solved]
            assert not p.locator('button.supplyRack').count()
            btn('Back to the room');photo('room-locked')
            if not opts.previous:
                assert 'Weapons · 1 of 3 tasks complete' in p.locator('#cardtext').inner_text()
                reward()
                cards+=1
            else:
                assert e('S.cards.length')==cards
                opts.previous=None
                cards+=1
            p.reload(timeout=90000);reset()
            if not e('S.done.racks'):raise AssertionError('Missing rack credit')
            if e('S.cards.some(c=>c.task==="racks"&&c.unseen)'):
                p.wait_for_timeout(650)
                reward()
            check('S.log.filter(l=>l.task==="racks"&&l.tries===3&&l.help).length===1')
            check('S.cards.filter(c=>c.task==="racks").length===1')
            bench('Look back')
            assert [x[0] for x in snapshot()]==[x[0] for x in solved]
            assert e('S.cards.length')==cards
            btn('Back to the room');go('shield');go('dock')
            print('counts and choices',e('rehearsal.story.racks'))
        elif opts.journey=='air':
            go('nav')
            touch('nav_power');room('nav')
            check('!rehearsal.story.loaded')
            start_cargo()
            for i in [0,1,2,4,5,7,9]:crate(i)
            cargo_total(30)
            finish_cargo()
            cards=e('S.cards')
            go('power');photo('dark')
            prior=e('[rehearsal.story.powerSwap,rehearsal.story.radioCrew,rehearsal.story.powerWires]')
            def state():return e('rehearsal.story.emergencyPower')
            def fits():
                for side in ['Width','Height']:
                    check('document.querySelector("#closeLook").scroll'+side+'<=document.querySelector("#closeLook").client'+side+'+1')
            def sizes(label):
                if opts.width==390:
                    for w,h in [(390,614),(768,1024),(1024,768),(390,844)]:
                        p.set_viewport_size(dict(width=w,height=h));p.wait_for_timeout(270)
                        photo(f'{label}-{w}x{h}');fits()
            def open_air(label):
                touch('blocks');btn(label)
                check('document.querySelector("#closeLook").open')
                fits()
            def hit(*keys):
                for k in keys:
                    p.locator(f'[data-air="{k}"]').tap();fits()
            open_air('Test spare power');photo('start')
            hit(7,'send');photo('count')
            hit(2,3,2,'send','break100');photo('wrong')
            hit('break10');photo('pip')
            hit(1,1,2,'send',10,'send');sizes('extra')
            assert '112' in p.locator('.apTargets').inner_text()
            assert '115' in p.locator('.apTargets').inner_text()
            assert 'Too many' in p.locator('.apMiss').inner_text()
            hit(3);draft=state()
            assert not draft['sent'] and draft['input']=='3'
            btn('Back to the room');go('nav');go('power')
            p.reload(timeout=65000);reset();room('power');open_air('Keep testing')
            assert state()==draft
            photo('resume');hit('send');photo('left')
            assert state()['sent']==[dict(unit=1,load=[1,1,5])]
            hit(1,1);draft=state()
            btn('Back to the room');finish_text();photo('filter')
            assert 'still off' in p.locator('#log').inner_text()
            p.reload(timeout=65000);reset();room('power');open_air('Keep testing')
            assert state()==draft
            hit(7,'send','help');photo('help')
            hit('break10','break100',1,4,'send',5);sizes('pump')
            hit('send');photo('done')
            final=state()
            assert final['stage']==6 and final['sent'][1]==dict(unit=10,load=[0,6,4])
            assert not p.locator('[data-air=again]').count()
            btn('Collect my battle card');reward();photo('lit')
            check('S.done.blocks&&S.cards.at(-1).task==="blocks"')
            check('!!document.querySelector("[data-prop=blocks] .airFan")')
            p.reload(timeout=65000);reset();room('power');open_air('Look back')
            assert state()==final
            btn('Back to the room')
            assert e('[rehearsal.story.powerSwap,rehearsal.story.radioCrew,rehearsal.story.powerWires]')==prior
            assert e('S.cards.slice(0,-1)')==cards
            check('rehearsal.story.loaded&&!rehearsal.story.scanned')
            go('nav')
            print('Emergency Power',final['sent'],'gate, no early spend, two drafts, fan, full reload, other jobs and cards unchanged')
        elif opts.journey=='alloc':
            go('nav')
            touch('nav_power');photo('gate');room('nav')
            check('!rehearsal.story.loaded && !rehearsal.story.powerWires')
            start_cargo()
            for i in [0,1,2,4,5,7,9]:crate(i)
            cargo_total(30)
            finish_cargo()
            cards=e('S.cards')
            go('power');photo('dark')
            def fits():
                for side in ('Height','Width'):
                    check('document.querySelector("#closeLook").scroll'+side+'<=document.querySelector("#closeLook").client'+side+'+1')
            def hit(key):
                p.locator(f'[data-swap="{key}"]').tap()
                fits()
            def send(n):
                for k in str(n):hit(k)
                hit('send')
            def sizes(label):
                if opts.width!=390:return
                for w,h in [(390,614),(768,1024),(1024,768),(390,844)]:
                    p.set_viewport_size(dict(width=w,height=h))
                    p.wait_for_timeout(300)
                    photo(f'{label}-{w}x{h}');fits()
            def state():return e('rehearsal.story.powerSwap')
            def bench(label):
                touch('alloc');btn(label)
                check('document.querySelector("#closeLook").open')
                fits()
            bench('Help the robots');photo('start')
            send(4);photo('pieces');hit('open');photo('inside')
            if opts.width==390:
                p.set_viewport_size(dict(width=390,height=614))
                p.wait_for_timeout(300)
                photo('short');fits()
                p.set_viewport_size(dict(width=390,height=844))
            hit('manual');photo('real');hit('back');hit('1')
            saved=state()
            btn('Back to the room');go('nav');go('power')
            check('!badFeet.length')
            p.reload(timeout=100000);reset();room('power')
            bench('Keep helping');photo('resume')
            assert state()==saved
            hit('3');hit('send');photo('lamp')
            hit('next');send(120);photo('value')
            assert 'tens' in p.locator('.sxMiss').inner_text()
            hit('open');photo('tens');send(12);photo('fan')
            hit('next');send(11);photo('second')
            assert 'both' in p.locator('.sxMiss').inner_text()
            send(21);photo('practice')
            final=state()
            assert final['done'] and final['attempts'][0]==[{'n':4,'seen':False},{'n':13,'seen':True}]
            assert 'Five more robots can help you call Earth' in p.locator('.sxFinish').inner_text()
            def radio():return e('rehearsal.story.radioCrew')
            hit('mission');photo('map')
            hit('bot1');send(110);hit('open');hit('1');photo('hundred')
            hit('crew');hit('bot4');hit('open');send(30);photo('echo')
            saved=radio()
            assert saved['bots'][1]['input']=='1' and saved['bots'][1]['opened']
            btn('Back to the room');photo('one-light')
            check('!badFeet.length')
            p.reload(timeout=100000);reset();room('power');bench('Radio crew')
            assert state()==final and radio()==saved
            hit('bot1');photo('resume-lux');hit('1');hit('send')
            hit('bot3');send(23);hit('bot0');send(14);photo('light');sizes('light')
            assert p.locator('.sxReserved').count()==5
            assert not radio()['bots'][0]['won']
            send(14);photo('whole');send(9);photo('four')
            assert not p.locator('[data-swap=taps]').count()
            hit('bot2');send(22);photo('last')
            assert not p.locator('.sxReserved').count()
            hit('open');photo('seven');sizes('seven')
            assert p.locator('.sxReserved').count()==7
            send(15);photo('connected')
            answer='voice' if opts.width==768 else 'taps'
            hit(answer);photo('reply')
            assert radio()['reply']==answer and all(b['won'] for b in radio()['bots'])
            btn('Collect my battle card');reward();photo('lit')
            check('S.done.alloc&&S.cards.at(-1).task==="alloc"')
            p.reload(timeout=100000);reset();room('power');bench('Look back')
            assert state()==final and radio()['reply']==answer
            btn('Back to the room')
            check('rehearsal.story.loaded&&!rehearsal.story.powerWires&&!rehearsal.story.scanned')
            assert e('S.cards.slice(0,-1)')==cards
            go('nav');go('dock');touch('jo');btn('Earth answered!')
            p.get_by_role('button',name='Leave',exact=True).wait_for(timeout=15000)
            photo('jo-radio')
            assert ('Voltara' if answer=='voice' else 'tapped twice') in p.locator('body').inner_text()
            btn('Leave')
            print('Radio',answer,'5 robots, guided work, draft, groups, reload, review and Jo')
        elif opts.journey=='circuit':
            go('nav')
            touch('nav_power');photo('gate');room('nav')
            check('!rehearsal.story.loaded && !rehearsal.story.powerWires')
            start_cargo()
            for i in [0,1,2,4,5,7,9]:crate(i)
            cargo_total(30)
            finish_cargo()
            cards=e('S.cards')
            go('power');photo('dark')
            def board(action='Keep wiring'):
                touch('board');btn(action)
                check('document.querySelector("#closeLook").open')
                check('document.querySelector("#closeLook").scrollHeight<=document.querySelector("#closeLook").clientHeight+1')
            def view():
                return p.locator('#circuitDesk').evaluate('''el=>[
                    el.querySelector('.targetNumber').innerText,el.querySelector('.runway svg').ariaLabel,
                    [...el.querySelectorAll('[data-end]')].map(k=>[k.textContent,k.ariaDescription,k.className]),
                    el.querySelector('.cables').innerHTML]''')
            def connect(idx):
                p.locator('#circuitDesk [data-end="'+str(idx)+'"]').tap()
            def match():
                return [int(t)*10**(2-i) for i,t in enumerate(p.locator('.contact.core').all_inner_texts())]
            def current():
                return e('rehearsal.story.powerWires')
            touch('board');btn('How do I wire it?');photo('pilot');btn('Leave')
            board('Wire the lights');photo('first')
            first=match();assert len(first)==3
            for i,n in enumerate([first[1],first[0],first[2]]):
                connect(-i-1);connect(n)
            btn('Switch on');photo('crossed')
            d=current()
            assert d['solved']==0 and not d['boards'][0]['attempts'][0]['helped']
            assert '1 of 3 correct' in p.locator('.signal').inner_text()
            old=view();btn('Help');photo('hint');assert view()==old
            p.keyboard.press('Escape');board()
            assert view()==old
            connect(first[0]);connect(first[1])
            assert current()['boards'][0]['links']==[None,None,first[2]]
            btn('Switch on')
            assert len(current()['boards'][0]['attempts'])==1
            for i,n in enumerate(first[:2]):
                connect(n);connect(-i-1)
            photo('corrected');btn('Switch on')
            check('document.querySelector("#log .new").textContent.startsWith("One row of landing lights is on.")')
            assert current()['solved']==1 and current()['boards'][0]['attempts'][1]['helped']
            second=match()
            assert len(set(first)&set(second))==1
            connect(-1);connect(second[0]);connect(-2)
            partial=current();before=view();photo('before')
            p.reload(timeout=45000);reset();room('power');photo('one-row')
            board();photo('reload')
            assert current()==partial and view()==before
            btn('Back to the room');go('nav');go('power');board()
            assert current()==partial and view()==before
            photo('return')
            print('Held through reload and travel',partial['boards'][1])
            connect(second[1]);connect(-3);connect(second[2]);btn('Switch on');photo('lit')
            assert current()['solved']==2 and not current()['boards'][1]['attempts'][0]['helped']
            btn('Collect my battle card');reward();photo('room-lit')
            check('S.done.board&&S.cards.at(-1).task==="board"&&S.log.find(r=>r.task==="board").help')
            assert cards==e('S.cards.slice(0,-1)')
            cards=e('S.cards')
            p.reload(timeout=45000);reset();board('Look back')
            check('document.querySelectorAll(".wireReport").length===2')
            btn('Try 1,432');photo('extra')
            for i,n in enumerate([1000,400,30,2]):
                connect(-i-1);connect(n)
            btn('Switch on');photo('four')
            assert current()['extra']['powered']
            btn('Back to the lights')
            assert e('S.cards')==cards
            btn('Back to the room');go('nav')
            check('rehearsal.story.loaded && rehearsal.story.powerWires.solved===2')
        elif opts.journey=='flight':
            p.tap('#deckMap')
            p.wait_for_timeout(380)
            photo('map')
            check('document.querySelectorAll("[data-deck-room]").length===9')
            p.keyboard.press('Escape')
            p.wait_for_timeout(480)
            go('nav')
            touch('nav_power')
            room('nav')
            go('launch')
            touch('launch_club')
            room('launch')
            touch('drones')
            check('document.querySelectorAll("#numbers button").length===36 || document.querySelectorAll(".patrol .space button").length===6')
            photo('lock')
            remembered=save_one(p)
            btn('Back to Launch Bay')
            go('nav')
            start_cargo()
            photo('cargo')
            # Food, filters, science, radio, parts, cells and charts.
            for i in [0,1,2,4,5,7,9]:crate(i)
            cargo_total(30)
            finish_cargo()
            go('power');go('nav');go('launch')
            touch('drones');check(f'rehearsal.story.cannon.lit[0]==={remembered}')
            btn('Back to Launch Bay')
            go('survey');touch('survey_grille');room('survey')
            check('!rehearsal.story.passage')
            go('launch');go('nav');go('dock')
        elif opts.journey in ('passage','photos'):
            touch('dock_tunnel');btn('Push the crate');btn('Go down');wait();room('dock')
            go('shield');touch('poster');btn('Look behind it');btn('Press')
            check('rehearsal.story.light')
            go('dock');touch('dock_tunnel');btn('Go down');wait();room('tunnel')
            touch('tunnel_store');btn('Follow the tracks');wait();room('store')
            photo('handle')
            touch('store_grille');btn('Lift the yellow handle');btn('Climb up');wait();room('survey')
            check('rehearsal.world.deck().length===11')
            p.reload(timeout=120000);reset()
            check('rehearsal.story.passage&&!rehearsal.story.loaded&&!rehearsal.story.unlocked')
            touch('survey_grille');btn('Climb down');wait();room('store')
            touch('curtain');btn('Pull the curtain back')
            touch('print');photo('picture')
            if opts.journey=='photos':
                btn('Leave');check('rehearsal.story.seenPhoto&&!rehearsal.story.taken.copy')
                touch('store_grille');btn('Climb up');wait();room('survey');go('mess')
                touch('bea');btn('The old photo');photo('camera')
                btn('Can I take your picture?');btn('Maybe later')
                check('!rehearsal.story.newPhoto')
                go('dock');touch('jo');btn('The old photo');btn('Who took the picture?');photo('jo')
                go('mess');touch('bea');btn('The old photo');btn('Can I take your picture?')
                # The earlier guest called Bea’s timer action “Take a photo”.
                btn(re.compile('^(Set the timer|Take a photo)$'));photo('together');btn('Old photo');photo('original')
                btn('New photo');btn('Leave')
                p.reload(timeout=120000);reset()
                check('rehearsal.story.newPhoto&&!rehearsal.story.taken.copy&&!rehearsal.story.unlocked')
                touch('bea');btn(re.compile('^(The old photo|Our new photo)$'));photo('kept')
                print('PASS both directions, no copy, Bea before Jo, delayed invitation, both photos and return')
            else:
                btn('Take a copy');check('rehearsal.story.taken.copy')
                go('tunnel');go('dock')
        elif opts.journey=='sandwich':
            before=e('[S.cards,S.parts,S.launched]')
            touch('note');touch('locker')
            p.locator('#actions input').fill(e('String(rehearsal.story.stackRows*rehearsal.story.stackAcross)'));btn('Open');btn('Take')
            go('mess');touch('fridge');photo('mustard');btn('No, leave it')
            touch('fridge');btn('Yes, take it')
            go('survey');touch('kit');btn('What’s for lunch?');photo('sandwich');btn('Leave')
            use('mustard','kit');btn('Share');photo('string');btn('Take')
            check('rehearsal.story.shared&&rehearsal.story.taken.string')
            go('mess');go('dock');go('shield')
            use('magnet','well');photo('too-short');btn('Leave')
            finish_text()
            p.tap('#packBtn');p.tap('[data-inv="kis:magnet"]');p.tap('[data-iv=use]')
            p.wait_for_timeout(450);btn('Join with…');btn('String');btn('Use');touch('well')
            btn('Look at the key');btn('Take')
            go('dock');go('nav');go('launch')
            use('key','launch_club');btn('Go in');wait();room('club')
            touch('frame');btn('Turn it over');photo('pan')
            touch('lost');photo('lost');btn('Take')
            go('launch');go('nav');go('dock')
            use('keepsake','jo');btn('Give it back');photo('honesty')
            btn('Tell me about it');photo('gift');btn('Keep it, Jo')
            check('!rehearsal.story.gift')
            touch('jo');btn('Tell me about it');btn('Yes, please');photo('yours')
            check('rehearsal.story.gift&&!rehearsal.story.seenPhoto&&!rehearsal.story.loaded')
            assert e('[S.cards,S.parts,S.launched]')==before
            print('PASS mustard, string, deep key, Trophy Room, return, refusal, later gift, no automatic award')
        elif opts.journey=='people':
            go('mess');touch('mine');btn('Fish');btn('Back to the room')
            touch('fridge');btn('Yes, take it')
            go('survey');touch('kit');btn('What’s for lunch?');btn('Leave')
            use('mustard','kit');btn('Share');btn('Take')
            check('rehearsal.story.shared&&rehearsal.story.taken.string')
            go('mess');go('engine')
            person=e("rehearsal.engine.matesAt().find(m=>m.id==='worker')")
            assert person and person['h']>0, person
            xy=e('''m=>{const b=document.querySelector('.rm-stage').getBoundingClientRect();
              return [b.x+m.x*b.width/2000,b.y+(m.y-m.h/2)*b.height/1125].map(Math.round)}''',person)
            p.touchscreen.tap(*xy);wait()
            photo('crew')
            if p.get_by_text('Tell me a story.',exact=True).count():btn('Tell me a story.')
            btn('Have you ever lost anything?' if p.get_by_text('Have you ever lost anything?',exact=True).count() else 'What was inside?')
            if p.get_by_text('What did it sound like?',exact=True).count():btn('Leave')
            go('shield');go('weapons');go('shield')
            go('engine');go('mess');go('dock')
        elif opts.journey=='keys':
            touch('note');touch('locker')
            p.locator('#actions input').fill(e('String(rehearsal.story.stackRows*rehearsal.story.stackAcross)'));btn('Open');btn('Take')
            go('mess');go('survey');touch('parcel');btn('Ask about the knot');btn('Can I have the string?');btn('Take')
            finish_text()
            p.tap('#packBtn');p.tap('[data-inv="kis:magnet"]');p.tap('[data-iv=use]')
            p.wait_for_timeout(450);btn('Join with…');btn('String')
            # Cancel aiming and continue towards the well.
            btn('Use');p.tap('#aim')
            go('mess');go('dock');go('shield')
            use('magnet','well');btn('Look at the key');btn('Take')
            use('magnet','grate');btn('Take')
            go('dock');go('nav');use('card','drawer');btn('Take')
            go('launch');use('chart','console');btn('Map')
            p.wait_for_timeout(550);photo('scanned');p.keyboard.press('Escape');p.wait_for_timeout(500)
            use('key','launch_club');btn('Go in');wait();room('club')
            go('launch');check('rehearsal.story.unlocked')
        check('!badFeet.length')
        print('PASS',opts.journey)
    except Exception:
        print('errors',errors)
        photo('failed-'+opts.journey)
        raise

if __name__=='__main__':
    args=argparse.ArgumentParser()
    args.add_argument('html',type=Path)
    args.add_argument('journey',choices=['engine','exhibits','photos','sandwich','cargo','qualify','shuttle','cannons','day','air','alloc','signal','fuel','stars','stars-direct','heat','heat-direct','plugs','plug-direct','target','target-other','target-time','racks','circuit','flight','passage','people','keys','jo','past','boxes','arrays','cradle','oldfloor','repair','vent','solo','pair','waves','share','mat','deal'])
    args.add_argument('--leave-before-test',action='store_true',help='In qualify, leave as soon as the shield is full and check credit after reloading')
    args.add_argument('--grid-first',action='store_true',help='In qualify, restore the grid before helping the Firefly')
    args.add_argument('--standard',action='store_true',help='In qualify, take Standard without the optional lesson')
    args.add_argument('--prior',action='store_true',help='Compare earlier controls or the guest before Shield notices')
    args.add_argument('--previous',type=Path,help='Start the cannons, shuttle, waves or grid route in this archived station guest')
    args.add_argument('--out',type=Path)
    args.add_argument('--width',type=int,choices=[390,768,1024],default=1024)
    cfg=args.parse_args()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        height=844 if cfg.width==390 else 1792-cfg.width
        p=b.new_page(viewport={'width':cfg.width,'height':height},has_touch=True,is_mobile=cfg.width==390,offline=True)
        play(p,cfg)
        b.close()
