from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
here=Path(__file__).parent.absolute()
pw=sync_playwright().start()
browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--no-sandbox'])
profile=browser.new_context(viewport={'width':1024,'height':768},has_touch=True,offline=True)
profile.route("**/*",lambda route:route.fulfill(path=here.parent/'first.html',content_type='text/html') if route.request.resource_type=='document' else route.abort())
page=profile.new_page()
page.goto("https://game.test/")
idx=0
def action(line):
    global idx
    for command in line.strip().split(';'):
        words=command.strip().split()
        if not words:continue
        if words[0]=='tap':page.touchscreen.tap(int(words[1]),int(words[2]))
        if words[0]=='key':page.keyboard.press(words[1])
        if words[0]=='wait':page.wait_for_timeout(int(words[1]))
        if words[0]=='see':
            page.wait_for_timeout(500)
            idx+=1
            if len(sys.argv)==1 or idx in [4, 7, 16, 26, 30, 32, 39]:page.screenshot(path=here/f'{idx:02}.jpg',type='jpeg',quality=85)
            print(f'view {idx:02}',flush=True)
if len(sys.argv)>1:
    for line in Path(sys.argv[1]).read_text().splitlines():
        page.wait_for_timeout(3500)  # allowance for dialogue timers and walking between commands
        action(line)
else:
    with open(here/'taps.txt','w') as log:
        for line in sys.stdin:
            log.write(line);log.flush()
            if line.strip()=='exit':break
            action(line)
browser.close()
pw.stop()
