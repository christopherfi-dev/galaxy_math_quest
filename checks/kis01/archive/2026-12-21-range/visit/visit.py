"""Player replay. Only touch coordinates and screenshots, 1024x768 offline tablet."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import shutil
here = Path(__file__).resolve().parent
def visit(actions, out):
 out.mkdir(parents=True,exist_ok=True)
 with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=shutil.which("chromium"),args=["--no-sandbox"])
    ctx=browser.new_context(viewport=dict(width=1024,height=768),has_touch=True,is_mobile=True,device_scale_factor=1,offline=True,service_workers="block")
    page=ctx.new_page()
    url="http://guest.test/KIS-Cadet.html"
    ctx.route("**/*",lambda route:route.fulfill(path=here.parent/'KIS-Cadet.html',content_type="text/html") if route.request.url==url else route.abort())
    page.goto(url,wait_until='load')
    for action in actions:
        for item in action.strip().split():
            if ',' in item: page.touchscreen.tap(*map(int,item.split(',')))
            elif item.startswith("type-"): page.keyboard.type(item[5:])
            elif item.isdigit(): page.wait_for_timeout(int(item))
            else: page.screenshot(path=out/(item+'.jpg'),quality=82)
        print("READY",flush=True)
    browser.close()
if __name__=='__main__':
 import sys
 if '--live' in sys.argv:
    visit(sys.stdin, here/'replay')
 else:
    for filename in ('taps.txt','locker.txt'):
        visit((here/filename).read_text().splitlines(),here/'replay'/Path(filename).stem)
