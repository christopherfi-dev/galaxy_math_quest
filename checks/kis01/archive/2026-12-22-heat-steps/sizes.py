"""Fast isolated rendering checks in the guest's own dialog and styles."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
here=Path(__file__).resolve().parent
source=here.parents[1]
def check(browser,out):
    p=browser.new_page(viewport=dict(width=390,height=640),reduced_motion="reduce",has_touch=True,is_mobile=True,offline=True)
    html=(here/'KIS-Cadet.html').read_text()
    script=(source/'survey/sky.js').read_text()+'\n'+(source/'survey/flight.js').read_text()
    # Exercise one exact example in a private page, outside the game save.
    html=html.replace('})(card,save);kisBegin();','''})(card,save);''')
    p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html'))
    p.on('pageerror',lambda x:print(x))
    p.goto('http://localhost:8899/',timeout=90000)
    p.add_script_tag(content=(source/'survey/routes.js').read_text()+script+"""
      const dialog=document.getElementById('closeLook');
      dialog.showModal();
      window.showHeat=(stage)=>{
        const d=GMQRoutes.example();
        const panel=dialog.querySelector('#actions');
        panel.replaceChildren();
        const leg=Number(stage[0]);
        d.leg=leg;
        d.phase=leg===3?'home':stage.endsWith('done')?'land':'plan';
        d.choice=leg===3||stage.endsWith('pick')?null:+(stage.endsWith('done')&&leg===2);
        d.answers=[['15'],['16','31'],['42','40']];
        d.log=[0,0,1];
        if(stage==='3bad')d.refill='40';
        if(stage==='3full'){d.filled=true;d.refill='71'}
        mountStarMap(panel,d,roomArt.dockShip,()=>{},()=>3);
        const press=action=>panel.querySelector('[data-flight='+action+']').click()
        if(stage.endsWith('help'))press('help');
        if(stage.endsWith('bad'))press('fly');
        if(stage.endsWith('guide'))press('guide');
        if(stage.endsWith('steps')){press('steps2');press('nextStar')}
        if(stage.endsWith('last')){press('steps1');press('nextStar');press('nextStar')}
        dialog.scrollTop=0;
      };
    """)
    failures=[]
    for w,h in [(390,625),(320,568),(375,620),(390,641),(430,690),(390,844),(768,1024),(1024,768),(844,390),(667,375),(568,320)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(100)
        for stage in ['0','0help','0done','0guide','1pick','1','2','2help','2bad','2done','3','3help','3bad','3full','3steps','3last']:
            p.evaluate('s=>showHeat(s)',stage)
            result=p.evaluate("""()=>{
              const r=dialog.querySelector('.return').getBoundingClientRect();
              const foot=(dialog.querySelector('.flightFooter')||dialog.querySelector('.starGuide')).getBoundingClientRect();
              const inside=dialog.querySelector('.starPilot').getBoundingClientRect();
              return [dialog.scrollWidth-dialog.clientWidth,dialog.scrollHeight-dialog.clientHeight,
                Math.ceil(r.bottom-innerHeight),Math.ceil(Math.min(foot.bottom-r.top,foot.right-r.left)),
                Math.ceil(inside.right-innerWidth)];
            }""")
            problem=max(result)>1
            if problem:failures.append((w,h,stage,result))
            if problem or (w,h)==(390,625):
                p.screenshot(path=out/f'{w}x{h}-{stage}.jpg',quality=90)
        print(w,h,'errors',[t[2:] for t in failures if t[0:2]==(w,h)],flush=True)
    p.close()
    assert not failures,failures
    print('PASS 16 Star Map views across eleven viewports')
if __name__=='__main__':
    out=Path(sys.argv[1]) if len(sys.argv)>1 else here/'layout'
    out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
        check(browser,out)
        browser.close()
