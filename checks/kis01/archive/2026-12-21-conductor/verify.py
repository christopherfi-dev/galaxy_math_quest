"""Rebuild the 21 December KIS rewrite without Git history. Does not write to the guest.
Run from a clean checkout of the handoff revision. Optional --pages checks live bytes.
"""
import argparse
import base64
import hashlib
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory

here = Path(__file__).resolve().parent
station = here.parents[1]
client = here / 'tally-client.html'
guest = here.parent / '2026-12-21-rewrite' / 'KIS-Cadet.html'

def check(data, expected, name):
    actual = hashlib.sha256(data).hexdigest()
    if actual != expected:
        raise SystemExit(f'{name} differs from the handoff. Observed {actual}. Check revision before drawing conclusions.')
    print('MATCH', name, len(data), actual)

def rebuild():
    check(client.read_bytes(), '8907d3e174658d7590cf6f9b11a4fc24ac5785eb6ef1e37558a96b248999e7b2', 'pinned Tally input')
    old = (here.parent/'2026-12-21-flight'/'KIS-Cadet.html').read_bytes()
    check(old, '8e52c5960b2c56ef5b7f02dfa6972a330318eb7ba524c07121a42fbb25910f1c', 'old guest containing the cadets and robot')
    art = json.JSONDecoder().raw_decode(old.decode().split('const roomArt=',1)[1])[0]
    with TemporaryDirectory() as temp:
        images = Path(temp)
        for key, uri in art.items():
            if key.startswith('cadet_') or key == 'robot':
                (images / (key+'.webp')).write_bytes(base64.b64decode(uri.split(',',1)[1]))
        built = images/'KIS-Cadet.html'
        subprocess.run([sys.executable, '-B', str(station/'connected'/'pack.py'),
                        '--client', str(client), '--images', temp, '--fresh', '--painted', str(built)],
                       check=True, cwd=station/'connected')
        check(built.read_bytes(),'56e37a1400f24190a08784835f8243ea1700ef5486f1927d956249ccccbc73a3','newly built painted guest')
        if guest.read_bytes() != built.read_bytes():
            raise SystemExit('Archived rewrite and rebuild differ')
        print('PASS byte-for-byte rebuild of archived KIS-Cadet.html')

def pages():
    # Git blob IDs recorded at 4312f814. This flag reads public files only.
    for route, expected in [('kis-dev','29bd79988fd0db2a912eada0a397958abb53a981'),
                            ('kis-demo','3e02d0579738851a03fb54b1d52c1561b3bbfcb8'),
                            ('tally-demo','0b16759d4865b391c77d661964870f64a24a0b96')]:
        url = f'https://christopherfi-dev.github.io/galaxy_math_quest/{route}/'
        data = subprocess.check_output(['curl','--max-time','75','--retry','2','-fsSL',url])
        actual = hashlib.sha1(f'blob {len(data)}\0'.encode()+data).hexdigest()
        if actual != expected:
            raise SystemExit(f'{url} changed since this handoff. Observed blob {actual}. Check deployment history.')
        if route == 'kis-dev' and data != guest.read_bytes():
            raise SystemExit('Public development bytes differ from the archived guest')
        print('MATCH', url, len(data), 'Git blob', actual)

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--pages',action='store_true',help='Also compare all three public files to the handoff snapshot.')
    args = parser.parse_args()
    rebuild()
    if args.pages:
        pages()
