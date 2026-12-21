from playwright.sync_api import sync_playwright
from pathlib import Path
import shutil,time
with sync_playwright() as pw:
 b = pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox'])
 page = b.new_page(viewport={'width':390,'height':664},is_mobile=True,has_touch=True,offline=True)
 page.route('**/*', lambda r:r.fulfill(path=Path('/workspace/rae/final/Coach-Rae.html'),content_type='text/html') if r.request.resource_type=='document' else r.abort())
 page.goto('http://localhost:8964/shield-draw/')
 while True:
  page.wait_for_timeout(400)
  page.screenshot(path='view.png')
  print('ready',flush=True)
  raw=input()
  if raw=='end':break
  for pair in raw.split(','):
   if pair.strip():
    x,y=map(int,pair.split())
    page.touchscreen.tap(x,y)
    page.wait_for_timeout(160)
 b.close()
