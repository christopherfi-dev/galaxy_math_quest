"""Render the returned JPEGs in a separate, reproducible copy of the breakfast study."""
import base64, json, zipfile, hashlib
from pathlib import Path
here=Path(__file__).resolve().parent
original=here/'kis-dining-hall-assets.zip'
assert hashlib.md5(original.read_bytes()).hexdigest()=='bce07be9e8e19f2bcad8746f818a02fc'
plate=here.parent/'2026-12-21-breakfast/Breakfast.html'
body=plate.read_text()
# Keep both original game save namespaces intact.
body=body.replace('kis-breakfast-story-01','kis-painted-story-01').replace('gmq-rehearsal-kis-breakfast-01-', 'gmq-rehearsal-kis-painted-01-')
assert 'kis-breakfast-' not in body
with zipfile.ZipFile(original) as z:
    data={name[:-4]:'data:image/jpeg;base64,'+base64.b64encode(z.read(name)).decode() for name in z.namelist()}
assert len(data)==9
start=body.index('// Provisional furniture. Every foreground object')
end=body.index('const plan=breakfastPlan()',start)
body=body[:start]+(here/'paint.js').read_text().replace('@@JPEG@@',json.dumps(data))+'\n'+body[end:]
# The wider booth has two facing seats. Its front stays clear of the exit.
for a,b in [
 ('box:[1370,686,1630,912]', 'box:[1336,723,1652,916]'),
 ('[[1374,741],[1610,741],[1790,923],[1374,923]]','[[1340,779],[1646,779],[1790,923],[1340,923]]'),
 ('[1374,741,1626,925]','[1340,779,1651,925]'),
 ('fridge:[474,170,160,298,562,557]', 'fridge:[478,120,159,348,562,557]'),
 ('mine:[852,279,143,139,925,560]','mine:[852,256,143,162,925,560]')]:
    assert body.count(a)==1,a
    body=body.replace(a,b)
out=here/'KIS-Painted.html'
out.write_text(body)
print('HTML bytes',out.stat().st_size,hashlib.sha256(out.read_bytes()).hexdigest())
