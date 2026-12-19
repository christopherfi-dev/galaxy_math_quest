"""Check optional paths and synthetic readiness states in the isolated original KIS guest."""
from revisit import guest,setup,sync_playwright,shutil

def journey(browser,poster_first):
    page=browser.new_page(viewport={'width':1024,'height':768},has_touch=True)
    page.set_default_timeout(5000)
    errors=[]
    page.on('pageerror',lambda ex:errors.append(str(ex)))
    page.route('**/*',lambda r:r.fulfill(body=guest,content_type='text/html') if r.request.resource_type=='document' else r.abort())
    page.goto('http://localhost:8492/kis-demo/')
    e=page.evaluate
    e(setup)
    page.locator('#cadpick button').first.tap()
    page.tap('#skipintro')
    page.locator('#toy button').first.tap()
    page.wait_for_timeout(400)
    assert e("S.room==='dock' && !S.done.cargo && !kisDirection('power') && !!kisDirection('launch')")
    assert e("(()=>{S.done.cargo=true;const dir=kisDirection('power');delete S.done.cargo;return !!dir})()")
    if poster_first is not None:
        e("DO.locker.open()")
        assert e('widget.ans===S.rows*S.cols')
        e("answer(0)")
        assert e("!S.locker")
        e("$('leave').click()")
        for item in (['poster','crate'] if poster_first else ['crate','poster']):
            e("S.room=OBJ."+item+".room;DO."+item+".push()")
            if item=='poster':
                page.tap('#kisLeave')
                assert e("sLeftAt('poster') && S.poster")
        assert e('S.gap&&S.crate&&S.poster')
        e("S.room=OBJ.chest.room;DO.chest.open()")
        page.tap('#kisLeave')
        assert e("!!sLeftAt('chest') && !has('badge')")
        page.reload()
        e(setup)
        assert e("S.gap && S.poster && sLeftAt('chest')==='badge' && !has('badge')")
        e("S.room=OBJ.chest.room;sOfferFind('chest')")
        page.tap('#kisTake')
        assert e("has('badge') && !sLeftAt('chest')")
        print('Poster first' if poster_first else 'Crate first','and badge choice OK')
    else:
        assert e('!S.course')
        # Enumerate actual task sets without invoking any reward or network service.
        assert e('''()=>{
          for(let mask=0;mask<32768;mask++){
            S.done={};
            TASKS.forEach((t,i)=>{if(mask&(1<<i))S.done[t[0]]=true});
            syncParts();
            for(const p of PARTS){
              const jobs=TASKS.filter(t=>t[1]===p);
              if(jobs.length!==3 || S.parts.includes(p)!==(jobs.filter(t=>S.done[t[0]]).length===3))return false;
            }
          }
          return S.parts.length===5;
        }''')
        for mask in range(32):
            e("""mask=>{S.pv={}; PARTS.forEach((p,i)=>{if(mask & (1<<i))S.pv[p]={i:0}})}""",mask)
            assert e('missing().length')==5-mask.bit_count()
            if mask!=31:
                assert e("DO.console.use().includes('still need') && S.mode==='station' && !S.launched")
        assert e("!S.course && !S.launched && DO.console.look().includes('Ready to launch')")
        assert e("DO.console.use().includes('asteroid belt') && S.launched && S.mode==='space' && !S.course")
        print('32768 progress sets, 32 installation sets, chart-free launch OK')
    assert not errors,errors
    page.close()

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which('chromium'))
    for first in (None,False,True):
        journey(browser,first)
    browser.close()
