"""Check the second card, Pip’s two branches and radio handoff on a short phone."""
from fixture import here,fixture
from playwright.sync_api import sync_playwright

def visit(browser,game,out,check_fit=True):
    out.mkdir(exist_ok=True,parents=True)
    body=fixture(game,"plugs")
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
    touch('dock_shield');touch('shield_engine')
    touch('species');btn('Scan pipes')
    for k in ['bar1','bar14','bar20','bar31','check','first3','digit6','send']:
        p.locator('.heatDesk [data-action="'+k+'"]').tap()
    btn('Back to the room')
    p.locator('#cardok:enabled').tap()
    p.locator('#gmqc-add:enabled').tap(timeout=30000)
    p.wait_for_timeout(1000)
    def dialog(label):
        snap(label)
        line=p.locator('#cardtext').inner_text()
        print(label,line)
        assert e('READ.open') and not errors,errors
        assert e("""()=>{let d=document.querySelector('#cardbox'),b=d.getBoundingClientRect();
          return d.scrollHeight<=d.clientHeight+1 && b.top>=0 && b.bottom<=innerHeight+1}"""),label
        return line
    print('card return',e('[READ.open, S.done, S.cards.length]'), errors)
    assert 'Star Map' in dialog('pip')
    for name,label in [('The pipes will keep it cool.','shortcut'),('How hot was it?','choice'),('I’ll add the heat.','idea'),('Where’s the Star Map?','directions'),('Is my ship going up?','practice')]:
        btn(name);dialog(label)
    btn('Leave')
    touch('pip')
    btn('It might get too hot.');dialog('different')
    btn('Do they all add heat?');dialog('stars')
    btn('Can I see the heat?');dialog('gauge')
    btn('Leave')
    touch('engine_mess');touch('mess_survey');touch('starmap')
    assert 'You do the sums' in dialog('radio')
    btn('Talk to Pip');dialog('at-map');btn('Open Star Map');fit('first-flight')
    print('PASS Pip after card, both responses, radio recalls plan, opens map')
    b.close()
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    visit(b,here/'KIS-Cadet.html',here/'story')
