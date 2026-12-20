"""Read the single offline document, check rules, exercise touch, save selected views."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from shutil import which
from sys import argv

base = Path(__file__).resolve().parent
images = Path(argv[1]) if len(argv) > 1 else base/'evidence'
images.mkdir(parents=True,exist_ok=True)
errors=[]
with sync_playwright() as driver:
    browser = driver.chromium.launch(executable_path=which('chromium'), timeout=120000)
    page = browser.new_page(has_touch=True,viewport=dict(width=320,height=568))
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.route('**/*',lambda r: r.fulfill(path=base/'index.html') if r.request.url=='https://fitting.test/' else r.abort())
    page.goto('https://fitting.test/')
    def visual(name):
        page.screenshot(path=images/(name+'.png'),full_page=True,animations='disabled')
    def size(w,h):
        page.set_viewport_size(dict(width=w,height=h))
    def tap(id):
        page.locator('#'+id).tap()
    def enter(number):
        for digit in str(number):
            page.get_by_role('button',name=digit,exact=True).tap()
    def fits():
        metrics=page.evaluate('''() => [innerWidth,innerHeight,document.documentElement.scrollWidth,document.documentElement.scrollHeight,...Object.values([...document.querySelectorAll("button")].filter(e=>e.offsetWidth).reduce((m,e)=>({w:Math.min(m.w,e.offsetWidth),h:Math.min(m.h,e.offsetHeight)}),{w:999,h:999}))]''')
        w,h,sw,sh,bw,bh=metrics
        if w<sw or h<sh or min(bw,bh)<44: errors.append(('layout',metrics,page.evaluate('s.mode')))
    def all_sizes():
        for w,h in [(320,568),(375,667),(390,614),(390,844),(640,360),(844,390),(768,1024),(820,600),(1024,768)]:
            size(w,h)
            fits()
    visual('320-open')
    size(1024,768)
    visual('1024-open')
    print('Rules',page.evaluate('''() => {
      let tested=0;
      for(let id=0;id<Headset.packs.length;id++)for(const use of [true,false]){
        const [start,a,b]=Headset.packs[id],step=use?-b:a,base=use?start+4*a:start;
        const nums=Headset.readings(id,use);
        if(nums.some((n,i)=>n!==base+i*step || n<10 || n>99))throw Error('range');
        let wins=0;
        for(let i=0;i<=99;i++)for(let j=0;j<=99;j++){
          const bad=Headset.retry(nums,[String(i),String(j)]);
          if(!bad)wins++;
          if(!bad!==(i===base+3*step && j===base+4*step))throw Error('wrong pair');
          tested++;
        }
        if(wins!==1||!Headset.retry(nums,['','']))throw Error('invalid win');
      }
      return tested;
    }'''),flush=True)
    all_sizes()
    size(320,568)
    tap('help')
    visual('320-help')
    all_sizes()
    print('Layout issues so far', errors,flush=True)
    size(390,844)
    enter(28); enter(34); tap('go')
    assert page.evaluate('s.attempts[0].hint && s.field===1 && !s.attempts[0].ok')
    visual('390-retry')
    enter(3); tap('leave');page.reload();tap('go')
    assert page.evaluate('s.answers.join(",")==="28,3"')
    enter(3); tap('go')
    assert page.evaluate("s.mode==='ready'")
    all_sizes()
    tap('go')
    size(768,1024)
    assert page.evaluate('s.mode==="play" && !s.seen[1]')
    visual('768-sound')
    enter(24);enter(21);tap('go')
    assert page.evaluate("s.mode==='on' && !s.attempts[2].hint")
    tap('listen')
    all_sizes()
    size(390,844);visual('390-ready')
    tap('go')
    assert page.evaluate('s.id===1 && !s.seen[0]')
    enter(32);enter(34);tap('go');tap('go')
    enter(19);enter(14);tap('go')
    page.reload()
    assert page.evaluate("s.mode==='on' && s.id===1 && s.attempts.length===2")
    print('Touch, saved drafts, two runs, replay',flush=True)
    browser.close()
assert not errors,errors
print('All checks passed')
