"""Rebuild the published guest from Git and the previous archived guest's embedded WebP files.
Run against the game source at c529241aae855be5a75f2da7a6bba5dd3dbc45ec.
"""
from pathlib import Path
import base64, hashlib, json, subprocess, sys, tempfile
here=Path(__file__).resolve().parent
root=here.parents[3]
source=here.parents[1]/'connected'
old=(here.parent/'2026-12-21-flight/KIS-Cadet.html').read_bytes()
assert hashlib.sha256(old).hexdigest()=='8e52c5960b2c56ef5b7f02dfa6972a330318eb7ba524c07121a42fbb25910f1c'
images=json.JSONDecoder().raw_decode(old.decode().split('const roomArt=',1)[1])[0]
with tempfile.TemporaryDirectory() as directory:
    d=Path(directory)
    client=d/'tally.html'
    client.write_bytes(subprocess.check_output(['git','show','048902c80877b107cdb98a1eea1c03495ba662db:docs/tally-demo/index.html'],cwd=root))
    for key,uri in images.items():
        if key.startswith('cadet_') or key=='robot':
            (d/(key+'.webp')).write_bytes(base64.b64decode(uri.split(',',1)[1]))
    output=d/'KIS-Cadet.html'
    subprocess.run([sys.executable,'-B',str(source/'pack.py'),'--client',str(client),'--images',str(d),'--fresh','--painted',str(output)],cwd=source,check=True)
    assert output.read_bytes()==(here/output.name).read_bytes()
    print('PASS matching rebuild',output.stat().st_size,hashlib.sha256(output.read_bytes()).hexdigest())
