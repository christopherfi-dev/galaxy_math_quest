"""Check standalone Shield Bay layouts. Optional argument saves example screens."""
import sys, shutil
from playwright.sync_api import sync_playwright
import importlib.util, pathlib
def packed(course):
    path=pathlib.Path(__file__).resolve().parents[1]/course/'pack.py'
    spec=importlib.util.spec_from_file_location('pack',path)
    module=importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.build()
output=pathlib.Path(sys.argv[1]) if len(sys.argv)>1 else None
if output:
    output.mkdir(parents=True,exist_ok=True)
with sync_playwright() as w:
    browser=w.chromium.launch(executable_path=shutil.which('chromium'))
    p=browser.new_page(has_touch=True,viewport={'width':390,'height':844})
    for course in ['asteroids','grid']:
        p.set_content(packed(course))
        p.wait_for_function('document.querySelector("main>div.sr")!==null')
        for width,height in [(390,844),(844,390),(320,568)]:
            p.set_viewport_size({'width':width,'height':height})
            details=p.evaluate("""(course)=>{
                const root=document.querySelector('main>div'),main=root.parentElement
                const out=[]
                function log(name){
                    const cells=Array.from(root.querySelectorAll('.eg-cell'),el=>el.offsetWidth)
                    const clips=Array.from(root.querySelectorAll('button,.eg-cells,.sr-info')).filter(el=>el.scrollWidth>el.clientWidth+1)
                    out.push([name,main.scrollWidth-main.clientWidth,main.scrollHeight-main.clientHeight,cells.length?Math.min(...cells):'-',clips.map(el=>el.className).join(',')]);
                }
                for(let variant=0;variant<(course==='grid'?2:4);variant++){
                    if(course==='grid'){
                        for(let job=0;job<2;job++){
                            for(let step=0;step<4;step++){
                                for(const method of (step===1?['choose','number','tap']:['choose'])){
                                    const m=BackupGrid.restore({variant,job,step,method});
                                    mountGrid(root,m,{write(){},leave(){}});
                                    log([variant,job,step,method]);
                                    if(method==='tap'){
                                        const n=BackupGrid.spec(m).base;
                                        for(let i=0;i<n;i++)root.querySelector('.eg-row').click();
                                        log([variant,job,step,'uneven']);
                                    }
                                }
                            }
                        }
                    }else{
                        for(let step=0;step<=4;step++){
                            const m=AsteroidField.restore({variant,step});
                            mountAsteroids(root,m,{write(){},leave(){}});
                            log([variant,step])
                        }
                    }
                }
                return out;
            }""",course)
            bad=[r for r in details if r[1]>1 or r[2]>1 or r[4]]
            assert not bad, (course,width,bad)
            print('PASS',course,width,height,len(details),'layouts')
            if output:
                p.screenshot(path=output/f'{course}-{width}.png')
                if course=='grid':
                    p.evaluate("""()=>{mountGrid(document.querySelector('main>div'),
                      BackupGrid.restore({variant:1,job:1,step:2}),{write(){},leave(){}})}""")
                    p.screenshot(path=output/f'grid-dial-{width}.png')
        p.goto('about:blank')
    browser.close()
