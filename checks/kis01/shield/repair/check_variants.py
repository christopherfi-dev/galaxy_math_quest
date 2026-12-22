"""Run the repair panel at phone size using only synthetic local drafts."""
import math
from pathlib import Path
from shutil import which
from playwright.sync_api import sync_playwright

from pack import build

def check(page, initial, full, offset):
    draft = dict(version=1, phase='find', reserve=0,
                 levels=[initial//5+[2,0,-4,2,0][(i+offset)%5] for i in range(5)])
    if (initial, full) != (60,95):
        draft.update(left=initial, full=full)
    page.evaluate("draft=>localStorage.setItem('kis-shuttle-repair-01',JSON.stringify(draft))",draft)
    page.reload()
    def sector(i):
        box=page.locator('.sr-dial').bounding_box()
        angle=(i+.5)*math.tau/5
        r=min(box['width']/420,box['height']/400)*132
        page.touchscreen.tap(round(box['x']+box['width']/2+r*math.sin(angle)),
                             round(box['y']+box['height']/2-r*math.cos(angle)))
    def button(text):
        page.get_by_role('button',name=text,exact=True).tap()
    def type_number(n):
        for digit in str(n):
            page.locator(f'[data-unit="{digit}"]').tap()
    def phase():
        return page.locator('.sr').get_attribute('data-step')
    def words():
        return page.locator('.sr').inner_text()
    assert page.locator('.sr-gauge strong').inner_text()==str(full)
    weak=(2-offset)%5
    sector((weak+1)%5)
    assert phase()=='find'
    sector(weak)
    assert f'{initial} units in all' in words()
    for index in [0,3,0,3]:
        sector((index-offset)%5)
        sector(weak)
    assert phase()=='report'
    button('Call the pilot')
    assert phase()=='radio'
    assert f'We have {initial} units' in words()
    button('Check power')
    button('Help')
    assert f'from {initial} to {full}' in words()
    button('Back to repair')
    needed=full-initial
    type_number(0)
    button('Get energy')
    assert phase()=='order'
    type_number(needed)
    button('Get energy')
    assert f'extra {needed} units' in words()
    button('Enter a number')
    type_number(full//5)
    button('Send energy')
    page.reload()
    assert f'{full//5} is full. You have {initial//5}.' in words()
    button('Help')
    assert f'Stop at {needed}' in words()
    button('Back to repair')
    type_number(needed//5)
    button('Send energy')
    assert f'5 × {needed//5} = {needed}' in words()
    button('Test shield')
    page.locator('.sr[data-step=tested]').wait_for(timeout=15000)
    assert f'5 × {full//5} = {full}' in words()
    page.reload()
    assert phase()=='tested'
    print('PASS',initial,full,offset)

if __name__=='__main__':
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=which('chromium'))
        page=browser.new_page(viewport=dict(width=390,height=844),has_touch=True,is_mobile=True,offline=True)
        page.set_default_timeout(7000)
        page.route('**/*',lambda r:r.fulfill(body=build(),content_type='text/html'))
        page.goto('http://localhost:8937/shield/')
        for i,(initial,full) in enumerate([(60,95),(55,85),(65,85),(50,85),(65,95),(55,75)]):
            check(page,initial,full,i%5)
        browser.close()
