"""Bundle the offline prompt page with all seven original files for a single download."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED
base = Path(__file__).resolve().parent
out = base / 'KIS-Gemini-Mac.zip'
with ZipFile(base / 'KIS-Gemini-First-Test.zip') as original:
    contents = {name:original.read(name) for name in original.namelist()}
assert len(contents)==7
contents['KIS-Art-Desk.html']=(base/'KIS-Art-Desk.html').read_bytes()
with ZipFile(out, 'w') as z:
    for name, data in contents.items():
        z.writestr(ZipInfo(name,(2026,12,21,0,0,0)),data,compress_type=ZIP_DEFLATED)
with ZipFile(out) as z:
    assert z.testzip() is None and z.namelist()==list(contents)
    assert all(z.read(name)==data for name,data in contents.items())
print('Verified', len(contents), 'files including the standalone art desk.')
