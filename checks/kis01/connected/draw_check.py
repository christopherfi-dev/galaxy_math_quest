"""Check the released KIS draw and the packed guest at identical frame times.

The two exhibits below are local, deterministic test fixtures. They do not
award anything or change the random number source in any shipped game.
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
from draw import extract,show_parts
import argparse,hashlib,shutil

KIS='0eec85754d46751289f92e4285f1f41e05682bd2fa62efe5ac5100673119e33a'
def frame(page,ms):
    return page.evaluate("""ms=>{
      while(nextAt<=ms){ const f=tick; f(nextAt); nextAt+=20 }
      const b=$('pvbig');
      return {
        cards:[...document.querySelectorAll('.pvc')].map(c=>[c.style.transform,c.style.opacity,c.lastElementChild.style.visibility]),
        banner:[b.style.opacity,b.style.transform],
        colours:$('pvsp').toDataURL(),
        ready:$('pvcard').style.display==='flex'
      }
    }""",ms)

def stage(browser,html,legacy,i):
    p=browser.new_page(viewport={'width':390,'height':610},offline=True,reduced_motion='no-preference')
    reveal=extract(html,'function pvShow(', '/* PV-END */') if legacy else extract(html,'function playPartDraw(', '\n}\n')+'\n}'
    p.set_content("""<style>*{box-sizing:border-box}body{margin:0}dialog{padding:0;border:0;width:390px;height:610px;max-width:none;max-height:none}
    .stage{position:relative;height:100%;width:100%}#pvcard{visibility:hidden}</style>
    <dialog open><div class="stage"></div><div id="toy"><p class="q"></p></div></dialog>""")
    p.add_script_tag(content="""
    let widget,tick,nextAt=0,seed=8128;
    performance.now=()=>0;
    Math.random=()=>((seed=(Math.imul(1664525,seed)+1013904223)>>>0)/4294967296);
    window.requestAnimationFrame=f=>{tick=f};
    const $=id=>document.getElementById(id),toy=()=>{},beep=()=>{},chime=()=>{};
    """+extract(html,'const PVER = ','function pvBag(')+extract(html,'function pvArt(', '/* choosing: the sure part')+reveal)
    if legacy:p.evaluate("i=>pvShow('Shield',i,'draw',false)",i)
    else:
        p.evaluate("""i=>{
          const stage=document.querySelector('.stage');
          const summary=document.createElement('div');summary.id='pvcard';document.body.append(summary);
          playPartDraw(stage,'Shield',{i,how:'draw'},false,()=>{summary.style.display='flex'});
        }""",i)
    return p

def compare(browser,kis,guest,out):
    for key,part in show_parts(kis).items():
        assert part in guest,key
    assert extract(kis,'function pvArt(', 'function pvChoose(') in guest
    for i in range(4):
        original=stage(browser,kis,True,i)
        restored=stage(browser,guest,False,i)
        for t in (0,680,1680,2380,2640,3100,3340,3520,3760,3920,4300):
            a,b=frame(original,t),frame(restored,t)
            assert a==b,(t,i,[key for key in a if a[key]!=b[key]])
            assert len(b['cards'])==4
            assert (float(b['banner'][0])>0)==(i==3 and t>3400)
            assert b['ready']==(t>3900)
            if i==3 and t in (680,2640,3340,3520,3920):
                for name,p in [('release',original),('restored',restored)]:
                    p.screenshot(path=out/f'{name}-{t}.png')
        print('PASS',i,'11 sampled frames, card transforms, faces, opacity, particles, gold banner and ready time')
        original.close();restored.close()

def interrupt(browser,path,out):
    p=browser.new_page(viewport={'width':390,'height':615},is_mobile=True,has_touch=True,offline=True)
    p.route('**/*',lambda r:r.fulfill(path=path.resolve()) if r.request.resource_type=='document' else r.abort())
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.goto('http://localhost:8964/practice/')
    p.locator('[data-coach=draw]').tap()
    p.locator('.pvc').first.wait_for(timeout=5000)
    assert p.locator('#pvcard').is_hidden()
    choice=p.evaluate('S.kisShield.choice')
    assert choice and choice['how']=='draw'
    p.reload()
    p.locator('#pvcard').wait_for(timeout=1500)
    assert p.evaluate('S.kisShield.choice')==choice and not p.locator('[data-coach=draw]').count()
    assert p.locator('.pvc').first.evaluate("x=>x.style.transform.includes('rotateY(180deg)')")
    p.locator('[data-coach=later]').tap()
    p.emulate_media(reduced_motion='reduce')
    p.locator('#again').tap()
    p.locator('[data-coach=draw]').tap()
    p.locator('#pvcard').wait_for(timeout=1500)
    before=p.locator('#pvfx').inner_html()
    p.wait_for_timeout(300)
    assert p.locator('#pvfx').inner_html()==before
    p.set_viewport_size({'width':615,'height':390})
    p.wait_for_timeout(450)
    p.screenshot(path=out/'landscape.jpg')
    assert p.locator('[data-coach=add]').is_visible()
    assert not errors,errors
    p.close()
    print('PASS interrupted spin reload, same saved shield, no reroll, reduced motion and landscape')

if __name__=='__main__':
    opt=argparse.ArgumentParser()
    opt.add_argument('release',type=Path)
    opt.add_argument('practice',type=Path)
    opt.add_argument('out',type=Path)
    args=opt.parse_args()
    assert hashlib.sha256(args.release.read_bytes()).hexdigest()==KIS
    args.out.mkdir(exist_ok=True,parents=True)
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        compare(b,args.release.read_text(),args.practice.read_text(),args.out)
        interrupt(b,args.practice,args.out)
        b.close()
