"""Render the exported walking room as a guide. Package only project references."""
from pathlib import Path
import argparse,shutil,zipfile
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
def pack(shell,out):
    out.mkdir(exist_ok=True,parents=True)
    refs=out/'references'
    refs.mkdir(exist_ok=True)
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=shutil.which('chromium'))
        p=browser.new_page(viewport={'width':2000,'height':1125},offline=True)
        p.set_content('<style>*{margin:0;display:block}head{display:none}</style>'+shell.read_text())
        assert p.locator('svg').bounding_box()==dict(x=0,y=0,width=2000,height=1125)
        p.screenshot(path=refs/'01-Floor.png')
        browser.close()
    with zipfile.ZipFile(here.parent/'KIS-Gemini-Crew-Mess.zip') as old:
        for i,name in enumerate(['KIS-Arrival','KIS-Navigation','Tally-Dock'],start=2):
            (refs/f'0{i}-{name}.webp').write_bytes(old.read('references/'+name+'.webp'))
    with zipfile.ZipFile(out/'KIS-Dining-Hall-Gemini.zip','w') as z:
        for p in [here/'00-Start.txt',here/'01-Dining-Hall.txt',*sorted(refs.glob('0[1-4]-*'))]:
            key=('references/' if p.parent==refs else '')+p.name
            z.writestr(zipfile.ZipInfo(key),p.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('shell',type=Path)
    cli.add_argument('out',type=Path)
    args=cli.parse_args()
    pack(args.shell,args.out)
