"""Bundle the two unaltered references with the single correction request."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
root=Path(__file__).resolve().parent
files={'01-Copy-into-Gemini.txt':(root/'C2-retry.txt').read_bytes()}
for code in ('B1','C2'):
    with ZipFile(root/'originals'/('KIS-Batch-'+code[0]+'.zip')) as src:
        files['02-Attach/'+code+'.jpg']=src.read(code+'.jpg')
dest=root/'KIS-C2-Lou.zip'
with ZipFile(dest,'w') as z:
    for name,data in files.items():
        z.writestr(ZipInfo(name,(2026,12,21,0,0,0)),data,compress_type=ZIP_DEFLATED)
with ZipFile(dest) as z:
    assert z.testzip() is None
    assert files=={name:z.read(name) for name in z.namelist()}
print('PASS prompt and byte-identical B1, C2',dest.name,dest.stat().st_size)
