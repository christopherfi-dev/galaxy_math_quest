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
    touch('dock_shield');touch('shield_engine');touch('pip');snap('return-to-pip')
    btn('About the Star Map…')
    btn('It might get too hot.')
    btn('The big blue ones?')
    btn('I’ll watch the gauge.')
    btn('Where’s the Star Map?');snap('directions')
    assert 'I’ll stay in Engine Bay' in p.locator('#cardtext').inner_text()
    btn('Leave')
    touch('engine_mess');touch('mess_survey');snap('find-screen')
    assert 'Pip in Engine Bay' in p.locator('#nextLead').inner_text()
    touch('starmap');snap('pip-remembers')
    assert 'You watch the gauge' in p.locator('#cardtext').inner_text()
    btn('Fly again');fit('flying-again')
    assert original()==before and not errors,errors
    print('PASS returning cadet, 3 marks, direct conversation with Pip, other plan on radio, practice flight')
    b.close()
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    visit(b,here/'KIS-Cadet.html',here/'returning')
