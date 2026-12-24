"""Compile Gemini H through the same texture pipeline as F and G.

For J or K, name the folder: python3 textures.py ../2026-12-24-k
"""
from pathlib import Path
from io import BytesIO
import zipfile,base64,hashlib,json,shutil,sys
import numpy as np
from scipy import ndimage
from PIL import Image
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
root=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else here
out=root/'textures'
out.mkdir(exist_ok=True)
sizes={}
compiler=(here.parents[1]/'connected/paint/atlas.js').read_text().replace('sheet.height,1200','sheet.height,2000')
def frames(blob,code):
    if code in ('H1','H2','H3','J1','J2','K1','K2'):return {code:None}
    pixels=np.asarray(Image.open(BytesIO(blob)))
    h,w,_=pixels.shape
    r,g,b=pixels.transpose(2,0,1)
    lab,_=ndimage.label(~((r>175)&(g<90)&(b>175)),structure=np.ones((3,3)))
    counts=np.bincount(lab.ravel())
    cells=[[] for _ in range(6)]
    for j,(ys,xs) in enumerate(ndimage.find_objects(lab),1):
        if counts[j]<480: continue
        idx=(ys.start+ys.stop)//h*3+int((xs.start+xs.stop)*1.5/w)
        cells[idx].append((xs.start,ys.start,xs.stop,ys.stop))
    bounds={}
    for i,boxes in enumerate(cells):
        l,t,rt,bt=zip(*boxes)
        x,y,u,v=min(l)-3,min(t)-3,max(rt)+3,max(bt)+3
        assert x>=0 and y>=0 and x<w and y<h and u<=w and v<=h
        assert not any(min(u,a+c)>max(x,a) and min(v,b+d)>max(y,b) for a,b,c,d,_ in bounds.values())
        bounds[f'{code}_{i+1}']=[x,y,u-x,v-y,448]
    return bounds
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium') or '/opt/pw-browsers/chromium')
    page=browser.new_page()
    for f in sorted((root/'originals').glob('*.zip')):
        with zipfile.ZipFile(f) as z:
            assert z.testzip() is None
            for name in sorted(z.namelist()):
                data=z.read(name)
                boxes=frames(data,name[:-4])
                print(name,hashlib.sha256(data).hexdigest(),boxes,flush=True)
                tiles=page.evaluate(compiler,dict(src='data:image/jpeg;base64,'+base64.b64encode(data).decode(),rects=boxes))
                for k,(uri,w,h) in tiles.items():
                    (out/(k+'.webp')).write_bytes(base64.b64decode(uri.split(',')[1]))
                    sizes[k]=[w,h]
    browser.close()
assert len(sizes)==15 or root!=here
(out/'sizes.json').write_text(json.dumps(sizes,indent=1)+'\n')
