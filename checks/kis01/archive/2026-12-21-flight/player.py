"""Use only a game file and screenshot coordinates, in a fresh offline Chromium session."""
from pathlib import Path
import sys,shutil,hashlib
from playwright.sync_api import sync_playwright
game=Path(sys.argv[1]).resolve()
out=Path(sys.argv[2]).resolve()
out.mkdir(exist_ok=True,parents=True)
w,h=map(int,sys.argv[3:5])
with sync_playwright() as p:
    b=p.chromium.launch(executable_path=shutil.which("chromium"),args=['--disable-gpu'])
    page=b.new_page(viewport={'width':w,'height':h},has_touch=True)
    page.route('**/*',lambda r:r.fulfill(path=game,content_type='text/html; charset=utf-8') if r.request.url=='http://localhost/first/' else r.abort())
    page.goto('http://localhost/first/',timeout=200000)
    page.context.set_offline(True)
    page.wait_for_timeout(600)
    with (out/'taps.tsv').open('w') as log:
        print('#',hashlib.sha256(game.read_bytes()).hexdigest(),w,h,file=log,flush=True)
        cmd='start'
        for i in range(150):
            if cmd=='quit':break
            for op in cmd.split(';'):
                s=op.strip().split()
                if not s:continue
                if s[0]=='tap':page.touchscreen.tap(int(s[1]),int(s[2]))
                elif s[0]=='wait':page.wait_for_timeout(min(int(s[1]),8000))
                elif s[0]=='key':page.keyboard.press(s[1])
            page.wait_for_timeout(520)
            name='%03d.jpg'%i
            page.screenshot(path=out/name,quality=83)
            print(name,cmd,sep='\t',file=log,flush=True)
            print(out/name,flush=True)
            try:cmd=input().strip()
            except EOFError:break
    b.close()
