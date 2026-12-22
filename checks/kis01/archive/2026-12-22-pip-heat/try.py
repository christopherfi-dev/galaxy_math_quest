"""Visit Pip on a short phone screen and replay the reported Heat Scan."""
from fixture import here,fixture
from playwright.sync_api import sync_playwright

def visit(browser,game,out,check_fit=True):
    out.mkdir(exist_ok=True,parents=True)
    body=fixture(game)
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
    print(e('[S.done,S.cards.length]'))
    assert e('S.cards.length===1&&S.done.core')
    touch('dock_shield');touch('shield_engine');snap('bay')
    touch('pip');snap('pip')
    for q in ['What can I try?', 'What are the pipes for?', 'What can I try?']:
        btn(q)
        snap('reply-'+str(len(q)))
        print(q,p.locator('#cardtext').inner_text())
        if q.startswith('What can'):
            assert 'on the right' in p.locator('#cardtext').inner_text()
        btn('Ask another question')
    btn('Leave')
    touch('species');btn('Scan pipes');fit('start')
    def hit(action):p.locator('.heatDesk [data-action="'+action+'"]').tap()
    for k in ['bar1','bar14','bar20','bar31','check','first3','digit6','send']:hit(k)
    fit('cooled')
    assert e('S.done.species&&S.cards.length===2')
    hit('extra');hit('help');fit('extra-help');hit('help')
    hit('digit1');hit('digit2');hit('send');fit('tested')
    print(p.locator('.heatResult').inner_text())
    assert '16 − 4 = 12' in p.locator('.heatResult').inner_text()
    btn('Back to the room');snap('count')
    p.locator('#cardok:enabled').tap()
    p.locator('#gmqc-add:enabled').tap(timeout=25000)
    p.wait_for_timeout(700)
    snap('reward')
    assert not p.locator('#logmore').is_visible()
    p.reload(timeout=60000);p.wait_for_timeout(850)
    touch('species');btn('Look back');fit('revisit')
    btn('Back to the room')
    assert e('S.done.species&&S.cards.length===2')
    touch('pip');snap('two');btn('Leave')
    for key in ['engine_mess','mess_survey','starmap']:
        print('mission',p.locator('#mission').inner_text())
        assert 'Star Map' in p.locator('#mission').inner_text()
        assert p.locator('#mission').inner_text()==p.locator('#nextLead').inner_text()
        touch(key);snap(key)
    assert p.get_by_role('button',name='Try a flight',exact=True).is_visible()
    assert not errors,errors
    print('PASS two cards, repeat questions, return visit and route up to Try a flight')
    p.close()
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    visit(b,here/'KIS-Cadet.html',here/'phone')
    b.close()
