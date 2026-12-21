"""Check both staged routes against the archive and try the comparison on two screen sizes."""
from playwright.sync_api import sync_playwright
from urllib.request import build_opener,ProxyHandler
from shutil import which
from stage import files

base='http://localhost:3000/'
opener=build_opener(ProxyHandler({}))
for route,source in files.items():
    with opener.open(base+route.removesuffix('index.html')) as f:
        assert f.read()==source.read_bytes(),route
print('Verified all',len(files),'files')
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path=which('chromium'))
    errors=[]
    for w,h in [(1024,768),(390,844)]:
        p=b.new_page(viewport=dict(width=w,height=h),has_touch=True,is_mobile=w==390)
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.goto(base+'kis-painted-fit/')
        assert p.locator('button').count()==9
        for i in range(9):
            p.locator('button').nth(i).tap(timeout=5000)
            p.locator('img').evaluate('el=>el.decode()')
            assert p.locator('img').evaluate('el=>el.naturalWidth')==(390 if i==8 else 1024)
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
            assert not errors,errors
        print('Passed nine tabs at',w)
        if w==390:
            p.locator('a').tap(timeout=90000)
            p.wait_for_url(base+'kis-painted/',timeout=90000)
            for _ in range(300):
                if p.evaluate('!!window.breakfastReady'): break
                p.wait_for_timeout(100)
            assert p.url==base+'kis-painted/' and p.evaluate('!!window.breakfastReady && TS().room==="ks_mess"'),(errors,p.url)
            print('Private game loaded in Dining Hall')
        assert not errors,errors
        p.close()
    b.close()
