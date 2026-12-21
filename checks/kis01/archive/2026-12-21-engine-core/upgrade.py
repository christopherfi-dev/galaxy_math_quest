"""Local fixture only. Old and new archive served at one intercepted origin.
Use real activity records from the Engine touch run. Seed a pending Shield,
including a consumed lesson, to exercise the two-choice dock menu."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,shutil
base=Path(__file__).resolve().parent
game=base.parent/'2026-12-21-flight/KIS-Cadet.html'
data=json.loads((base/'b/actions/completed.json').read_text())
assert set(data)=={'plugs','heat','starTrip'}
with sync_playwright() as w:
    b=w.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
    p=b.new_page(has_touch=True,viewport={'width':1024,'height':768},reduced_motion='reduce')
    p.route('**/*',lambda r:r.fulfill(path=game,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    # Test account recovery independently of revealing new cards in check.py.
    p.add_init_script('window.GMQ_NO_CARDPOP=true')
    errors=[]
    p.on('pageerror',lambda err:errors.append(str(err)))
    p.set_default_timeout(30000)
    e=p.evaluate
    def check(expr):
        assert not errors,errors
        assert e(expr),(expr,e('[S.done,S.parts,S.pv,S.log.length,S.cards.length]'))
    def photo(name):p.screenshot(path=base/(name+'.jpg'),quality=88)
    def btn(name):
        p.get_by_role('button',name=name,exact=True).tap(timeout=11000)
        p.wait_for_timeout(540)
    def ship():
        x,y=e("""()=>{let b=document.querySelector('.rm-stage').getBoundingClientRect();
                   return [b.x+b.width*1388/2000,b.y+b.height*880/1125]}""")
        p.touchscreen.tap(x,y)
        p.wait_for_timeout(2600)
    def read():
        for _ in range(5):
            if not e('READ.open'):return
            p.locator('#cardok').tap(timeout=10000)
            p.wait_for_timeout(500)
        check('!READ.open')
    try:
        p.goto('http://localhost:8964/kis-dev/',timeout=80000)
        btn('Cadet 1');btn('Skip');p.locator('[data-ship]').first.tap()
        p.wait_for_timeout(1100)
        e("""data=>{
           Object.assign(rehearsal.story,data);
           rehearsal.askSal('water');
           Object.assign(S.done,{calib:true,battle:true,grid:true});
           S.parts=['Shield'];S.kisShield={choice:{how:'draw',i:3}};
           S.kisGoldLesson='Shield';save()
        }""",data)
        before=e('[S.cadet,S.ship,S.kisShield.choice,S.kisGoldLesson]')
        p.reload(timeout=80000);p.wait_for_timeout(1200)
        check('!S.done.core && S.cards.length===3 && S.parts.length===1 && rehearsal.story.starTrip.log.length===3')
        print('First Pages guest, Shield reserved, completed Engine practice, saved',before)
        ids=e('S.cards.map(c=>c.id)')
        game=base/'KIS-Cadet.html'
        p.reload(timeout=80000);p.wait_for_timeout(1800)
        check('S.done.core && S.done.species && S.done.starmap && S.cards.length===6 && S.log.length===6')
        assert e('S.cards.slice(0,3).map(c=>c.id)')==ids
        assert before==e('[S.cadet,S.ship,S.kisShield.choice,S.kisGoldLesson]')
        check('rehearsal.story.kisQuestion==="water" && S.parts.length===2 && !S.kisEngine.choice')
        read()
        print('Engine credits restored. Earlier starter cards, ship and choice intact.',e('S.log.map(r=>r.task)'))
        ids=e('S.cards.map(c=>c.id)')
        e("S.kisEngine.choice={how:'safe',i:1};save()")
        p.reload(timeout=80000);p.wait_for_timeout(1500);read()
        ship();photo('two-choices')
        btn('Add Engine Core');btn('Leave');p.wait_for_timeout(500)
        ship();btn('Add Shield Generator');p.wait_for_timeout(780);photo('two-installed')
        btn('Leave');p.wait_for_timeout(520)
        p.reload(timeout=80000);p.wait_for_timeout(1500)
        check('S.pvN===2 && S.pv.Shield.i===3 && S.pv["Engine Core"].i===1 && S.log.length===6 && !S.launched')
        assert e('S.cards.map(c=>c.id)')==ids
        assert before==e('[S.cadet,S.ship,S.kisShield.choice,S.kisGoldLesson]')
        p.tap('#moreBtn');p.tap('#m_ship');p.locator('.kis-course').wait_for()
        photo('two-on-ship')
        print('PASS two reserved choices, two installations by touch, reload, six unchanged cards and six logs',e('S.pv'))
    except Exception:
        print(errors,e('document.body.innerText.slice(-520)'))
        raise
    finally:b.close()
