"""Collect only project-owned visual references. Reads the pinned guests without editing them."""
from pathlib import Path
import base64,re,subprocess,sys,zipfile
d=Path(__file__).resolve().parent
pin='048902c80877b107cdb98a1eea1c03495ba662db'
def read(name):
    return subprocess.check_output(['git','show',pin+':docs/'+name],cwd=d)
def collect():
    guest=read('kis-demo/index.html').decode()
    for key,label in [('dock','KIS-Arrival'),('nav','KIS-Navigation')]:
        hit=re.search(r'"kis/'+key+r'.webp":\s*"data:image/webp;base64,([^"]+)"',guest)
        yield label+'.webp',base64.b64decode(hit[1])
    for name in ['docking_lit_1180',*[f'cadet_1_{face}' for face in ('front','back','left','right')]]:
        data=read('rooms/img/'+name+'.webp')
        yield ('Tally-Dock' if name.startswith('docking') else name)+'.webp',data
if __name__=='__main__':
    refs=list(collect())
    assert all(data[:4]==b'RIFF' and data[8:12]==b'WEBP' for _,data in refs)
    with zipfile.ZipFile(sys.argv[1],'w',compression=zipfile.ZIP_DEFLATED) as z:
        for name,data in refs:z.writestr('references/'+name,data)
        for p in sorted(d.glob('0*.txt')):z.write(p,p.name)
