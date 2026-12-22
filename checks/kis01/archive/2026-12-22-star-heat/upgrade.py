"""Play again from an isolated completed guest saved by the previous release."""
from fixture import here,fixture
from playwright.sync_api import sync_playwright

def visit(browser,game,out,check_fit=True):
    out.mkdir(exist_ok=True,parents=True)
    body=fixture(here.parent/"2026-12-22-pip-heat"/"KIS-Cadet.html","complete")
    errors=[]
    p=browser.new_page(viewport=dict(width=390,height=625),is_mobile=True,has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(body=body,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.goto('http://localhost:8919/',timeout=90000)
    p.set_default_timeout(15000)
    e=p.evaluate
    def snap(label):p.screenshot(path=out/(label+'.jpg'),quality=90)
    def btn(name):
        p.get_by_role('button',name=name,exact=True).tap()
        p.wait_for_timeout(270)
    def touch(key):
        x,y=e("""key=>{
          const b=document.querySelector('.rm-stage').getBoundingClientRect();
          let u,v;
          if(key==='pip'){
            const m=rehearsal.engine.matesAt().find(m=>m.id==='worker')
            u=m.x;v=m.y-m.h/2;
          }else{
            const [x,y,r,s]=rehearsal.world.here(key).box;u=(x+r)/2;v=(y+s)/2;
          }
          return [Math.round(b.left+u*b.width/2000),Math.round(b.top+v*b.height/1125)]
        }""",key)
        p.touchscreen.tap(x,y)
        p.wait_for_timeout(350)
        for _ in range(240):
            if e('!rehearsal.engine.walking&&!rehearsal.engine.busy'):break
            p.wait_for_timeout(70)
        else:raise AssertionError('walk stalled')
        p.wait_for_timeout(350)
        assert not errors,errors
    def fit(label):
        snap(label)
        box=e("""()=>{
          const d=document.getElementById('closeLook'), r=d.getBoundingClientRect()
          return [d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,
            Math.ceil(r.bottom-innerHeight),Math.ceil(r.right-innerWidth)]
        }""")
        print(label,'overflow',box)
        if check_fit:
            assert max(box)<=1,(label,box)
    p.wait_for_timeout(650)
    def original():
        return e('[S.done,S.parts,S.cards,S.log,S.kisEngine,S.pv,rehearsal.story.starTrip]')
    before=original()
    assert len(before[2])==3 and len(before[-1]['log'])==3
    body=game.read_text()
    def reload():
        p.reload(timeout=80000);p.wait_for_timeout(650)
        assert original()==before and not errors, errors
    reload()
    touch('dock_mess');touch('mess_survey');touch('starmap')
    snap('replay-offer')
    btn('Fly again')
    def hit(key):
        p.locator(f'.starPilot button:not(.laneHit)[data-flight="{key}"]').tap()
    def number(n):
        for digit in str(n):hit('digit'+digit)
    def fly():
        hit('fly');p.locator('[data-flying]').wait_for(state='detached',timeout=18000)
    def data():return e('rehearsal.story.starPractice')
    hit('fly')
    assert not data()['tries']
    number(0);fly();fit('too-low');hit('erase');number(99);fly();fit('too-high')
    hit('erase');hit('erase');hit('help');fit('help');hit('help')
    number(15);hit('fly');p.wait_for_timeout(380)
    if p.get_by_role('button',name='Pause',exact=True).is_visible():
        btn('Pause');snap('paused');btn('Resume')
    p.locator('[data-flying]').wait_for(state='detached',timeout=18000)
    fit('land');hit('next');hit('choose0');hit('digit1')
    old=data()
    reload();touch('starmap');btn('Continue practice')
    assert data()==old
    hit('erase');number(sum(data()['maps'][1][0]));fly()
    hit('next')
    for i,route in enumerate(data()['maps'][2]):
        if sum(route)>40:
            hit('choose'+str(i));number(sum(route));fly();fit('unsafe')
            assert len(data()['log'])==2
        else:safe=i
    hit('choose'+str(safe));number(sum(data()['maps'][2][safe]));fly();fit('home')
    assert 'Practice complete' in p.locator('.pilotInfo').inner_text()
    assert len(data()['log'])==3
    hit('next');fit('log')
    assert original()==before
    btn('Back to the room')
    reload()
    touch('starmap');snap('two-logs');btn('See my landing');fit('old-landing')
    btn('Back to the room')
    assert original()==before and not errors, errors
    print('PASS saved 3 jobs, 3 cards, Engine Core, original log and landing unchanged after replay and reload')
    b.close()
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    visit(b,here/'KIS-Cadet.html',here/'upgrade')
