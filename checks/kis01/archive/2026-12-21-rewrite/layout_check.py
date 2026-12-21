"""Offline layout probes. Inject entry points in memory. No real award, account or pupil."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil,sys
src=Path(sys.argv[1]).read_text()
out=Path(sys.argv[2]);out.mkdir(exist_ok=True,parents=True)
hook='const rehearsal=startWorld(plan,connection);'
assert src.count(hook)==1
src=src.replace(hook,hook+'window.probe={s,showCoach,inspectStars};')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    p=b.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,reduced_motion='reduce')
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.route('**/*',lambda r:r.fulfill(body=src, content_type='text/html') if r.request.resource_type=='document' else r.abort())
    p.goto('http://localhost:8249/layout/',timeout=120000)
    def snap(tag,width):
        p.screenshot(path=out/f'{tag}-{width}.jpg',quality=85)
    def sizes(stage,sel):
        for width,height in [(844,390),(1024,768),(768,1024),(390,844)]:
            p.set_viewport_size(dict(width=width,height=height));p.wait_for_timeout(150)
            dims=p.locator(sel).evaluate('''d=>[d.scrollWidth-d.clientWidth,d.scrollHeight-d.clientHeight,
                [...d.querySelectorAll('button')].filter(b=>b.offsetWidth&&b.scrollWidth>b.clientWidth+1).map(b=>b.innerText)]''')
            print(stage,width,'extra width and height, clipped buttons',dims)
            if width in (390,844):snap(stage,width)
            assert dims[0]<3 and not dims[2] and not errors,(dims,errors)
    snap('cadets',390)
    for label in ['Cadet 4','Skip']:
        p.get_by_role('button',name=label,exact=True).tap()
    sizes('naming','#kisArrival')
    p.get_by_role('button',name='Later',exact=True).tap()
    p.wait_for_timeout(500)
    assert p.evaluate("""()=>document.body.innerText.includes('Survey Room')""")
    for part in ['Shield','Engine Core']:
        p.evaluate("""part=>probe.showCoach({part,atBay:true,state:()=>({bag:[2,4,2,2],canBoost:part==='Shield',ship:'Quiet Dragonfly'})})""",part)
        sizes('choose-'+part.split()[0],'#coach')
        p.locator('[data-shield="3"]').tap()
        p.locator('[data-coach="later"]').tap()
        p.locator('#coach').wait_for(state='detached')
    assert p.evaluate("""async()=>{
        let pic=new Image(),prev=stationIcons['kis:magnet'];
        probe.s.tied=true;pic.src=stationIcons['kis:magnet'];await pic.decode();
        probe.s.tied=false;
        return pic.src!==prev && stationIcons['kis:magnet']===prev
    }""")
    assert not errors,errors
    print('PASS Skip, Later, both award desks, preview, close, reversible magnet icon')
    b.close()
