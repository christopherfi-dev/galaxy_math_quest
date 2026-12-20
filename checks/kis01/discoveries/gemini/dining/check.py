"""Confirm an offline phone reader can see all references and copy the prompt."""
from pathlib import Path
import argparse,shutil
from playwright.sync_api import sync_playwright
def test(html,out):
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=shutil.which('chromium'))
        for w,h in [(390,844),(1024,768)]:
            page=b.new_page(viewport=dict(width=w,height=h),has_touch=True,is_mobile=True,offline=True)
            page.route('**/*',lambda r:r.fulfill(path=html.resolve(),content_type='text/html'))
            page.goto('http://localhost:8937/brief/')
            assert page.evaluate('document.body.scrollWidth<=innerWidth')
            assert page.evaluate('[...document.images].filter(i=>i.complete&&i.naturalWidth>0).length')==4
            assert page.evaluate('document.images[0].naturalWidth===2000')
            assert page.locator('textarea').input_value()==Path(__file__).with_name('01-Dining-Hall.txt').read_text().strip()
            page.screenshot(path=out/f'{w}-brief.jpg',quality=88)
            page.evaluate("Object.defineProperty(navigator,'clipboard',{value:undefined})")
            page.get_by_role('button').tap()
            assert page.evaluate("document.querySelector('textarea').selectionEnd===document.querySelector('textarea').value.length")
            print('PASS',w,'four images, prompt, no horizontal overflow, manual copy fallback')
            page.close()
        b.close()
if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('html',type=Path)
    parser.add_argument('out',type=Path)
    args=parser.parse_args()
    test(args.html,args.out)
