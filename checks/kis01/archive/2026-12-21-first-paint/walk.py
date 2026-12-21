"""A previous guest save with its feet at the new booth, followed by a real walk.
Use known room spot IDs for the routes, and touch the worker on screen.
"""
from pathlib import Path
import shutil
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
game=here.parent/'2026-12-21-engine-core/KIS-Cadet.html'
out=here/'boots'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(viewport=dict(width=1024,height=768),has_touch=True,offline=True)
    p.set_default_timeout(30000)
    errors=[]
    p.on('pageerror',lambda exc:errors.append(str(exc)))
    p.route('**/*',lambda r:r.fulfill(path=game,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8506/kis-dev/',timeout=90000)
    e=p.evaluate
    def shot(name):
        p.screenshot(path=out/(name+'.jpg'),quality=90)
    def tap(name):
        p.get_by_role('button',name=name,exact=True).tap()
        p.wait_for_timeout(300)
    def dismiss():
        for i in range(5):
            if not e('READ.open'):return
            p.tap('#cardok')
            p.wait_for_timeout(320)
    def until(js,arg=None):
        for _ in range(500):
            if e(js,arg):return
            p.wait_for_timeout(90)
        raise AssertionError((js,errors))
    def walk(key):
        dismiss()
        if key=='worker':
            p.touchscreen.tap(*e("""()=>{
                const m=rehearsal.engine.matesAt().find(m=>m.id==='worker');
                const b=document.querySelector('.rm-stage').getBoundingClientRect();
                return [b.x+m.x*b.width/2000,b.y+(m.y-m.h/2)*b.height/1125];
            }"""))
        else:
            e("k=>rehearsal.engine.tapSpot(k)",key)
        p.wait_for_timeout(260)
        until('!rehearsal.engine.walking && !rehearsal.engine.busy')
        p.wait_for_timeout(380)
        assert not errors,errors
        print(key,e('[TS().room,rehearsal.story.boot]'))
    def cycle(sheet,still):
        e("""()=>{
            const sprite=()=>rehearsal.engine.roomEls.ks_mess.querySelector('.mate img');
            window.steps={};
            function frame(){
              const el=sprite();
              const m=rehearsal.engine.matesAt().find(m=>m.id==='worker');
              if(!el || !m || TS().room!=='ks_mess')return;
              if(el.complete && el.naturalWidth && el.dataset.pose){
                const k=el.dataset.pose;
                const v=steps[k] ||= [m.y,m.y,0];
                v[0]=Math.min(v[0],m.y);v[1]=Math.max(v[1],m.y);v[2]++;
              }
              requestAnimationFrame(frame);
            }
            frame();
        }""")
        until('Object.keys(steps).length>=9')
        seen=e('steps')
        print(sheet,seen)
        assert set(seen)=={still,*[sheet+'_'+str(i) for i in range(1,9)]}
        for direction,poses in [('front','1234'),('rear','5678')]:
            until("n=>n.includes(rehearsal.engine.roomEls.ks_mess.querySelector('.mate img').dataset.pose)",arg=[sheet+'_'+s for s in poses])
            shot(sheet+'-'+direction)
    try:
        tap('Cadet 3')
        tap('Skip')
        tap('Later')
        walk('dock_mess')
        walk('mine')
        tap('Fish')
        tap('Back to the room')
        assert e("TS().layout===3 && rehearsal.story.mug==='Fish'")
        before=e('[S.cadet,S.cards,S.parts,S.done,S.launched]')
        e('()=>{TS().x=1500;TS().y=850;save()}')
        game=here/'KIS-Cadet.html'
        p.reload(timeout=90000)
        p.wait_for_timeout(650)
        print(e('[TS().layout,TS().room,TS().x,TS().y,rehearsal.story.mug]'))
        assert e("TS().layout===4 && TS().room==='ks_mess' && TS().x===1000 && TS().y===840 && rehearsal.story.mug==='Fish'")
        print('PASS layout 3 to 4, clear of booth, retained mug')
        dismiss()
        cycle('C1','B1_1')
        walk('mess_survey')
        shot('counter')
        walk('survey_launch')
        walk('radio')
        assert e("rehearsal.story.boot==='heard'")
        walk('launch_survey')
        walk('survey_mess')
        walk('worker')
        tap('They found a boot at the dock!')
        dismiss()
        p.reload(timeout=90000)
        p.wait_for_timeout(670)
        assert e("rehearsal.story.boot==='told'")
        walk('mess_dock')
        walk('dock_mess')
        assert e("rehearsal.story.boot==='found'")
        cycle('C2','B1_5')
        walk('worker')
        tap('Where was it?')
        assert 'toast' in p.locator('#cardtext').inner_text()
        shot('toast')
        assert e('[S.cadet,S.cards,S.parts,S.done,S.launched]')==before
        assert not errors,errors
        print('PASS red lace story, both walking sheets, save, unchanged cadet and rewards')
    except Exception:
        print(errors,e('document.body.innerText.slice(-420)'))
        shot('failure')
        raise
    finally:browser.close()
