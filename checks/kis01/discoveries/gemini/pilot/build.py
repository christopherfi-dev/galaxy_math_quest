"""Build the mobile page and the Gemini reference pack. Run with python3 build.py."""
import base64, json, shutil, zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright

here=Path(__file__).resolve().parent
kis=here.parents[2]
out=kis/'archive/2026-12-21-gemini'
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
    page=browser.new_page(viewport={'width':2000, 'height':1125},offline=True)
    page.set_content('<style>body{margin:0}svg{display:block}</style>'+ (here/'dining-plan.svg').read_text())
    assert page.locator('svg').bounding_box()==dict(x=0,y=0,width=2000,height=1125)
    page.screenshot(path=out/'Dining-plan.png')
    browser.close()

refs={'Skipper.webp':kis/'story/ship.webp','Dining-plan.png':out/'Dining-plan.png',
      'Tally.webp':here/'Tally-Galley.webp'}
prompts={x.name:x.read_text().strip() for x in sorted(here.glob('0[1-4]-*.txt'))}
assert len(prompts)==4
reply=(here/'Reply-to-Gemini.txt').read_text().strip()
def make_uri(file):
    return 'data:image/'+file.suffix[1:]+';base64,'+base64.b64encode(file.read_bytes()).decode()
def compile_page():
    doc=(here/'guide.html').read_text()
    for name,path in refs.items():
        doc=doc.replace('@@'+name+'@@',make_uri(path))
    doc=doc.replace('@@prompts@@',json.dumps([*prompts.values(), reply],ensure_ascii=False))
    assert '@@' not in doc
    (out/'KIS-Art-Desk.html').write_text(doc)
    with zipfile.ZipFile(out/'KIS-Gemini-First-Test.zip','w') as z:
        for dest,src in [('00-Start.txt',here/'00-Start.txt'),('1-Ships/Skipper.webp',refs['Skipper.webp']),('2-Room/Dining-plan.png',refs['Dining-plan.png']),
                         ('2-Room/Tally-Galley.webp',refs['Tally.webp']),
                         ('2-Room/Reply-to-Gemini.txt',here/'Reply-to-Gemini.txt')]+[(['1-Ships','2-Room','Later','Later'][i]+'/'+file,here/file) for i,file in enumerate(prompts)]:
            z.writestr(zipfile.ZipInfo(dest,(2026,12,21,0,0,0)),src.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
if (here/'guide.html').exists():
    compile_page()
