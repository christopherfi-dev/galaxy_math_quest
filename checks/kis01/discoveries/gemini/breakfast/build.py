"""Bundle the original reference files, copyable prompts and offline Mac page."""
import json, zipfile, base64
from pathlib import Path
src=Path(__file__).resolve().parent
archive=src.parents[2]/'archive'
out=archive/'2026-12-21-breakfast'
pic=archive/'2026-12-21-art-review/dining-2.jpeg'
files={'Room.jpeg':pic,'Cadet.webp':src/'Cadet.webp','00-Start.txt':src/'00-Start.txt'}
prompts=sorted(src.glob('0[1-8]-*.txt'))
assert len(prompts)==8
for i,p in enumerate(prompts):
    files[('' if i<3 else 'Later/')+p.name]=p
html=(src/'art.html').read_text().replace('@@copy@@',json.dumps([p.read_text().strip() for p in prompts],ensure_ascii=False))
for name in ('Room.jpeg','Cadet.webp'):
    path=files[name]
    html=html.replace('@@'+name+'@@','data:image/'+path.suffix[1:]+';base64,'+base64.b64encode(path.read_bytes()).decode())
assert '@@' not in html
page=out/'Breakfast-Art-Desk.html'
page.write_text(html)
files[page.name]=page
with zipfile.ZipFile(out/'KIS-Breakfast-Mac.zip','w') as z:
    for key,path in files.items():
        z.writestr(zipfile.ZipInfo(key,(2026,12,21,0,0,0)),path.read_bytes(),compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(out/'KIS-Breakfast-Mac.zip') as z:
    assert z.testzip() is None and all(z.read(k)==p.read_bytes() for k,p in files.items())
    print('OK',len(files),'Mac ZIP files identical to sources')
