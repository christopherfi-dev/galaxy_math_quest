"""Check Pip’s first and repeated directions before any Engine job."""
from fixture import here
from playwright.sync_api import sync_playwright

def visit(browser,game,out):
    out.mkdir(exist_ok=True,parents=True)
    body=game.read_text()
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

    for name in ['Cadet 1','Skip','Later']:btn(name)
    touch('dock_shield');touch('shield_engine')
    assert 'Talk to Pip' in p.locator('#nextLead').inner_text()
    touch('pip')
    for i in range(2):
        btn('What can I try?')
        text=p.locator('#cardtext').inner_text()
        print(text)
        assert 'on the left' in text and 'Engine Bay' not in text
        assert p.get_by_role('button',name='Ask another question').is_visible()
        p.wait_for_timeout(1500)
        snap('shapes-'+str(i+1))
        if i==0:btn('Ask another question')
    btn('Leave')
    assert not errors,errors
    assert 'on the left' in p.locator('#nextLead').inner_text()
    print('PASS new cadet, zero jobs, first and repeated directions, leave')
    p.close()
with sync_playwright() as w:
    b=w.chromium.launch(executable_path='/usr/bin/chromium')
    visit(b,here/'KIS-Cadet.html',here/'phone')
    b.close()
