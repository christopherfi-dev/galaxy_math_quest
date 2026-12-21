"""Stage a private gallery and check all views in Chromium. Run from this folder."""
import shutil,sys
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parent
out=Path(sys.argv[1])
out.mkdir(parents=True,exist_ok=True)
files=['index.html','dining-1.jpeg','dining-2.jpeg','five-ships.jpeg']
files+=[str(n)+'-'+v+'.jpg' for n in (1,2) for v in ('entry','zoom','rear','sill','gap','fridge')]
for file in files:
    shutil.copyfile(base/file,out/file)
shutil.copyfile(base.parents[1]/'discoveries/gemini/pilot/Tally-Galley.webp',out/'Tally-Galley.webp')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=shutil.which('chromium'))
    for width,height in [(390,844),(1024,768)]:
        p=b.new_page(viewport=dict(width=width,height=height),has_touch=True,offline=True)
        errors=[]
        p.on('pageerror',lambda err:errors.append(str(err)))
        p.route('**/*',lambda req:req.fulfill(path=out/req.request.url.split('/')[-1].split('#')[0]))
        p.goto('http://localhost:8000/index.html#rear')
        assert p.locator('#scene').input_value()=='rear'
        for i in range(7):
            p.select_option('#scene',index=i)
            for n in (1,2):
                p.tap(f'[data-n="{n}"]')
                p.locator('#view').evaluate("i=>i.decode()")
                assert p.locator('#view').evaluate('i=>i.naturalWidth') in [1024,2720]
                assert p.evaluate("document.body.scrollWidth<=innerWidth")
                if i==2 and n==2 and width==390:p.screenshot(path=base/'phone.jpg',quality=90)
        p.tap('summary')
        p.locator('details img').evaluate('i=>i.decode()')
        for size in (0,64,40):
            p.tap(f'[data-size="{size}"]')
            assert p.evaluate("document.body.scrollWidth<=innerWidth")
            if size:
                p.wait_for_timeout(230)
                assert p.locator('.hull').first.bounding_box()['width']==size
                if width==1024:p.locator('#hulls').screenshot(path=base/f'cells-{size}.png')
            else:assert p.locator('#sheet').is_visible()
        assert not errors,errors
        print('PASS',width,height,'both paintings, all 7 views, Tally, ship sheet and both cell sizes')
        p.close()
    b.close()
