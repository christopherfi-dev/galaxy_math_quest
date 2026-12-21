"""Feed the archived sheets and registered frame bounds to the game's WebP compiler."""
import base64,csv,hashlib,json,shutil,sys,zipfile
from pathlib import Path
from playwright.sync_api import sync_playwright
here=Path(__file__).resolve().parent
arch=here.parents[1]/'archive'
returns=arch/'2026-12-21-gemini-returns'
breakfast=arch/'2026-12-21-painted-breakfast'
release=arch/'2026-12-21-first-paint'
# Left, top, width, height in the corrected 2336x1752 sheet. Equal slicing clips hands.
updated=[(242,74,351,791),(754,74,353,795),(1255,74,381,792),(1764,74,353,795),
         (222,908,408,801),(752,907,356,801),(1218,907,408,802),(1763,907,357,801)]
dining={
 'Bea-front':[323,323,1017,2049,670], 'Counter':[205,184,3687,674,1450],
 'Fridge-open':[458,349,746,1818,875], 'Fridge-closed':[458,349,746,1818,875],
 'Jar':[604,404,839,1248,308], 'Mug':[412,428,1369,1228,312],
 'Booth':[325,456,1685,970,780], 'Toast':[724,257,1433,934,310]}
def build(out):
    out.mkdir(parents=True,exist_ok=True)
    frames={}
    for row in csv.DictReader((returns/'bounds.tsv').open(),delimiter='\t'):
        src,slot=row['source'],int(row['slot'])
        x,y,w,h=updated[slot-1] if src=='C2' else [int(row[k]) for k in ('x','y','width','height')]
        # Outside a sprite, a 2px transparent gutter is sufficient for downsampling.
        box=[x-2,y-2,w+4,h+4,416]
        if src in ('C1','C2','B1'):
            box+=[(418,931,1430,1941)[(slot-1)%4]]
        frames.setdefault(src,{})[src+'_'+str(slot)]=box
    sizes={}
    with sync_playwright() as w:
        b=w.chromium.launch(executable_path=shutil.which('chromium'))
        page=b.new_page()
        def render(blob,rects):
            url='data:image/jpeg;base64,'+base64.b64encode(blob).decode()
            tiles=page.evaluate((here/'atlas.js').read_text(),{'src':url,'rects':rects})
            for key,(uri,width,height) in tiles.items():
                assert key not in sizes
                (out/(key+'.webp')).write_bytes(base64.b64decode(uri.split(',',1)[1]))
                sizes[key]=[width,height]
        for group in 'ABC':
            with zipfile.ZipFile(returns/'originals'/f'KIS-Batch-{group}.zip') as z:
                for fname in sorted(z.namelist()):
                    code=Path(fname).stem
                    data=z.read(fname)
                    if code=='C2':
                        data=(release/'C2-return.jpeg').read_bytes()
                        assert hashlib.sha256(data).hexdigest()=='2c8cc6713d3d48adca9c9970358ba4e63587e8a6c9bf8ed1a996ef4de2ee4f01'
                    render(data,frames.get(code,{code:None}))
        with zipfile.ZipFile(breakfast/'kis-dining-hall-assets.zip') as z:
            for key,box in dining.items():render(z.read(key+'.jpg'),{key:box})
        b.close()
    assert len(sizes)==99
    (out/'sizes.json').write_text(json.dumps(sizes,sort_keys=True,indent=1)+'\n')
    print(len(sizes),'game textures',sum((out/(k+'.webp')).stat().st_size for k in sizes),'bytes')
if __name__=='__main__':build(Path(sys.argv[1]))
