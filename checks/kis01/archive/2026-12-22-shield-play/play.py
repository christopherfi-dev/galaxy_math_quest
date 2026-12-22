"""Synthetic review slot only. Compare the former behaviour with the same phone resize."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from fixture import fixture
import sys

here=Path(__file__).resolve().parent
def run(browser,path,old=False):
    p=browser.new_page(viewport={'width':390,'height':640},is_mobile=True,has_touch=True,offline=True)
    body=fixture(path.read_text())
    p.route('**/*',lambda r:r.fulfill(body=body,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda error:errors.append(str(error)))
    p.goto('http://localhost:8917/')
    p.set_default_timeout(15000)
    e=p.evaluate
    def wait():
        p.wait_for_timeout(240)
        for _ in range(240):
            if e('!rehearsal.engine.busy&&!rehearsal.engine.walking'):break
            p.wait_for_timeout(75)
        else:raise AssertionError('walk stalled')
        p.wait_for_timeout(350)
        assert not errors,errors
    def touch(key):
        coords=e("""key=>{
          const b=document.querySelector('.rm-stage').getBoundingClientRect();
          let u,v;
          if(key==='rae'){
            const m=rehearsal.engine.matesAt().find(m=>m.id==='worker');
            u=m.x;v=m.y-m.h/2;
          }else{
            const [x,y,r,s]=rehearsal.world.here(key).box;u=(x+r)/2;v=(y+s)/2;
          }
          return [Math.round(b.left+u*b.width/2000),Math.round(b.top+v*b.height/1125)]
        }""",key)
        p.touchscreen.tap(*coords)
        wait()
    def button(name):p.get_by_role('button',exact=True,name=name).tap()
    def snap(name):p.screenshot(path=here/(name+'.jpg'),quality=90)
    def saved():return e('[S.kisShield.choice,S.cards,S.done,S.parts,S.pv,S.log,S.kisGoldLesson]')
    wait()
    touch('dock_shield')
    assert e('rehearsal.story.room')=='shield'
    if not old:snap('find-rocks')
    touch('battle')
    button('Look back')
    p.locator('.af-compare').wait_for()
    facts=p.locator('#shieldDesk .sr-work').inner_text().splitlines()
    print('Former' if old else 'Current',facts)
    if not old:
        assert facts==['7 × 4 = 28','4 × 7 = 28']
        assert p.locator('.af-mini i').count()==56
        snap('equal-shapes')
    button('Back to Shield Bay')
    wait()
    touch('rae')
    button('Lucky Draw')
    result=p.locator('#pvcard')
    p.locator('.pvc').first.wait_for()
    chosen=saved()
    assert chosen[0]['how']=='draw' and len(chosen[1])==3
    def pose():return p.locator('.pvc').evaluate_all('a=>a.filter(c=>c.style.opacity==1).map(c=>c.style.transform)')
    p.wait_for_timeout(230)
    before=pose()
    assert len(before)==4 and result.is_hidden()
    p.set_viewport_size({'width':390,'height':712})
    p.wait_for_timeout(420)
    print('After height change, visible cards',len(pose()),'result visible',result.is_visible())
    if old:
        assert result.is_visible() and len(pose())==1
        p.close()
        return
    assert len(pose())==4 and pose()!=before and result.is_hidden()
    snap('moving')
    p.set_viewport_size({'width':712,'height':390})
    p.wait_for_timeout(240)
    assert result.is_hidden() and len(pose())==4
    snap('rotated')
    result.wait_for()
    snap('landscape-result')
    assert saved()==chosen
    p.set_viewport_size({'width':390,'height':640})
    button('Watch again')
    p.wait_for_timeout(510)
    assert result.is_hidden() and len(pose())==4
    p.reload()
    wait()
    p.emulate_media(reduced_motion='reduce')
    touch('rae')
    result.wait_for(timeout=2200)
    assert saved()==chosen
    assert not p.locator('[data-coach=draw]').count()
    snap('returned')
    button('Watch again')
    p.wait_for_timeout(520)
    assert result.is_hidden() and len(pose())==4
    result.wait_for()
    assert saved()==chosen
    snap('replayed')
    button('Back to the bay')
    wait()
    touch('shield_dock')
    assert e('rehearsal.story.room')=='dock'
    touch('calib')
    button('Add to my ship')
    p.wait_for_timeout(1300)
    button('Leave')
    wait()
    touch('dock_shield')
    touch('rae')
    installed=saved()
    assert installed[4]['Shield']==dict(**chosen[0],n=1)
    button('Watch again')
    p.wait_for_timeout(610)
    assert result.is_hidden() and len(pose())==4
    result.wait_for()
    snap('fitted')
    assert 'Tap your ship' not in result.inner_text() and saved()==installed
    assert not errors,errors
    print('PASS rotate mid-spin, interrupt, resume, explicit replay with reduced motion, fit and replay. Same award and three cards.')
    p.close()

with sync_playwright() as w:
    browser=w.chromium.launch(executable_path='/usr/bin/chromium')
    if '--before' in sys.argv:run(browser,here.parent/'2026-12-22-firefly'/'KIS-Cadet.html',True)
    run(browser,here/'KIS-Cadet.html')
