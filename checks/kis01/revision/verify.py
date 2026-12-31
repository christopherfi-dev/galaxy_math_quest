"""Check the private build using separate, anonymous Chromium profiles on loopback."""
import argparse
import hashlib
from pathlib import Path
import shutil
import time
from urllib.request import urlopen
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument("route", choices=["rae","mechanic","practice","stories","reading","classroom","intro","book","battle","qualified","flight","complete","tablet","phone"])
parser.add_argument("--port", type=int, default=3000)
parser.add_argument("--out", type=Path, required=True)
args = parser.parse_args()
url = f"http://127.0.0.1:{args.port}/"
args.out.mkdir(parents=True,exist_ok=True)
errors = []

def picture(name):
    assert not errors,errors
    p.screenshot(path=args.out/(args.route+'-'+name+'.jpg'),quality=76)

def until(expr, timeout=55):
    end = time.monotonic()+timeout
    while time.monotonic()<end:
        assert not errors,errors
        if ev(expr):
            return
        wait(130)
    raise AssertionError((expr,p.inner_text("body")[-330:]))

def tap(sel):
    p.locator(sel).first.tap()
    wait(380)

# The last button says goodbye to people and "Step back" from things. See goodbye.py.
WAYS_OUT=["Leave","Step back","Leave it there","Not now","Goodbye!","See you later!","Bye for now!","See you soon!"]
def way_out(page):
    words=page.locator('dialog[open] button:visible').all_text_contents()
    return next(w.strip() for w in reversed(words) if w.strip() in WAYS_OUT)

def choose(name):
    if name=='Leave':name=way_out(p)
    p.get_by_role("button",name=name,exact=True).tap()
    wait(420)

def read():
    for i in range(8):
        if not ev('READ.open'):
            return
        tap('#cardok')
    raise AssertionError('More than eight pages')

def command(text):
    p.fill("#cmd",text)
    p.press("#cmd","Enter")
    wait(550)

def point(spot):
    co=ev("""id=>{
     const r=document.querySelector('.rm-stage').getBoundingClientRect();
     const [x,y,u,v]=rehearsal.world.here(id).box;
     return [r.x+r.width*(x+u)/4000,r.y+r.height*(y+v)/2250];
    }""",spot)
    p.touchscreen.tap(*co)
    wait(520)
    until("!rehearsal.engine.walking && !rehearsal.engine.busy")
    wait(340)

def visible(selector):
    return ev("""s=>{
     const el=document.querySelector(s), r=el.getBoundingClientRect();
     return r.width>0 && r.height>0 && r.top>=0 && r.bottom<=innerHeight+1 &&
       el.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2));
    }""",selector)

def visit():
    path={'intro':'','classroom':'Station.html?real'}.get(args.route,'Station.html')
    p.goto(url+path,timeout=90000)
    wait(1150)
    assert ev('[S.cards.length,batLeft(),tasksDone(),NET.on]')==[0,3,0,False]
    until('window.kisClassroom.available')
    if args.route!='intro':assert visible('#m_cards') and visible('#m_ship')

def reopen():
    p.reload(timeout=90000)
    wait(1300)
    assert not errors,errors

def call_before_mat():
    assert not ev("widget") and ev("READ.open")
    line="The Firefly’s pilot calls on the radio. “We’re flying through a field of rocks. Can you fix our shield before the next rock hits?”"
    assert p.inner_text("#cardtext").strip()==line
    until("!!document.querySelector('#cardrow [data-tb]:enabled')")
    picture("call")
    tap('#cardrow [data-tb]:enabled')
    assert "power tokens" in p.inner_text("#toy")
    print(line)

def classroom():
    # Use invented confirmation values only inside a disposable test page.
    # No teacher credential is looked up, tested or written into a save.
    assert ev('REALON.on && !NET.on')
    ev("""()=>{
      for(const id of Object.keys(SLIPS))SLIPS[id]={...SLIPS[id],code:scramble(2468)};
    }""")
    point('jo')
    choose('How can I help?')
    assert p.inner_text('#cardtext').strip()=='“You can fix the shield from here using my computer. It’s part of your pilot training. One day you may need to fix your own shield.”'
    until("!!document.querySelector('#cardrow [data-tb]:enabled')")
    picture('jo')
    choose('Help the Firefly')
    choose('Got it')
    for job,route in [('calib',['rescue_monitor']),('starmap',['dock_mess','mess_survey','starmap']),
                      ('target',['survey_mess','mess_dock','dock_shield','shield_weapons','target']),
                      ('alloc',['weapons_shield','shield_dock','dock_nav','nav_power','alloc'])]:
        if job=='alloc': ev('rehearsal.story.loaded=true')
        for k in route:point(k)
        if job=='calib':call_before_mat()
        assert ev("widget?.kind==='slip' && widget.id") == job
        assert 'undefined' not in p.inner_text('#toy')
        picture(job)
        if job=='calib':
            tap('#try')
            assert not ev('S.done.calib')
            p.fill('#ans','1111');tap('#try')
            assert not ev('S.done.calib')
            tap('#leave');read()
            point('rescue_monitor')
            call_before_mat()
        p.fill('#ans','2468');tap('#try')
        # The card, then the news.
        until('GMQCards.isOpen()')
        tap('#gmqc-add:enabled')
        until('READ.open && !widget')
        assert 'of 3 tasks complete' in p.inner_text('#cardtext')
        read()
        assert ev("""id=>S.done[id] && S.cards.filter(c=>c.task===id&&c.why.includes('in class')).length===1
            && S.log.filter(l=>l.task===id&&l.classroom).length===1""",job)
        print('Classroom confirmation',job,flush=True)
    reopen()
    assert ev('tasksDone()===4 && S.cards.length===4 && S.log.filter(l=>l.classroom).length===4')
    point('alloc')
    assert ev("READ.open && !widget && S.cards.length===4")

def stories():
    for task, route in [
      ('starmap',['dock_mess','mess_survey','starmap']),
      ('target',['survey_mess','mess_dock','dock_shield','shield_weapons','target']),
      ('alloc',['weapons_shield','shield_dock','dock_nav','nav_power','alloc'])]:
        # Isolate the Power conversation from the separate cargo test.
        if task=='alloc':ev('rehearsal.story.loaded=true')
        for spot in route:point(spot)
        until("!!document.querySelector('#cardrow [data-tb]:enabled')")
        print(task,p.inner_text('#cardtext'),flush=True)
        picture(task)
        choose('Leave')

def practice():
    point('dock_nav')
    point('nav_launch')
    point('console')
    choose('Practice battles')
    line="The station's training crew flies a practice ship against you."
    assert line in p.inner_text('#toy')
    assert visible('#trypr') and visible('#trylive')
    picture('crew')
    print(line)
    tap('#leave')
    read()
    point('trainer')
    assert line in p.inner_text('#toy')

def rae_run():
    def talk(name, words, choices):
        x,y=ev("""()=>{
          const r=rehearsal.engine.roomEls.ks_shield.querySelector('.mate img').getBoundingClientRect();
          return [r.x+r.width/2,r.y+r.height*.48];
        }""")
        p.touchscreen.tap(x,y)
        until("!!document.querySelector('#cardrow [data-tb]:enabled')")
        actual=p.inner_text('#cardtext').strip()
        shown=p.locator('#cardrow [data-tb]').all_text_contents()
        print(name,actual,shown,flush=True)
        assert actual=='Coach Rae says, “'+words+'”'
        assert shown[:-1]==choices+['What are those pictures?'] and shown[-1] in WAYS_OUT[4:]
        picture(name)
        if name=='first':
            choose('What are those pictures?')
            assert 'four kinds of shields' in p.inner_text('#cardtext')
            read()
        else:choose('Leave')

    def accept(job):
        choose('Back to Shield Bay')
        # Marc, 26 December: the card shows straight away. The news about the task comes after it.
        until("GMQCards.isOpen()")
        assert not ev("READ.open")
        tap('#gmqc-add:enabled')
        until("READ.open && !widget")
        assert "of 3" in p.inner_text('#cardtext')
        read()
        assert ev("id=>S.done[id] && S.cards.filter(c=>c.task===id).length===1",job)

    def grid():
        point('grid')
        choose('Try it')
        gain=1+ev('rehearsal.story.shieldPractice.grid.variant||0')
        for d in str(12*gain):choose(d)
        choose('Check total')
        choose('Enter a number')
        for d in str(4*gain):choose(d)
        choose('Check plan')
        choose(str(gain))
        choose('Start backup')
        until("!!document.querySelector('.eg[data-stage=\"3\"]')")
        wait(1100)
        assert '“The shield held! I can fix D now.”' in p.inner_text('.eg')
        assert ev("""getComputedStyle(document.querySelector('.eg .sr-exit')).backgroundImage.includes('gradient') &&
          !getComputedStyle(document.querySelector('.eg .sr-main')).backgroundImage.includes('gradient')""")
        picture('success')
        accept('grid')

    def rocks():
        point('battle')
        choose('Try it')
        def key(name):
            p.locator('#shieldDesk').get_by_role('button',name=name,exact=True).tap()
        for _ in range(3):
            for d in str(p.locator('.af-rock').count()): key(d)
            key('Charge')
            key('Next wave')
        rows,n=p.locator('.af-rock').evaluate_all(
            'els=>[new Set(els.map(el=>el.transform.baseVal.getItem(0).matrix.f)).size,els.length]')
        shield=ev('rehearsal.story.shieldPractice.battle')
        for _ in range(shield['rows']-rows):key('Decrease rows')
        for _ in range(n//rows-shield['width']):key('Increase cells in each row')
        key('Test shield')
        until('rehearsal.story.shieldPractice.battle.step===4')
        accept('battle')

    point('dock_shield')
    if args.route=='mechanic':
        grid()
        talk('grid','The backup is running. Now look at those rocks! Can you protect the little ship before the next wave hits?',['The little ship'])
        return
    talk('first','A little ship is in a shower of rocks! A mechanic needs help fixing a shield, too. Which crew will you help first?',['The little ship','The mechanic'])
    rocks()
    talk('rocks','You stopped the rocks! Now the mechanic needs to turn off part of a shield. Can you keep the rest of it working?',['The mechanic'])
    grid()
    talk('both','You helped both crews here! A pilot just called Jo. Go through the door on the right and ask her about the Firefly.',[])
    point('shield_dock')
    point('jo')
    choose('How can I help?')
    choose('Help the Firefly')
    choose('Got it')
    point('dock_shield')
    talk('started','Both ships here are safe. The Firefly still needs you! You can finish that repair on Jo’s monitor in the Arrival Dock.',[])


def opening():
    assert p.locator('#cadpick [data-cad]').count()==8
    picture('cadets')
    choose('Cadet 6')
    assert 'Earth needs your help' in p.inner_text('#kisArrival')
    picture('earth')
    choose('Next')
    choose('Next')
    choose('The water')
    assert 'jar' in p.inner_text('#kisArrival')
    reopen()
    assert ev("[S.cadet,S.kisOpening,rehearsal.story.kisQuestion]")==[6,3,'water']
    picture('sal')
    for i in range(3):choose('Next')
    choose('Ride the shuttle')
    p.locator('#kisArrival [data-ship]').first.wait_for()
    picture('naming')
    name=p.locator('#kisArrival [data-ship]').first.inner_text()
    tap('#kisArrival [data-ship]')
    until("S.kisOpening==='done'")
    read()
    reopen()
    assert ev("[S.cadet,S.ship,TS().room,!!kisArrival.open]")==[6,name,'ks_dock',False]
    picture('return')
    print('Eight cadets, Earth, question saved, shuttle, ship name, direct return passed')

def reading():
    choose('Zoom +')
    choose('Full room')
    tap('#moreBtn')
    tap('#snd')
    assert ev("soundOn && AC!==null")
    tap('#snd')
    assert not ev('soundOn')
    tap('#mus')
    assert ev('MUS.on')
    tap('#mus')
    assert not ev('MUS.on')
    tap('#m_words')
    assert p.locator('#wordbook').is_visible()
    assert not ev('Object.keys(S.words||{}).length')
    # Start from a synthetic completed save with the original cards but no words.
    seed(15)
    words=ev('S.words')
    assert sorted(words)==sorted(ev('[...new Set(Object.values(TASKWORD).map(row=>row[0]))]')),words
    assert 'sockets' in words['count']['m'] and 'pipe' in words['bargraph']['m']
    reopen()
    assert ev('S.words')==words
    tap('#moreBtn')
    tap('#m_words')
    assert p.locator('#wordbook .wbook li').count()==9
    print("Word book",p.inner_text('#wordbook'))
    picture('words')
    tap('#moreBtn')
    tap('#acts')
    picture('actions')
    print('Zoom, sound and music switches, word book and action tray checked')

def book():
    # Same isolated reward as archive/2026-12-23-student/compare.py.
    ev("""()=>{
      S.cards.push(GMQCards.record('A13','For this practice check.'));
      save(); drawCards(0); drawStatus(); cardsSoon()
    }""")
    tap('#gmqc-add:enabled')
    assert visible('#m_cards') and ev("$('m_cards').classList.contains('new')")
    picture('new')
    for i in range(2):
        tap('#m_cards')
        assert not ev("$('m_cards').classList.contains('new')")
        assert visible('#cardbook')
        if not i:
            picture('summary')
            tap('#cards .cardrow .card')
            assert not ev('GMQCards.isOpen()')
        tap('#cardbook')
        if not i:picture('book')
        assert p.locator('.gmqc-tile[data-o]').count()==1
        tap('.gmqc-tile[data-o]')
        assert 'For this practice check.' in p.inner_text('body') and 'Pebble Popper' in p.inner_text('body')
        if not i:picture('detail')
        tap('#gmqc-back')
        tap('#gmqc-close')
        if not i:reopen()
    print('Dot, summary, native reveal, book, card reason and return passed')
    if args.route=='phone':
        for w,h in [(844,390),(390,625),(390,760)]:
            p.set_viewport_size(dict(width=w,height=h))
            wait(1200)
            picture(str(w)+'x'+str(h))
            assert all(visible(k) for k in ['#m_ship','#m_cards','#acts','#packBtn','#moreBtn']), (w,h)
            tap('#m_ship')
            assert ev("MENU.open==='ship'")
            tap('#m_ship')
        tap('#m_cards')
        tap('#walkBattle')
        until("widget?.kind==='trainer'")
        picture('training')
        assert visible('#trypr') and visible('#trylive')
        assert ev("TS().room==='ks_launch'")
        print('Turn, short phone and collection to practice passed')

def seed(n):
    # Supply past work only for the two boundary values, with a range of fitted tiers.
    ev("""n=>{
      for(const task of TASKS.slice(0,n)){
        const id=task[0];if(S.done[id])continue;
        S.done[id]=true;
        const c=GMQCards.record(GMQCards.starterNext(rnd(2147483647),S.cards,15-S.cards.length,11),
                'Earlier training',{st:1,task:id});
        delete c.unseen;S.cards.push(c);
      }
      S.parts=PARTS.slice(0,n===15?5:4);S.ship='Comet';
      S.pv=Object.fromEntries(S.parts.map((part,i)=>[part,{i:i%4,n:i+1,how:'draw'}]));
      S.pvN=S.parts.length;
      save();
    }""",n)
    reopen()
    assert ev('[tasksDone(),S.cards.length,batLeft()]')==[n,n,3+n//3]

def qualified():
    seed(14)
    point('dock_nav');point('nav_launch');point('trainer')
    assert not p.locator('#try').count() and p.locator('#trypr').count()
    picture('fourteen')
    tap('#leave');read()
    seed(15)
    point('trainer')
    assert p.locator('#try').count() and p.locator('#trypr').count()
    picture('fifteen')
    ids=ev('S.cards.map(c=>c.id)')
    stats=ev('batShip()')
    assert len(stats)==5 and ev('S.ship')=='Comet'
    tap('#try')
    f=p.frames[-1]
    f.locator('#ogo').wait_for()
    fitted=f.evaluate('GMQ_OWN.ship')
    names=['Engine Core','Navigation','Shield Generator','Weapons System','Power Module']
    assert [item['part'] for item in fitted]==names
    for sent,slot in zip(fitted,stats):
        assert all(sent[k]==slot[k] for k in ('hp','ap','name','tier','colour')),(sent,slot)
    assert f.evaluate('GMQ_OWN.cards')==ids
    picture('personal')
    print('14 locked. 15 practice and personal. All 15 cards and all fitted stats reached the game.',stats)

def flight():
    seed(15)
    complete=args.route=='complete'
    if complete:
        ev("()=>{S.secrets=Object.keys(SEC_ROOM);save()}")
        assert ev("S.secrets.length===18 && stationLeft()===0")
    before=ev('[S.cards,S.ship,S.pv,S.secrets,S.tally.pocket]')
    tap('#acts');tap('#writeBtn');command('launch')
    until("READ.open")
    choose('Launch my ship')
    for button in ('Lift off','Fly to Tally Station','Stay at KIS'):
        assert p.get_by_role('button',name=button,exact=True).count(),button
    picture('warning')
    choose('Stay at KIS')
    assert ev("TS().room==='ks_launch' && !S.kisHome")
    point('console')
    choose('Launch my ship')
    choose('Lift off')
    p.wait_for_url('**/flight.html',timeout=90000)
    wait(1150)
    assert ev("[S.mode,S.kisHome.room,S.ship,NET.on]")==['space','ks_launch','Comet',False]
    read()
    picture('space')
    # Return to the original address while away. It should resume the flight.
    p.goto(url,timeout=90000)
    p.wait_for_url('**/flight.html',timeout=90000)
    wait(1350)
    read()
    # The belt is a place to choose. It gives its card, and the way to every galaxy is clear.
    command('practice')
    until("widget?.kind==='haz'")
    picture('belt')
    tap('#hzgo')
    for i in range(10):
        p.fill('#ans',str(ev('widget.qs[widget.i].ans')))
        wait(100)
    until("widget?.kind!=='haz'")
    wait(3300)
    read()
    tap('#gmqc-add:enabled')
    read()
    command('fly to numerix')
    until("S.at==='numerix' && !SP.to && !widget")
    read()
    command('land on voltara')
    until("S.mode==='planet'")
    if ev('!!FLY') and p.locator('#flycv').is_visible(): p.tap('#flycv')
    wait(1500);read()
    picture('voltara')
    command('fly')
    until("S.mode==='space'")
    read()
    command('fly to station')
    until("S.mode==='tally'||(S.at==='station'&&!SP.to)")
    if ev("S.mode==='space'"):
        read()
        command('fly to station')
    p.wait_for_url('**/Station.html',timeout=90000)
    wait(1300)
    assert ev('[S.cards.slice(0,15),S.ship,S.pv,S.secrets,S.tally.pocket]')==before
    assert ev('[S.cards.length,!!S.kisHome,TS().room,NET.on]')==[16,False,'ks_launch',False]
    expected="You dock at the KIS Station. Everything is as you left it."
    if not complete:expected+=" Some secrets may still be hidden here."
    assert ev('READ.open && !S.kisDocked')
    assert p.inner_text('#cardtext').strip()==expected
    print(expected,flush=True)
    until("!!document.querySelector('#cardrow [data-tb]:enabled')")
    picture('returned')
    tap('#cardrow [data-tb]:enabled')
    reopen()
    assert not ev('READ.open || S.kisDocked')
    print('Stay, flight, resumed flight, ten correct sums, new card, Voltara, return and saved pilot passed')

def battle():
    tap('#acts');tap('#writeBtn');command('battle')
    until("widget?.kind==='trainer'")
    assert ev("[batLeft(),tasksDone(),TS().room]")==[3,0,'ks_launch']
    assert not p.locator('#try').count() and p.locator('#trylive').count()
    picture('options')
    tap('#leave');read()
    picture('bay')
    point('trainer')
    tap('#trypr')
    f=p.frames[-1]
    f.locator('#ogo').tap()
    f.locator('.hc.mine').first.wait_for()
    wait(1050)
    assert f.locator('.hc.mine').count()==5
    assert ev('[batLeft(),S.cards.length]')==[3,0]
    picture('hand')
    until("!!batHalf('practice')")
    progress=ev("batHalf('practice')")
    reopen()
    point('trainer')
    assert ev("batHalf('practice')")==progress
    assert not p.locator('#trylive').count()
    picture('resume')
    tap('#trypr')
    f=p.frames[-1]
    wait(1300)
    print('Computer resume',progress)
    move=(Path(__file__).parent/'classmates-tests/move.js').read_text()
    deadline=time.monotonic()+360
    while time.monotonic()<deadline:
        if f.locator('#goback:visible').count():break
        target='#nextr' if f.locator('#nextr:visible').count() else f.evaluate(move)
        if target:
            f.locator(target).tap(timeout=12000)
            if target.startswith('.hc'):
                f.locator('#playit').tap(timeout=12000)
                print('Played a card in round',f.evaluate('GMQB.U.S.round'),flush=True)
        wait(180)
    else:raise AssertionError('No battle result')
    picture('result')
    f.locator('#goback').tap()
    until('!GMQBattleOwn.isOpen()')
    read()
    reopen()
    assert ev("[S.cards.length,batLeft(),!!batHalf(),S.log.filter(l=>l.what==='Practice battle').length]")==[0,2,False,1]
    point('trainer')
    picture('debit')
    assert ev('[S.cards.length,batLeft()]')==[0,2]

with sync_playwright() as pw:
    w,h={'intro':(390,760),'book':(1180,820),'tablet':(768,1024),'phone':(390,760)}.get(args.route,(1024,768))
    browser=pw.chromium.launch(executable_path=shutil.which("chromium"))
    p=browser.new_page(viewport=dict(width=w,height=h),is_mobile=True,has_touch=True,service_workers='block')
    p.set_default_timeout(40000)
    p.on('pageerror',lambda e:errors.append(e.stack or str(e)))
    p.on('response',lambda r:errors.append((r.status,r.url)) if r.status>=400 else None)
    p.route('**/*',lambda r:r.continue_() if r.request.url.startswith(url) else r.abort())
    wait,ev=p.wait_for_timeout,p.evaluate
    print(args.route,w,h,hashlib.sha256(urlopen(url).read()).hexdigest(),flush=True)
    visit()
    try:
        {'rae':rae_run,'mechanic':rae_run,'practice':practice,'stories':stories,
         'reading':reading,'classroom':classroom,'intro':opening,'battle':battle,'flight':flight,'complete':flight,'qualified':qualified}.get(args.route,book)()
        assert not errors,errors
        print("PASS",args.route)
    except Exception:
        picture_path=args.out/(args.route+'-failure.jpg')
        p.screenshot(path=picture_path,quality=75)
        print(p.inner_text("body")[-440:],errors)
        raise
    finally:
        browser.close()
