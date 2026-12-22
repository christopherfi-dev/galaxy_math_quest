"""Fast isolated rendering checks in the guest's own dialog and styles."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys
here=Path(__file__).resolve().parent
source=here.parents[1]
def check(browser,out):
    p=browser.new_page(viewport=dict(width=390,height=640),has_touch=True,is_mobile=True,offline=True)
    html=(here/'KIS-Cadet.html').read_text()
    css=(source/'engine/heat.css').read_text()
    script=(source/'engine/scan.js').read_text()
    # Exercise one exact example in a private page, outside the game save.
    html=html.replace('})(card,save);kisBegin();','''})(card,save);''')
    p.route('**/*',lambda r:r.fulfill(body=html,content_type='text/html'))
    p.goto('http://localhost:8899/',timeout=90000)
    p.add_style_tag(content=css)
    p.add_script_tag(content=(source/'engine/heat.js').read_text()+script+"""
      const d={...GMQHeat.example(),spots:[2,7,5,8],other:0};
      const dialog=document.getElementById('closeLook');
      dialog.showModal();
      window.showHeat=(stage)=>{
        d.stage=stage;
        d.bars=stage==='bars'?[0,0,0,0]:d.spots.slice();
        const panel=dialog.querySelector('#actions');
        panel.replaceChildren();
        mountHeat(panel,d,()=>{});
        dialog.scrollTop=0;
      };
    """)
    failures=[]
    for w,h in [(390,625),(320,568),(375,620),(390,640),(430,690),(390,844),(768,1024),(1024,768),(844,390),(667,375),(568,320)]:
        p.set_viewport_size(dict(width=w,height=h))
        p.wait_for_timeout(100)
        for stage in ['bars','first','gap','cool','double','tested']:
            p.evaluate('s=>showHeat(s)',stage)
            result=p.evaluate("""()=>{
              const r=dialog.querySelector('.return').getBoundingClientRect();
              const foot=dialog.querySelector('.heatFoot').getBoundingClientRect();
              const inside=dialog.querySelector('.heatDesk').getBoundingClientRect();
              return [dialog.scrollWidth-dialog.clientWidth,dialog.scrollHeight-dialog.clientHeight,
                Math.ceil(r.bottom-innerHeight),Math.ceil(Math.min(foot.bottom-r.top,foot.right-r.left)),
                Math.ceil(inside.right-innerWidth)];
            }""")
            problem=max(result)>1
            if problem:failures.append((w,h,stage,result))
            if problem or (w,h) in [(390,625),(320,568),(844,390),(1024,768)]:
                p.screenshot(path=out/f'{w}-{stage}.jpg',quality=90)
        print(w,h,'errors',[t[2:] for t in failures if t[0:2]==(w,h)],flush=True)
    p.close()
    assert not failures,failures
    print('PASS all six stages across eleven viewports')
if __name__=='__main__':
    out=Path(sys.argv[1]) if len(sys.argv)>1 else here/'layout'
    out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
        check(browser,out)
        browser.close()
